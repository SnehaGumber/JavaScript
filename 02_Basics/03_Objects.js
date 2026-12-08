// singleton -> when we make an object using constructor as it is only one object
// Object.create()
// when we make using literals -> not singleton

// object literals

const mySym = Symbol("key1");

const JsUser = {
    name: "Sneha",
    "full name": "Sneha Gumber", // this cannot be access by . so use JsUser["full name"]
    [mySym]: "myKey1",
    age: 19,
    location: "Jaipur",
    email: "sneha@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// to access
// console.log(JsUser.email);
// console.log(JsUser["email"]);
// console.log(JsUser["full name"]);
// console.log(JsUser[mySym]);

JsUser.email = "snehagg@chatgpt.com";
// Object.freeze(JsUser);
// now the changes will not be propogated

JsUser.greeting = function(){
    console.log("Hello JS User");
}

JsUser.greetingTwo = function(){
    console.log(`Hello JS User, ${this.name}`);
}

//console.log(JsUser.greeting); // [Function (anonymous)]
console.log(JsUser.greeting()); // Hello JS user
console.log(JsUser.greetingTwo()); // Hello JS user, Sneha
