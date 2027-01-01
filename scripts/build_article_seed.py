"""build_article_seed.py FILE.md [...] : checks the articles and writes supabase/seeds/articles_sat.sql (safe to run again)."""
import re,sys
CATS={"Strategy","Reading & Writing","Math & Desmos","Study Plans"}
PAGES={"/practice","/lessons","/mock-tests","/cheat-sheets","/calculator","/mistake-bank","/saved-words","/study-plan"}
rows=[]
for path in sys.argv[1:]:
    text=open(path,encoding="utf-8-sig").read().replace("\r\n","\n")
    for part in re.split(r"(?m)^=== ",text)[1:]:
        head,body=part.split("\n",1);slug,cat,level,title,summary=[x.strip() for x in head.split("|",4)];body=body.strip()
        # Answer options become a list, so that each one stands on its own line.
        body=re.sub(r"(?m)^(?:\*\*)?([A-D])\)(?:\*\*)?\s+(.+)$",r"- **\1)** \2",body)
        words=len(re.findall(r"[A-Za-z0-9$][^\s|]*",body));bad=[]
        if words<900:bad.append(f"{words} words")
        if cat not in CATS or level not in {"easy","medium","hard"} or not re.fullmatch(r"[a-z0-9-]+",slug):bad.append("heading line")
        if body.count("\n## ")<3 or "## Put it to work" not in body:bad.append("sections")
        if "| :---" not in body and "|---" not in body and "| ---" not in body:bad.append("table")
        if not re.search(r"(?m)^> \*\*",body):bad.append("callout")
        if wrong:=set(re.findall(r"\]\(([^)]*)\)",body))-PAGES:bad.append(f"links {wrong}")
        if w:=re.search(r"(?i)\b(in essence|game-changer|unlock\w*|important to note|uzbek|ielts|dovon)\b",body+title+summary):bad.append(w[0])
        if len(re.findall(r"(?<!\\)\$",re.sub(r"`[^`]*`","",body)))%2:bad.append("odd number of $")
        print(f"{slug}: {words} words",bad or "ok");assert not bad
        rows.append((re.sub(r"[^a-z0-9]+","-",title.lower().replace("'","")).strip("-"),cat,level,title,summary,body,max(4,round(words/200))))
assert len({r[0] for r in rows})==len(rows) and "$article$" not in str(rows)
q=lambda t:"'"+t.replace("'","''")+"'"
sql="-- Original strategy articles. Needs 039_article_library.sql. Running it again updates the texts in place.\nINSERT INTO public.articles (category, difficulty, title, summary, content_markdown, reading_time_min, created_at) VALUES\n"
sql+=",\n".join(f"({q(c)}, {q(d)}, {q(t)}, {q(m)}, $article${b}$article$, {n}, timestamptz '2027-01-01 00:00+00' + interval '{i} minutes')" for i,(s,c,d,t,m,b,n) in enumerate(rows,1))
sql+="\nON CONFLICT (slug) DO UPDATE SET category = EXCLUDED.category, difficulty = EXCLUDED.difficulty, title = EXCLUDED.title,\n  summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown, reading_time_min = EXCLUDED.reading_time_min;\n"
open("supabase/seeds/articles_sat.sql","w",encoding="utf-8",newline="\n").write(sql);print(len(rows),"articles")
