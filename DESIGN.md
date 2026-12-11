# CrickNiro design

The decisions that shape the game: its rules, its look, what ships at launch and what waits. When this file and any other plan disagree, this file wins. Change it in the same pull request as the code that changes a rule.

## The game

CrickNiro brings back the hand-cricket game played on school benches and rooftops, for players in Bangladesh, mostly school and university students on Android phones over 4G. It should feel like the game they remember: the toss, the hands, the "same, you're out!" moment and the chase.

Three goals decide every trade-off:

1. **Nostalgic:** the real playground rules and gestures, nothing generic.
2. **Fast:** playable in seconds from a shared link on a budget phone.
3. **Attractive:** colourful, polished and well animated.

## Rules

### A ball

1. The batter and the bowler each pick a hand gesture in secret.
2. Both hands are revealed at the same time.
3. **Out** only when the two gestures match exactly: the same number **and** the same finger variation.
4. Otherwise the batter scores the number of their gesture, 1 to 6. The same number shown with a different variation is **not** out, and scores runs.
5. An innings ends when its balls run out, its wickets are all lost, or, in the second innings, the target is reached.

### Gestures

| Number | Gestures                             |
| ------ | ------------------------------------ |
| 1      | Many variations (list to come)       |
| 2      | Many variations (list to come)       |
| 3      | Many variations (list to come)       |
| 4      | Many variations (list to come)       |
| 5      | One gesture, no variations (to come) |
| 6      | One gesture, no variations (to come) |

Each variation gets a short name and a one-line description of the fingers. Every variation must be easy to tell apart at thumbnail size on a phone: the out rule depends on players seeing exactly which hand was shown.

**Balance:** with exact-match outs, 5 and 6 are the riskiest numbers to bat, because the bowler only has to guess the number. Numbers with many variations are safer. The computer player has to understand this too (see `IDEAS.md`).

### Timer

- 15 seconds to choose each ball.
- A choice can be changed (undo / redo) until it is locked in or the time runs out.
- If time runs out, a random gesture is picked automatically.

### Toss

A coin toss: the winner chooses to bat or bowl. An odd/even finger toss can come later.

### Match settings

Overs and wickets are settings: from a quick 2 overs, 1 wicket, up to longer formats after launch.

## Look and feel

- **Colourful and attractive.** Bright, warm colours rooted in the schoolyard (chalk, a red cricket ball, the green of a ground), not neon, glossy or casino-like. The muted parchment "Cream & Grain" style from the first blueprint is **not** used.
- **Well animated.** The reveal is the key moment: both fists pump three times ("Crick, Ni, Ro!"), then open together. A small impact on a 4, a 6 or an OUT.
- **Smooth on cheap phones.** Animations move only position, size and opacity, at 60 frames per second.
- **Hand art is drawn, never generated.** Each gesture is drawn on purpose and checked against the list above.

### Main game screen

From top to bottom, sized for a phone held in one hand:

1. **Score strip:** batting side, runs/wickets, overs, and the target or the runs still needed ("Need 16 off 14 balls").
2. **Reveal area:** your hand and the opponent's hand, large, with the result under them (FOUR, SIX, OUT!).
3. **Over ticker:** the balls of the current over, for example `[4] [1] [6] [W]`.
4. **Timer**, with Undo and Redo beside it.
5. **Gesture picker:** the six numbers in a 2×3 grid, all reachable with one thumb, no scrolling. Choosing a number with variations shows its variations.

## Speed targets

| Target     | Goal                                                             |
| ---------- | ---------------------------------------------------------------- |
| First load | Playable in under 2 seconds on a mid-range Android phone over 4G |
| JavaScript | Under 200 KB, compressed                                         |
| Animation  | 60 frames per second                                             |
| Sharing    | One link opens straight into a match, with no sign-up            |
| Install    | Installable from the browser as a PWA                            |

## Technology

- React, Vite, TypeScript and Tailwind CSS.
- **The rules live in `rules.ts` as pure functions with unit tests**, outside React. Screens and hooks only call them, so the same rules run in the terminal game, the browser and, later, the multiplayer server, which must check every score itself.

## Launch scope

Launch is planned for 2 January 2027, day 28 of the roadmap.

| At launch                                                   | After launch                                         |
| ----------------------------------------------------------- | ---------------------------------------------------- |
| Full match against the computer: toss, both innings, result | Voice chat during matches                            |
| Overs and wickets settings                                  | Team modes, 50-over and Test lengths                 |
| 15-second timer with auto-pick, undo and redo               | A learning AI with Easy, Street-Smart and Pro levels |
| Gesture cards with variations and the reveal animation      | Leaderboards, stats and friends                      |
| A computer player smarter than random                       | Android app on the Play Store                        |
| 1v1 against a friend from a shared link                     | The odd/even finger toss                             |
| Installable as a PWA                                        |                                                      |

## Still to decide

- The variations for 1, 2, 3 and 4, and the gestures for 5 and 6.
- The colour palette: two or three options to choose from on the design day.
