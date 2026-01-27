//odd or even number
let num = 15
if(num% 2 == 0)
{
  console.log("Even Number")
}
else
{
  console.log("Odd Number")
}


//number type
let number = -5
if(number > 0)
{
  console.log("Positive")
}
else if (number < 0)
{
  console.log("Negative")
}
else
{
  console.log("Zero")
}

//grade calculation
let score = 95
switch(true)
{
  case(score >= 90):
    console.log("Grade: A")
    break

  case(score >= 80 && score <= 89):
    console.log("Grade: B")
    break

  case(score >= 70 && score <= 79):
    console.log("Grade: C")
    break

  case(score >= 60 && score <= 69):
    console.log("Grade: D")
    break

  default:
    console.log("Grade: F")
    break
}
