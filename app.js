// Exercise 1
let a = [
    [1, 2, 1, 24],
    [8, 11, 9, 4],
    [7, 0, 7, 27],
    [7, 4, 28, 14],
    [3, 10, 26, 7]
];

for (let row in a) {
    console.log("row" + row)
    for (let num in a[row]) {
        console.log("" + a[row][num]);
    }
}

let array = [ 'c', 's', 'c', '2', '6', '1' ];
// Exercise 2: Reserve array

for (let i = 0; i < Math.floor(array.length / 2); i++) {
  let j = array.length - 1 - i;
  let temp = array[i];
  array[i] = array[j];
  array[j] = temp;
}
console.log(array);

// Exercise 3 Count numbers
const size = array.length;
let count = 0;
for (let i = 0; i < size; i++) {
    const char = array[i];
    if (char.length === 1 && char >= '0' && char <= '9') {
        count++;
    }
}
console.log(count);

// Exercise 4: Count words in string
let string = "Hello World"
console.log(string.trim().split(/\s+/).length);

// Exercise 5: Comparing 2 strings
const str1 = "Ha Noi";
const str2 = "Ha Noi";
console.log(str1 === str2 ? "Same" : "Different");

// Exercise 6: Find - and replace with _
const chars = ['h', 'o', 'c', '-', 'j', 's', '-', '2', '0', '2', '6'];
for (let i = 0; i < chars.length; i++) {
  if (chars[i] === '-') {
    chars[i] = '_';
  }
}
console.log(chars);