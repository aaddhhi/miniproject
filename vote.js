function vote(age){
    if(age>=18){
        return "Eligible to vote";
    }
    else{
        return "Not eligible";
    }
}
console.log(vote(17));