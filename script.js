function generateTable() {
    let num1 = parseInt(document.getElementById("num1").value);
    let num2 = parseInt(document.getElementById("num2").value);
    let root = document.getElementById("root");
    let mul = "";

    if (isNaN(num1) || isNaN(num2)) {
        root.innerHTML = "<p>Please enter valid numbers!</p>";
        return;
    }

    for (let n = num1; n <= num2; n++) {
        mul += `<h3>Table of ${n}</h3>`;
        for (let i = 1; i <= 10; i++) {
            mul += `${n} x ${i} = ${n * i}<br>`;
        }
        mul += "<br>";
    }

    root.innerHTML = mul;
}