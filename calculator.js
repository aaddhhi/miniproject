function calculator(num1,num2,operator){
    switch(operator){
        case "+":
        return num1+num2
        case "-":
        return num1-num2
        case "/":
        if(num2===0){
            return "Not divisible"
        }
        return num1/num2
        default:
            return "Invalid"
    }
}
console.log(calculator(24,12,"+"))