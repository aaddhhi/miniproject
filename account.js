let accountActive = true;
let balance = 5000;
let withdrawalAmount = 2000;

if (accountActive) {

    if (balance >= withdrawalAmount) {
        console.log("Withdrawal successful");
    } else {
        console.log("Insufficient balance");
    }

} else {
    console.log("Account is blocked");
}