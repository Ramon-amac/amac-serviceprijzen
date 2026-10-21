import assert from "node:assert/strict";
import { createServer } from "node:http";
import { access, readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const projectDirectory = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const cmsDirectory = join(projectDirectory, "cms");

async function findBrowserExecutable() {
    const candidates = [
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/Applications/Chromium.app/Contents/MacOS/Chromium",
        "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"
    ];

    for (const candidate of candidates) {
        try {
            await access(candidate);
            return candidate;
        } catch (error) {
            // Probeer de volgende lokaal geïnstalleerde browser.
        }
    }

    return undefined;
}

const server = createServer(async (request, response) => {
    try {
        const fileName = request.url === "/service-data"
            ? "service-data.html"
            : `${request.url.slice(1) || "iphone"}-serviceprijzen.html`;
        const body = await readFile(join(cmsDirectory, fileName), "utf8");
        response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        response.end(`<!doctype html><html><body>${body}</body></html>`);
    } catch (error) {
        response.writeHead(404);
        response.end("Niet gevonden");
    }
});

await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
const address = server.address();
const baseUrl = `http://127.0.0.1:${address.port}`;
const executablePath = await findBrowserExecutable();
const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {})
});

try {
    const page = await browser.newPage();

    await page.setViewportSize({ width: 1335, height: 700 });
    await page.goto(`${baseUrl}/iphone`);
    await page.waitForSelector("[data-role='family']:not([disabled])");
    const desktopStyles = await page.locator("[data-role='family']").evaluate((select) => {
        const styles = getComputedStyle(select);
        return {
            height: styles.height,
            fontSize: styles.fontSize,
            borderWidth: styles.borderWidth,
            borderRadius: styles.borderRadius,
            backgroundPosition: styles.backgroundPosition,
            paddingLeft: styles.paddingLeft
        };
    });
    assert.deepEqual(desktopStyles, {
        height: "49px",
        fontSize: "16px",
        borderWidth: "1px",
        borderRadius: "6px",
        backgroundPosition: "calc(100% - 19px) 50%",
        paddingLeft: "16px"
    });

    await page.setViewportSize({ width: 390, height: 700 });
    const mobileStyles = await page.locator("[data-role='family']").evaluate((select) => {
        const styles = getComputedStyle(select);
        return { height: styles.height, fontSize: styles.fontSize };
    });
    assert.deepEqual(mobileStyles, { height: "49px", fontSize: "16px" });

    const priceScenarios = [
        { category: "iphone", family: "iphone_16", model: "iphone_16", repair: "battery" },
        { category: "ipad", family: "just_ipad", model: "ipad_10", repair: "battery" },
        { category: "mac", family: "macbook_neo", model: "macbook_neo_2026", repair: "battery" },
        { category: "watch", family: "watch_s10", model: "watch_s10_alu_cell", repair: "battery" },
        { category: "audio", family: "earbuds", model: "airpods_pro_3", repair: "swap" }
    ];

    for (const scenario of priceScenarios) {
        await page.goto(`${baseUrl}/${scenario.category}`);
        await page.waitForSelector("[data-role='family']:not([disabled])");
        await page.selectOption("[data-role='family']", scenario.family);
        await page.selectOption("[data-role='model']", scenario.model);
        await page.selectOption("[data-role='repair']", scenario.repair);
        await page.waitForFunction(() => document.querySelector("[data-role='result']").textContent.includes("€"));
        assert.match(await page.textContent("[data-role='result']"), /Prijsindicatie:.*€/);
    }

    await page.goto(`${baseUrl}/iphone`);
    await page.waitForSelector("[data-role='family']:not([disabled])");
    await page.selectOption("[data-role='family']", "iphone_6s_8");
    await page.selectOption("[data-role='model']", "iphone_6s");
    assert.match(await page.textContent("[data-role='status']"), /niet meer beschikbaar/);

    await page.goto(`${baseUrl}/audio`);
    await page.waitForSelector("[data-role='family']:not([disabled])");
    await page.selectOption("[data-role='family']", "earbuds");
    await page.selectOption("[data-role='model']", "airpods_pro_3");
    assert.deepEqual(
        await page.locator("[data-role='repair'] option").allTextContents(),
        ["Kies je service type", "Vervanging / overige schade", "Verloren"],
        "Een ontbrekende batterijprijs mag niet als serviceoptie worden getoond"
    );

    console.log("Browsertest geslaagd voor alle categorieën, onbeschikbare service en AirPods-prijzen.");
} finally {
    await browser.close();
    await new Promise((resolveClose) => server.close(resolveClose));
}
