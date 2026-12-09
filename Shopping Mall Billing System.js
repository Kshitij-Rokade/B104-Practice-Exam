
const readline = require("readline/promises");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {

    let customerName = await rl.question("Enter customer name: ");

    let n = Number(await rl.question("Enter number of products: "));

    let totalAmount = 0;
    let totalQuantity = 0;

    let discount = 0;
    let additionalDiscount = 0;
    let discountRate = 0;
    let finalAmount = 0;

    if (!Number.isInteger(n) || n <= 0) {
        console.log("Invalid number of products!");
        rl.close();
        return;
    }

    for (let i = 1; i <= n; i++) {

        console.log("\nProduct", i);

        let productName = await rl.question("Enter product name: ");

        let priceInput = await rl.question("Enter product price: ");
        let price = Number(priceInput);

        let quantityInput = await rl.question("Enter quantity: ");
        let quantity = Number(quantityInput);

        if (productName.trim() === "" ||
            priceInput.trim() === "" ||
            quantityInput.trim() === "" ||
            !Number.isFinite(price) ||
            !Number.isInteger(quantity) ||
            price < 0 || quantity <= 0) {

            console.log("Invalid product details! Please enter again.");
            i--;
            continue;
        }

        let productTotal = price * quantity;

        totalAmount = totalAmount + productTotal;
        totalQuantity = totalQuantity + quantity;

        console.log("Product Name:", productName);
        console.log("Product Total: Rs.", productTotal);
    }

    if (totalAmount < 1000) {
        discountRate = 0;
    }
    else if (totalAmount < 5000) {
        discountRate = 5;
    }
    else if (totalAmount < 10000) {
        discountRate = 10;
    }
    else {
        discountRate = 15;
    }

    discount = totalAmount * discountRate / 100;

    if (totalQuantity > 5) {
        additionalDiscount = 100;
    }

    finalAmount = totalAmount - discount - additionalDiscount;

    let category;

    if (finalAmount > 10000) {
        category = "Premium Customer";
    }
    else {
        category = "Regular Customer";
    }

    console.log("\n========== FINAL BILL ==========");

    console.log("Customer Name:", customerName);
    console.log("Total Products:", totalQuantity);
    console.log("Total Amount: Rs.", totalAmount);
    console.log("Discount:", discountRate + "%");
    console.log("Discount Amount: Rs.", discount);
    console.log("Additional Discount: Rs.", additionalDiscount);
    console.log("Final Amount: Rs.", finalAmount);
    console.log("Customer Category:", category);

    console.log("================================");

    rl.close();
}

main();
