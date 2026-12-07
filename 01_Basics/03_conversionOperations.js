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
console.log(typeof(stringNumber)); // string
console.log(stringNumber); // 33

