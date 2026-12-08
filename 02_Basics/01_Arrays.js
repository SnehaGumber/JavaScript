const myArr = [0, 1, 2, 3, 4, 5];

// js arrays are resizable and contain mixed datatype elements

// indexing start from 0
// console.log(myArr[3]);

// on copy operation, array creates the 
// shallow copy -> copies share same reference
// while deep copy -> copies dont share same reference

const myHeroes = ["shaktiman", "naagraj"];
const myArr2 = new Array(1, 2, 3, 4, 5);

// ARRAY METHODS

// myArr.push(6);
// myArr.push(7);
// myArr.pop();

// myArr.unshift(9);
// myArr.shift();

// console.log(myArr.includes(9));
// console.log(myArr.indexOf(9));

// const newArr = myArr.join()

// console.log(myArr);
// console.log(typeof newArr);

// slice, splice

console.log("A ", myArr);

const myn1 = myArr.slice(1, 3);
console.log(myn1);

console.log("B ", myArr);

const myn2 = myArr.splice(1, 3);
console.log(myn2);

console.log("C ", myArr);

// slice does not change the original array while splice does 
