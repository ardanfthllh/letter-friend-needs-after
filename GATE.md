# Gate notes

Competition gate (from the kit): `/output/entry.txt` must be UTF-8 text
of 1 to 700 characters, not only whitespace.

Verified locally (Node v24.22.1, `OUTPUT_DIR=/tmp/letter-test node main.ts`):

- Output: `/tmp/letter-test/entry.txt`
- Characters (Unicode code points): **695** — inside the 1–700 cap
- Bytes (UTF-8): 699
- Non-whitespace content: yes
- Result: gate **passes**

Notes on the gate:

- The program counts characters with `[...text].length`, i.e. one count
  per Unicode code point, so the em dash in the letter counts as one
  character, matching how the gate measures it.
- `main.ts` validates the letter before writing anything: an empty or
  over-cap letter throws instead of producing an invalid entry.
- The program never removes `/output` — it only creates it recursively
  (`mkdirSync(..., { recursive: true })`) and overwrites `entry.txt`
  inside it, because the grader mounts that folder.
