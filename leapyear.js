// function leapyear(year){
//     if(year%4==0&&year%100!=0){
//         return "Leap year"
//     }
//     else if(year%400==0){
//         return "Leap year"
//     }
//     else{
//         return "Not leap year"
//     }
// }
// console.log(leapyear(2024))
const leapyear=(year)=>{
    if(year%4==0&&year%100!=0){
        return "Leap Year"
    }
    else if(year%400==0){
        return "Leap Year"
    }
    else{
        return "Not an Leap Year"
    }
}
console.log(leapyear(2024))