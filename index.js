// const { jsx } = require("react/jsx-runtime");

console.log("Hello world");
console.log(4 + 2);
// console.log(typeof data)

// const data = "home";
// console.log(data);

let data = 25;
console.log(data);

data = "heyyy"
console.log(data)

data = "To make sure your variables display on console, you have to 'console.log' the data and have it in quotes"
console.log(data)

data = (200 + 30)
console.log(data)

data = null
console.log(data)

console.log(5 + 5)
console.log("5" + 5)

console.log("Moving" + "foroward")



// Type of Data
// - String
// - Boolean
// - null
// - Number
// - Undefined

// Ways to Declare a Variable
//     - let (flexible)
//     - const (constant)

// let data = null;
// console.log(data);

// let data = "230";
// console.log(data);

// let data = "learningjs";
// console.log(data);

// let data = "Hello World";
// console.log(data)



// Template Literals(tp)
// Tp is a string but an advanced string that has a feature or the ability to hold a variable. To use/call "tp", you will have to use the dollar sign "$" and curly bracket "{}", and then the variable goes into the curly bracket. Example below:

let m = "Available"
console.log(m)

let tp = `The number you are calling is not ${m}`
console.log(tp)

// You can also do any type of arithmetic operation with Template Literals
let add = `1 + 1 = ${1 + 1}`
let add1 = `13 + 12 = ${13 + 12}`
let add2 = `5 - 2 = ${5 - 2}`
let add3 = `5 * 2 = ${5 * 2}`
let add4 = `50 / 2 = ${50 / 2}`
console.log(add)
console.log(add1)
console.log(add2)
console.log(add3)
console.log(add4)

// Greater>/Less< than and "equal to" sign

console.log(4 > 3)
console.log(4 > 7)
console.log(4 == 3)
console.log(4 === 3)
console.log(3 == 3)
// It is advisable to always use the three equal to sign than two because using the three does a strict check on the data type. The two equals to sign checks the value to bring result, while the three equal to sign checks both the data type and the value to determine result.

console.log(3 >= 3)

let averagescore = 50;
let maxscore = 100;
let olu = 89;
let Bode = 50.1;
let Bruno = 47.9;
let Titi = 50;
// let maxscore = 50;

// if (50 == 50) { console.log("It is a Pass") } else { console.log("It is not a Pass") }

// if (51 == 50) { console.log("It is a Pass") } else { console.log("It is not a Pass") }

// if (51 == 50) { console.log("It is a Pass") } else { console.log("It is not a Pass") }

if (averagescore <= olu) { console.log("Pass") } else { console.log("Did not pass") }
if (averagescore <= Bode) { console.log("Pass") } else { console.log("Did not pass") }
if (averagescore > Bruno) { console.log("Try again") } else { console.log("Pass") }
if (averagescore >= Titi) { console.log("Pass") } else { console.log("Try again") }
