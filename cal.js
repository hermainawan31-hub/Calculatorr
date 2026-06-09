let num1 = "";
let num2 = "";
let op = "";

function appendValue(value) {

    if (op === "") {
        num1 += value;
        document.getElementById("display").value = num1;
    } else {
        num2 += value;
        document.getElementById("display").value = num2;
    }
}

function setOp(operator) {
    op = operator;
}

function clearDisplay() {
    num1 = "";
    num2 = "";
    op = "";
    document.getElementById("display").value = "";
}

function calculate() {

    let answer;

    switch(op) {

        case "+":
            answer = Number(num1) + Number(num2);
            break;

        case "-":
            answer = Number(num1) - Number(num2);
            break;

        case "*":
            answer = Number(num1) * Number(num2);
            break;

        case "/":
            answer = Number(num1) / Number(num2);
            break;

        default:
            answer = "Select Operator";
    }

    document.getElementById("display").value = answer;
}