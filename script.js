function appendToDisplay(value) {
    document.getElementById('display').value += value;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function deleteLast() {
    let display = document.getElementById('display');
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    let display = document.getElementById('display');
    try {
        // Use eval() for simplicity, but be aware of security risks in real-world apps
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}