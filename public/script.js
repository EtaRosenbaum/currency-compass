const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertButton = document.getElementById("convertButton");
const result = document.getElementById("result");
const error = document.getElementById("error");
const swapButton = document.getElementById("swapButton");




swapButton.addEventListener("click", function () {
    const previousFrom = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = previousFrom;

    result.textContent = "";
    error.textContent = "";
});

convertButton.addEventListener("click", async function () {
    const amount = amountInput.value.trim();
    const from = fromCurrency.value;
    const to = toCurrency.value;

    error.textContent = "";
    result.textContent = "";

    if (
        amount === "" ||
        !Number.isFinite(Number(amount)) ||
        Number(amount) <= 0
    ) {
        error.textContent = "Please enter an amount greater than zero.";
        return;
    }

    if (from === to) {
        result.textContent =
            `${Number(amount).toFixed(2)} ${from} = ` +
            `${Number(amount).toFixed(2)} ${to}`;
        return;
    }

    convertButton.disabled = true;
    convertButton.textContent = "Converting...";

    try {
        const params = new URLSearchParams({
            amount: amount,
            from: from,
            to: to
        });

        const response = await fetch(`/api/convert?${params}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "Conversion failed. Please try again."
            );
        }

        if (typeof data.new_amount !== "number") {
            throw new Error(
                "The currency service returned an unexpected response."
            );
        }

        result.textContent =
            `${Number(amount).toLocaleString()} ${from} = ` +
            `${data.new_amount.toLocaleString(undefined, {
                maximumFractionDigits: 4
            })} ${to}`;

    } catch (err) {
        error.textContent = err.message;
    } finally {
        convertButton.disabled = false;
        convertButton.textContent = "Convert Currency";
    }
});