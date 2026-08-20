//functionn expression

let data=function(){
    console.log("Aadhi")
}
data()

//arrow function

let a=()=>{
    console.log("Hii")
}
a()

//callback function

function welcom(name,callback){
    console.log("Hello,",name)
    callback();
}
function sayBye(){
    console.log("Bye")
}
welcom("Aadhi",sayBye)

//

function operation(a,b,callback){
    return callback(a,b)
}
function add(x,y){
    return x+y
}
console.log(operation(12,2,add))