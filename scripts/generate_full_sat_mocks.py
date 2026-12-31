#!/usr/bin/env python3
"""Write the remaining full 98-question SAT mocks (#13-#50) with Gemini. Standard library only.

  python scripts/generate_full_sat_mocks.py --resume         # continue where the last run stopped
  python scripts/generate_full_sat_mocks.py --validate-only  # check finished mocks, no network

Order: Standard #13-#20, Hard #21-#35, Elite #36-#50. Every answer is
cached, so nothing is lost when the daily quota runs out. A mock is written, and published when
SUPABASE_SERVICE_ROLE_KEY is set, only when all its questions pass every check; the database
checks the 54 + 44 count again before it accepts is_published = true.
"""
import argparse
import sys

from generate_100_mocks import main as generate

ORDER = ((13, 20), (21, 35), (36, 50))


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
