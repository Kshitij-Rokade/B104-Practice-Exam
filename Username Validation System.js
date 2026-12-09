
const readline = require("readline/promises");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {

    let username = await rl.question("Enter username: ");

    let valid = true;
    let hasNumber = false;
    let hasSpace = false;

    if (username.length < 5) {
        valid = false;
        console.log("Username must contain at least 5 characters.");
    }

    for (let i = 0; i < username.length; i++) {

        if (username[i] === " ") {
            hasSpace = true;
        }
    }

    if (hasSpace) {
        valid = false;
        console.log("Username must not contain spaces.");
    }

    let first = username[0];

    if (!((first >= 'A' && first <= 'Z') ||
          (first >= 'a' && first <= 'z'))) {

        valid = false;
        console.log("Username must start with an alphabet.");
    }

    for (let i = 0; i < username.length; i++) {

        if (username[i] >= '0' && username[i] <= '9') {
            hasNumber = true;
        }
    }

    if (!hasNumber) {
        valid = false;
        console.log("Username must contain at least one number.");
    }

    let last = username[username.length - 1];

    if (last >= '0' && last <= '9') {
        valid = false;
        console.log("Username must not end with a number.");
    }

    if (valid) {
        console.log("\nValid Username!");
    }
    else {
        console.log("\nInvalid Username!");
    }

    rl.close();
}

main();
