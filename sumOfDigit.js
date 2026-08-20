// let arr=["54","24","3","1"]
// let rev=arr.sort()
// rev.sort((a,b)=>a-b)
// console.log(rev)

// let arr = [5,2,8,1,9];
// for(let i=0;i<arr.length;i++){
//     for(let j=i+1;j<arr.length;j++){
//         if(arr[i]>arr[j]){
//             let temp=arr[i];
//             arr[i]=arr[j];
//             arr[j]=temp;
//         }
//     }
// }

// console.log(arr);

// function fullName(){
//     let firstname="Aadhi"
//     let ssecondname="Ashok"
//     let fullname=firstname+ssecondname
//     console.log(fullname)
// }
// fullName()
// let arr=[45,25,1,2,3]
// let out=arr.filter(n=>n%2==0)
// console.log(out)
// function sumAllNumbers(){
//     let sum=0
//     for(let i=0;i<arguments.length;i++){
//         sum+=arguments[i]
//     }
//     return sum
// }

// console.log(sumAllNumbers(4,5,8))
// console.log(sumAllNumbers(1,2,3))
// let str="javascript";

// let duplicate=[];

// for(let i=0;i<str.length;i++){

//     for(let j=i+1;j<str.length;j++){

//         if(str[i]==str[j] && !duplicate.includes(str[i])){

//             duplicate.push(str[i]);

//         }

//     }

// }

// console.log(duplicate);

// let arr=[1,2,3,2,1];

// for(let i=0;i<arr.length;i++){

//     let count=1;

//     for(let j=i+1;j<arr.length;j++){

//         if(arr[i]==arr[j]){

//             count++;

//         }

//     }

//     let printed=false;

//     for(let k=0;k<i;k++){

//         if(arr[i]==arr[k]){

//             printed=true;

//         }

//     }

//     if(count>1 && !printed){

//         console.log(arr[i]);

//     }

// }

// function isPrime(num) {
//   if (num < 2) return false;
//   for (let i = 2; i <= Math.sqrt(num); i++) {
//     if (num % i === 0) return false;
//   }
//   return true;
// }
// console.log(isPrime(17))
// const greetings=(name='Peter')=>{
//     let message=name+',welcome to javascript'
//     return message
// }
// console.log(greetings())
// console.log(greetings('aadhi'))
// const fullName=(firstName='aadhi',lastNAme='ashok')=>{
//     let fullname=firstName+lastNAme
//     return fullname
// }
// console.log(fullName())
// console.log(fullName('david','smith'))

// const perimeter=(length,width)=>{
//     let perimeter=2*(length + width)
//     return perimeter
// }
// console.log(perimeter(4,2))
// const input=(x,y=4)=>{
//     console.log(x,y)
// }
// input(7)
// input(4,9)
// const circumFerence=(r)=>{
//     let circumFerence=2*Math.PI*r
//     console.log(circumFerence)
// }
// circumFerence(2)
// const columeOfRectPrism=(length,width,height)=>{
//     let volume=length*width*height
//     console.log(volume)
// }
// columeOfRectPrism(2,3,4)
// const speed=(totalDistance,totalTime)=>{
//     let speed=totalDistance/totalTime
//     console.log(speed)
// }
// speed(60,30)
// const findMax=(a,b,c)=>{
//     return (a>=b&&a>=c)?a
//     :(b>=a&&b>=c)?b:
//     c
// }
// console.log(findMax(0,10,5))
// console.log(findMax(0,-10,-2))
// function printArray(arr){
//     arr.forEach(function(value){
//         console.log(value)
//     });
// }
// printArray([10,20,30])
// function swapValues(x,y){
//     [x,y]=[y,x]
//     console.log(x)
//     console.log(y)
// }
// swapValues(3,4)
// function reverseArray(arr){
//     let rev=[]
//     for(let i=arr.length-1;i>=0;i--){
//         rev.push(arr[i])
        
//     }
//     console.log(rev)
// }
// reverseArray([1,2,3,4,5])
// const capitalizeArray=(arr)=>{
//     const newArr=[]
//     for(const element of arr){
//         newArr.push(element.toUpperCase())
//     }
//     console.log(newArr)
// }
// capitalizeArray(['aadhi','amma'])
// let arr=['achan','amma']
// arr.push('achan')
// console.log(arr)
// let arr=[10,20,30,40]
// function removeItem(index){
//     arr.splice(index,1)
//     return arr
// }
// console.log(removeItem(1))

// const sumOfNumbers=(n)=>{
//     let result=0
//     for(let i=1;i<=n;i++){
//         result+=i
//     }
//     return result
// }
// console.log(sumOfNumbers(2))
// const sumOfOdds=(num)=>{
//     let result=0
//     for(let i=1;i<=num;i++){
//         if(i%2!=0){
//             result+=i
//         }
//     }
//     return result
// }
// console.log(sumOfOdds(5))
// function evenAndOdds(num){
//     let odd=0
//     let even=0
//     for(let i=0;i<=num;i++){
//         if(i%2==0){
//             even++
//         }
//         else{
//             odd++
//         }
//     }
//     console.log("The number of odds are:"+odd)
//     console.log("the number of evens are"+even)
// }
// evenAndOdds(100)
// function sum(){
//     let sum=0
//     for(let i=0;i<arguments.length;i++){
//         sum+=arguments[i]
//     }
//     console.log(sum)
// }
// sum(1,2,3,4)
// let numbers=[1,2,3,4]
// let newNums=numbers.map((n,index)=>{
    
//     return n*2
// })
// console.log(newNums.join(','))
// function userIdGeneratedyUser(){
//     const prompt=require("prompt-sync")()
//     let length=Number(prompt("Enter the length of characters"))
//     let count =Number(prompt("Enter the number of ID's"))
//     let characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
//     for(let i=0;i<count;i++){
//         let id=""
//         for(let j=0;j<length;j++){
//             let random=Math.floor(Math.random()*characters.length)
//             id+=characters[random]
//         }
//         console.log(id)
//     }
// }
// userIdGeneratedyUser()
// function shuffledArray(arr){
//     for(let i =arr.length-1;i>0;i--){
//         let random=Math.floor(Math.random()*(i+1))
//         let temp=arr[i]
//         arr[i]=arr[random]
//         arr[random]=temp
//     }
//     return arr
    
// }
// let numbers=[1,2,3,4,5]
// console.log(shuffledArray(numbers))
// function factorial(num){
//     let fact=1
//     for(let i=1;i<=num;i++){
//         fact=fact*i
//     }
//     console.log(fact)
// }
// factorial(5)
// const isEmpty=(value)=>{
//     if(value===""){
//         return true
//     }
//     else{
//         return false
//     }
// }
// console.log(isEmpty(""))
// console.log(isEmpty([10,20,30]))