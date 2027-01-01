# Question Bank import inbox

Files placed here are never committed (see `.gitignore`); only this README is tracked.

## Adding questions

1. Put one or more files in this folder: `*.json` (an array), `*.jsonl` (one question per line)
   or `*.csv`.
2. Run `python scripts/import_question_bank.py --check` to validate without writing anything.
3. Run `python scripts/import_question_bank.py` (or name one file). Each file becomes
   `out/import_<file>.sql`.
4. Run that SQL file in the Supabase SQL editor. It needs migration 041.

The SQL skips anything already in the bank (same content fingerprint, or the same passage and
question), marks the new rows `source_pool = 'imported'`, files each one under its official
skill, and tops up the free preview set.

## Fields

| Field | Required | Notes |
| --- | --- | --- |
| `section` | yes | `reading_writing` or `math` |
| `domain` | yes | One of the 8 official domains |
| `skill` | yes | Official skill name; close variants are normalized by the database |
| `difficulty` | yes | `easy`, `medium` or `hard` (Elite comes from the Max Elite mocks) |
| `question_format` | no | `mcq` (default) or `spr` for a math grid-in |
| `passage` | no | Passage or table, or `null` |
| `question_text` | yes | The question stem; math in LaTeX between `$` signs |
| `options` | mcq | Object with four different, non-empty keys `A`–`D` |
| `correct_option` | mcq | `A`, `B`, `C` or `D` |
| `accepted_answers` | spr | Array of numbers or fractions, e.g. `["3/4", ".75", "0.75"]` |
| `explanation` | yes | At least 40 characters: why the answer is right and the others fail |

CSV files use the same column names, with `option_a` … `option_d` for the options and
`accepted_answers` separated by `|`.

## Filling thin skills

`scripts/fill_question_bank_skills.py` writes and verifies new questions for skills that have
fewer than 20 questions outside every mock. The writer and the checker are different models, and
only drafts the checker solves to the same answer are kept. Verified files land in `fill/`; import
them with `python scripts/import_question_bank.py fill/<skill>.json`.
