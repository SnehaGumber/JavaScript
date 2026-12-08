const score = 400;
// console.log(score);

const balance = new Number(100);
// console.log(balance);

// console.log(balance.toString().length);
// console.log(balance.toFixed(2));  // to fix the decimal precision

const otherNumber = 123.8966;
// console.log(otherNumber.toPrecision(3));
// return string

const hundreds = 100000;
// console.log(hundreds.toLocaleString('en-IN'));

// ++++++++++++++++++++++++++++++++++++++++++ Maths ++++++++++++++++++++++++++++++++++++++++++

// console.log(Math);
// console.log(Math.abs(-4)); // absolute value -x => x and +x => x
// console.log(Math.round(4.3));
// console.log(Math.ceil(4.2)); // zara sa bhi 4 se bada hua hu we will choose top value
// console.log(Math.floor(4.9)); 
// console.log(Math.min(4, 3, 6, 8)); 
// console.log(Math.max(4, 3, 6, 8)); 
console.log(Math.random());  // value always between 0 and 1
console.log((Math.random()*10) + 1); // to avoid 0 case in 0.04 => 1

const min = 10;
const max = 20;

console.log(Math.floor(Math.random() * (max - min + 1)) + min);
// 1 to avoid 0 and +min to ensure the numbers are in range min to max