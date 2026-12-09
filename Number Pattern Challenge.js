
const readline = require("readline/promises");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {

    let input = await rl.question("Enter a number: ");
    let n = Number(input);

    if (input.trim() === "" || !Number.isInteger(n) || n <= 0) {
        console.log("Enter a valid positive integer!");
    }
    else {

        // Increasing Pattern
        console.log("\nIncreasing Pattern:");

        for (let i = 1; i <= n; i++) {

            let line = "";

            for (let j = 1; j <= i; j++) {
                line = line + j;
            }

            console.log(line);
        }

        // Decreasing Pattern
        console.log("\nDecreasing Pattern:");

        for (let i = n; i >= 1; i--) {

            let line = "";

            for (let j = 1; j <= i; j++) {
                line = line + j;
            }

            console.log(line);
        }
    }

    rl.close();
}

main();
