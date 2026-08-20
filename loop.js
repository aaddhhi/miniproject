for(let i=1;i<=10;i++){
    console.log(i)
}
console.log("-----------")
let count=5
while(count<=10){
    console.log(count)
    count++
}
console.log("-----------")

let data=1
do{
    console.log(data)
    data+=2
}while(data<=10)

console.log("-----------")
const fruits=["Apple","Banana","Grapes"]
for(const f of fruits){
    console.log(f)
}

console.log("-----------")
const person={name:"Aadhi",city:"palakkad"}
for(const p in person){
    console.log(p+"-"+person[p])
}
