function checkEvenOdd() {
    const num = +(document.getElementById("evenOddInput").value);
    const result = (num % 2 === 0) ? "Juft son" : "Toq son";
    document.getElementById("evenOddResult").innerText = result;
}

function findMax() {
    const a = +(document.getElementById("maxInput1").value);
    const b = +(document.getElementById("maxInput2").value);
    const max = (a > b) ? a : b;
    document.getElementById("maxResult").innerText = "Katta son: " + max;
}