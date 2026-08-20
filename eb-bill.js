    let units = 250;
    let bill=0;

    if (units <= 100) {
        bill = units * 1.50;
    }
    else if (units <= 200) {
        bill = units * 2.50;
    }
    else if (units <= 300) {
        bill = units * 4.00;
    }
    else {
        bill = units * 5.00;
    }

    console.log("Electricity Bill = ₹" + bill);