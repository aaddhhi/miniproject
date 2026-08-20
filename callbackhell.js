function login(callback){
    setTimeout(()=>{
        console.log("Login Success")
        callback()
    },3000)
}

function selectProduct(callback){
    setTimeout(()=>{
        console.log("Product Selected")
        callback()
    },3000)
}

function payment(callback){
    setTimeout(()=>{
        console.log("Payment Completed")
        callback()
    },3000)
}

login(()=>{
    selectProduct(()=>{
        payment(()=>{
            console.log("Order Confirmed")
        })
    })
})