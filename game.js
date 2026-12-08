
import {WICKETS_PER_INNINGS, randomPick, newInnings, playBall, isInningsOver } from "./rules.js";
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

function playInnings(target)
{
    let state=newInnings();
    console.log("--- Innings start ---");
    while(!isInningsOver(state,target))
    {
        const bat=randomPick();
        const bowl= randomPick();
        state= playBall(state, bat, bowl);
        if(state.lastBall.out)
        {
            console.log(`Ball ${state.balls}: bat ${bat}, bowl ${bowl} -> OUT!`);
        }
        else
        {
            console.log(`Ball ${state.balls}: bat ${bat}, bowl ${bowl} -> ${bat} ${bat === 1 ? "run" : "runs"} (total ${state.runs})`);
        }
    }
    console.log(`--- Final: ${state.runs}/${state.wickets} off ${state.balls} ${state.balls === 1 ? "ball" : "balls"} ---`);
    return state;
}



const a=playInnings();
const target=a.runs+1;
const b=playInnings(target);
if(b.runs>a.runs)
{
    console.log(`B won by ${WICKETS_PER_INNINGS-b.wickets} ${WICKETS_PER_INNINGS-b.wickets===1?"wicket":"wickets"}`);
}
else if(b.runs===a.runs)
{
    console.log(`Match tied`);
}
else
{
    console.log(`A won by ${a.runs-b.runs} ${a.runs-b.runs===1?"run":"runs"}`);
}

async function toss(rl)
{
    let call;
    while(true)
    {
        const ballToss=await rl.question("Heads or tails? (h/t): ");
        call=ballToss.trim().toLowerCase();
        if(call!=='h' && call!=='t')
        {
            console.log("Only Heads or Tails are accepted. Enter again.");
        }
        else
        {
            break;
        }
    }
    const coin=Math.random()<0.5?"h":"t";
    console.log(`It's ${coin==="h"?"Heads":"Tails"}`);
    let choose,computerChoose;
    console.log(`${call===coin?"You":"Computer"} won the toss`);
    if(call===coin)
    {
        while(true)
        {
            const choice=await rl.question("Bat or bowl? (bat/bowl): ");
            choose=choice.trim().toLowerCase();
            if(choose!=="bat" && choose!=="bowl")
            {
                console.log("Choose One: bat/bowl");
            }
            else
            {
                break;
            }
        }      
    }
    else
    {
        const computerChoice=Math.random()<0.5?"bat":"bowl";
        computerChoose=computerChoice.trim().toLowerCase();
        console.log(`Computer chose to ${computerChoose} first`);
    }
    return (choose==="bat"||computerChoose==="bowl");
}
const youBatFirst= await toss(rl);
console.log(youBatFirst?"You bat first":"Computer bats first");
rl.close();

