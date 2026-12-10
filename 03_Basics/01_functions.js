function sayMyName(){
    console.log("s");
    console.log("n");    
    console.log("e");
    console.log("h");
    console.log("a");
}

// sayMyName // ->  this is the reference li function yahaan rehta h
// sayMyName()  // -> actual execution

// function addTwoNumbers(number1, number2){ // parameters -> fucntion definition
//     console.log(number1 + number2);
// }
// addTwoNumbers(3, 5); // arguments -> function call


function addTwoNumbers(number1, number2){ 
    let res = number1 + number2;
    return res;
}
const result = addTwoNumbers(3, 5);
// console.log(result); 
// console.log("Sneha"); // never printed, after return nothing is reachable 


function loginUserMessage(username = "ram"){ // providing default value
    // if(username === undefined){
    //     console.log("Please enter a username");
    //     return;
    // }

    if(!username){
        console.log("Please enter a username");
        return;
    }
    return `${username} just logged in`;
}
// console.log(loginUserMessage("sneha"));
// console.log(loginUserMessage()); // if nothing is passed undefined comes


// function calculateCartPrice(...num1){ // rest operator -> jo bhi arguments aa rhe h unko ek hi bundle mein pack karna 
//     return num1;
// }
// console.log(calculateCartPrice(200, 300, 400));


function calculateCartPrice(val1, val2, ...num1){ 
    return num1;
}
// console.log(calculateCartPrice(200, 300, 2000, 400, 600, 100));
// 200 in val1, 300 in val2 rest in num1


const user = {
    username : "Sneha",
    price: 199
}

function handleObject(anyObject){
    console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`);
}
// handleObject(user);
// handleObject({
//     username: "Rahul",
//     price: 399
// })

const myNewArray = [200, 400, 100, 600];
function returnSecondValue(getArray){
    return getArray[1];
}
// console.log(returnSecondValue(myNewArray));

