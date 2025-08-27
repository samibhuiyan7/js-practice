// 31. Find the longest word in a string.

const sentence = "The quick brown fox jumps over the lazy dog";

function findLongestWord(str) {
  const words = str.split(" ");

  words.sort((a, b) => a.length - b.length);

  return words.pop();
}

const longestWord = findLongestWord(sentence);

console.log(longestWord);

// 32. Reverse the words in a sentence.

function reverseWords(sentence) {
const words = sentence.split(' ');
const reversedWords = words.reverse();
const reversedSentence = reversedWords.join(' ');
return reversedSentence;
}
const originalSentence = "Hello world, this is a test.";
const reversedResult = reverseWords(originalSentence);
console.log(reversedResult);

// 33. Check if two strings are anagrams.

function areAnagrams(str1, str2) {
  const cleanAndSort = (str) => {
    return str.toLowerCase().replace(/[^a-z0-9]/g, '').split('').sort().join('');
  };
  const cleanedStr1 = cleanAndSort(str1);
  const cleanedStr2 = cleanAndSort(str2);
  return cleanedStr1 === cleanedStr2;
}
console.log(areAnagrams('listen', 'silent'));
console.log(areAnagrams('hello', 'world')); 

// 34. Count the frequency of each character in a string.

function countCharacters(str) {
  const charCount = {};
  const normalizedStr = str.toLowerCase();

  for (const char of normalizedStr) {
    if (charCount[char]) {
      charCount[char]++;
    } else {
      charCount[char] = 1;
    }
  }
  return charCount;
}
const sentences = "Hello World";
const frequencies = countCharacters(sentences);

console.log(frequencies);

// 35. Replace all spaces in a string with hyphens.

function replaceSpacesWithHyphens(str) {
  return str.replace(/ /g, '-');
}

const originalString = "hello world from javascript";
const newString = replaceSpacesWithHyphens(originalString);
console.log(newString);

// 36. Remove all special characters from a string.

function removeSpecialCharacters(str) {
  return str.replace(/\[^a-zA-Z0-9 ]/g, '');
}

const originalStrings = "Hello, World! This is a test string with 123.";
const newStrings = removeSpecialCharacters(originalStrings);
console.log(newStrings);

// 37. Generate a random number within a range.

function getRandomNumber(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
const randomNumber = getRandomNumber(1, 10);
console.log(randomNumber);

// 38. Shuffle the elements of an array.

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
const numbers = [1, 2, 3, 4, 5, 6, 7];
console.log("Original array:", numbers);

const shuffledNumbers = shuffleArray(numbers);
console.log("Shuffled array:", shuffledNumbers);

// 39. Flatten a nested array.

function flattenArray(arr) {
  let flattened = [];

  arr.forEach(element => {
    if (Array.isArray(element)) {
      flattened = flattened.concat(flattenArray(element));
    } else {
      flattened.push(element);
    }
  });

  return flattened;
}

const olderArray = [1, [2, 3], 4, [5, [6, 7]]];
const flattenedResult = flattenArray(olderArray);
console.log(flattenedResult);

// 40. Remove falsy values from an array.

const myArray = [0, 1, false, 2, '', 'hello', null, undefined, NaN, 3];

const filteredArray = myArray.filter(Boolean);

console.log(filteredArray);