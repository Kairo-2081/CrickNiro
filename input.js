export async function askPick(rl,message)
{
    while(true)
    {
        const text=await rl.question(message);
        const n=Number(text);
        if(Number.isInteger(n) && n>=1 && n<=6)
        {
            return n;
        }
        console.log("Pick a whole number from 1 to 6");
    }
}
