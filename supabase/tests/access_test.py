#!/usr/bin/env python3
"""Black-box local Supabase authorization suite. Python standard library only.

Run from the app root after `supabase start`:
  python3 supabase/tests/access_test.py
Uses ONLY local CLI credentials; refuses non-loopback hosts. Creates disposable Auth
users and fixture content, then deletes them. Requires docker and Supabase CLI
(npx supabase@2.75.0 is used when the executable is not installed).
"""
import base64
import concurrent.futures
import json
import os
import re
import shutil
import subprocess
import threading
import urllib.error
import urllib.parse
import urllib.request
import uuid
from pathlib import Path

CLI = ["supabase"] if shutil.which("supabase") else ["npx", "--yes", "supabase@2.75.0"]
status = subprocess.check_output(CLI + ["status", "-o", "env"], text=True, stderr=subprocess.DEVNULL)
env = dict(re.findall(r'^([A-Z_]+)="(.*)"$', status, re.M))
URL = env["API_URL"]
if urllib.parse.urlparse(URL).hostname not in ("127.0.0.1", "localhost", "::1"):
    raise RuntimeError("This destructive fixture suite only runs against local Supabase")
ANON = env["ANON_KEY"]
SERVICE = env["SERVICE_ROLE_KEY"]
project = re.search(r'^project_id\s*=\s*"([^"]+)"', Path("supabase/config.toml").read_text(), re.M).group(1)
CONTAINER = "supabase_db_" + project
run = uuid.uuid4().hex[:10]
checks = 0
users = {}
ids = {key: str(uuid.uuid4()) for key in ("q", "q2", "q3", "q4", "q5", "q6", "lesson", "article", "class", "class2", "otherclass", "assignment", "session", "exam")}
created = []

def sql(query):
    return subprocess.check_output(["docker", "exec", "-i", CONTAINER, "psql", "-U", "postgres", "-d", "postgres", "-v", "ON_ERROR_STOP=1", "-Atc", query], text=True).strip()

def call(method, path, actor="anon", data=None, raw=None, headers=None):
    token = SERVICE if actor == "service" else ANON if actor == "anon" else users[actor]["token"]
    hdrs = {"apikey": ANON, "Authorization": "Bearer " + token}
    if raw is None and data is not None:
        raw = json.dumps(data).encode()
        hdrs["Content-Type"] = "application/json"
    hdrs.update(headers or {})
    req = urllib.request.Request(URL + path, data=raw, method=method, headers=hdrs)
    try:
        with urllib.request.urlopen(req, timeout=30) as res:
            body = res.read()
            try: body = json.loads(body)
            except (ValueError, UnicodeDecodeError): pass
            return res.status, body
    except urllib.error.HTTPError as error:
        body = error.read()
        try: body = json.loads(body)
        except (ValueError, UnicodeDecodeError): pass
        return error.code, body

def check(name, condition, detail=None):
    global checks
    if not condition: raise AssertionError(f"{name}: {detail}")
    checks += 1
    print(f"ok {checks} - {name}", flush=True)

def ok(name, response):
    check(name, 200 <= response[0] < 300, response)
    return response[1]

def deny(name, response):
    check(name, response[0] in (400, 401, 403, 404, 409, 422) or (response[0] == 200 and response[1] == []), response)

def rows(table, actor="student", query="*"):
    return call("GET", f"/rest/v1/{table}?select={query}", actor)

def insert(table, actor, data, returning=True):
    return call("POST", "/rest/v1/" + table, actor, data, headers={"Prefer": "return=representation" if returning else "return=minimal"})

def rpc(name, actor, data):
    return call("POST", "/rest/v1/rpc/" + name, actor, data)

def patch(table, actor, filt, data):
    return call("PATCH", f"/rest/v1/{table}?{filt}", actor, data, headers={"Prefer": "return=representation"})

def create_user(name):
    email = f"sat-{run}-{name}@example.test"
    password = uuid.uuid4().hex + "!aA1"
    user = ok(f"create {name} Auth user", call("POST", "/auth/v1/admin/users", "service", {"email": email, "password": password, "email_confirm": True, "user_metadata": {"role": "admin", "xp": 999999}}))
    token = ok(f"sign in {name}", call("POST", "/auth/v1/token?grant_type=password", "anon", {"email": email, "password": password}))
    users[name] = {"id": user["id"], "token": token["access_token"]}
    created.append(user["id"])
    return user["id"]

def actor_id(name): return users[name]["id"]
def own_filter(name): return "id=eq." + actor_id(name)

def main():
    for name in ("student", "student2", "student3", "teacher", "teacher2", "admin", "newbie"):
        create_user(name)
    check("signup metadata cannot raise role or XP", sql(f"select count(*) from public.profiles where id in ({','.join(repr(v) for v in created)}) and role is null and xp=0") == "7")
    for name in ("student", "student2", "student3", "teacher", "teacher2"):
        role = "teacher" if name.startswith("teacher") else "student"
        ok(f"{name} completes onboarding", rpc("complete_onboarding", name, {"p_role": role, "p_username": f"{name}_{run}", "p_full_name": name, "p_target_score": 1400}))
    deny("onboarding cannot request admin", rpc("complete_onboarding", "newbie", {"p_role": "admin", "p_username": f"bad_{run}", "p_full_name": "bad"}))
    deny("onboarding is one-time", rpc("complete_onboarding", "student", {"p_role": "teacher", "p_username": f"again_{run}", "p_full_name": "bad"}))
    sql(f"update public.profiles set role='admin',onboarding_completed_at=now() where id='{actor_id('admin')}'")
    sub = ok("teacher can read own subscription", rows("subscriptions", "teacher"))
    check("trial is exactly 10 seats and 7 days", len(sub) == 1 and sub[0]["max_students"] == 10 and sub[0]["plan_name"] == "trial" and sql(f"select expires_at-created_at between interval '6 days 23 hours' and interval '7 days 1 hour' from public.subscriptions s join public.profiles p on p.id=s.teacher_id where teacher_id='{actor_id('teacher')}'") == "t")
    deny("anon cannot onboard", rpc("complete_onboarding", "anon", {"p_role": "student", "p_username": "anonymous", "p_full_name": "bad"}))
    ok("anon can read public profile fields", call("GET", f"/rest/v1/profiles?select=id,username,xp&id=eq.{actor_id('student')}"))
    ok("own editable profile", patch("profiles", "student", own_filter("student"), {"bio": "Learning SAT"}))
    check("another profile cannot be changed", ok("other profile update returns no rows", patch("profiles", "student2", own_filter("student"), {"bio": "hijacked"})) == [])
    for field, value in (("role", "admin"), ("xp", 1000000), ("streak_days", 99), ("last_active_date", "2099-01-01")):
        deny("cannot self-edit " + field, patch("profiles", "student", own_filter("student"), {field: value}))
    deny("teacher cannot upgrade subscription", patch("subscriptions", "teacher", "teacher_id=eq." + actor_id("teacher"), {"max_students": 500}))
    deny("student cannot create subscription", insert("subscriptions", "student", {"teacher_id": actor_id("student"), "plan_name": "pro", "max_students": 100, "expires_at": "2099-01-01"}))
    check("other teacher subscription private", ok("teacher2 query subscription", call("GET", f"/rest/v1/subscriptions?teacher_id=eq.{actor_id('teacher')}", "teacher2")) == [])
    ok("admin sets seat limit", patch("subscriptions", "admin", "teacher_id=eq." + actor_id("teacher"), {"max_students": 1}))
    request = ok("teacher requests paid plan", insert("subscription_requests", "teacher", {"requested_plan": "pro", "notes": "Access test"}))[0]
    deny("teacher cannot approve request", patch("subscription_requests", "teacher", "id=eq." + request["id"], {"status": "approved"}))
    ok("admin approves request", patch("subscription_requests", "admin", "id=eq." + request["id"], {"status": "approved"}))
    check("another teacher cannot read request", ok("teacher2 request read", call("GET", "/rest/v1/subscription_requests?id=eq." + request["id"], "teacher2")) == [])

    for key, section, domain, is_math in (("q", "reading_writing", "Craft and Structure", False), ("q2", "math", "Algebra", True), ("q3", "reading_writing", "Craft and Structure", False), ("q4", "reading_writing", "Craft and Structure", False), ("q5", "math", "Algebra", True), ("q6", "math", "Algebra", True)):
        ok("admin creates question " + key, insert("questions", "admin", {"id": ids[key], "section": section, "domain": domain, "difficulty": "easy", "question_text": "Original access fixture " + run, "options_json": {"A": "1", "B": "2", "C": "3", "D": "4"}, "correct_option": "A", "explanation": "A is correct.", "is_math": is_math}, returning=False))
    public_q = "id,section,domain,skill,difficulty,passage,question_text,options_json,is_math"
    ok("authenticated reads safe question fields", rows("questions", "student", public_q))
    deny("anon cannot read questions", rows("questions", "anon", public_q))
    for actor in ("student", "student2", "teacher", "teacher2", "admin"):
        deny(actor + " cannot read answer key", rows("questions", actor, "id,correct_option,explanation"))
    deny("select star cannot leak keys", rows("questions", "student"))
    deny("student cannot write content", insert("questions", "student", {"section": "math", "domain": "Algebra", "difficulty": "easy", "question_text": "bad", "options_json": {"A": "", "B": "", "C": "", "D": ""}, "correct_option": "A", "explanation": "", "is_math": True}, returning=False))
    for key, table, data in (
        ("lesson", "lessons", {"section": "math", "domain": "Algebra", "title": "Fixture", "content_markdown": "Original strategy.", "order_index": 1}),
        ("article", "articles", {"title": "Fixture", "category": "Science", "content_markdown": "Original article.", "reading_time_min": 1, "difficulty": "easy"}),
    ):
        ok("admin creates " + table, insert(table, "admin", {"id": ids[key], **data}))
        ok("student reads " + table, rows(table))
        deny("anon cannot read " + table, rows(table, "anon"))
        check("teacher cannot modify " + table, ok("teacher write " + table, patch(table, "teacher", "id=eq." + ids[key], {"title": "hijack"})) == [])
    for key, teacher in (("class", "teacher"), ("class2", "teacher"), ("otherclass", "teacher2")):
        # id is intentionally server-generated.
        value = ok("teacher creates " + key, insert("classes", teacher, {"name": "Fixture " + run}))[0]
        ids[key] = value["id"]
        ids[key + "_code"] = value["join_code"]
    check("unrelated student cannot discover class code", ok("student2 class read", call("GET", "/rest/v1/classes?id=eq." + ids["class"], "student2")) == [])
    deny("student cannot create class", insert("classes", "student", {"name": "bad"}))
    deny("teacher cannot impersonate class owner", insert("classes", "teacher", {"teacher_id": actor_id("teacher2"), "name": "bad"}))
    check("teacher2 cannot update class", ok("other teacher class update", patch("classes", "teacher2", "id=eq." + ids["class"], {"name": "hijack"})) == [])
    deny("raw member inserts cannot bypass seats", insert("class_members", "student", {"class_id": ids["class"], "student_id": actor_id("student")}))
    deny("anon cannot join class", rpc("join_class_by_code", "anon", {"p_code": ids["class_code"]}))
    deny("teacher cannot join as student", rpc("join_class_by_code", "teacher2", {"p_code": ids["class_code"]}))
    barrier = threading.Barrier(2)
    def race(actor):
        barrier.wait()
        return actor, rpc("join_class_by_code", actor, {"p_code": ids["class_code"]})
    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
        raced = list(pool.map(race, ("student", "student2")))
    check("simultaneous joins cannot exceed the last seat", sorted(x[1][0] for x in raced) == [200, 400], raced)
    winner = next(x[0] for x in raced if x[1][0] == 200)
    loser = next(x[0] for x in raced if x[1][0] != 200)
    check("exactly one distinct seat after race", sql(f"select count(distinct m.student_id) from public.class_members m join public.classes c on c.id=m.class_id where c.teacher_id='{actor_id('teacher')}'") == "1")
    ok("existing student can join second class at cap", rpc("join_class_by_code", winner, {"p_code": ids["class2_code"]}))
    ok("same class join is idempotent", rpc("join_class_by_code", winner, {"p_code": ids["class_code"]}))
    ok("enrolled student can read class", call("GET", "/rest/v1/classes?id=eq." + ids["class"], winner))
    ok("members query has no RLS recursion", call("GET", "/rest/v1/class_members?class_id=eq." + ids["class"], winner))
    check("unrelated teacher cannot read roster", ok("teacher2 roster read", call("GET", "/rest/v1/class_members?class_id=eq." + ids["class"], "teacher2")) == [])
    ok("admin increases seats", patch("subscriptions", "admin", "teacher_id=eq." + actor_id("teacher"), {"max_students": 3}))
    ok("loser joins after capacity increase", rpc("join_class_by_code", loser, {"p_code": ids["class_code"]}))
    ok("admin expires subscription", patch("subscriptions", "admin", "teacher_id=eq." + actor_id("teacher"), {"expires_at": "2000-01-01T00:00:00Z"}))
    deny("expired subscription blocks join", rpc("join_class_by_code", "student3", {"p_code": ids["class_code"]}))
    ok("admin reactivates subscription", patch("subscriptions", "admin", "teacher_id=eq." + actor_id("teacher"), {"expires_at": "2099-01-01T00:00:00Z"}))

    assignment = ok("teacher creates assignment", insert("assignments", "teacher", {"class_id": ids["class"], "title": "Access fixture", "question_ids": [ids["q"], ids["q2"]]}))[0]
    ids["assignment"] = assignment["id"]
    deny("teacher cannot assign another teacher class", insert("assignments", "teacher2", {"class_id": ids["class"], "title": "bad", "question_ids": [ids["q"]]}))
    ok("enrolled student reads assignment", call("GET", "/rest/v1/assignments?id=eq." + ids["assignment"], winner))
    check("unrelated teacher cannot read assignment", ok("teacher2 assignment read", call("GET", "/rest/v1/assignments?id=eq." + ids["assignment"], "teacher2")) == [])
    deny("nonmember cannot answer assignment", insert("user_answers", "student3", {"question_id": ids["q"], "assignment_id": ids["assignment"], "selected_option": "A"}))
    deny("cannot impersonate answer owner", insert("user_answers", loser, {"user_id": actor_id(winner), "question_id": ids["q"], "selected_option": "A"}))
    deny("teacher cannot submit student answers", insert("user_answers", "teacher", {"question_id": ids["q"], "selected_option": "A"}))
    answer = ok("student submits wrong answer with forged correctness", insert("user_answers", winner, {"question_id": ids["q"], "selected_option": "B", "is_correct": True}))[0]
    check("database overwrites forged is_correct", answer["is_correct"] is False)
    mistake = ok("wrong answer auto creates mistake", call("GET", f"/rest/v1/mistake_bank?question_id=eq.{ids['q']}", winner))
    check("mistake starts unmastered with one miss", len(mistake) == 1 and mistake[0]["times_missed"] == 1 and not mistake[0]["is_mastered"])
    ok("student marks mistake mastered", patch("mistake_bank", winner, "id=eq." + mistake[0]["id"], {"is_mastered": True}))
    ok("second wrong answer", insert("user_answers", winner, {"question_id": ids["q"], "selected_option": "C", "is_correct": True}))
    mistake = ok("mistake updated on retry", call("GET", f"/rest/v1/mistake_bank?question_id=eq.{ids['q']}", winner))[0]
    check("repeat miss increments count and clears mastery", mistake["times_missed"] == 2 and not mistake["is_mastered"])
    deny("student cannot forge miss count", patch("mistake_bank", winner, "id=eq." + mistake["id"], {"times_missed": 999}))
    ok("correct answer awarded XP", insert("user_answers", winner, {"question_id": ids["q"], "selected_option": "A", "is_correct": False}))
    ok("correct answer retry", insert("user_answers", winner, {"question_id": ids["q"], "selected_option": "A"}))
    check("XP awarded once and streak is Tashkent day", sql(f"select xp=10 and streak_days=1 and last_active_date=(now() at time zone 'Asia/Tashkent')::date from public.profiles where id='{actor_id(winner)}'") == "t")
    check("another student cannot read answers", ok("other student answers read", call("GET", "/rest/v1/user_answers?user_id=eq." + actor_id(winner), loser)) == [])
    check("teacher reads enrolled student answers", len(ok("teacher answers read", call("GET", "/rest/v1/user_answers?user_id=eq." + actor_id(winner), "teacher"))) == 4)
    check("another teacher cannot read answers", ok("other teacher answers read", call("GET", "/rest/v1/user_answers?user_id=eq." + actor_id(winner), "teacher2")) == [])
    deny("answer correctness cannot be edited", patch("user_answers", winner, "id=eq." + answer["id"], {"is_correct": True}))
    for q, selected in (("q", "A"), ("q2", "B")):
        ok("answer assignment " + q, insert("user_answers", winner, {"question_id": ids[q], "assignment_id": ids["assignment"], "selected_option": selected, "time_spent_sec": 12}))
    submission = ok("database scores assignment", rpc("submit_assignment", winner, {"p_assignment_id": ids["assignment"]}))
    check("assignment score uses authoritative answers", submission["score_percent"] == 50 and submission["correct_count"] == 1 and submission["total_count"] == 2 and submission["total_time_sec"] == 24)
    deny("completed answers cannot be resubmitted", insert("user_answers", winner, {"question_id": ids["q"], "assignment_id": ids["assignment"], "selected_option": "A"}))
    deny("student cannot forge submission score", insert("assignment_submissions", winner, {"assignment_id": ids["assignment"], "student_id": actor_id(winner), "status": "completed", "score_percent": 100}))
    check("teacher reads own assignment results", len(ok("teacher submissions", call("GET", "/rest/v1/assignment_submissions?assignment_id=eq." + ids["assignment"], "teacher"))) == 1)
    check("other teacher cannot read assignment results", ok("other teacher submissions", call("GET", "/rest/v1/assignment_submissions?assignment_id=eq." + ids["assignment"], "teacher2")) == [])
    ok("admin creates adaptive mock", insert("mock_exams", "admin", {"id": ids["exam"], "title": "Fixture adaptive mock", "rw_m1_ids": [ids["q"]], "rw_m2_easy_ids": [ids["q3"]], "rw_m2_hard_ids": [ids["q4"]], "math_m1_ids": [ids["q2"]], "math_m2_easy_ids": [ids["q5"]], "math_m2_hard_ids": [ids["q6"]]}))
    deny("anon cannot read mock catalog", rows("mock_exams", "anon"))
    mock = ok("student starts adaptive mock", insert("mock_attempts", winner, {"mock_exam_id": ids["exam"]}))[0]
    deny("student cannot create scored mock attempt", insert("mock_attempts", winner, {"mock_exam_id": ids["exam"], "total_score": 1600}))
    deny("other student cannot advance attempt", rpc("advance_mock_module", loser, {"p_attempt_id": mock["id"]}))
    deny("cannot skip incomplete timed module", rpc("advance_mock_module", winner, {"p_attempt_id": mock["id"]}))
    deny("cannot answer wrong-route question", insert("user_answers", winner, {"question_id": ids["q3"], "mock_attempt_id": mock["id"], "selected_option": "A"}))
    ok("save mock UI-only progress", rpc("save_mock_progress", winner, {"p_attempt_id": mock["id"], "p_progress": {"currentIndex": 0, "score": 1600}}))
    deny("another student cannot save progress", rpc("save_mock_progress", loser, {"p_attempt_id": mock["id"], "p_progress": {}}))
    for q in ("q", "q4", "q2", "q6"):
        ok("answer mock " + q, insert("user_answers", winner, {"question_id": ids[q], "mock_attempt_id": mock["id"], "selected_option": "A"}))
        mock = ok("advance mock after " + q, rpc("advance_mock_module", winner, {"p_attempt_id": mock["id"]}))
    check("adaptive routes and 1600 scoring are authoritative", mock["status"] == "completed" and mock["rw_route"] == "hard" and mock["math_route"] == "hard" and mock["total_score"] == 1600)
    check("another student cannot read mock attempts", ok("student attempt privacy", call("GET", "/rest/v1/mock_attempts?id=eq." + mock["id"], loser)) == [])
    check("teacher can read enrolled mock attempt", len(ok("teacher mock read", call("GET", "/rest/v1/mock_attempts?id=eq." + mock["id"], "teacher"))) == 1)
    check("unrelated teacher cannot read mock attempt", ok("teacher2 mock read", call("GET", "/rest/v1/mock_attempts?id=eq." + mock["id"], "teacher2")) == [])
    for table, data in (
        ("saved_words", {"word": "lucid_" + run, "definition": "clear"}),
        ("lesson_progress", {"lesson_id": ids["lesson"]}),
        ("article_annotations", {"article_id": ids["article"], "selected_text": "Original", "start_offset": 0, "end_offset": 8}),
    ):
        row = ok("student owns " + table, insert(table, winner, data))[0]
        check("other student cannot read " + table, ok("isolation read " + table, call("GET", f"/rest/v1/{table}?id=eq.{row['id']}", loser)) == [])
        check("teacher cannot read private " + table, ok("teacher privacy " + table, call("GET", f"/rest/v1/{table}?id=eq.{row['id']}", "teacher")) == [])
        deny("cannot forge owner in " + table, insert(table, loser, {"user_id": actor_id(winner), **data}))

    group = ok("student sends group message", insert("class_messages", winner, {"class_id": ids["class"], "content": "group"}))[0]
    dm = ok("teacher sends direct message", insert("class_messages", "teacher", {"class_id": ids["class"], "recipient_id": actor_id(winner), "content": "private"}))[0]
    for who in (winner, "teacher"):
        check(who + " reads own DM", len(ok("DM participant read", call("GET", "/rest/v1/class_messages?id=eq." + dm["id"], who))) == 1)
    for who in (loser, "teacher2", "admin", "anon"):
        response = call("GET", "/rest/v1/class_messages?id=eq." + dm["id"], who)
        check(who + " cannot read someone else's DM", (response[0] == 200 and response[1] == []) or response[0] in (401,403), response)
    check("classmate can read group message", len(ok("group message read", call("GET", "/rest/v1/class_messages?id=eq." + group["id"], loser))) == 1)
    deny("outsider cannot send class message", insert("class_messages", "student3", {"class_id": ids["class"], "content": "bad"}))
    deny("cannot forge chat sender", insert("class_messages", loser, {"class_id": ids["class"], "sender_id": actor_id(winner), "content": "bad"}))
    deny("student-to-student DMs disallowed", insert("class_messages", loser, {"class_id": ids["class"], "recipient_id": actor_id(winner), "content": "bad"}))

    png = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aVJ8AAAAASUVORK5CYII=")
    avatar = actor_id(winner) + "/" + run + ".png"
    ok("owner uploads avatar", call("POST", "/storage/v1/object/avatars/" + avatar, winner, raw=png, headers={"Content-Type": "image/png"}))
    deny("other user cannot overwrite avatar", call("PUT", "/storage/v1/object/avatars/" + avatar, loser, raw=png, headers={"Content-Type": "image/png"}))
    ok("avatar is public", call("GET", "/storage/v1/object/public/avatars/" + avatar))
    paths = []
    for audience in ("group", actor_id(winner)):
        path = f"{ids['class']}/{actor_id('teacher')}/{audience}/{run}.png"
        paths.append(path)
        ok("teacher uploads chat image " + audience, call("POST", "/storage/v1/object/chat-media/" + path, "teacher", raw=png, headers={"Content-Type": "image/png"}))
        ok("recipient can read chat image", call("GET", "/storage/v1/object/authenticated/chat-media/" + path, winner))
        deny("nonmember cannot read chat image", call("GET", "/storage/v1/object/authenticated/chat-media/" + path, "teacher2"))
        deny("anon cannot read chat image", call("GET", "/storage/v1/object/authenticated/chat-media/" + path))
    deny("classmate cannot read DM image", call("GET", "/storage/v1/object/authenticated/chat-media/" + paths[1], loser))
    ok("classmate reads group image", call("GET", "/storage/v1/object/authenticated/chat-media/" + paths[0], loser))
    deny("cannot forge chat image sender", call("POST", "/storage/v1/object/chat-media/" + paths[0].replace(run, "forged_" + run), loser, raw=png, headers={"Content-Type": "image/png"}))
    # Storage object metadata must be deleted before Auth fixture cleanup.
    ok("delete fixture avatar", call("DELETE", "/storage/v1/object/avatars", winner, {"prefixes": [avatar]}))
    ok("delete fixture chat images", call("DELETE", "/storage/v1/object/chat-media", "teacher", {"prefixes": paths}))

    session = ok("host creates live battle", insert("live_sessions", "teacher", {"class_id": ids["class"], "question_ids": [ids["q"]], "seconds_per_question": 30}))[0]
    ids["session"] = session["id"]
    deny("outsider cannot join private battle", rpc("join_live_by_pin", "student3", {"p_pin": session["pin_code"], "p_nickname": "outside"}))
    for who in (winner, loser):
        ok("enrolled player joins live", rpc("join_live_by_pin", who, {"p_pin": session["pin_code"], "p_nickname": who}))
    deny("cannot submit live answer in lobby", rpc("submit_live_answer", winner, {"p_session_id": session["id"], "p_selected_option": "A"}))
    started = sql("select clock_timestamp()")
    ok("host starts question", patch("live_sessions", "teacher", "id=eq." + session["id"], {"status": "question", "question_started_at": started}))
    locked = ok("student locks live answer", rpc("submit_live_answer", winner, {"p_session_id": session["id"], "p_selected_option": "A"}))
    check("live submit does not disclose correctness", locked == {"locked": True, "question_index": 0})
    deny("duplicate live answer blocked", rpc("submit_live_answer", winner, {"p_session_id": session["id"], "p_selected_option": "B"}))
    deny("student cannot read live answers", rows("live_participants", loser, "last_answer_option,last_answer_correct"))
    deny("score delta cannot leak unrevealed correctness", rows("live_participants", loser, "score,streak"))
    deny("results hidden before reveal", rpc("live_results", loser, {"p_session_id": session["id"]}))
    deny("student cannot forge live score", insert("live_participants", loser, {"session_id": session["id"], "nickname": "cheat", "score": 999999}))
    check("student cannot advance battle", ok("student live update", patch("live_sessions", loser, "id=eq." + session["id"], {"status": "reveal"})) == [])
    ok("host reveals answers", patch("live_sessions", "teacher", "id=eq." + session["id"], {"status": "reveal"}))
    result = ok("revealed results available to participants", rpc("live_results", loser, {"p_session_id": session["id"]}))
    check("live scoring/distribution is authoritative", result["correct_option"] == "A" and result["distribution"]["A"] == 1 and 1000 <= result["top5"][0]["score"] <= 1500)
    deny("nonparticipant cannot read live results", rpc("live_results", "teacher2", {"p_session_id": session["id"]}))
    # Realtime authorization checked through the actual realtime.messages policies.
    # The companion WebSocket test uses the same disposable Auth sessions.
    realtime_fixture = {"url": URL, "anon": ANON, "users": users, "class": ids["class"], "pin": session["pin_code"], "winner": winner, "loser": loser}
    fixture_path = Path("/tmp/sat-realtime-" + run + ".json")
    fixture_path.write_text(json.dumps(realtime_fixture))
    os.chmod(fixture_path, 0o600)
    try:
        subprocess.run(["node", "supabase/tests/realtime_test.mjs", str(fixture_path)], check=True)
    finally:
        fixture_path.unlink(missing_ok=True)
    check("Realtime private channel authorization tests passed", True)
    # Anonymous Auth is a guest session, not a signed-up account.
    guest = ok("guest starts anonymous Auth", call("POST", "/auth/v1/signup", "anon", {"data": {"full_name": "Guest"}}))
    users["guest"] = {"id": guest["user"]["id"], "token": guest["access_token"]}
    created.append(guest["user"]["id"])
    public_session = ok("teacher creates public battle", insert("live_sessions", "teacher", {"question_ids": [ids["q"]]}))[0]
    ok("guest joins battle without signup", rpc("join_live_by_pin", "guest", {"p_pin": public_session["pin_code"], "p_nickname": "Guest " + run}))

    # All tables are protected, including the two additional persistence tables.
    check("RLS enabled on every application table", sql("select count(*)=20 and bool_and(relrowsecurity) from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relkind='r'") == "t")
    check("all security definer functions pin search_path", sql("select bool_and(coalesce(array_to_string(proconfig,',') like '%search_path=%',false)) from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname in('public','private') and prosecdef") == "t")
    print(f"PASS: {checks} authorization and integrity checks", flush=True)

try:
    main()
finally:
    # Delete test content before profiles; FK cascades handle all user-owned rows.
    sql(f"delete from public.mock_exams where id='{ids['exam']}'")
    for table, key in (("questions", "q"), ("questions", "q2"), ("questions", "q3"), ("questions", "q4"), ("questions", "q5"), ("questions", "q6"), ("lessons", "lesson"), ("articles", "article")):
        sql(f"delete from public.{table} where id='{ids[key]}'")
    for uid in created:
        call("DELETE", "/auth/v1/admin/users/" + uid, "service")
