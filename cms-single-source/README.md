# CMS-opzet met één bron voor serviceprijzen

Deze map maakt plakklare Magento CMS-fragmenten vanuit één prijsbron:
`../JSON files/repair-prijzen.json`.

De bestanden in `cms/` zijn gegenereerde publicatiebestanden. Bewerk prijzen nooit in
die bestanden of in de serviceprijswidgets. Pas prijzen uitsluitend aan in het JSON-bestand
en voer daarna de build opnieuw uit.

## Opbouw

- `src/service-prijzen.js`: generieke frontendlogica voor alle productcategorieën.
- `src/service-prijzen.css`: gedeelde, responsive styling.
- `src/widget-template.html`: gedeelde CMS-markup.
- `scripts/build-cms.mjs`: valideert de bron en maakt alle plakklare CMS-fragmenten.
- `scripts/validate-cms.mjs`: controleert of de CMS-data exact gelijk is aan de brondata.
- `scripts/test-browser.mjs`: test de echte dropdown- en prijsinteractie in Chromium.
- `cms/service-data.html`: inhoud voor de bestaande CMS-pagina `/service-data`.
- `cms/*-serviceprijzen.html`: inhoud voor de afzonderlijke serviceprijspagina’s.

## Publiceren in Magento CMS

1. Voer lokaal `npm run build` uit vanuit deze map.
2. Open de CMS-pagina met URL-key `service-data` in Magento.
3. Gebruik een HTML Code-contenttype en vervang de inhoud door `cms/service-data.html`.
4. Open vervolgens de gewenste serviceprijspagina.
5. Gebruik ook daar een HTML Code-contenttype en plak het bijbehorende bestand uit `cms/`.
6. Sla de pagina’s op en leeg/ververs de relevante Magento full-page cache.
7. Controleer eerst `/service-data`, daarna minimaal één model en reparatie per categorie.

Gebruik voor de bestaande Halo-koppeling dezelfde URL `/service-data`. De JSON blijft
zichtbare tekst binnen een `<pre>`-element, zodat de pagina leesbaar blijft voor bestaande
afnemers. De widgets halen de volledige HTML-pagina op en lezen alleen het element met ID
`repair-prijzen-data`.

## Bestanden per CMS-pagina

| CMS-pagina | Te plakken bestand |
| --- | --- |
| `/service-data` | `cms/service-data.html` |
| iPhone serviceprijzen | `cms/iphone-serviceprijzen.html` |
| iPad serviceprijzen | `cms/ipad-serviceprijzen.html` |
| Mac serviceprijzen | `cms/mac-serviceprijzen.html` |
| Apple Watch serviceprijzen | `cms/watch-serviceprijzen.html` |
| AirPods serviceprijzen | `cms/audio-serviceprijzen.html` |

## Prijzen bijwerken

1. Werk alleen `../JSON files/repair-prijzen.json` bij.
2. Voer `npm run build` en `npm run validate` uit.
3. Kopieer de opnieuw gegenereerde `cms/service-data.html` naar de CMS-pagina.

Voor de optionele browsertest is Playwright nodig. Installeer eenmalig de ontwikkelafhankelijkheden
met `npm install` en voer daarna `npm test` uit. De test gebruikt op macOS automatisch een lokaal
geïnstalleerde Chrome, Chromium of Edge; als geen van deze browsers aanwezig is, kan Playwright om
een eigen browserinstallatie vragen.

De afzonderlijke serviceprijswidgets hoeven bij een prijswijziging niet opnieuw te worden
gepubliceerd. Ze lezen bij iedere paginalaad de actuele inhoud van `/service-data`.

## Bronnen en bekende datagaten

De categorie `audio` bevat de AirPods-serviceprijzen uit `Amac Planner.pdf`, voor het laatst
bijgewerkt op 19 september 2025. Prijssoorten die in de bron als “n.v.t.”, “nog niet mogelijk”
of zonder bedrag staan, worden niet als selecteerbare serviceoptie getoond.

Enkele oudere Mac-modellen hebben `repairs: null`. Deze modellen blijven zichtbaar, maar tonen
dat er geen serviceprijzen beschikbaar zijn. Niet-numerieke waarden zoals “Nog niet mogelijk”
worden als statusmelding getoond en nooit als eurobedrag geformatteerd.

## CMS- en cache-aandachtspunten

- Gebruik het HTML Code-contenttype; een teksteditor kan JSON of scripts aanpassen.
- De widget gebruikt uitsluitend dezelfde origin (`/service-data`), dus er is geen CORS-configuratie nodig.
- De request gebruikt `cache: no-store`, maar Magento/Varnish kan de CMS-pagina alsnog cachen.
- Test na publicatie in een privévenster en controleer of de nieuwste JSON zichtbaar is.
- Als Magento scripts uit CMS-content verwijdert, moet de winkelconfiguratie voor toegestane
  Page Builder HTML/scripts worden gecontroleerd. De huidige servicepagina’s bevatten al inline
  scripts, waardoor deze opzet aansluit op het bestaande patroon.
