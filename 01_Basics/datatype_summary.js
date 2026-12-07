// js is dynamically typed language
//  as we dont define the type of the variable
//  and the JavaScript interpreter automatically assigns a variable's type
//  based on the value it holds at that exact moment.

// PRIMITIVE DATATYPES (7 types) => call by value

// Number
// String
// Boolean
// BigInt
// Symbol
// null
// undefined

const score = 100;
const scoreValue = 100.3;

const isLoggedIn = false;
const outsideTemp = null;
let userEmail;

const id = Symbol('123');
const anotherId = Symbol('123');
// these two are different
console.log(id === anotherId); // false

// const bigNumber = 234576874893n;


// NON-PRIMITIVE -> call by reference

// Arrays
// Objects
// Functions


const heros = ["shaktiman", "naagraj", 'doga'];

let myObj = {
    name:"Sneha",
    age:19
}

const myFunction = function(){
    console.log("Hello World");
}

console.log(typeof outsideTemp); // object
