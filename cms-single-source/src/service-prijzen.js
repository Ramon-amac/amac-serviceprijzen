(function () {
    "use strict";

    var FAMILY_LABELS = {
        iphone_6s_8: "iPhone 6s, 7, 8 en SE",
        iphone_x_11: "iPhone X en 11",
        iphone_12: "iPhone 12",
        iphone_13: "iPhone 13",
        iphone_14: "iPhone 14",
        iphone_15: "iPhone 15",
        iphone_16: "iPhone 16",
        iphone_17: "iPhone 17",
        iphone_air: "iPhone Air",
        just_ipad: "iPad",
        ipad_air: "iPad Air",
        ipad_pro: "iPad Pro",
        ipad_mini: "iPad mini",
        macbook_neo: "MacBook Neo",
        macbook_air: "MacBook Air",
        macbook_pro_intel: "MacBook Pro (Intel)",
        macbook_pro_silicon: "MacBook Pro (Apple silicon)",
        imac: "iMac",
        displays: "Apple displays",
        watch_s1: "Apple Watch Series 1",
        watch_s2: "Apple Watch Series 2",
        watch_s3: "Apple Watch Series 3",
        watch_s4: "Apple Watch Series 4",
        watch_s5: "Apple Watch Series 5",
        watch_s6: "Apple Watch Series 6",
        watch_s7: "Apple Watch Series 7",
        watch_s8: "Apple Watch Series 8",
        watch_s9: "Apple Watch Series 9",
        watch_s10: "Apple Watch Series 10",
        watch_s11: "Apple Watch Series 11",
        watch_se: "Apple Watch SE",
        watch_ultra: "Apple Watch Ultra",
        earbuds: "Oortjes",
        headphones: "Koptelefoons",
        chargingcases: "Oplaadcases"
    };

    var REPAIR_LABELS = {
        swap: "Vervanging / overige schade",
        display: "Scherm",
        battery: "Batterij",
        rearcamera: "Camera (achter)",
        frontcamera: "Camera (voor) / Face ID",
        bottomspeakers: "Speakers (onder)",
        frontspeaker: "Speaker/receiver (voor)",
        rearsystem: "Achterkant",
        rearglass: "Achterglas",
        display_rearglass: "Scherm en achterkant",
        display_rearsystem: "Scherm en achterkant",
        housing: "Behuizing",
        bottommicrophone: "Microfoon (onder)",
        secondary_microphone: "Microfoon (secundair)",
        logicboard: "Moederbord / logic board",
        tapticengine: "Trilmotor",
        topcase: "Top case / behuizing",
        keyboard: "Toetsenbord",
        trackpad: "Trackpad",
        frame: "Behuizing",
        stand: "Standaard / VESA-mount",
        stand_height: "Standaard (kantelbaar/hoogte)",
        vesa_mount: "VESA-mount",
        glass: "Glas",
        usbport: "USB-C-poort",
        rearhousing: "Behuizing (achter)",
        lost: "Verloren",
        one_side_swap: "Linker- of rechterzijde",
        headband: "Hoofdband",
        ear_cushions: "Oorkussens"
    };

    function humanize(value) {
        return value
            .replace(/_/g, " ")
            .replace(/\b\w/g, function (letter) {
                return letter.toUpperCase();
            });
    }

    function setOptions(select, placeholder, options) {
        select.replaceChildren();

        var defaultOption = document.createElement("option");
        defaultOption.value = "";
        defaultOption.textContent = placeholder;
        defaultOption.disabled = true;
        defaultOption.selected = true;
        select.appendChild(defaultOption);

        options.forEach(function (item) {
            var option = document.createElement("option");
            option.value = item.value;
            option.textContent = item.label;
            select.appendChild(option);
        });

        select.disabled = options.length === 0;
    }

    function parseServiceData(html) {
        var parsedDocument = new DOMParser().parseFromString(html, "text/html");
        var dataElement = parsedDocument.querySelector("#repair-prijzen-data");

        if (!dataElement) {
            throw new Error("Het element #repair-prijzen-data ontbreekt op /service-data.");
        }

        try {
            return JSON.parse(dataElement.textContent.trim());
        } catch (error) {
            throw new Error("De JSON op /service-data is ongeldig.");
        }
    }

    function isPrice(value) {
        return typeof value === "string" && /^\d+,\d{2}$/.test(value);
    }

    function formatPrice(value, data) {
        var locale = (data.meta && data.meta.locale) || "nl-NL";
        var currency = (data.meta && data.meta.currency) || "EUR";
        var numericValue = Number(value.replace(",", "."));

        return new Intl.NumberFormat(locale, {
            style: "currency",
            currency: currency
        }).format(numericValue);
    }

    function createWidget(root, data) {
        var categoryKey = root.dataset.category;
        var category = data.categories && data.categories[categoryKey];
        var familySelect = root.querySelector("[data-role='family']");
        var modelSelect = root.querySelector("[data-role='model']");
        var repairSelect = root.querySelector("[data-role='repair']");
        var result = root.querySelector("[data-role='result']");
        var status = root.querySelector("[data-role='status']");

        function showStatus(message, isError) {
            status.textContent = message || "";
            status.classList.toggle("service-prices__status--error", Boolean(isError));
        }

        function clearResult() {
            result.textContent = "";
        }

        if (!category || !category.families) {
            throw new Error("Categorie '" + categoryKey + "' ontbreekt in de prijsdata.");
        }

        var familyEntries = Object.entries(category.families);

        if (familyEntries.length === 0) {
            showStatus("Voor deze productcategorie zijn nog geen prijzen opgenomen.", true);
            return;
        }

        setOptions(
            familySelect,
            "Kies je categorie",
            familyEntries.map(function (entry) {
                var family = entry[1];
                return {
                    value: entry[0],
                    label: family.label || FAMILY_LABELS[entry[0]] || humanize(entry[0])
                };
            })
        );

        function populateModels() {
            clearResult();
            showStatus("");

            var family = category.families[familySelect.value];
            var models = family && family.models ? Object.entries(family.models) : [];

            setOptions(
                modelSelect,
                "Kies je model",
                models.map(function (entry) {
                    return {
                        value: entry[0],
                        label: entry[1].name || humanize(entry[0])
                    };
                })
            );
            setOptions(repairSelect, "Kies je service type", []);
        }

        function populateRepairs() {
            clearResult();
            showStatus("");

            var family = category.families[familySelect.value];
            var model = family && family.models && family.models[modelSelect.value];

            if (!model) {
                setOptions(repairSelect, "Kies je service type", []);
                return;
            }

            if (model.serviceUnavailable) {
                setOptions(repairSelect, "Service niet beschikbaar", []);
                showStatus(
                    model.serviceUnavailableMessage || "Service voor dit model is niet meer beschikbaar.",
                    true
                );
                return;
            }

            var repairs = model.repairs && typeof model.repairs === "object" ? model.repairs : {};
            var repairOptions = Object.keys(repairs)
                .filter(function (key) {
                    return repairs[key] !== false && repairs[key] !== null && repairs[key] !== "";
                })
                .map(function (key) {
                    return {
                        value: key,
                        label: REPAIR_LABELS[key] || (data.repairKeys && data.repairKeys[key]) || humanize(key)
                    };
                });

            setOptions(repairSelect, "Kies je service type", repairOptions);

            if (repairOptions.length === 0) {
                showStatus("Voor dit model zijn geen serviceprijzen beschikbaar.", true);
            }
        }

        function displayPrice() {
            clearResult();
            showStatus("");

            var family = category.families[familySelect.value];
            var model = family && family.models && family.models[modelSelect.value];
            var price = model && model.repairs && model.repairs[repairSelect.value];

            if (isPrice(price)) {
                result.textContent = "Prijsindicatie: " + formatPrice(price, data);
                return;
            }

            if (typeof price === "string" && price.trim()) {
                showStatus(price, true);
                return;
            }

            showStatus("Deze prijsindicatie is helaas niet beschikbaar.", true);
        }

        familySelect.addEventListener("change", populateModels);
        modelSelect.addEventListener("change", populateRepairs);
        repairSelect.addEventListener("change", displayPrice);

        showStatus("");
    }

    async function initialize(root) {
        if (root.dataset.servicePricesInitialized === "true") {
            return;
        }
        root.dataset.servicePricesInitialized = "true";

        var sourceUrl = root.dataset.sourceUrl || "/service-data";
        var status = root.querySelector("[data-role='status']");

        try {
            var response = await fetch(sourceUrl, {
                credentials: "same-origin",
                cache: "no-store",
                headers: { Accept: "text/html" }
            });

            if (!response.ok) {
                throw new Error("/service-data antwoordde met status " + response.status + ".");
            }

            createWidget(root, parseServiceData(await response.text()));
        } catch (error) {
            status.textContent = "De serviceprijzen kunnen momenteel niet worden geladen.";
            status.classList.add("service-prices__status--error");
            root.dataset.loadError = error.message;
        } finally {
            root.classList.remove("service-prices--loading");
        }
    }

    function initializeAll() {
        document.querySelectorAll("[data-service-prices]").forEach(initialize);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeAll, { once: true });
    } else {
        initializeAll();
    }
})();
