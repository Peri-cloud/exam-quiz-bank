# Maths Toolkit

Open it from the home screen card, or from the Maths topic list ("Maths Toolkit" entry). Works offline.

| Section | What it contains |
|---|---|
| Number Memory | Tables 1-30, squares 1-100, cubes 1-30, square/cube roots, powers (2,3,4,5,6,7,9,10,11,12,15,25), factorials 0-15, primes to 200, divisibility 2-13, last-digit cycles, identities. "Hide answers" and tap-to-reveal. |
| Percentage & Fraction Library | 147 fractions (denominators 2-20 and 25) with percent, decimal with recurring block, method, memory shortcut and worked example. 5 percentage lessons. |
| Calculation Shortcuts | 26 lessons: multiplication (near base, x5 x9 x11 x15 x25 x50 x75 x99 x125, squares ending 5, difference of squares, same tens/units sum 10, doubling-halving), division, addition, subtraction, approximation, simplification. |
| Vedic Mathematics | 9 lessons: Nikhilam, working base, Urdhva Tiryagbhyam (2 and 3 digit), Ekadhikena Purvena, Ekanyunena Purvena, Antyayor Dasake'pi, duplex squaring, all-from-9. Each lists conditions and limitations. |
| Formula Book | 110 formulas in 26 chapters with variables, conditions, standard and shortcut method, worked example, rearrangements and traps. Search by name or chapter. "Practise PYQs" opens the matching Maths tests. |
| Memorisation & Revision | Recall, Flashcards, Learn and Random revision. 5/10/20/50 questions; Basic to Advanced. |
| Speed Practice | Timed numeric drills (20 s Basic down to 6 s Advanced per question). |
| Review Notebook | Items you forget are saved automatically; you can star others. |
| Progress & backup | Accuracy, recall speed, calculation speed, frequently forgotten items, missed shortcuts, export/import/reset. |

## Files
- `toolkit/toolkit.js`, `toolkit.css`: interface (vanilla JS, loaded on first use)
- `toolkit/tk-math.js`: shortcut arithmetic (pure functions, tested in CI)
- `toolkit/tk-data.js`: all content as one script (works from file:// and offline); `toolkit/data/*.json` are the same content as separate JSON files
- `tools/tk_formulas.py`, `tools/tk_lessons.py`, `tools/build_toolkit.py`: the source of the content and the generator/validator. Edit these, then run `python tools/build_toolkit.py`.

## Storage
Progress lives in localStorage under `qbtk_` keys (separate from the PYQ `sqx_` keys). The app's existing Export/Import in Settings includes both; the Toolkit also has its own backup.

## Difficulty
Basic = level 1 only; Easy = 1-2; Medium = 2-3; Hard = 3-4; Advanced = 4-5. Number items are levelled by size (e.g. squares: up to 12 = Basic). Formulas are levelled by their order inside the chapter.

## Not included (known limits)
English only (the rest of the app is bilingual). Formula examples are for study; always read the question's conditions.
