// Create a function that validates user input
function validateUserInput({ username, email, password}) {
  const errors = {};


if (!username || username.trim().length < 3) {
  errors.username = "Username must be 3-20 characters.";
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!email || !emailRegex.test(email.trim())) {
  errors.email = "Please enter a valid email address.";
}

if (!password || password.length < 8) {
  errors.password = "Password must be at least 8 characters long.";
} else if (!/\d/.test(password)) {
  errors.password = "Password must contain at least one number.";
}

return {
  isValid: Object.keys(errors).length === 0,
  errors,
 };
}


// Create a function that demonstrates multiple error types
function demonstrateMultipleErrorTypes() {
  if (Math.random() < 0.5) {
    throw new TypeError("This is a TypeError example.");
}
const randomNumber = Math.floor(Math.random() * 10);
if (randomNumber < 5) {
  throw new RangeError("This is a RangeError example.");
}
if (randomNumber === 7) {
  throw new ReferenceError("This is a ReferenceError example.");
}
}console.log("No errors were thrown in this demonstration.");

// Create a collection of helper functions for string manipulation
const stringHelpers = {
  capitalize: function (str) {
    if (typeof str !== "string") {
      throw new TypeError("Input must be a string.");
    }
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
} 
console.log(stringHelpers.capitalize("hello world")); 
console.log(stringHelpers.capitalize("javascript is fun"));
console.log(stringHelpers.capitalize("error handling is important"));
console.log(stringHelpers.capitalize("this is a test string"));

// Create helper functions for array operations
const arrayHelpers = {
  findMax: function (arr) {
    if (!Array.isArray(arr)) {
      throw new TypeError("Input must be an array.");
    }
    if (arr.length === 0) {
      throw new RangeError("Array cannot be empty.");
    }
    return Math.max(...arr);
  }
}
console.log(arrayHelpers.findMax([1, 2, 3, 4, 5]));
console.log(arrayHelpers.findMax([-10, -5, 0, 5, 10]));
console.log(arrayHelpers.findMax([100, 200, 300, 400, 500]));
console.log(arrayHelpers.findMax([3.14, 2.71, 1.41, 0.577]));