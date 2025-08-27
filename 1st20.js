// 11. Reverse a string.

function reverseString(str) {
  return str.split('').reverse().join('');
}

const originalString = "hello";
const reversedString = reverseString(originalString);
console.log(reversedString);

// 12. Check if a string is a palindrome.

function isPalindrome(str) {
  const cleanedStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  const reversedStr = cleanedStr.split('').reverse().join('');
  
  return cleanedStr === reversedStr;
}
console.log(isPalindrome("A man, a plan, a canal: Panama")); 

// 13. Count vowels in a string.

function countVowels(str) {
  const matches = str.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}
console.log(countVowels("Welcome to the kawlun hell"));

// 14. Find the factorial of a number.

function factorialRecursive(n) {
  if (n === 0) {
    return 1;
  }
  return n * factorialRecursive(n - 1);
}

console.log(factorialRecursive(5));

// 15. Generate the first n Fibonacci numbers.

function fibonacci(n) {
  if (n <= 0) {
    return [];
  }
  if (n === 1) {
    return [0];
  }
  
  const sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    const nextNumber = sequence[i - 1] + sequence[i - 2];
    sequence.push(nextNumber);
  }
  
  return sequence;
}
console.log(fibonacci(5));

// 16. Find the largest element in an array.

function findLargestElement(arr) {
  return Math.max(...arr);
}

const numbers = [12, 5, 90, 7, 34];
console.log(findLargestElement(numbers));

// 17. Find the smallest element in an array.

function findSmallestElement(arr) {
  return Math.min(...arr);
}

const numbersmall
= [12, 5, 90, 7, 34];
console.log(findSmallestElement(numbersmall));

// 18. Calculate the average of an array.

let numbersarray = [10, 20, 30, 40, 50];
let sum = 0;

for (let i = 0; i < numbersarray.length; i++) {
  sum += numbersarray[i];
}
let average = sum / numbersarray.length;

console.log(`The average is: ${average}`);

// 19. Check if an element exists in an array.

const items = [
  { id: 1, name: 'laptop' },
  { id: 2, name: 'mouse' }
];

const hasLaptop = items.some(item => item.name === 'laptop');
console.log(hasLaptop);

// 20. Remove duplicates from an array.

const numberso = [1, 2, 3, 4, 3, 2, 1];

const uniqueNumbers = numberso.filter((element, index) => {
  return numberso.indexOf(element) === index;
});
console.log(uniqueNumbers);