# Adding questions

1. Make a file `new.json` (list of objects) or `new.csv` with these columns:
   `exam, year, category, test, question, a, b, c, d, answer, solution, hindi, tag`
   - `category`: Maths, Reasoning, English, Static GK, History, Economics, Polity, Geography, Science & Tech, Environment, Current Affairs or Computer
   - `answer`: A-D (or 1-4). `solution`, `hindi`, `tag` are optional.
2. Preview: `python tools/add_pack.py new.json --dry-run`
3. Add: `python tools/add_pack.py new.json`
   It validates every row, skips duplicates, appends to `data/<EXAM>-<YEAR>.js`, updates `data/manifest.js` and the offline cache list.
4. `git add . && git commit -m "Add questions" && git push` (CI re-checks every question).

Rules that keep users' progress safe:
- Tests are only ever added or appended to, never renamed, reordered or deleted. A test's permanent ID comes from exam + year + exact name.
- Adding rows to an existing test continues its numbering. Never edit old rows' positions.
- Do not edit `data/manifest.js` by hand, and never change `lo` in it.
