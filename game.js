const BALLS_PER_OVER=6;
const OVERS_PER_INNINGS=2;
const playerName="Kairo";
const BALLS= BALLS_PER_OVER * OVERS_PER_INNINGS;
const WICKETS_PER_INNINGS=10;

function randomPick()
{
    return Math.floor(Math.random()*6)+1;
}

function isOut(bat, bowl)
{
    return (bat===bowl);
}

function playInnings()
{
    const state={runs:0, wickets:0, balls:0};
    console.log("--- Innings start ---");
    while((state.balls<BALLS) && (state.wickets<WICKETS_PER_INNINGS))
    {
        let bat=randomPick();
        let bowl=randomPick();
        state.balls++;
        if(isOut(bat,bowl))
        {
            state.wickets++;
            console.log(`Ball ${state.balls}: bat ${bat}, bowl ${bowl} -> OUT!`);
        }
        else
        {
            state.runs+=bat;
            console.log(`Ball ${state.balls}: bat ${bat}, bowl ${bowl} -> ${bat} ${bat === 1 ? "run" : "runs"} (total ${state.runs})`);
        }   
    }
    console.log(`--- Final: ${state.runs}/${state.wickets} off ${state.balls} ${state.balls === 1 ? "ball" : "balls"} ---`);
    return state;
}

playInnings();