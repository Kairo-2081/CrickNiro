
import {WICKETS_PER_INNINGS, randomPick, newInnings, playBall, isInningsOver } from "./rules.js";
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import {askPick} from "./input.js"


const rl = readline.createInterface({ input, output });

async function playInnings(rl, youBat, target)
{
    let state=newInnings();
    console.log(`----- ${youBat?"You are":"Computer is"} batting${target!==undefined?`, target ${target}`:""} -----`);
    while(!isInningsOver(state,target))
    {
        let bat,bowl;
        if(youBat)
        {   
            bat=await askPick(rl, "Your Shot (1-6): ");
            bowl=randomPick();   
        }
        else
        { 
            bowl=await askPick(rl, "Your Ball (1-6): ");
            bat=randomPick();
        }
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



const first=await playInnings(rl,youBatFirst);
const target=first.runs+1;
const second=await playInnings(rl,!youBatFirst,target);
const firstName= youBatFirst?"You":"Computer";
const secondName=!youBatFirst?"You":"Computer";

if(second.runs>first.runs)
{
    console.log(`${secondName} won by ${WICKETS_PER_INNINGS-second.wickets} ${WICKETS_PER_INNINGS-second.wickets===1?"wicket":"wickets"}`);
}
else if(second.runs===first.runs)
{
    console.log(`Match tied`);
}
else
{
    console.log(`${firstName} won by ${first.runs-second.runs} ${first.runs-second.runs===1?"run":"runs"}`);
}

rl.close();

