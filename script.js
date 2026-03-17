const display = document.getElementById('display');
let currentInput = '';
let previousInput = '';
let operation = null;

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (button.classList.contains('number') || button.classList.contains('operator')) {
            if (value === '%') {
                currentInput = (parseFloat(currentInput) / 100).toString();
            } else if (['+', '-', '*', '/'].includes(value)) {
                if (currentInput !== '') {
                    if (previousInput !== '' && operation) {
                        calculate();
                    }
                    operation = value;
                    previousInput = currentInput;
                    currentInput = '';
                }
            } else {
                currentInput += value;
            }
        } else if (button.classList.contains('equals')) {
            calculate();
        } else if (button.classList.contains('clear')) {
            clear();
        } else if (button.classList.contains('backspace')) {
            currentInput = currentInput.slice(0, -1);
        }

        updateDisplay();
    });
});

function calculate() {
    if (previousInput !== '' && currentInput !== '' && operation) {
        try {
            const expression = previousInput + operation + currentInput;
            const result = math.evaluate(expression);
            currentInput = result.toString();
            previousInput = '';
            operation = null;
        } catch (error) {
            currentInput = 'Error';
            previousInput = '';
            operation = null;
        }
    }
}

function clear() {
    currentInput = '';
    previousInput = '';
    operation = null;
}

function updateDisplay() {
    display.value = currentInput || '0';
}