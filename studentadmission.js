function applyAdmission(){
    return Promise.resolve("Application Submitted")
}

function verifyDocuments(){
    return Promise.resolve("Documents Verified")
}
function payFees(){
    return Promise.resolve("Fees Paid")
}

applyAdmission()
.then((msg)=>{
    console.log(msg);
    return verifyDocuments();
})
.then((msg)=>{
    console.log(msg);
    return payFees();
})
.then((msg)=>{
    console.log(msg);
})