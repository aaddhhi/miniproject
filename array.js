// function array(arr){
//     let sum=0
//     for(let i=0;i<arr.length;i++){
//         sum+=arr[i]
        
//     }
//     return sum
// }
// let arr=[10,20,30,40]
// console.log(array(arr))
// const array=(arr)=>{
//     let sum=0
//     for(let i=0;i<arr.length;i++){
//         sum+=arr[i]
//     }
//     return sum
// }
// console.log(array([10,20,30,40]))
// const languages=["HTML","CSS","JS"]
// const unique=new Set(languages)
// console.log(unique)
// let len=unique.size
// console.log(len)
// unique.add("python")
// console.log(unique)
// unique.delete("HTML")
// console.log(unique)
// console.log(unique.has("HTML"))
// const nlanguages=[]
// for(const ls of unique){
//     console.log(ls)
//     nlanguages.push(ls)

// }
// console.log(nlanguages)
// console.log(nlanguages.reverse())

// let challende="30 days of javascript"
// console.log(challende)
// console.log(challende.length)
// console.log(challende.toUpperCase())
// console.log(challende.substr(0,2))
// console.log(challende.substring(3,22))
// console.log(challende.includes("script"))
// console.log(challende.split())
// console.log(challende.split(''))
// let company='facebook,google,microsoft,apple,ibm,oracle,amazon'
// console.log(company.split(','))
// console.log(challende.replace("javascript","python"))
// console.log(challende.charAt(15))
// console.log(challende.charCodeAt("j"))
// console.log(challende.indexOf("a"))
// let str='10'
// let num=parseInt(str)
// console.log(typeof(num))
// let sen="i hope this course is not full of jargon"
// console.log(sen.includes("jargon"))


// let num=Math.floor(Math.random()*(100-50+1))+50
// console.log(num)
// let isTrue=4==='4'
// console.log(isTrue)
// let date=new Date()

// console.log(date.getMinutes())
// const prompt=require("prompt-sync")()
// let b=Number(prompt("Enter base:"))
// let h=Number(prompt("enter height:"))
// let area=0.5*b*h
// console.log("The area of triangle is:"+area)
// function letsLearnScope(){
//     const gravity=9.81
//     console.log(gravity)
// }letsLearnScope()
// const person={
//     skills:['html','css','java','javascript']
    
// }
// person.getInfo=function(){
//         let lastSkill=this.skills.splice(0,this.skills.length-1).join(', ')
//         console.log(lastSkill)
//         let last=this.skills.splice(this.skills.length-1)[0]
//     }
// person.getInfo()
function showDateTime(){
    const date1=new Date()
    console.log(date1.getDate())
}
showDateTime()