// 01. Print “Hello, World!”

console.log("Hello, World!");

// 02. Add two numbers.

let num1 = 5;
let num2 = 10;
let sum = num1 + num2;

console.log(sum); 

// 03. Find the square of a number.

let num = 7;
let square = num ** 4;

console.log(square); 

// 04. Swap two variables.

let a = 5;
let b = 10;

[a, b] = [b, a];

console.log(`a = ${a}`);
console.log(`b = ${b}`); 

// 05. Convert Celsius to Fahrenheit.

function celsiusTemperature(C) {
  return C * (9/5) + 32;
}

console.log(celsiusTemperature(50));

// 06. Check if a number is even or odd.

let number = 10;

if (number / 2 === Math.floor(number / 2)) {
  console.log("The number is even.");
} else {
  console.log("The number is odd.");
}

// 07. Find the largest of two numbers.

let numa = 15;
let numb = 28;

if (numa > numb) {
  console.log(`${numa} is the largest number.`);
} else {
  console.log(`${numb} is the largest number.`);
} 

// 08. Find the largest of three numbers.

let number1 = 5;
let number2 = 10;
let number3 = 7;

let largestNumber = Math.max(number1, number2, number3);

console.log(`${largestNumber} is the largest number.`);

// 09. Check if a number is positive, negative, or zero.

let numbero = 5; 

if (numbero > 0) {
    console.log("Positive");
} else if (numbero < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

// 10. Find the sum of numbers from 1 to n.

function sumFormula(n) {
  return n * (n + 1) / 2;
}

let n = 100;
let result = sumFormula(n);
console.log(`The sum of numbers from 1 to ${n} is: ${result}`); 