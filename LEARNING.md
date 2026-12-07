# Day 1 (2026-12-06)

## Learned
- `${}` only works inside backticks; in single quotes it prints literally
- `Math.floor(Math.random() * 6) + 1` gives 1–6; floor must wrap the multiplication
- A `return` inside a loop exits the whole function on the first pass
- Variables without `const`/`let` silently become globals

## Confused
- Variables have no fixed type; a number can become a string

## Question
- If types aren't fixed, how do big projects avoid type bugs?

# Day 2 (2026-12-07)

## Learned
- A rule function must return a **new** object (`{ ...state, runs: state.runs + 4 }`), never change the old one. React only redraws the screen when it gets a new object, so changing the old one in place means the scoreboard never updates.
- Ternary operator: `condition ? valueIfTrue : valueIfFalse`, e.g. `bat === 1 ? "run" : "runs"`. Useful inside template strings.
- Plain JavaScript can't tell me what fields `state` has. `newInnings()` decides the shape and I have to keep to it. TypeScript (day 5) will enforce it.

## Mistakes I made
- Wrote `a.target + 1` instead of `a.runs + 1`. `a.target` doesn't exist, so it was `undefined`, and `undefined + 1` is `NaN`. No error, but the chase never stopped early. Reading a field that doesn't exist fails silently.
- Wrote `target != undefined`. It works, but always use `!==` and `===`.
- Split a template string across two lines. Backtick strings keep the line break and spaces, so the output got split too. Compute the value first, then print it on one line.

## Question
- How does the program know whether an input is a string or something else?