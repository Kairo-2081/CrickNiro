import { askPick } from "./input.js";
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

const n = await askPick(rl, "Pick (1-6): ");

console.log(`You picked ${n}`);

rl.close();
