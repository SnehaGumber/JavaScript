const accountId = 144553
// whatever value is given in const should not change 
let accountEmail = "sneha@google.com";
var accountPassword = "12345";
accountCity = "Jaipur";
let accountState;

//accountId = 2; 
// error as const cannot be reassigned

accountEmail = "sg@gmail.com";

accountPassword = "21121212";

accountCity = "Bengluru";

/*
Prefer not to use var
because of issue in block scope and functional scope
*/

console.log(accountId);

console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);

// if variable is defined but not initialized then its value is undefined