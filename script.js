// Problem 1:
function reverseString(str) {
  let reversed = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
function demoReverseString() {
  console.log('Reverse of "hello":', reverseString("hello"));
}

// Problem 2:
function countVowels(str) {
  let count = 0;
  const vowels = 'aeiouAEIOU';
  for (let char of str) {
    if (vowels.includes(char)) count++;
  }
  return count;
}
function demoCountVowels() {
  console.log('Vowels in "programming":', countVowels("programming"));
}

// Problem 3:
function isPalindrome(str) {
  let reversed = '';
  for (let i = str.length - 1; i >= 0; i--) reversed += str[i];
  return str === reversed;
}
function demoPalindrome() {
  console.log('"madam" is palindrome?', isPalindrome("madam"));
  console.log('"hello" is palindrome?', isPalindrome("hello"));
}

// Problem 4: 
function findMax(arr) {
  let max = arr[0];
  for (let num of arr) if (num > max) max = num;
  return max;
}
function demoMaxNumber() {
  console.log('Max of [5,1,9,3]:', findMax([5, 1, 9, 3]));
}

// Problem 5:
function removeDuplicates(arr) {
  const unique = [];
  for (let num of arr) if (!unique.includes(num)) unique.push(num);
  return unique;
}
function demoRemoveDuplicates() {
  console.log('Unique values of [1,2,2,3,4,4]:', removeDuplicates([1,2,2,3,4,4]));
}

// Problem 6: 
function sumArray(arr) {
  let sum = 0;
  for (let num of arr) sum += num;
  return sum;
}
function demoSumArray() {
  console.log('Sum of [1,2,3,4]:', sumArray([1,2,3,4]));
}

// Problem 7: 
function findEvenNumbers(arr) {
  const evens = [];
  for (let num of arr) if (num % 2 === 0) evens.push(num);
  return evens;
}
function demoEvenNumbers() {
  console.log('Even numbers in [1,2,3,4,5,6]:', findEvenNumbers([1,2,3,4,5,6]));
}

// Problem 8: 
function capitalizeWords(str) {
  const words = str.split(' ');
  for (let i = 0; i < words.length; i++) words[i] = words[i][0].toUpperCase() + words[i].slice(1);
  return words.join(' ');
}
function demoCapitalizeWords() {
  console.log('Capitalized: "hello world":', capitalizeWords("hello world"));
}

// Problem 9: 
function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) result *= i;
  return result;
}
function demoFactorial() {
  console.log('Factorial of 5:', factorial(5));
}

// Problem 10: 
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) console.log("PingPong");
    else if (i % 3 === 0) console.log("Ping");
    else if (i % 5 === 0) console.log("Pong");
    else console.log(i);
  }
}
function demoPingPong() {
  pingPong();
}
