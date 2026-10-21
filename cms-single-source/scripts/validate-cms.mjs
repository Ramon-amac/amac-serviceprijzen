import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectDirectory = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const cmsDirectory = join(projectDirectory, "cms");
const sourceData = JSON.parse(
    await readFile(resolve(projectDirectory, "../JSON files/repair-prijzen.json"), "utf8")
);

function decodeHtml(value) {
    return value.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

const serviceDataHtml = await readFile(join(cmsDirectory, "service-data.html"), "utf8");
const dataMatch = serviceDataHtml.match(/<pre id="repair-prijzen-data">([\s\S]*?)<\/pre>/);

assert.ok(dataMatch, "#repair-prijzen-data ontbreekt in service-data.html");
assert.deepEqual(JSON.parse(decodeHtml(dataMatch[1])), sourceData, "De CMS-data wijkt af van de bron-JSON");

for (const category of ["iphone", "ipad", "mac", "watch", "audio"]) {
    const html = await readFile(join(cmsDirectory, `${category}-serviceprijzen.html`), "utf8");

    assert.match(html, /data-service-prices/, `Widget ontbreekt voor ${category}`);
    assert.match(html, new RegExp(`data-category="${category}"`), `Onjuiste categorie voor ${category}`);
    assert.match(html, /data-source-url="\/service-data"/, `Onjuiste databron voor ${category}`);
    assert.equal((html.match(/<select/g) || []).length, 3, `Onvolledige dropdowns voor ${category}`);
}

console.log("CMS-structuur en gegenereerde JSON zijn geldig.");
