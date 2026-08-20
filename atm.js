function atm(activeAccount,balance,withDrawalAmount){
    if(activeAccount){
        if(balance>=withDrawalAmount){
            return "Withdraw Success"
        }
        else{
            return "Insufficient Balance"
        }
    }
    else{
        return "Account Blocked"
    }
}
console.log(atm(true,5000,2000))