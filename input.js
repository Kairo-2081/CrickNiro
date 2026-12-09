import { randomPick } from "./rules.js";

const TIMER_MS = 15000;
export async function askPick(rl, message) {
  while (true) {
    try {
      const text = await rl.question(message, {
        signal: AbortSignal.timeout(TIMER_MS),
      });
      const n = Number(text);
      if (Number.isInteger(n) && n >= 1 && n <= 6) {
        return n;
      }
      console.log("Pick a whole number from 1 to 6");
    } catch (err) {
      if (err.name === "AbortError") {
        const choice = randomPick();
        console.log(`Time's up. Auto-picked ${choice}`);
        return choice;
      } else {
        throw err;
      }
    }
  }
}
