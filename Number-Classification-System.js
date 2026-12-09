
const readline = require("readline/promises");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {

    let input = await rl.question("Enter a number: ");
    let num = Number(input);

    if (input.trim() === "" || !Number.isFinite(num)) {
        console.log("Invalid input!");
    }
    else {

        if (num > 0) {
            console.log("Number is Positive");
        }
        else if (num < 0) {
            console.log("Number is Negative");
        }
        else {
            console.log("Number is Zero");
        }

        if (num !== 0 && Number.isInteger(num)) {
            if (num % 2 === 0) {
                console.log("Number is Even");
            }
            else {
                console.log("Number is Odd");
            }
        }

        if (num !== 0 && num % 3 === 0 && num % 5 === 0) {
            console.log("Divisible by both 3 and 5");
        }
        else {
            console.log("Not divisible by both 3 and 5");
        }

        let n = Math.abs(num);

        if (Number.isInteger(n) && n >= 10 && n <= 99) {
            console.log("Two-digit number");
        }
        else if (Number.isInteger(n) && n >= 100 && n <= 999) {
            console.log("Three-digit number");
        }
        else {
            console.log("Other number");
        }
    }

    rl.close();
}

main();
