// 1. length

// Returns the number of characters.

let str="   Java  Script   "
console.log(str.length)
let value1=str.trim()
console.log(value1.length)

// console.log(str.toUpperCase())
// console.log(str.toLowerCase())
// console.log(str.charAt(4))
// console.log(str.indexOf("Script"))
// console.log(str.includes("i"))
// console.log(str.replace("Java","Type"))
// let fruits = "apple,orange,mange,kiwi"
// let res= fruits.split(",")
// console.log(res)
// 1. Spread Operator (...)

// The Spread Operator expands an array or object into individual elements.

// Syntax
// ...array

let arr1=[56,89,90]
let arr2=[...arr1]

console.log(arr2)

let a=[34,89]
let b=[90,12]
let c=[...a,...b]
console.log(c)


let student={
    name:"Aadi",age:22
}

let newData={
    ...student,city :"Kochi"
}

console.log(newData)


// 2. Rest Operator (...)

// The Rest Operator collects multiple values into a single array.
console.log("-------------------------")
function data(...numbers){
    console.log(numbers)

    let total =0
    for(let i of numbers){
        total+=i
    }
   console.log(total)
    
}

data(1,5,6,8,90,12,34,56,78)

console.log("------------------------------")

// 3. map()

// map() is used to transform each element and returns a new array.
// Syntax
// array.map(function)

let datas= [1,2,3,4,5]
console.log(datas)
let result1=datas.map((i)=>i*2)
console.log(result1)

let names =["john","sam","alex"]
let uppercase=names.map((i)=>i.toUpperCase())
console.log(uppercase)

// 4. filter()

// filter() returns elements that satisfy a condition.

let datas2=[7,9,3,6,2,8,44,34,67]
let even =datas2.filter((num)=>num%2==0)
console.log(even)

let ages =[67,12,13,26,71]
let eli=ages.filter((age)=>age>=18)
console.log(eli)

console.log("-----Reduce---------")
// reduce() converts an array into a single value.

// Syntax
// array.reduce((accumulator, currentValue) => {}, initialValue)

// Accumulator → Stores previous result.
// Current Value → Current element.
// Initial Value → Starting value.

let numberSet=[1,2,3,4,5]
let total1 =numberSet.reduce((acc,value)=>{
    return acc+=value

},0)
console.log(total1)