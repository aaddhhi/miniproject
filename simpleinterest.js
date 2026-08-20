// let num=54
// if(num%2==0){
//     console.log("even")
// }
// else{
//     console.log("odd")
// }
// console.log("-------")
// let num1=52
// if(num1>0){
//     console.log("Positive")
// }
// else if(num==0){
//     console.log("zero")
// }
// else{
//     console.log("Negative")
// }
console.log("------")
let a=4
let b=55
let c=8
if(a>b&&a>c){
    console.log(+a+"is larger")
}
else if(b>a&&b>c){
    console.log(+b+"is larger")
}
else{
    console.log(`${c}`+"is larger")
}
console.log("-----")
let year=2024
if((year%4==0&&year%100!=0)||(year%400==0)){
    console.log("Leap year")
}
else{
    console.log("not an leap year")
}
console.log("----")
let prime=3
let isPrime=true
if(prime<=1){
    isPrime=false
}
else{
    for(let i=2;i<prime;i++){
        if(prime%i==0){
            isPrime=false
            break
        }
    }
}
if(isPrime){
    console.log("Prime number")
}
else{
    console.log("Not prime")
}
console.log("----")
let num2=123
let sum=0
let temp=num2
while(temp>0){
    let digit=temp%10
    sum+=digit
    temp=(temp-digit)/10
}
console.log(sum)
console.log("-----")
let num3=123
let rev=0
let temp1=num3
while(temp1>0){
    let digit1=temp1%10
    rev=(rev*10)+digit1
    temp1=(temp1-digit1)/10
}
console.log(rev)