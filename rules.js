export const BALLS_PER_OVER = 6;
export const OVERS_PER_INNINGS = 2;
export const BALLS_PER_INNINGS = BALLS_PER_OVER * OVERS_PER_INNINGS;
export const WICKETS_PER_INNINGS = 1;

export const randomPick = () => Math.floor(Math.random() * 6) + 1;
export const isOut = (bat, bowl) => bat === bowl;
export const newInnings = () => ({ runs: 0, wickets: 0, balls: 0 });
export function playBall(state, bat, bowl) {
  const out = isOut(bat, bowl);
  if (out) {
    return {
      ...state,
      balls: state.balls + 1,
      wickets: state.wickets + 1,
      lastBall: { bat, bowl, out },
    };
  } else {
    return {
      ...state,
      balls: state.balls + 1,
      runs: state.runs + bat,
      lastBall: { bat, bowl, out },
    };
  }
}

export function isInningsOver(state, target) {
  return (
    state.balls >= BALLS_PER_INNINGS ||
    state.wickets >= WICKETS_PER_INNINGS ||
    (target !== undefined && state.runs >= target)
  );
}
