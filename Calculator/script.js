const display = document.getElementById("display");

function append(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let exp = display.value;

        exp = exp.replace(/sin/g, "Math.sin");
        exp = exp.replace(/cos/g, "Math.cos");
        exp = exp.replace(/tan/g, "Math.tan");

        display.value = eval(exp);
    } catch (e) {
        display.value = "Error";
    }
}

/* Keyboard Support */
document.addEventListener("keydown", function(e) {
    if (!isNaN(e.key) || "+-*/().".includes(e.key)) {
        append(e.key);
    }
    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") backspace();
    if (e.key === "Escape") clearDisplay();
});
