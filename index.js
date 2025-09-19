let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('.button, .equalBtn, .operator');
let string = "";
let history = [];
let disabledButtons = ["MC", "MR", "M+", "M-", "MS", "%", "1/x", "x^2", "2√x", "+/-"];
let isResult = false;

Array.from(buttons).forEach(button => {
    button.addEventListener('click', (e) => {
        handleInput(e.target.innerHTML.trim());
    });
});

document.addEventListener('keydown', function (event) {
    let key = event.key;
    if (key === "Enter") key = "=";
    if (key === "*") key = "×";
    if (key === "/") key = "÷";
    if (key === "Backspace") key = "⌫";
    if (!isNaN(key) || [".", "+", "-", "×", "÷", "=", "⌫", "C", "CE"].includes(key)) {
        event.preventDefault();
        handleInput(key);
    }
});

function handleInput(btnValue) {
    if (disabledButtons.includes(btnValue)) return;

    if (btnValue === "C" || btnValue === "CE") {
        string = "";
        input.value = "";
        return;
    }
    if (btnValue === "⌫") {
        string = string.slice(0, -1);
        input.value = string;
        return;
    }
    if (btnValue === "=") {
        try {
            let expression = string.replace(/÷/g, "/").replace(/×/g, "*");
            let result = eval(expression);

            input.value = result;
            history.push(result);

            let li = document.createElement("li");
            li.textContent = string + " = " + result;
            document.getElementById("historyList").appendChild(li);

            string = result.toString();
            isResult = true;
        } catch {
            input.value = "Error";
            string = "";
            isResult = false;
        }
        return;
    }

    if (isResult) {
        if (["+", "-", "*", "÷", "×"].includes(btnValue)) {
            string += btnValue;
        } else {
            string = btnValue;
        }
        isResult = false;
    } else {
        string += btnValue;
    }

    input.value = string;
}
