const form=document.getElementById("registrationForm");
form.addEventListener("submit",function(event) {
    event.preventDefault();
    clearErrors();
    let isValid=true;
    const name=document.getElementById("name").value.trim();
    const email=document.getElementById("email").value.trim();
    const mobile=document.getElementById("mobile").value.trim();
    const age=document.getElementById("age").value.trim();
    const password=document.getElementById("password").value;
    const confirmPassword=document.getElementById("confirmPassword").value;
    const terms=document.getElementById("terms").checked;
    
    // const form=document.getElementById("registrationForm")

    //Name Validation

    if(name===""){
        showError("nameError,Minimum 3 Characters required")
        isValid=false
    }
    else if(name.length<3){
        showError("nameError,Minimum 3 characters required")
        isValid=false
    }


    //email validation

    const emailRegex =/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailRegex.test(email)){
        showError("emailEroor,Invalid email")
        isValid=false
    }
    //mobile validation

    const mobileRegex=/^[6-9]\d{9}$/;
    if(!mobileRegex.test(mobile)){
        showError("mobileError,Invalid Mobile Number")
        isValid=false
    }

    //Age verification

    if(age<18){
        showError("ageError,Age must be 18 or above")
        isValid=false
    }

    //Password Validation

    const passwordRegex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    if(!passwordRegex.test(password)){
        showError("passwordError,Password must conatin Uppercase,Lowercase,Numbers,Special Character")
        isValid=false
    }

    //Confirm password

    if(password!==confirmPassword){
        showError("confirmPasswordError,Passwords do not match")
        isValid=false
    }

    //term validation

    if(!terms){
        showError("termsError,Please accept terms and conditions")
        isValid=false
    }


    //---------

    if(isValid){
        document.getElementById("successMessage").innerHTML="Registration Successfull"
        form.reset();
    }



    function showError(){
        document.getElementById(id).innerText=message
    }

    function clearErrors(){
        const errors=document.querySelectorAll(".error")
        errors.forEach(error =>{
            error.innerText=""
        })
        document.getElementById("successMessage").innerText=""
    }
})

