let num=45678
let count=0
while(num>0){
    num=(num-(num%10))/10
    count++
}
console.log(count)