const readline = require('readline-sync');

let hasUpperCase = false;
let isValidLength = false;
let containsNumber = false;
let validPassword = false;


do {
    let password = readline.question('Please enter a valid password: ');
    console.log(password);

    isValidLength = false;
    hasUpperCase = false;
    containsNumber = false;

    if (password.length >= 8) isValidLength = true;
   
    for (const char of password) {
        if (char.toUpperCase() === char) hasUpperCase = true;
    }

    for (const char of password) {
        if (Number(char) * 1 === Number(char)) containsNumber = true;
    }

    if (isValidLength && hasUpperCase && containsNumber) {
        console.log('Password submitted successfully.');
    } else {
        console.log('Password not accepted. Please try again.');
    }

} while (!isValidLength || !hasUpperCase || !containsNumber);