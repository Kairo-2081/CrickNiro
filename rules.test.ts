// rules.test.js: test files end in .test.js
import { describe, test, expect } from "vitest";
import {
  newInnings,
  playBall,
  isOut,
  isInningsOver,
  BALLS_PER_INNINGS,
  randomPick,
} from "./rules.ts";

describe("newInnings", () => {
  test("starts at 0 runs, 0 wickets, 0 balls", () => {
    expect(newInnings()).toEqual({ runs: 0, wickets: 0, balls: 0 });
  });

  test("has exactly three fields", () => {
    //Object.keys(obj) gives you an array of field names
    expect(Object.keys(newInnings())).toHaveLength(3);
  });

  test("has no last ball before the first ball", () => {
    expect(newInnings().lastBall).toBeUndefined();
  });

  test("returns a fresh object each call", () => {
    const a = newInnings();
    a.runs = 2081;
    expect(newInnings().runs).toBe(0);
  });
});

describe("playBall", () => {
  test("not out: runs go up by bat, balls by 1, wickets unchanged", () => {
    const s = playBall(newInnings(), 4, 2);
    expect(s.runs).toBe(4);
    expect(s.balls).toBe(1);
    expect(s.wickets).toBe(0);
  });
  test("out: wickets go up by 1, balls by 1, runs unchanged", () => {
    const s = playBall(newInnings(), 2, 2);
    expect(s.runs).toBe(0);
    expect(s.balls).toBe(1);
    expect(s.wickets).toBe(1);
  });
  test("records lastBall as { bat, bowl, out}", () => {
    const a = playBall(newInnings(), 4, 2);
    const b = playBall(newInnings(), 3, 3);
    expect(a.lastBall).toEqual({ bat: 4, bowl: 2, out: false });
    expect(b.lastBall).toEqual({ bat: 3, bowl: 3, out: true });
  });
  test("does not change the state it was given", () => {
    const start = newInnings();
    const copy = { ...start }; //const copy = start can't do it because both always point to same object.
    playBall(start, 2, 4);
    expect(start).toEqual(copy);
  });
  test("not out with bat 6, runs go up by 6", () => {
    expect(playBall(newInnings(), 6, 1).runs).toBe(6);
  });
  test("not out with bat 1, runs go up by 1", () => {
    expect(playBall(newInnings(), 1, 6).runs).toBe(1);
  });
  test("Out at 20 runs, runs stay at 20", () => {
    const start = { runs: 20, wickets: 0, balls: 5 };
    expect(playBall(start, 2, 2).runs).toBe(20);
  });
  test("check mid-innings works", () => {
    const start = { runs: 20, wickets: 0, balls: 5 };
    const s = playBall(start, 4, 2);
    expect(s.runs).toBe(24);
    expect(s.balls).toBe(6);
    expect(s.wickets).toBe(0);
  });
  /*
  test("keeps any extra field it does not use unchanged", () => {
    const s = playBall({ ...newInnings(), name: "Kairo" }, 4, 2);
    expect(s.name).toBe("Kairo");     //typescript doesn't allow extra fields.
  });
  */
  test("same state and picks always give the same result", () => {
    const start = newInnings();
    const first = playBall(start, 4, 2);
    const second = playBall(start, 4, 2);
    expect(first).toEqual(second);
  });
  test("result has no fields except runs, balls, wickets and lastball", () => {
    expect(Object.keys(playBall(newInnings(), 2, 4)).sort()).toEqual([
      //Object.keys return the elements of the object and sorting is needed because the sequence may break
      "balls",
      "lastBall",
      "runs",
      "wickets",
    ]);
  });
  test("returns a new object, not the one it was given", () => {
    const start = newInnings();
    const next = playBall(start, 2, 4);
    expect(next).not.toBe(start); // for content checking, use toEqual , but for same object checking use toBe.
  });
  test("replaces an earlier lastBall with the newest ball", () => {
    const first = playBall(newInnings(), 4, 2);
    const second = playBall(first, 6, 5);
    expect(second.lastBall).toEqual({ bat: 6, bowl: 5, out: false });
  });
  test("out : balls still go up by 1", () => {
    const first = playBall(newInnings(), 4, 4);
    expect(first.balls).toBe(1);
  });
  test("does not change the previous lastBall", () => {
    const first = playBall(newInnings(), 4, 2);
    playBall(first, 6, 5);
    expect(first.lastBall).toEqual({ bat: 4, bowl: 2, out: false });
  });
  test("three balls in a row give the totals correctly", () => {
    const first = playBall(newInnings(), 4, 2);
    const second = playBall(first, 6, 5);
    const third = playBall(second, 6, 6);
    expect(third.runs).toBe(10);
    expect(third.balls).toBe(3);
    expect(third.wickets).toBe(1);
  });
});

describe("isOut", () => {
  test("same picks are out, different picks are not", () => {
    expect(isOut(3, 3)).toBe(true);
    expect(isOut(2, 3)).toBe(false);
  });
  test("bat 1, bowl 6 is not out (extreme case)", () => {
    expect(isOut(1, 6)).toBe(false);
  });
  test("all 30 non-matching pairs are not out", () => {
    for (let a = 1; a <= 6; a++) {
      for (let b = 1; b <= 6; b++) {
        if (a !== b) {
          expect(isOut(a, b), `${a},${b}`).toBe(false);
        }
      }
    }
  });
  test("order does not matter", () => {
    for (let a = 1; a <= 6; a++) {
      for (let b = 1; b <= 6; b++) {
        if (a !== b) {
          expect(isOut(a, b)).toBe(isOut(b, a));
        }
      }
    }
  });
  test("all six matching pairs are out", () => {
    for (let a = 1; a <= 6; a++) {
      expect(isOut(a, a)).toBe(true);
    }
  });
  test("always returns a real true or false, never undefined", () => {
    for (let a = 1; a <= 6; a++) {
      for (let b = 1; b <= 6; b++) {
        expect(typeof isOut(a, b)).toBe("boolean");
      }
    }
  });
});

describe("isInningsOver", () => {
  test("not over at the start", () => {
    expect(isInningsOver(newInnings())).toBe(false);
  });
  test("over after 12 balls", () => {
    expect(isInningsOver({ runs: 50, wickets: 0, balls: 12 })).toBe(true);
  });
  test("over after 1 wicket", () => {
    expect(isInningsOver({ runs: 3, wickets: 1, balls: 2 })).toBe(true);
  });
  test("over the moment the runs reach the target, never before", () => {
    const a = { runs: 19, wickets: 0, balls: 5 };
    const b = { runs: 20, wickets: 0, balls: 5 };
    expect(isInningsOver(a, 20)).toBe(false);
    expect(isInningsOver(b, 20)).toBe(true);
  });
  test("first innings never ends on runs alone", () => {
    expect(isInningsOver({ runs: 60, wickets: 0, balls: 11 })).toBe(false);
  });
  test("over after 12 balls even with 0 runs", () => {
    expect(isInningsOver({ runs: 0, wickets: 0, balls: 12 })).toBe(true);
  });
  test("over when the ball limit and the wicket limit reach on the same ball", () => {
    expect(isInningsOver({ runs: 30, wickets: 1, balls: 12 })).toBe(true);
  });
  test("over when the target is reached exactly on the last ball", () => {
    expect(isInningsOver({ runs: 30, wickets: 0, balls: 12 }, 30)).toBe(true);
  });
  test("chase with target 1, over after the first run", () => {
    expect(isInningsOver(playBall(newInnings(), 1, 2), 1)).toBe(true);
  });
  test("chase not over at the start", () => {
    expect(isInningsOver(newInnings(), 20)).toBe(false);
  });
  test("returns real true when innings is over", () => {
    expect(isInningsOver({ runs: 0, wickets: 1, balls: 1 })).toBe(true); //it may return 1 or yes so this checks it.
  });
  test("over at exactly balls per innings balls", () => {
    expect(
      isInningsOver({ runs: 30, wickets: 0, balls: BALLS_PER_INNINGS }),
    ).toBe(true);
    expect(
      isInningsOver({ runs: 30, wickets: 0, balls: BALLS_PER_INNINGS - 1 }),
    ).toBe(false);
  });
  test("over after 12 balls even if they are short on target", () => {
    expect(isInningsOver({ runs: 30, wickets: 0, balls: 12 }, 40)).toBe(true);
  });
  test("does not change the state it was given", () => {
    const s = { runs: 5, wickets: 0, balls: 3 };
    const copy = { ...s };
    isInningsOver(s, 20);
    expect(s).toEqual(copy);
  });
  test("not over after 11 balls", () => {
    expect(isInningsOver({ runs: 30, wickets: 0, balls: 11 })).toBe(false);
  });
  test("not over at one run short of target", () => {
    expect(isInningsOver({ runs: 30, wickets: 0, balls: 11 }, 31)).toBe(false);
  });
  test("over when one big hit takes past the target", () => {
    expect(isInningsOver({ runs: 36, wickets: 0, balls: 11 }, 31)).toBe(true);
  });
  test("over on wicket even if it is short of target", () => {
    expect(isInningsOver({ runs: 30, wickets: 1, balls: 11 }, 31)).toBe(true);
  });
  test("returns a real false when not over, never undefined", () => {
    expect(isInningsOver({ runs: 5, wickets: 0, balls: 3 }, 20)).toBe(false);
  });
});

describe("randomPick", () => {
  test("10000 calls : always a whole number from 1 to 6", () => {
    for (let i = 1; i <= 10000; i++) {
      const n = randomPick();
      expect(Number.isInteger(n)).toBe(true);
      expect(n).toBeGreaterThanOrEqual(1);
      expect(n).toBeLessThanOrEqual(6);
    }
  });
  test("returns a number, not a string", () => {
    expect(typeof randomPick()).toBe("number");
  });
  test("10000 calls: each number comes up between 1400 and 1950 times", () => {
    const counts = [0, 0, 0, 0, 0, 0, 0];
    for (let i = 1; i <= 10000; i++) {
      counts[randomPick()]++;
    }
    for (let i = 1; i <= 6; i++) {
      expect(counts[i]).toBeGreaterThan(1400);
      expect(counts[i]).toBeLessThan(1950);
    }
  });
  test("10000 calls: every number from 1 to 6 comes up at least once", () => {
    const counts = [0, 0, 0, 0, 0, 0, 0];
    for (let i = 1; i <= 10000; i++) {
      counts[randomPick()]++;
    }
    for (let i = 1; i <= 6; i++) {
      expect(counts[i]).toBeGreaterThan(0);
    }
  });
});

describe("whole innings", () => {
  test("12 not out balls end the innings", () => {
    let s = newInnings();
    for (let i = 1; i <= 12; i++) {
      s = playBall(s, 5, 6);
    }
    expect(isInningsOver(s)).toBe(true);
    expect(s.runs).toBe(60);
  });
});
