// IIFE : IMMEDIATELY INVOKED FUNCTION EXPRESSIONS

// global scope ke variables ke pollution se block ke varibales ko bachana is by uding iife

(function chai(){
    console.log("DB CONNECTED");
})();

((name) => {
    console.log(`DB CONNECTED TWO ${name}`);
})('sneha')

// () -> function definition () -> execution