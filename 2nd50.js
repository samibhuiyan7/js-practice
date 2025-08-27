// 41. Find the second largest number in an array.

function findSecondLargest(arr) {
  if (arr.length < 2) {
    return 'Array must contain at least two elements.';
  }
  const sortedArr = [...arr].sort((a, b) => b - a);

  return sortedArr[1];
}
const numbers = [10, 5, 50, 15, 8, 20];
const secondLargest = findSecondLargest(numbers);
console.log(`The second largest number is: ${secondLargest}`);

// 42. Find the second smallest number in an array.

function findSecondSmallest(arr) {
  if (arr.length < 2) {
    return 'Array must contain at least two elements.';
  }
  const sortedArr = [...arr].sort((a, b) => a - b);

  return sortedArr[1];
}
const number = [10, 5, 50, 15, 8, 20];
const secondSmallest = findSecondSmallest(number);
console.log(`The second smallest number is: ${secondSmallest}`);

// 43. Rotate an array by k positions.

function rotateArray(arr, k) {
  const n = arr.length;
  if (n === 0) return arr;
  k = k % n;
  if (k < 0) {
    k += n;
  }
  const rotatedPart = arr.splice(n - k);
  return rotatedPart.concat(arr);
}
const myArray = [1, 2, 3, 4, 5];
const k = 2;
const rotatedArray = rotateArray(myArray, k);
console.log(rotatedArray);

// 44. Find the missing number in an array from 1 to n.

function findMissingNumber(arr) {
  const n = arr.length + 1;
  const expectedSum = (n * (n + 1)) / 2;
  let actualSum = 0;
  for (let i = 0; i < arr.length; i++) {
    actualSum += arr[i];
  }
  return expectedSum - actualSum;
}
const number1 = [1, 2, 4, 5, 6];
const missingNumber = findMissingNumber(number1);

console.log(`The missing number is: ${missingNumber}`);

// 45. Find all pairs in an array whose sum equals a given number.

function findPairsWithSum(arr, targetSum) {
  const pairs = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === targetSum) {
        pairs.push([arr[i], arr[j]]);
      }
    }
  }

  return pairs;
}
const number2 = [2, 7, 11, 15, 5, 4];
const target = 9;
const foundPairs = findPairsWithSum(number2, target);
console.log(`Array: [${number2}]`);
console.log(`Target sum: ${target}`);
console.log(`Pairs found:`, foundPairs);

// 46. Move all zeroes to the end of an array.

function moveZeroes(arr) {
  let nonZeroPointer = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[nonZeroPointer] = arr[i];
      nonZeroPointer++;
    }
  }
  for (let i = nonZeroPointer; i < arr.length; i++) {
    arr[i] = 0;
  }

  return arr;
}
const myArray1 = [0, 1, 0, 3, 12];
moveZeroes(myArray1);

console.log(myArray1);

// 47. Implement binary search.

function binarySearch(arr, target) {
  let low = 0;
  let high = arr.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] === target) {
      return mid;
    }
    if (arr[mid] < target) {
      low = mid + 1;
    } 
    else {
      high = mid - 1;
    }
  }

  return -1;
}
const sortedNumbers = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
const target2 = 23;
const index = binarySearch(sortedNumbers, target2);
console.log(`The target number ${target} is at index ${index}.`);

// 48. Implement linear search.

function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}
const numbers3 = [4, 2, 7, 1, 9, 5];
const target3 = 7;
const index3 = linearSearch(numbers3, target3);
console.log(`The target number ${target3} is at index ${index3}.`);

// 49. Find the GCD (Greatest Common Divisor) of two numbers.

function findGCD(a, b) {
  while (b) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}
const num1 = 48;
const num2 = 18;
const gcd = findGCD(num1, num2);
console.log(`The GCD of ${num1} and ${num2} is: ${gcd}`);

// 50. Find the LCM (Least Common Multiple) of two numbers.

function findGCD(a, b) {
  while (b) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}
function findLCM(a, b) {
  return Math.abs(a * b) / findGCD(a, b);
}
const numb1 = 12;
const numb2 = 18;
const lcm = findLCM(numb1, numb2);
console.log(`The LCM of ${numb1} and ${numb2} is: ${lcm}`);