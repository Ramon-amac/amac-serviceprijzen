import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectDirectory = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourceJsonPath = resolve(projectDirectory, "../JSON files/repair-prijzen.json");
const outputDirectory = join(projectDirectory, "cms");
const categories = ["iphone", "ipad", "mac", "watch", "audio"];

function escapeHtml(value) {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function validateData(data) {
    const errors = [];
    const warnings = [];

    if (!data || data.format !== "models" || !data.categories) {
        errors.push("De rootstructuur moet format='models' en categories bevatten.");
        return { errors, warnings };
    }

    categories.forEach((categoryKey) => {
        const category = data.categories[categoryKey];
        if (!category || !category.families) {
            errors.push(`Categorie '${categoryKey}' ontbreekt of heeft geen families.`);
            return;
        }

        if (Object.keys(category.families).length === 0) {
            warnings.push(`Categorie '${categoryKey}' bevat nog geen modellen.`);
        }

        Object.entries(category.families).forEach(([familyKey, family]) => {
            Object.entries(family.models || {}).forEach(([modelKey, model]) => {
                if (!model.name) {
                    errors.push(`${categoryKey}.${familyKey}.${modelKey} mist een naam.`);
                }

                if (model.repairs === null || model.repairs === undefined) {
                    warnings.push(`${categoryKey}.${familyKey}.${modelKey} heeft geen reparatieprijzen.`);
                    return;
                }

                Object.entries(model.repairs).forEach(([repairKey, value]) => {
                    const validPrice = typeof value === "string" && /^\d+,\d{2}$/.test(value);
                    const validMessage = typeof value === "string" && value.trim().length > 0;
                    if (value !== false && !validPrice && !validMessage) {
                        errors.push(`${categoryKey}.${familyKey}.${modelKey}.${repairKey} heeft een ongeldige waarde.`);
                    }
                    if (validMessage && !validPrice) {
                        warnings.push(`${categoryKey}.${familyKey}.${modelKey}.${repairKey} is een statusmelding: '${value}'.`);
                    }
                });
            });
        });
    });

    return { errors, warnings };
}

const jsonText = await readFile(sourceJsonPath, "utf8");
const data = JSON.parse(jsonText);
const validation = validateData(data);

if (validation.errors.length) {
    throw new Error(`Validatie mislukt:\n- ${validation.errors.join("\n- ")}`);
}

await mkdir(outputDirectory, { recursive: true });

const serviceDataSnippet = `<section aria-labelledby="service-data-title">
    <h1 id="service-data-title">Service Data</h1>
    <pre id="repair-prijzen-data">${escapeHtml(JSON.stringify(data, null, 4))}</pre>
</section>
`;

await writeFile(join(outputDirectory, "service-data.html"), serviceDataSnippet, "utf8");

const [template, css, javascript] = await Promise.all([
    readFile(join(projectDirectory, "src/widget-template.html"), "utf8"),
    readFile(join(projectDirectory, "src/service-prijzen.css"), "utf8"),
    readFile(join(projectDirectory, "src/service-prijzen.js"), "utf8")
]);

for (const category of categories) {
    const widget = template.replaceAll("{{CATEGORY}}", category);
    const cmsSnippet = `<style>\n${css}</style>\n\n${widget}\n<script>\n${javascript}</script>\n`;
    await writeFile(join(outputDirectory, `${category}-serviceprijzen.html`), cmsSnippet, "utf8");
}

console.log(`CMS-bestanden gegenereerd in ${outputDirectory}`);
validation.warnings.forEach((warning) => console.warn(`Waarschuwing: ${warning}`));
