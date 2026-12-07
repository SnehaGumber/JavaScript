let score = "33abc";
// console.log(typeof score);
let valueInNumber = Number(score);
// console.log(typeof(valueInNumber));
// console.log(valueInNumber); // NaN -> Not a Number

let score2 = null;
let valueInNumber2 = Number(score2);
// console.log(valueInNumber2); // 0

let score3 = undefined;
let valueInNumber3 = Number(score3);
// console.log(valueInNumber3); // NaN

let score4 = true;
let valueInNumber4 = Number(score4);
// console.log(valueInNumber4); // 1

// "33" -> 33
// "33abc" -> NaN
// true -> 1; false -> 0


let isLoggedIn = "1";
let booleanIsLoggedIn = Boolean(isLoggedIn)
// console.log(booleanIsLoggedIn); // true

// 1 -> true
// 0 -> false
// "" -> false
// "sneha" -> true


let someNumber = 33;
let stringNumber = String(someNumber);
// console.log(typeof(stringNumber)); // string
// console.log(stringNumber); // 33

// *************************** OPERATIONS ***************************

let value = 3
let negValue = -value
// console.log(negValue); // -3

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**2);
// console.log(2/2);
// console.log(2%2);

let str1 = "hello"
let str2 = " sneha"

let str3 = str1 + str2
// console.log(str3); // hello sneha

// console.log("1" + 2); // 12
// console.log(1 + "2"); // 12
// console.log("1" + 2 + 2); // 122
// console.log(1 + 2 + "2"); // 32

// console.log(+true); // 1 
// bad practice

// console.log(true+); // error

let num1, num2, num3
num1 = num2 = num3 = 2 + 2 // bad

let gameCounter = 100
gameCounter++; 
++gameCounter;
console.log(gameCounter); // 102




