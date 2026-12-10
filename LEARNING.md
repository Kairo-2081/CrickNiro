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

# Day 5 (2026-12-10)

## Learned

- Node runs a `.ts` file by deleting the types and running what's left. It never checks them. `tsc` checks the types and runs nothing. A file full of type errors still runs, so the types only help if I run `npm run typecheck`.
- Types are lowercase: `number`, `string`, `boolean`. Capital `Number` is a wrapper object, and two wrapped 3s aren't equal.
- Always type parameters. tsc works out return types itself, but writing one makes it check I return what I promised.
- A `type` is the shape an object must have. tsc rejects a missing field (TS2741), a wrong type (TS2322), an extra field (TS2353) and a field the type doesn't have (TS2339). It stops at the first problem in an object, so test one mistake at a time.
- `lastBall?: Ball` means it may be missing. `state.lastBall.out` crashes when it is; `state.lastBall?.out` gives `undefined`. tsc won't accept the first one (TS18048).
- An async function hands back a promise straight away, so its return type is `Promise<number>`, not `number`. Forgetting `await` where a number is needed gives TS2322. Forgetting it on `sleep` gives no error at all, so I still have to run the code.
- `number | undefined` still has to be passed; `target?: number` is what makes a parameter optional.
- After `if (target === undefined) return`, tsc knows `target` is a number. That's narrowing.
- Anything can be thrown, so a caught error is `unknown`. Check `err instanceof Error` before reading `err.message`.
- Types check the kind of value, not its range. `2.5` is a number, so only `Number.isInteger` stops it being a pick.
- Import with the `.ts` ending, and import types with `import type`, because Node deletes the type and opens exactly the file named. tsc accepted `"./rules.js"` (it quietly checks `rules.ts`), but Node crashed with `MODULE_NOT_FOUND`.
- `node:readline` and `node:readline/promises` are different. Only the promises one works with `await rl.question(...)`.
- Reading an error: `why.ts(1,7)` is line 1, column 7. Read the sentence; the code is only for searching. No need to memorize codes.
- A TypeScript project needs `typescript`, `@types/node`, `typescript-eslint`, a filled-in `tsconfig.json` and a `typecheck` script. tsc searches upward for a tsconfig, so checking a single file inside the Learning folder needs `--ignoreConfig`.
- `git --no-pager diff` prints the whole diff. A `:` at the bottom means I'm inside the pager, and `q` gets out.

## Mistakes I made

- Wrote `Number` instead of `number` everywhere. tsc let it through; lint caught it.
- Typed new copies of my functions, but the "Try it" lines still called the old untyped ones, so nothing was tested.
- Put two mistakes in one test line, so tsc only showed the first one.
- Forgot `await` before `sleep` in the countdown: 3, 2, 1 printed at once, and tsc said nothing.
- `parsePick` without `Number.isInteger`, so `"2.5"` was a valid pick.
- Created an empty `tsconfig.json`, and forgot `import tseslint` in the ESLint config.
- Installed typescript-eslint but not `typescript` and `@types/node` (TS2688).
- `Add-Content` joined `.vscode/` onto the last line of `.gitignore`, giving `.env.vscode/`, so `.env` stopped being ignored. Use `Set-Content` with one value per line.
- Staged a rename, then committed other files. The rename went into that commit with the old JS inside, and the typed `rules.ts` was left out.
- Imported `Interface` from `node:readline` instead of `node:readline/promises` (6 errors from one line), and fixed it in `input.ts` but not `game.ts`.
- Left `.js` endings on the imports in `game.ts`. Typecheck passed and the game crashed.
- Ran `npm run typecheck` in the Learning folder, which has no such script.

## Questions I asked

- What do `node` and `tsc` each do with types? Node deletes them and runs; tsc checks them and runs nothing.
- Will `double("4")` run if it takes a number? Yes: Node prints 8. Only tsc reports TS2345.
- Why did `"seven" + 1` print `seven1`? `+` with a string joins text; `*` converts to numbers.
- What does `(1,7)` mean in an error? Line 1, column 7.
- Why import with `.ts`, and why `import type`? Node opens exactly the file named, and deletes type-only lines. A type imported without `type` is asked for at runtime and crashes.
- What does `(): Innings => ({ runs: 0 })` mean? `: Innings` after `()` is the return type. The round brackets stop `{` being read as a function body.
- Do I need to understand every tsconfig option? No. Copy a working one; know `strict`, `noEmit`, `allowImportingTsExtensions` and `verbatimModuleSyntax`, because their errors show up.
- Why wasn't `tsconfig.json` in the project root? It didn't exist until I created it.
- What does `...tseslint.configs.recommended` do? It's a list of 3 configs, spread in, after `js.configs.recommended` so it can switch off clashing JS rules.
- How do I add the `typecheck` and `start` scripts? `npm pkg set "scripts.typecheck=tsc"` and `npm pkg set "scripts.start=node game.ts"`.
- What are the `>>` prompts in PowerShell? PowerShell thinks the command isn't finished. Harmless.
- Why `Promise<number>` and not `number` on an async function? The caller gets the promise straight away; the type describes the box.
- What does "forgetting await silently gives a promise" mean? `bat` becomes `Promise { 3 }`, `bat === bowl` is always false, and `bat + 1` is `"[object Promise]1"`, with no error.
- Do I need to memorize the error codes? No. Learn the sentence patterns: "implicitly has an 'any' type", "is not assignable to", "is missing in type", "does not exist on type", "is possibly 'undefined'".
- How do `state.lastBall?.out` and `state.lastBall && state.lastBall.out` differ? Both are safe: `?.` gives `undefined`, and `&&` stops before reading `.out`.

## Question

- Node runs `.ts` files by deleting the types, but a browser can't. How will the React version of CrickNiro run TypeScript?
