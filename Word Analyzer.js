
const readline = require("readline/promises");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {

    let str = await rl.question("Enter a sentence: ");

    let characters = 0;
    let vowels = 0;
    let consonants = 0;
    let spaces = 0;

    let reverse = "";
    let longestWord = "";
    let currentWord = "";

    for (let i = 0; i < str.length; i++) {

        let ch = str[i];

        if (ch === " ") {

            spaces++;

            if (currentWord.length > longestWord.length) {
                longestWord = currentWord;
            }

            currentWord = "";
        }
        else {

            characters++;
            currentWord = currentWord + ch;

            if (ch === 'a' || ch === 'e' ||
                ch === 'i' || ch === 'o' ||
                ch === 'u' || ch === 'A' ||
                ch === 'E' || ch === 'I' ||
                ch === 'O' || ch === 'U') {

                vowels++;
            }

            else if ((ch >= 'a' && ch <= 'z') ||
                     (ch >= 'A' && ch <= 'Z')) {

                consonants++;
            }
        }
    }

    if (currentWord.length > longestWord.length) {
        longestWord = currentWord;
    }

    for (let i = str.length - 1; i >= 0; i--) {
        reverse = reverse + str[i];
    }

    console.log("\n===== WORD ANALYZER =====");

    console.log("Total Characters:", characters);
    console.log("Total Vowels:", vowels);
    console.log("Total Consonants:", consonants);
    console.log("Total Spaces:", spaces);
    console.log("Reverse Sentence:", reverse);
    console.log("Longest Word:", longestWord);

    rl.close();
}

main();
