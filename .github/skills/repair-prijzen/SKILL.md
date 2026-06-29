# Skill: Repair prijzen updaten (volledige dataset)

## Naam
Reparatie prijzen manager.

## Omschrijving
Skill voor het bijwerken van `repair-prijzen.json` in de complete reparatie-dataset.
Doel: nieuwe modellen toevoegen, bestaande tariefregels bijwerken, JSON validatie uitvoeren voor alle categorieën (iPhone, iPad, Mac, Audio, Watch).

## Intenties
- `updateRepairPrijs`
- `addRepairModel`
- `replaceRepairPrices`
- `validateRepairJson`

## Voorwaarden
- Bestand: `/JSON files/repair-prijzen.json`
- Check JSON-schema:
  - `categories.<category>.families.<family>.models.<model>`
  - `repairs` object met numerieke prijsveld strings `"123,45"`
- Acceptabel:
  - bestaande modelnaam => update
  - nieuwe modelnaam => insert
- Ondersteunde categorieën: `iphone`, `ipad`, `mac`, `audio`, `watch`

## Input parameters
- `category` (string), vb. `mac`, `iphone`, `ipad`, `watch`
- `family` (string), vb. `macbook_pro_silicon`, `iphone_16`, `ipad_pro`
- `model` (string), vb. `macbook_pro_14_2025_m5`, `iphone_16_pro_max`
- `naam` (string), vb. `MacBook Pro (14-inch, 2025, M5)`, `iPhone 16 Pro Max`
- `prices` (object)
  - Mogelijke velden: `battery`, `topcase`, `display`, `logicboard`, `swap`, `rearcamera`, `frontcamera`, `bottomspeakers`, `tapticengine`, `keyboard`, `trackpad`, etc.
- `action` (string)
  - `upsert` (voor bijwerken/invoegen)
  - `remove` (optioneel)

## Output
- `success` (bool)
- `message` (string)
- `updatedFile` (path)
- `diff` (optioneel)

## Stappen
1. lees JSON
2. valideer `category` bestaat in `categories`
3. ga naar `categories[category].families[family].models`
4. als `action == remove`:
   - verwijder model key
   - validatie
5. anders `upsert`:
   - zend object:
     - `name`: `naam`
     - `repairs`: `prices`
   - behoud oude velden
6. schrijf terug met `JSON.stringify(data, null, 4)`
7. parse en check validiteit
8. return response

## Voorbeelden

### MacBook voorbeeld
```json
{
  "category": "mac",
  "family": "macbook_neo",
  "model": "macbook_neo_2026",
  "naam": "MacBook Neo (2026)",
  "prices": {
    "battery": "284,72",
    "topcase": "463,80",
    "keyboard": "357,00",
    "trackpad": "197,78",
    "display": "449,46",
    "logicboard": "409,46"
  },
  "action": "upsert"
}
```

### iPhone voorbeeld
```json
{
  "category": "iphone",
  "family": "iphone_16",
  "model": "iphone_16_pro_max",
  "naam": "iPhone 16 Pro Max",
  "prices": {
    "swap": "1061,90",
    "display": "564,93",
    "battery": "125,60",
    "rearcamera": "317,16",
    "frontcamera": "252,29",
    "bottomspeakers": "134,47",
    "frontspeaker": "134,47",
    "rearsystem": "196,65",
    "display_rearglass": "653,95",
    "housing": "750,02",
    "bottommicrophone": "203,56",
    "tapticengine": "134,57"
  },
  "action": "upsert"
}
```

### Watch voorbeeld
```json
{
  "category": "watch",
  "family": "watch_s9",
  "model": "watch_s9_alu_gps",
  "naam": "Apple Watch Series 9 Aluminium (GPS)",
  "prices": {
    "swap": "320,62",
    "battery": "143,61"
  },
  "action": "upsert"
}
```

## Validatie regels
- `category` aanwezig en geldig (iphone/ipad/mac/audio/watch)
- `family` aanwezig
- `model` aanwezig
- `prices` minimaal één prijsveld
- waarden in `"digits,decimals"` format (NL)
- geen duplicate model keys binnen dezelfde family