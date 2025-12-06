// Get the display input element
let display = document.getElementById('display');

// Function to append a value (number or operator) to the display
function appendToDisplay(value) {
    // Check if the current display value is "Error" or "NaN" and clear it
    if (display.value === "Error" || display.value === "NaN" || display.value === "Infinity") {
        display.value = '';
    }
    display.value += value;
}

// Function to clear the entire display
function clearDisplay() {
    display.value = '';
}

// Function to remove the last character (Delete/Backspace)
function backspace() {
    display.value = display.value.slice(0, -1);
}

// Function to calculate the result
function calculate() {
    try {
        // Replace '×' and '÷' with '*' and '/' for JavaScript's eval()
        let expression = display.value.replace(/×/g, '*').replace(/÷/g, '/');

        // Use eval() to calculate the result of the expression
        // Note: In real-world, high-security apps, eval() is often avoided due to security risks. 
        // For a simple personal project like this, it is acceptable.
        let result = eval(expression);

        // Display the result
        display.value = result;

    } catch (error) {
        // If the expression is invalid (e.g., "5++"), display "Error"
        display.value = "Error";
    }
}