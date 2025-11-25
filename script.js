function press(value) {
    let display = document.getElementById("display");

    if (value === "C") {
        display.value = "";
    } else {
        display.value += value;
    }
}

function calculate() {
    let display = document.getElementById("display");
    try {
        display.value = eval(display.value.replace("×", "*").replace("÷", "/"));
    } catch {
        display.value = "Error";
    }
}