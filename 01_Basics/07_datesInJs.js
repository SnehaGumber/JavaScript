// start from jan 1, 1970
// is calculated in ms

let myDate = new Date();
// console.log(myDate);
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toISOString());
// console.log(myDate.toLocaleString());
// console.log(typeof myDate); // object

// let myCreatedDate = new Date(2023, 0, 23);
// let myCreatedDate = new Date(2023, 0, 23, 5, 3);
// let myCreatedDate = new Date("2023-01-14");
let myCreatedDate = new Date("01-14-2023");
// console.log(myCreatedDate.toLocaleString());
// months start from 0 in js when single digit and when we write in YYYY-MM-DD then months start from 01

let myTimeStamp = Date.now();
// console.log(myTimeStamp); 
// value from 1 jan 1970 till now in ms

// console.log(myCreatedDate.getTime());
// to get timestamp 

// console.log(Math.floor(Date.now()/1000));
// to convert it to seconds 

let newDate = new Date();
// console.log(newDate);
// console.log(newDate.getDay());
// console.log(newDate.getMonth()+1);

console.log(newDate.toLocaleString('default', {
    weekday: "long"
}));