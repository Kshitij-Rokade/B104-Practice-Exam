
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter electricity units consumed: ", function(input) {

    let units = Number(input);

    let charges = 0;
    let surcharge = 0;
    let finalBill = 0;

    if (isNaN(units) || units < 0 || input.trim() === "") {
        console.log("Invalid units!");
    }
    else {
        if (units <= 100) {
            charges = units * 2;
        }
        else if (units <= 200) {
            charges = (100 * 2) + ((units - 100) * 3);
        }
        else {
            charges = (100 * 2) + (100 * 3) + ((units - 200) * 5);
        }

        if (charges > 1000) {
            surcharge = charges * 0.05;
        }

        finalBill = charges + surcharge;

        console.log("\n===== ELECTRICITY BILL =====");
        console.log("Units Consumed:", units);
        console.log("Electricity Charges: Rs.", charges);
        console.log("Surcharge: Rs.", surcharge);
        console.log("Final Bill: Rs.", finalBill);
    }

    rl.close();
});
