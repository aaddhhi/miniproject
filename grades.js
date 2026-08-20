function grades(mark){
    if(mark>=90&&mark<=100){
        return "A"
    }
    else if(mark>=75&&mark<=89){
        return "B"
    }
    else if(mark>=60&&mark<=74){
        return "C"
    }
    else if(mark>=50&&mark<=59){
        return "D"
    }
    else{
        return "Fail"
    }
}
console.log(grades(58))