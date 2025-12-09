const display = document.getElementById("display");
const historyList = document.getElementById("history-list");

let currentInput = "";
let lastResult = null;

// Atualiza o display
function updateDisplay(value) {
    display.textContent = value;
}

// Adiciona item ao histórico
function addToHistory(entry) {
    const li = document.createElement("li");
    li.textContent = entry;

    // bônus: permitir clicar para carregar o resultado
    li.addEventListener("click", () => {
        const result = entry.split(" = ")[1];
        currentInput = result;
        updateDisplay(result);
    });

    historyList.appendChild(li);
}

// Ações dos botões
document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.getAttribute("data-value");
        const action = btn.getAttribute("data-action");

        if (action === "clear") {
            currentInput = "";
            updateDisplay("0");
            return;
        }

        if (action === "backspace") {
            currentInput = currentInput.slice(0, -1);
            updateDisplay(currentInput || "0");
            return;
        }

        if (action === "equals") {
            if (!currentInput) return;

            try {
                const result = eval(currentInput);  
                addToHistory(`${currentInput} = ${result}`);
                updateDisplay(result);
                currentInput = String(result);
            } catch {
                updateDisplay("Erro");
                currentInput = "";
            }
            return;
        }

        // Evitar dois operadores seguidos
        if ("+-*/".includes(value) && "+-*/".includes(currentInput.slice(-1))) {
            return;
        }

        // Evitar múltiplos pontos no mesmo número
        if (value === ".") {
            const lastNumber = currentInput.split(/[\+\-\*\/]/).pop();
            if (lastNumber.includes(".")) return;
        }

        currentInput += value;
        updateDisplay(currentInput);
    });
});
