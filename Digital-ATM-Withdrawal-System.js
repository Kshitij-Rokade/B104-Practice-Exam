
const readline = require("readline/promises");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {

    let balance = 10000;
    let choice;
    let amount;

    do {

        console.log("\n===== ATM MENU =====");
        console.log("1. Check Balance");
        console.log("2. Deposit Money");
        console.log("3. Withdraw Money");
        console.log("4. Exit");

        choice = Number(await rl.question("Enter your choice: "));

        switch (choice) {

            case 1:
                console.log("Available Balance: Rs.", balance);
                break;

            case 2:

                amount = Number(await rl.question("Enter deposit amount: "));

                if (Number.isFinite(amount) && amount > 0) {
                    balance = balance + amount;

                    console.log("Deposit Successful!");
                    console.log("Updated Balance: Rs.", balance);
                }
                else {
                    console.log("Invalid deposit amount!");
                }

                break;

            case 3:

                amount = Number(await rl.question("Enter withdrawal amount: "));

                if (!Number.isFinite(amount) || amount <= 0) {
                    console.log("Invalid withdrawal amount!");
                }
                else if (amount % 100 !== 0) {
                    console.log("Amount must be a multiple of 100!");
                }
                else if (amount > balance) {
                    console.log("Insufficient Balance!");
                }
                else {
                    balance = balance - amount;

                    console.log("Withdrawal Successful!");
                    console.log("Remaining Balance: Rs.", balance);
                }

                break;

            case 4:
                console.log("Thank you for using ATM!");
                break;

            default:
                console.log("Invalid choice! Try again.");
        }

    } while (choice !== 4);

    rl.close();
}

main();
