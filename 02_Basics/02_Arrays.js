const marvel_heroes = ["thor", "ironman", "spiderman"];
const dc_heroes = ["superman", "flash", "batman"];

// marvel_heroes.push(dc_heroes); 
// dc_heroes array is considered as single element
// modifies the original array

// console.log(marvel_heroes);

// const all_heroes = marvel_heroes.concat(dc_heroes);
// return new array does not modify the original

// console.log(all_heroes);

// spread operator
const all_new_heroes = [...marvel_heroes, ...dc_heroes];
// console.log(all_new_heroes); 

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];

const real_another_array = another_array.flat(Infinity);
// flats the array till given depth

// console.log(real_another_array);

// console.log(Array.isArray("Sneha"));
// console.log(Array.from("Sneha"));
// console.log(Array.from({name: "Sneha"}));
// gives [] as we have to specify whose array we need to make of keys or values

let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1, score2, score3));