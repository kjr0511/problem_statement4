function reverseNumber() {
    let input = document.getElementById("numberInput").value;
    let output = document.getElementById("output");
    let error = document.getElementById("error");

    output.innerText = "";
    error.innerText = "";

    if (input === "" || isNaN(input)) {
        error.innerText = "❌ Please enter a valid integer";
        return;
    }

    let num = parseInt(input);
    let n = Math.abs(num);
    let rev = 0;

    while (n > 0) {
        let digit = n % 10;
        rev = rev * 10 + digit;
        n = Math.floor(n / 10);
    }
    let result = Math.sign(num) * rev;
    output.innerText = "Reversed Number: " + result;
}
