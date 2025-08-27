// 21. Sort an array in ascending order.

const fruits = ["Banana", "Orange", "Apple", "Mango"];

fruits.sort();

console.log(fruits);

// 22. Sort an array in descending order.

const numbers = [40, 100, 1, 5, 25, 10];

numbers.sort(function(a, b) {
  return b - a;
});

console.log(numbers);

// 23. Find the sum of all elements in an array.

const number = [10, 20, 30, 40];
let sum = 0;

for (let i = 0; i < number.length; i++) {
  sum += number[i];
}
console.log(sum);

// 24. Find the index of a given element in an array.

const number1 = [10, 20, 30, 40, 50];
const index = number1.findIndex(num => num > 25);
console.log(index);

// 25. Merge two arrays.

const array1 = [1, 2, 3];
const array2 = [4, 5, 6];

const mergedArray = [...array1, ...array2];

console.log(mergedArray);

// 26. Merge and remove duplicates from two arrays.

const array3 = [1, 2, 3, 4];
const array4 = [3, 4, 5, 6];

const mergedArray1 = [...array3, ...array4];

const uniqueSet = new Set(mergedArray1);

const uniqueArray = [...uniqueSet];

console.log(uniqueArray);

// 27. Find the intersection of two arrays.

const array5 = [1, 2, 3, 4, 5];
const array6 = [4, 5, 6, 7, 8];

const intersection = array5.filter(element => array6.includes(element));

console.log(intersection);

// 28. Find the union of two arrays.

const array7 = [1, 2, 3, 4];
const array8 = [3, 4, 5, 6];

const unionArray = [...new Set([...array7, ...array8])];

console.log(unionArray);

// 29. Count the number of words in a string.

const sentence1 = "The quick brown fox jumps over the lazy dog";
const words = sentence1.split(" ");
const wordCount = words.length;
console.log(wordCount);

// 30. Capitalize the first letter of each word in a sentence.

const sentence = "The quick brown fox jumps over the lazy dog";

const word = sentence.split(" ");
const capitalizedWords = words.map(word => {
  if (word.length > 0) {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }
  return "";
});
const result = capitalizedWords.join(" ");

console.log(result);