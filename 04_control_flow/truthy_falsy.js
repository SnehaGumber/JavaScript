// const userEmail = "s@sneha.ai"; // true
// const userEmail = ""; // true
const userEmail = [];

if(userEmail){
    console.log("Got user email");
}else{
    console.log("don't have user email");
}

if(userEmail.length === 0){
    console.log("Array is Empty");
}

// falsy values
    // false
    // 0
    // -0
    // BigInt 0n
    // ""
    // null
    // undefined
    // NaN

// remaining are truthy values
    // "0"
    // 'false'
    // " "
    // []
    // {}
    // function(){}

const emptyObj = {};

if(Object.keys(emptyObj).length === 0){
    console.log("Object is Empty");
}

false == 0 // true
false == '' // true
0 == '' // true

// Nullish Coalescing Operator (??) : null and undefined
let val1;
val1 = 5 ?? 10; // 5
val1 = null ?? 10; // 10
val1 = undefined ?? 15; // 15
val1 = null ?? 10 ?? 15; // 10

console.log(val1);

// Terniary Operator
// condition ? true : false

const iceTeaPrice = 100;
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80");