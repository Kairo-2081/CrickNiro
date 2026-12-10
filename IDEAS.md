# Ideas

Things found while building or playtesting that aren't in the current day's plan. Each one says what was seen and when it should be handled.

## Gameplay

### Always picking 6 beats the random AI

**Found:** 9 December 2026, while playtesting the terminal game. A match where I picked 5 or 6 on every ball scored 66/0 off 12 balls and won by 64 runs.

**Why:** the computer picks 1 to 6 at random, so the chance of getting out is 1 in 6 whatever I pick. Picking 6 every ball averages 5 runs per ball with no extra risk, so there's no reason to pick anything else.

**Plan:** Day 10's AI must punish it. The Medium AI should bowl the batter's most frequent pick, and the Hard AI should learn what the batter picks after each number.

### The computer has no chasing sense

**Found:** 9 December 2026, while playtesting. When the computer bats second, it picks completely at random and ignores the target.

**Why it matters:** the situation should change its picks, but right now it doesn't:

- Needing 6 off the last ball, it can still pick 1, which can never win.
- Needing 2 to win, a 1 doesn't finish the match, but any pick from 2 to 6 does.
- Needing a lot off few balls, it should go for big numbers; with plenty of balls left, it can afford smaller ones.

**Plan:** Day 10's AI should look at runs needed and balls left. At minimum, it should never pick a number that can't win on the final ball, and it should prefer picks that at least reach the runs still needed.

### Exact-match outs make 5 and 6 the riskiest picks

**Found:** 11 December 2026, while deciding the gesture rules in `DESIGN.md`.

**Why:** a batter is out only when the number and the finger variation both match. 5 and 6 have one gesture each, so the bowler only has to guess the number; 1 to 4 have many variations, so an exact guess is much harder. A smart batter will mostly play 1 to 4 and hit 5 or 6 only when the chase needs it.

**Plan:** when the rules learn about variations, the computer player has to weigh this too, both as batter and as bowler. Check it in playtests: if nobody ever picks 5 or 6, the balance needs work.

## Online play

### The server must reject impossible scores

**Found:** 9 December 2026, while writing tests for `isInningsOver`. It happily answers for states that can never happen in a real match:

- `{ runs: 80, wickets: 0, balls: 12 }`: the most you can score off 12 balls is 72.
- `{ runs: 3, wickets: 1, balls: 1 }`: a ball that takes a wicket scores no runs.
- `{ runs: 5, wickets: 0, balls: 0 }`: you can't have runs before the first ball.

**Why it's fine today:** every state is built by `newInnings()` and `playBall()`, and neither can produce these. `isInningsOver` only answers "is it over?"; checking whether a state is possible isn't its job. Validate at the edges, trust the inside.

**Why it matters later:** once matches are played online, scores arrive over the network, and a cheater can send any numbers they like.

**Plan:** when the server is built, it must not trust scores from the client. Either it replays every ball itself with `playBall`, or at minimum it rejects any state where runs exceed 6 × balls, a wicket ball scores runs, or balls exceed `BALLS_PER_INNINGS`.
