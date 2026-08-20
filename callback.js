// function orderPizza(callback){
//     console.log("Pizza Ordered")

//     setTimeout(()=>{
//         console.log("Pizza delivered")
//         callback()
//     },3000)
// }

// function eatPizza(){
//     console.log("eating pizza")
// }

// orderPizza(eatPizza)





////
function orderFood(callback){
    console.log("Food ordered")

    setTimeout(()=>{
        console.log("Payment Done")
        callback();
    },5000)
}
function foodDelivered(){
    console.log("Food Delivered");
}
orderFood(foodDelivered);