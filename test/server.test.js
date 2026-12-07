const { before, after, test } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../server");

let server;
let baseUrl;

before(async () => {
    server = app.listen(0, "127.0.0.1");

    await new Promise((resolve) => {
        server.once("listening", resolve);
    });

    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    await new Promise((resolve, reject) => {
        server.close((err) => {
            if (err) reject(err);
            else resolve();
        });
    });
});

test("Rejects an amount of zero", async () => {
    const response = await fetch(
        `${baseUrl}/api/convert?amount=0&from=USD&to=EUR`
    );

    assert.equal(response.status, 400);

    const data = await response.json();
    assert.equal(data.error, "Enter an amount greater than zero.");
});

test("Rejects invalid currency codes", async () => {
    const response = await fetch(
        `${baseUrl}/api/convert?amount=10&from=US&to=EUR`
    );

    assert.equal(response.status, 400);

    const data = await response.json();
    assert.equal(data.error, "Use valid three-letter currency codes.");
});

test("Rejects a negative amount", async () => {
    const response = await fetch(
        `${baseUrl}/api/convert?amount=-5&from=USD&to=EUR`
    );

    assert.equal(response.status, 400);
});