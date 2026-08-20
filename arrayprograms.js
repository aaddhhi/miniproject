// 1. Arrays

// An array is used to store multiple values in a single variable

let fruits =["apple","Orange","Mango"]
console.log(fruits)

let mixed=["Aadhi","BTech","MERN",30000,67.5,true,"A"]

// console.log(numbers[3])
// console.log(fruits[1])

// Array Functions
// 1. push()

// Adds element(s) to the end of an array.

fruits.push("Kiwi")
console.log(fruits)

// 2. pop()

// Removes the last element from an array.

fruits.pop()
console.log(fruits)


// 3. shift()

// Removes the first element from an array.
fruits.shift()
console.log(fruits)

// 4. unshift()

// Adds element(s) to the beginning of an array.

fruits.unshift("Banana","grapees")

console.log(fruits)

console.log("---------------------------------")
let numbers=[12,89,45,67,32,54]
console.log(numbers)

// 5. slice()

// Extracts a portion of an array without changing the original array.

// Syntax
// array.slice(start, end);

let result=numbers.slice(1,5)
console.log(result)

// 6. splice()

// Adds, removes, or replaces elements in an array.

// Syntax
// array.splice(start, deleteCount, item1, item2);
console.log("------------------------------------")
console.log(numbers)

numbers.splice(1,2) // remove 
console.log(numbers)

numbers.splice(3,0,101,123,345,67,89)  // add
console.log(numbers)

numbers.splice(0,1,25,89)
console.log(numbers)