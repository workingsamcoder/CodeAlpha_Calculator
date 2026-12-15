
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let expression = "";

// Button Click Events
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {

            // Clear everything
            expression = "";
            display.value = "";

        }

        else if (action === "delete") {

            // Delete last character
            expression = expression.slice(0, -1);
            display.value = expression;

        }

        else if (action === "calculate") {

            calculateResult();

        }

        else if (value !== undefined) {

            expression += value;
            display.value = expression;

        }

    });

});

// Calculate Result
function calculateResult() {

    if (expression === "") return;

    try {

        // Allow only calculator characters
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid Input");
        }

        // Evaluate mathematical expression
        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid Result");
        }

        expression = String(
            Number(result.toPrecision(12))
        );

        display.value = expression;

    }

    catch (error) {

        display.value = "Error";
        expression = "";

    }

}

// Keyboard Support
document.addEventListener("keydown", (e) => {

    const key = e.key;

    if (/^[0-9+\-*/%.()]$/.test(key)) {

        expression += key;
        display.value = expression;

    }

    else if (key === "Enter" || key === "=") {

        calculateResult();

    }

    else if (key === "Backspace") {

        expression = expression.slice(0, -1);
        display.value = expression;

    }

    else if (key === "Escape") {

        expression = "";
        display.value = "";

    }

});
