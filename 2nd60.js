// 51. Convert a decimal number to binary.

function convertToBinary(decimalNumber) {
  return decimalNumber.toString(2);
}
const decimal = 191139;
const binary = convertToBinary(decimal);
console.log(`The decimal number ${decimal} is ${binary} in binary.`);

// 52. Convert a binary number to decimal.

function convertToDecimal(binaryString) {
  return parseInt(binaryString, 2);
}

const binary2 = "101010";
const decimal2 = convertToDecimal(binary2);
console.log(`The binary number ${binary2} is ${decimal2} in decimal.`);

// 53. Find the sum of digits of a number.

function sumDigits(number) {
  const numString = String(Math.abs(number));
  return numString.split('').reduce((sum, digit) => {
    return sum + parseInt(digit);
  }, 0);
}
const myNumber = 485;
const digitSum = sumDigits(myNumber);
console.log(`The sum of the digits of ${myNumber} is: ${digitSum}`);

// 54. Reverse a number.

function reverseNumberMath(num) {
  const isNegative = num < 0;
  let currentNum = Math.abs(num);
  let reversed = 0;

  while (currentNum > 0) {
    const lastDigit = currentNum % 10;
    reversed = (reversed * 10) + lastDigit;
    currentNum = Math.floor(currentNum / 10);
  }

  return isNegative ? -reversed : reversed;
}
const myNumber2 = 12345;
const reversed2 = reverseNumberMath(myNumber2);
console.log(`Original: ${myNumber2}, Reversed: ${reversed2}`);

// 55. Check if a number is prime.

function isPrime(num) {
  if (num <= 1) {
    return false;
  }
  
  if (num === 2) {
    return true;
  }
  
  if (num % 2 === 0) {
    return false;
  }

  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}const num1 = 17;
const num2 = 15;
console.log(`${num1} is prime? ${isPrime(num1)}`);
console.log(`${num2} is prime? ${isPrime(num2)}`);

// 56. Find all prime numbers up to n.

function findPrimesUpToN(n) {
  if (n < 2) {
    return [];
  }

  const isPrime = new Array(n + 1).fill(true);
  isPrime[0] = false;
  isPrime[1] = false;

  for (let p = 2; p * p <= n; p++) {
    if (isPrime[p] === true) {
      for (let i = p * p; i <= n; i += p) {
        isPrime[i] = false;
      }
    }
  }
  const primes = [];
  for (let i = 2; i <= n; i++) {
    if (isPrime[i] === true) {
      primes.push(i);
    }
  }
  return primes;
}
const n = 50;
const primeNumbers = findPrimesUpToN(n);
console.log(`All prime numbers up to ${n} are:`);
console.log(primeNumbers);

// 57. Generate a multiplication table for a number.

function generateMultiplicationTable(number) {
  console.log(`Multiplication Table for ${number}`);

  for (let i = 1; i <= 10; i++) {
    const result = number * i;
    console.log(`${number} x ${i} = ${result}`);
  }
}

generateMultiplicationTable(7);
