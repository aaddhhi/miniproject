let marks = 65;
let attendance = 74;

if (marks >= 50 && attendance >= 75) {
    console.log("Pass");
}
else if (marks < 50) {
    console.log("Fail - low marks");
}
else if (attendance < 75) {
    console.log("Fail - low attendance");
}