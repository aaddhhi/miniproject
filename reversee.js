let num = 12345
let reverse = 0

while (num > 0) {
    let digit = num % 10
    reverse = reverse * 10 + digit
    num = (num - digit) / 10
}

console.log(reverse)