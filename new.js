let arr=["mango","apple","banana","guava"]
console.log(arr.length)
arr.push("grapes")
console.log(arr)
arr.pop()
console.log(arr)
arr.unshift("Pineapple");
console.log(arr);
arr.shift();
console.log(arr);
let index = arr.indexOf("Mango");
console.log(index);
let exists = arr.includes("Banana");
console.log(exists);
let result = arr.join(" ");
console.log(result);
arr.reverse();
console.log(arr);
arr.sort();
console.log(arr);
let numbers = [40, 10, 30, 20];
numbers.sort((a, b) => a - b);
console.log(numbers);
let newArray = arr.slice(1, 3);
console.log(newArray);
arr.splice(2, 0, "Kiwi");
console.log(arr);
arr.splice(2, 1);
console.log(arr);
arr.splice(2, 1, "Papaya");
console.log(arr);