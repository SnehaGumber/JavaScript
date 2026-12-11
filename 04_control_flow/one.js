// if
const isUserLoggedIn = true;
const temperature = 41;

// if( 3 != "2"){
//     console.log("executed");
// }

// if(temperature < 50){
//     console.log("Less than 50");
// }else{
//     console.log("Greater than 50");
// }
// console.log("Executed");

// == checks value only 
// === checks value and datatype

// const score = 200;
// if(score > 100){
//     const power = "fly";
//     console.log(`User Power: ${power}`);
// }
// console.log(`User Power: ${power}`);  // power undefined


const balance = 1000;
// if(balance > 500) console.log("test"); // implicit scope only in one one 

// if(balance < 500){
//     console.log("less than 500");
// } else if(balance < 750){
//     console.log("less than 750");
// }else if(balance < 900){
//     console.log("less than 900")
// }else{
//     console.log("less than 1200");
// }

const userLoggedIn = true;
const debitCard = true;
const loggedInFromGoogle = false;
const loggedInFromEmail = true;

if(userLoggedIn && debitCard){ // both required true
    console.log("Allowed to buy courses");
}

if(loggedInFromEmail || loggedInFromGoogle){ // any one be true
    console.log("User logged in");
}