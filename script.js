function checkEvenOdd(){
let num = document.getElementById("evenOddInput").value;

if(num % 2 == 0){
document.getElementById("evenOddResult").innerText = "Juft son";
}else{
document.getElementById("evenOddResult").innerText = "Toq son";
}
}

function findMax(){
let a = document.getElementById("maxInput1").value;
let b = document.getElementById("maxInput2").value;

if(a > b){
document.getElementById("maxResult").innerText = "Katta son: " + a;
}else{
document.getElementById("maxResult").innerText = "Katta son: " + b;
}
}