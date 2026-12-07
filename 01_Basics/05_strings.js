const name = "Sneha";
const repoCount = 50;

// console.log(name + repoCount + " Value"); // outdated

// console.log(`Hello, my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String("sneha-gg-com");

// console.log(gameName.__proto__);

// console.log(gameName.length);
// console.log(gameName.toUpperCase()); 
// did not change the original string
// console.log(gameName.charAt(2)); 
// console.log(gameName.indexOf('g')); 

const newString = gameName.substring(0, 4);
// last idx exclusive
console.log(newString);

const anotherString = gameName.slice(-7, 4);
// we can also give negative values it will then start from reverse
console.log(anotherString);

const newStringOne = "      sneha    ";
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://sneha.com/sneha%20gumber";
console.log(url.replace('%20', '-'));

console.log(url.includes('sneha'));

console.log(gameName.split('-'));


