const user = {
    username: "Sneha",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username}, welcome to website`);
        console.log(this);
    }

}
// this is used to refer to the current context
// user.welcomeMessage();
// user.username = "rahul";
// user.welcomeMessage();
// console.log(this); // {}   as we are in node and global context is empty

// in browser, the global object is Window

// function chai(){
//     let username = "sneha";
//     console.log(this.username); // undefined
//     // cannot use in function 
// }
// chai();


// const chai = () => {
//     let username = "sneha";
//     console.log(this.username);
// }
// chai();

// arrow function : () => {}

// const addTwo = (num1, num2) => {
//     return num1 + num2;
// } 
// console.log(addTwo(3,4));


// impilicit return
// const addTwo = (num1, num2) => num1 + num2;

// const addTwo = (num1, num2) => ( num1 + num2 );

const addTwo = (num1, num2) => ( {username: "sneha"} );
console.log(addTwo(3,4));