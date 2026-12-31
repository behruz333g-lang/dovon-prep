#!/usr/bin/env python3
"""Write the remaining full 98-question SAT mocks (#5-#50) with Gemini. Standard library only.

  python scripts/generate_full_sat_mocks.py --resume         # continue where the last run stopped
  python scripts/generate_full_sat_mocks.py --validate-only  # check finished mocks, no network

Order: #5-#12 first, because the bank already gives their Reading and Writing and only 66 Math
questions are missing; then Elite #36-#50, Hard #21-#35 and Standard #13-#20. Every answer is
cached, so nothing is lost when the daily quota runs out. A mock is written, and published when
SUPABASE_SERVICE_ROLE_KEY is set, only when all its questions pass every check; the database
checks the 54 + 44 count again before it accepts is_published = true.
"""
import argparse
import sys

from generate_100_mocks import main as generate

ORDER = ((5, 12), (36, 50), (21, 35), (13, 20))


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--resume", action="store_true", help="the default: finished work is never repeated")
    ap.add_argument("--validate-only", action="store_true")
    a = ap.parse_args()
    extra = ["--validate-only"] if a.validate_only else []
    unfinished = 0
    for first, last in ORDER:
        unfinished += generate(["--exam", "sat", "--from", str(first), "--to", str(last), *extra])
    if unfinished:
        print("\nResume: python scripts/generate_full_sat_mocks.py --resume")
    return 1 if unfinished else 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
