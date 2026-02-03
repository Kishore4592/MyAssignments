let empName = 'dineshbabu'
let targetChar = 'b'
let count = 0

for(let i = 0; i < empName.length; i++)
{
    if(empName.charAt(i) == targetChar)
    {
        count++
    }
}

console.log("Count of targetChar : "+ count)
