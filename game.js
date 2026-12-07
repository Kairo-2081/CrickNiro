
import {WICKETS_PER_INNINGS, randomPick, newInnings, playBall, isInningsOver } from "./rules.js";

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