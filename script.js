const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertButton = document.getElementById("convertButton");
const result = document.getElementById("result");
const error = document.getElementById("error");

convertButton.addEventListener("click", function () {
    const amount = Number(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    error.textContent = "";
    result.textContent = "";

    if (amountInput.value.trim() === "" || !Number.isFinite(amount) || amount <= 0) {
        error.textContent = "Please enter an amount greater than zero.";
        return;
    }

    if (from === to) {
        result.textContent =
            `${amount.toFixed(2)} ${from} = ${amount.toFixed(2)} ${to}`;
        return;
    }

    result.textContent =
        `Ready to convert ${amount} ${from} to ${to}. API connection coming next.`;
});