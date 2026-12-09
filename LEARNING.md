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

# Day 3 (2026-12-08)

## Learned

- `setTimeout(fn, ms)`: the first argument is a function (often an arrow function), the second is the delay. It returns a timer id, not a promise, so it doesn't work with `await`.
- `setTimeout` means "as soon as you are free": all the other code runs first, then the timers. So `A`, `D`, `C`, `B`: A and D don't wait, C runs after them, and B waits the longest.
- `sleep` returns a new promise; `resolve` is called by `setTimeout`. `setTimeout` can run things later, but we can't wait for it. Without promises we would need nested setTimeouts, which make code complex.
- An async function runs until its first `await`. If nobody awaits it, the next line runs and the rest resumes later: without `await`, the countdown printed 5, Play!, 4, 3, 2, 1.
- `Number("abc")` is `NaN`, and `NaN * 2` is still `NaN`. Input must be checked, not just converted.

## Mistakes I made

- `||` instead of `&&` in the toss check: "not h OR not t" is always true, so every answer was rejected.
- Declared `call` inside the loop, so it disappeared after `break`. Variables needed after a loop go above it with `let`.
- `import askPick from` instead of `import { askPick } from`. Without `{ }` it asks for a default export.
- Closed `rl` right after the toss, before the match used it.
- Wrapped `askPick` in another `while(true)`, but it already loops until the input is valid.

## Question

- How did people write asynchronous code before `async`/`await` existed (callbacks, then `.then()` chains), and what problems did each one have?

# Day 4 (2026-12-09)

## Learned

- `package.json` lists what the project needs and its scripts; `package-lock.json` pins the exact version of every package so everyone installs identical copies; `node_modules/` holds the installed packages and never gets committed. Anyone who clones the repo runs `npm install` to rebuild it.
- Every `package.json` is its own world: its own packages, scripts and `node_modules`. Installing a package never adds a script.
- A test calls a function with a known input and checks the result with `expect`. Vitest only finds files named `*.test.js`. A test with no `expect` always passes, so break the code once to prove the test can fail.
- `toBe` checks it's the same value or the same object; `toEqual` checks the contents. Two `{ runs: 0 }` are different objects, so `toBe` fails on them.
- Reading a failure: "expected -1 to be 5" means the code returned -1 and the test wanted 5. It points at the test line, not at the bug.
- A good test changes only one thing between the "before" and "after" state, so you know what caused the result.
- `test.each` runs one test body over a table of cases, so ten similar tests fit in a few lines.
- `Promise.race([a, b])` gives the first promise to settle, but it doesn't stop the loser.
- `AbortSignal.timeout(ms)` cancels a question for real. The error's `name` is `"AbortError"`, and its countdown starts when the signal is created, so make a new one for every question.
- With tests in place, I can refactor and know in a second whether I broke anything.
- `git pull` updates the branch I'm on from its own GitHub copy; `git pull origin <branch>` brings in another branch. Pull before starting work, not right before pushing.
- Uncommitted changes don't belong to any branch: they follow me when I switch. A merge conflict only happens when both branches commit different changes to the same lines.
- Prettier writes LF line endings and Windows uses CRLF, so files can show as modified with no visible change.

## Mistakes I made

- Template strings with quotes instead of backticks, again. `"${choice}"` prints `${choice}`. BACKTICKS.
- `typeof x` compared to `Boolean`. `typeof` returns the string `"boolean"`.
- A counts array with 6 slots for picks 1–6. Slot 6 didn't exist, so `undefined++` gave `NaN`. Indexes 1–6 need 7 slots.
- Passed `newInnings()` into playBall instead of `start`, so the "doesn't change the state" test could never fail.
- `Promise.race([a], [b])`: two arrays, so only the first counted. No error, just the wrong answer.
- `err === "AbortError"` instead of `err.name === "AbortError"`, so every timeout crashed the game.
- `150000` instead of `15000` (150 s, not 15), and forgot `return choice`, so the auto-pick never reached the game.
- Ran Prettier over everything, including `LICENSE.md` and the Learning repo's markdown.
- Committed in the Learning repo while it was behind GitHub.

## Question

- `askPick` waits for the keyboard. How do you write a unit test for code that needs a person to type something?
