// var c = 300;
let a = 300; // independent of block scope's a

// block scope
if(true){
    let a = 10;
    const b = 20;
    // var c = 30;
    // console.log("Inner a: ", a); // 10
}
// whatever variable we declare inside a block its value should not be accessed outside the scope


// console.log(a); // a is not defined // 300
// console.log(b); // b is not defined
// console.log(c); // 30 problem -> as it is not block scoped


function one(){
    const username = "sneha";

    function two(){
        const website = "youtube";
        console.log(username);
    }
    // console.log(website); // website is not defined

    // two(); // sneha
}
// one();


if(true){
    const username = "sneha";
    if(username === "sneha"){
        const website = " youtube";
        // console.log(username + website);
    }
    // console.log(website); // error
}
// console.log(username); // error


// +++++++++++++++++++++++++++ INTERESTING +++++++++++++++++++++++++++
addOne(5); // 6 
function addOne(num){ // function 
    return num + 1;
}


addTwo(5); // error because we declared a function and kept it in variable -> hoisting
const addTwo = function(num){ //  expression
    return num+2;
}

