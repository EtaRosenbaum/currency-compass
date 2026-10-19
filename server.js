
require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_NINJAS_KEY;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

app.get("/api/convert", async (req, res) => {
    const { amount, from, to } = req.query;
    const numericAmount = Number(amount);

    if (
        typeof amount !== "string" ||
        amount.trim() === "" ||
        !Number.isFinite(numericAmount) ||
        numericAmount <= 0
    ) {
        return res.status(400).json({
            error: "Enter an amount greater than zero."
        });
    }

    if (
        typeof from !== "string" ||
        typeof to !== "string" ||
        !/^[A-Za-z]{3}$/.test(from) ||
        !/^[A-Za-z]{3}$/.test(to)
    ) {
        return res.status(400).json({
            error: "Use valid three-letter currency codes."
        });
    }

    if (!API_KEY) {
        return res.status(500).json({
            error: "The server API key has not been configured."
        });
    }

    const params = new URLSearchParams({
        have: from.toUpperCase(),
        want: to.toUpperCase(),
        amount: String(numericAmount)
    });

    try {
        const response = await fetch(
            `https://api.api-ninjas.com/v1/convertcurrency?${params}`,
            {
                headers: { "X-Api-Key": API_KEY },
                signal: AbortSignal.timeout(10000)
            }
        );

        if (!response.ok) {
            console.error("API Ninjas status:", response.status);
            return res.status(502).json({
                error: "The currency service could not complete the conversion."
            });
        }

        const data = await response.json();
        res.json(data);
    } catch (err) {
        console.error("Conversion request failed:", err.message);
        res.status(502).json({
            error: "Could not contact the currency service."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Currency Compass running at http://localhost:${PORT}`);
});