let display = document.getElementById('display');
let currentValue = "0";

function updateDisplay() {
    display.innerText = currentValue;
}

function appendNumber(number) {
    if (currentValue === "0" || currentValue === "Error") {
        currentValue = number;
    } else {
        currentValue += number;
    }
    updateDisplay();
}

function appendOperator(operator) {
    const lastChar = currentValue.slice(-1);
    if ("+-*/%".includes(lastChar)) {
        currentValue = currentValue.slice(0, -1) + operator;
    } else {
        currentValue += operator;
    }
    updateDisplay();
}

function clearDisplay() {
    currentValue = "0";
    updateDisplay();
}

function backspace() {
    currentValue = currentValue.slice(0, -1) || "0";
    updateDisplay();
}

function calculateResult() {
    try {
        currentValue = eval(currentValue).toString();
    } catch {
        currentValue = "Error";
    }
    updateDisplay();
}
