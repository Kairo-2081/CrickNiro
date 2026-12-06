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