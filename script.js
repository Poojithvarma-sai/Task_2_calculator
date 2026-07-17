const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

// Update Display
function updateDisplay() {
    display.value = expression || "0";
}

// Append Value
function appendValue(value) {
    expression += value;
    updateDisplay();
}

// Clear Display
function clearDisplay() {
    expression = "";
    updateDisplay();
}

// Delete Last Character
function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

// Calculate Result
function calculate() {
    if (expression === "") return;

    try {
        // Convert percentage to division
        let exp = expression.replace(/%/g, "/100");

        const result = Function('"use strict"; return (' + exp + ')')();

        if (result === undefined || isNaN(result)) {
            throw new Error();
        }

        expression = result.toString();
        updateDisplay();

    } catch (error) {
        display.value = "Error";
        expression = "";

        setTimeout(() => {
            updateDisplay();
        }, 1200);
    }
}

// Button Click Events
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;

        switch (value) {

            case "AC":
                clearDisplay();
                break;

            case "DEL":
                deleteLast();
                break;

            case "=":
                calculate();
                break;

            default:
                appendValue(value);

        }

    });

});

// Keyboard Support
document.addEventListener("keydown", (e) => {

    const key = e.key;

    if (!isNaN(key) || "+-*/().".includes(key)) {
        appendValue(key);
    }

    else if (key === "%") {
        appendValue("%");
    }

    else if (key === "Enter") {
        e.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Delete") {
        clearDisplay();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

});

// Initial Display
updateDisplay();