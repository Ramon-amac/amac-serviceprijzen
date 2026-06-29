// BASIC STARTING VALUES FOR VARIABLES
var sessionCategorie = null;
var sessionDevice = null;
var sessionSeries = null;
var fillediPhoneModels = false;
var fillediPhoneIssues = false;
var filledMacModels = false;
var filledMacIssues = false;
var fillediPadModels = false;
var fillediPadIssues = false;
var filledWatchSeries = false;
var filledWatchModels = false;
var filledWatchIssues = false;
var filledAirPodsModels = false;
var filledAirPodsBudsIssues = false;
var filledAirPodsCaseIssues = false;
var switchedPrice = false;
var firstDropdownEmpty = true;
var secondDropdownEmpty = true;
var setIssue = "empty";
var partFamIssue = null;
var watchPartFamIssue = null;
var airpodsPartFamIssue = null;
var finalPrice = null;
var repairPrice = null;
var repairSubtitle = null;
var deviceFromFirstDropdown = null;
var issueFromDropdown = null;
var qualityProgramTitle = null;
var qualityProgramText = null;
var uppercaseSetIssue = null;
var deviceSetIssue = null;
var completeWatchModel = null;
var watchIssue = null;
var airpodsCategorie = null;
var currentCompatWatches = null;
var invalidCombo = false;
var resetting = false;
var newiPhoneBattery = "102,74";
var oldiPhoneBattery = "84,95";
var iPhone14Battery = "109,08";
var watchCompatModels = [
    "sport",
    "stainless_steel",
    "aluminium",
    "edition",
    "aluminium_nike_gps",
    "aluminium_nike_cellular",
    "stainless_hermes",
    "edition_ceramic",
    "edition_titanium",
    "aluminium_gps",
    "aluminium_cellular",
    "ultra_cellular",
];
// CREATE QUALITY PROGRAM OBJECTS
var mbpr15battery = new QualityPrograms(
    "Brandveiligheidsrisico accu",
    "batteryissue",
    "battery",
    "Brandveiligheidsrisico accu",
    'Heb je een 15-inch MacBook Pro Retina van tussen september 2015 en februari 2017? Dan kan er een brandveiligheidsrisico zijn. Check of jouw MacBook in aanmerking komt bij <a href="https://support.apple.com/nl-nl/15-inch-macbook-pro-battery-recall" class="link-underlined-white" target="_blank">Apple Support</a> en kom bij ons langs voor reparatie! '
);
var iphone12sound = new QualityPrograms(
    "iPhone 12 audio issue",
    "audioissue",
    "displayspeaker",
    "Mogelijke dekking kwaliteitsprogramma",
    "Heb je een iPhone 12 (niet mini) of iPhone 12 Pro (niet Pro Max) die geen geluid geeft tijdens het bellen en komt ie uit de periode tussen oktober 2020 en april 2021? Dan wordt de reparatie van je iPhone mogelijk gedekt onder het kwaliteitsprogramma van Apple. Vraag bij jouw Amac naar meer informatie.<br>Het programma biedt dekking voor in aanmerking komende iPhone 12- of iPhone 12 Pro-apparaten gedurende drie jaar na de eerste detailhandelverkoop van het apparaat."
);
var series6display = new QualityPrograms(
    "Series 6 40mm display",
    "displayissue",
    "display",
    "Mogelijke dekking kwaliteitsprogramma",
    'Heb je een Apple Watch Series 6 40mm uit de periode tussen april 2021 en september 2021 waarvan het scherm blanco blijft? Dan wordt de reparatie van je Apple Watch mogelijk gedekt onder het kwaliteitsprogramma van Apple. Check of jouw Apple Watch in aanmerking komt bij <a href="https://support.apple.com/nl-nl/apple-watch-series6-service-program-for-blank-screen-issue" class="link-underlined-white" target="_blank">Apple Support</a> en kom bij ons langs voor reparatie! Het programma geldt voor in aanmerking komende Apple Watch Series 6-modellen gedurende twee jaar na de eerste detailhandelverkoop van het apparaat.'
);
var butterflyKeyboard = new QualityPrograms(
    "Keyboard issue",
    "butterflyKeyboard",
    "keyboard",
    "Mogelijke dekking kwaliteitsprogramma",
    "Heeft jouw MacBook last van onverwacht herhalende tekens, letters die niet verschijnen of toetsen die plakkerig voelen? Dan valt jouw MacBook mogelijk onder de dekking van het kwaliteitsprogramma van Apple. Vraag bij jouw Amac naar meer informatie.<br>Het programma geldt voor in aanmerking komende MacBook-, MacBook Air- en MacBook Pro-modellen gedurende een periode van 4 jaar na de eerste verkoopdatum van het apparaat."
);
var cracklingaudio = new QualityPrograms(
    "Krakend geluid",
    "cracklingaudio",
    "audioquality",
    "Mogelijke dekking kwaliteitsprogramma",
    "Heb je AirPods Pro (1e gen) van vóór oktober 2020 waarvan het geluid kraakt/ knettert, statische geluiden geeft en actieve ruisonderdrukking niet goed werkt? Dan vallen jouw AirPods mogelijk onder de dekking van het kwaliteitsprogramma van Apple. Vraag bij jouw Amac naar meer informatie.<br>Het programma biedt dekking voor getroffen AirPods Pro gedurende drie jaar na de eerste detailhandelverkoop van het apparaat."
);
var emptyQP = new QualityPrograms("empty", "empty", "empty", "empty", "empty");
// CREATING QUALITY PROGRAM ISSUES METHOD
function QualityPrograms(name, value, withpart, title, text) {
    this.name = name;
    this.value = value;
    this.withpart = withpart;
    this.title = title;
    this.text = text;
}
var modalTexts = [
    {
        category: "iphone",
        partfam: "display",
        title: "Scherm vervanging",
        text: "Wanneer het scherm van je iPhone niet meer goed functioneert of beschadigd is, kunnen we deze in zijn geheel vervangen. Let wel dat het frame recht moet zijn zodat er weer een nieuw scherm in past. Verwijderde screenprotectors worden bij deze reparaties niet vergoed.<br>Het scherm van een iPhone wordt ook vervangen wanneer er klachten zijn met de oorspeaker (iPhone 12 en ouder) of thuisknop (iPhone 8 en ouder of iPhone SE-modellen), omdat dit één onderdeel is met het scherm.",
    },
    {
        category: "iphone",
        partfam: "battery",
        title: "Batterij vervanging",
        text: "Wanneer de accu van je iPhone niet meer goed functioneert of is versleten, kunnen we deze vervangen voor een nieuwe zodat je weer 100% batterijgezondheid hebt. Wanneer een iPhone traag wordt of niet meer aan wil gaan, kan een accu vervanging voldoende zijn om deze problemen op te lossen.",
    },
    {
        category: "iphone",
        partfam: "rearcamera",
        title: "Camera (achter) vervanging",
        text: "Wanneer de achterste camera van je iPhone niet meer goed functioneert, kunnen we de cameramodule vervangen.",
    },
    {
        category: "iphone",
        partfam: "bottomspeakers",
        title: "Speakers (onder) vervanging",
        text: "Wanneer de onderste speaker van je iPhone niet meer goed functioneert, proberen we deze eerst schoon te maken om te zien of dit het probleem oplost, zo niet. Dan vervangen we de speaker.",
    },
    {
        category: "iphone",
        partfam: "tapticengine",
        title: "Trilmotor vervanging",
        text: "Wanneer de Taptic Engine (trilmotor) van je iPhone niet meer goed functioneert, kunnen we deze module vervangen.",
    },
    {
        category: "iphone",
        partfam: "swap",
        title: "Hele iPhone vervanging",
        text: "Wanneer een iPhone niet meer aan wil gaan, te beschadigd is of vochtschade heeft, wordt deze in zijn geheel vervangen voor een goed functionerende. Het gaat dan altijd om precies hetzelfdfe model en kan niet worden ge-upgrade. De vervangende toestellen zijn of helemaal nieuw of remanifactured. Remanifactured toestellen zijn precies hetzelfde en gaan door dezelfde kwaliteit tests zoals nieuwe toestellen, maar kunnen een gebruikt (niet-slijtage) onderdeel bevatten zoals de camera. De behuizing, het scherm en de accu zijn altijd nieuw. Er kan niet gekozen worden voor een nieuwe of remanifactured omdat ze beiden even goed zijn. <strong>Toestellen zijn nooit refurbished (tweedehands).</strong><br>Zorg (indien mogelijk) altijd voor een backup van de data aangezien de iPhone gewist wordt en terug wordt gestuurd naar Apple. <strong>Amac is nooit verantwoordelijk of aansprakelijk voor data verlies.</strong>",
    },
    {
        category: "iphone",
        partfam: "rearglass",
        title: "Achter glas vervanging",
        text: "Vanaf de iPhone 14 en 14 Plus is het achterglas van de iPhone los te vervangen. Is deze gebarsten? Dan hoeven deze toestellen niet meer een nieuw achter frame of helemaal omgeruild te worden!",
    },
    {
        category: "iphone",
        partfam: "rearsystem",
        title: "Achter frame vervanging",
        text: "Wanneer het achter glas van de iPhone gebarsten is of er een defect is met bijvoorbeeld het moederbord, Face-ID, draadloze oplader of oplaadpoort, dan kan het achter frame met al deze onderdelen vervangen worden vanaf iPhone 12-modellen. Het originele scherm en camera (waar geen klachten mee zijn) worden dan in het nieuwe frame teruggeplaatst. Bij iPhone 14 en 14 Plus wordt ook de achterste glasplaat teruggezet. Is deze juist beschadigd bij deze modellen? Kies dan voor de vervanging van het achterglas.<br>Zorg (indien mogelijk) altijd voor een backup van de data aangezien deze reparatie ook het moederbord (met opslag) vervangt en terug wordt gestuurd naar Apple. <strong>Amac is nooit verantwoordelijk of aansprakelijk voor data verlies.</strong>",
    },
    {
        category: "iphone",
        partfam: "earspeaker",
        title: "Oorspeaker vervanging",
        text: "Wanneer de oorspeaker van je iPhone niet meer goed functioneert, kunnen we vanaf iPhone 13-modellen deze speaker los vervangen zonder daarbij het hele scherm te moeten vervangen.",
    },
    {
        category: "mac",
        partfam: "display",
        title: "Scherm vervanging",
        text: "Blijft het scherm van je MacBook zwart? Heeft hij gekke kleuren of is hij gewoon gebarsten? Dan kunnen we deze vervangen. Het scherm wordt ook vervangen wanneer er klachten zijn met bijvoorbeeld de webcam, omdat dit niet los te vervangen is.",
    },
    {
        category: "mac",
        partfam: "topcase",
        title: "Topcase met accu vervanging",
        text: "Dit model MacBook heeft de topcase (aluminium frame), toetsenbord, trackpad en accu aan elkaar vast zitten als één onderdeel. Deze onderdelen zijn dus niet los te vervangen en worden altijd tegelijk vervangen. Vraag bij jouw Amac naar meer informatie voor jouw situatie.",
    },
    {
        category: "mac",
        partfam: "randomshutdown",
        title: "Bij willekeurig uitschakelen",
        text: "Wanneer een Mac willekeurig uitschakelt, kan dit door heel veel factoren komen. Is het vochtschade? Is het een fabrieksfout? Is het kortsluiting? Dit moeten we eerst onderzoeken voor we een prijs kunnen geven.",
    },
    {
        category: "mac",
        partfam: "mainlogicboard",
        title: "Moederbord vervanging",
        text: "Wanneer het moederbord van je MacBook niet meer goed functioneert, kunnen we deze vervangen. Meestal gaat dit wel gepaard met data verlies dus zorg altijd voor een backup want Amac is niet verantwoordelijk en aansprakelijk voor je data.",
    },
    {
        category: "mac",
        partfam: "liquiddamage",
        title: "Bij vochtschade",
        text: "Bij vochtschade in een MacBook moeten we altijd onderzoeken welke onderdelen in contact zijn geweest met vocht. Al deze onderdelen moeten dan vervangen worden om een succesvolle reparatie te kunnen garanderen. Na dit onderzoek krijg je een offerte en kan je kiezen of je deze accepteert of niet.",
    },
    {
        category: "mac",
        partfam: "batteryonly",
        title: "Accu vervanging",
        text: "Bij sommige MacBook is de accu los te vervangen, net zoals bij deze. Gaat je accu snel leeg, kan je niet meer zonder oplader op pad of drukt de accu de onderplaat open? Dan kunnen wij je accu veilig vervangen voor een nieuwe!",
    },
    {
        category: "mac",
        partfam: "batterybottomcase",
        title: "Onderplaat met accu vervanging",
        text: "Dit model MacBook heeft zijn accu aan de aluminium onderplaat zitten. Deze worden dus tegelijk vervangen. Gaat je accu snel leeg, kan je niet meer zonder oplader op pad of drukt de accu de onderplaat open? Dan kunnen wij je accu veilig vervangen voor een nieuwe!",
    },
    {
        category: "ipad",
        partfam: "swap",
        title: "Hele iPad vervanging",
        text: "iPads worden nooit gerepareerd maar altijd vervangen. Heb je dus een probleem met de hardware van je iPad? Dan wordt deze vervangen voor een andere. Zorg (indien mogelijk) altijd voor een backup van de data aangezien de iPad gewist wordt en terug wordt gestuurd naar Apple. <strong>Amac is nooit verantwoordelijk of aansprakelijk voor data verlies.</strong><br>Heb je een probleem met de accu van je iPad? Dan kan hier een ander tarief voor gelden.",
    },
    {
        category: "ipad",
        partfam: "battery",
        title: "Hele iPad vervanging vanwege accu",
        text: "Gaat je iPad snel leeg? Als de iPad dit ook bewijst uit de diagnosetests, dan kan de hele iPad worden omgeruild voor een verlaagde prijs van alleen de accu (aangezien iPads nooit gerepareerd worden).",
    },
    {
        category: "watch",
        partfam: "swap",
        title: "Hele Apple Watch vervanging",
        text: "Apple Watches worden nooit gerepareerd maar altijd vervangen. Heb je dus een probleem met de hardware van je Apple Watch? Dan wordt deze vervangen voor een andere. Zorg (indien mogelijk) altijd voor een backup van de data aangezien de Apple Watch gewist wordt en terug wordt gestuurd naar Apple. <strong>Amac is nooit verantwoordelijk of aansprakelijk voor data verlies.</strong><br>Heb je een probleem met de accu van je Apple Watch? Dan kan hier een ander tarief voor gelden. Apple Watches worden in deze processen altijd opgestuurd naar het depot van Apple waardoor de reparatie mogelijk iets langer kan duren dan normaal.",
    },
    {
        category: "watch",
        partfam: "battery",
        title: "Hele Apple Watch vervanging vanwege accu",
        text: "Gaat je Apple Watch snel leeg? Als de Apple Watch dit ook bewijst uit de diagnosetests, dan kan de hele Apple Watch worden omgeruild voor een verlaagde prijs van alleen de accu (aangezien Apple Watches nooit gerepareerd worden).",
    },
    {
        category: "airpods",
        partfam: "airpodswap",
        title: "AirPod vervanging",
        text: "AirPods worden nooit gerepareerd maar altijd vervangen. Heb je dus een probleem met de hardware van je AirPods? Dan wordt deze vervangen voor een andere. Heb je een probleem met de accu van je AirPods? Dan kan hier een ander tarief voor gelden.",
    },
    {
        category: "airpods",
        partfam: "battery",
        title: "AirPod vervanging vanwege accu",
        text: "Gaan je AirPods snel leeg? Als de AirPods dit ook bewijst uit de diagnosetests, dan kan/ kunnen de AirPods worden omgeruild voor een verlaagde prijs van alleen de accu (aangezien AirPods nooit gerepareerd worden).",
    },
    {
        category: "airpods",
        partfam: "chargingcase",
        title: "Charging Case vervanging",
        text: "AirPods Charging Cases worden nooit gerepareerd maar altijd vervangen. Heb je dus een probleem met de hardware van je AirPods Charging Case? Dan wordt deze vervangen voor een andere. Heb je een probleem met de accu van je AirPods Charging Case? Dan kan hier een ander tarief gelden dan bij schade of verlies.",
    },
];

// IPHONE MODELS
var iphoneModels = [
    {
        id: 0,
        name: "iPhone 5s",
        value: "iphone_5s",
        looksfam: "iphone_5s",
        biometrics: "touchid",
        swap: "411,24",
        display: "179,-",
        battery: oldiPhoneBattery,
        rearcamera: "103,05",
        frontcamera: null,
        bottomspeakers: "94,64",
        displayspeaker: null,
        rearglass: null,
        rearsystem: null,
        tapticengine: "62,93",
        lacksrepairoptions: [
            "iphoneRearhousing",
            "iphoneFrontcam",
            "iphoneDisplayspeaker",
            "iphoneRearglass",
        ],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 1,
        name: "iPhone 6",
        value: "iphone_6",
        looksfam: "iphone_6",
        biometrics: "touchid",
        swap: "445,29",
        display: "179,-",
        battery: oldiPhoneBattery,
        rearcamera: "103,05",
        frontcamera: null,
        bottomspeakers: "94,64",
        displayspeaker: null,
        rearglass: null,
        rearsystem: null,
        tapticengine: "67,68",
        lacksrepairoptions: [
            "iphoneRearhousing",
            "iphoneFrontcam",
            "iphoneDisplayspeaker",
            "iphoneRearglass",
        ],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 2,
        name: "iPhone 6 Plus",
        value: "iphone_6_plus",
        looksfam: "iphone_6",
        biometrics: "touchid",
        swap: "486,13",
        display: "199,-",
        battery: oldiPhoneBattery,
        rearcamera: "103,05",
        frontcamera: null,
        bottomspeakers: "94,64",
        displayspeaker: null,
        rearglass: null,
        rearsystem: null,
        tapticengine: "67,68",
        lacksrepairoptions: [
            "iphoneRearhousing",
            "iphoneFrontcam",
            "iphoneDisplayspeaker",
            "iphoneRearglass",
        ],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 3,
        name: "iPhone 6s",
        value: "iphone_6s",
        looksfam: "iphone_6s",
        biometrics: "touchid",
        swap: "445,29",
        display: "206,95",
        battery: oldiPhoneBattery,
        rearcamera: "121,36",
        frontcamera: null,
        bottomspeakers: null,
        displayspeaker: null,
        rearglass: null,
        rearsystem: null,
        tapticengine: null,
        lacksrepairoptions: [
            "iphoneRearhousing",
            "iphoneBottomspeakers",
            "iphoneTapticengine",
            "iphoneRearglass",
        ],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 4,
        name: "iPhone 6s Plus",
        value: "iphone_6s_plus",
        looksfam: "iphone_6s",
        biometrics: "touchid",
        swap: "486,13",
        display: "228,62",
        battery: oldiPhoneBattery,
        rearcamera: "121,36",
        frontcamera: null,
        bottomspeakers: null,
        displayspeaker: null,
        rearglass: null,
        rearsystem: null,
        tapticengine: null,
        lacksrepairoptions: [
            "iphoneRearhousing",
            "iphoneBottomspeakers",
            "iphoneTapticengine",
            "iphoneRearglass",
        ],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 5,
        name: "iPhone SE (1e Generatie)",
        value: "iphone_se_1",
        looksfam: "iphone_se_1",
        biometrics: "touchid",
        swap: "361,32",
        display: "179,-",
        battery: oldiPhoneBattery,
        rearcamera: "121,36",
        frontcamera: "179,-",
        bottomspeakers: "134,45",
        displayspeaker: null,
        rearglass: null,
        rearsystem: null,
        tapticengine: "58,32",
        lacksrepairoptions: ["iphoneRearhousing", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 6,
        name: "iPhone 7",
        value: "iphone_7",
        looksfam: "iphone_7",
        biometrics: "touchid",
        swap: "409,99",
        display: "206,95",
        battery: oldiPhoneBattery,
        rearcamera: "121,36",
        frontcamera: "206,95",
        bottomspeakers: "134,45",
        displayspeaker: "206,95",
        rearglass: null,
        rearsystem: null,
        tapticengine: "86,71",
        lacksrepairoptions: ["iphoneRearhousing", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 7,
        name: "iPhone 7 Plus",
        value: "iphone_7_plus",
        looksfam: "iphone_7",
        biometrics: "touchid",
        swap: "502,02",
        display: "228,62",
        battery: oldiPhoneBattery,
        rearcamera: "139,66",
        frontcamera: "228,62",
        bottomspeakers: "134,45",
        displayspeaker: "228,62",
        rearglass: null,
        rearsystem: null,
        tapticengine: "86,71",
        lacksrepairoptions: ["iphoneRearhousing", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 8,
        name: "iPhone 8",
        value: "iphone_8",
        looksfam: "iphone_8",
        biometrics: "touchid",
        swap: "490,78",
        display: "206,95",
        battery: oldiPhoneBattery,
        rearcamera: "121,36",
        frontcamera: "206,95",
        bottomspeakers: null,
        displayspeaker: "206,95",
        rearglass: null,
        rearsystem: null,
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneBottomspeakers", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 9,
        name: "iPhone 8 Plus",
        value: "iphone_8_plus",
        looksfam: "iphone_8",
        biometrics: "touchid",
        swap: "502,02",
        display: "228,62",
        battery: oldiPhoneBattery,
        rearcamera: "139,66",
        frontcamera: null,
        bottomspeakers: null,
        displayspeaker: "228,62",
        rearglass: null,
        rearsystem: null,
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneBottomspeakers", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 10,
        name: "iPhone X",
        value: "iphone_x",
        looksfam: "iphone_x",
        biometrics: "faceid",
        swap: "790,41",
        display: "383,19",
        battery: newiPhoneBattery,
        rearcamera: "139,66",
        frontcamera: "231,17",
        bottomspeakers: "134,45",
        displayspeaker: "383,19",
        rearglass: null,
        rearsystem: null,
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 11,
        name: "iPhone Xs",
        value: "iphone_xs",
        looksfam: "iphone_xs",
        biometrics: "faceid",
        swap: "790,41",
        display: "383,19",
        battery: newiPhoneBattery,
        rearcamera: "139,66",
        frontcamera: "269,42",
        bottomspeakers: "134,45",
        displayspeaker: "383,19",
        rearglass: null,
        rearsystem: null,
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 12,
        name: "iPhone Xs Max",
        value: "iphone_xs_max",
        looksfam: "iphone_xs",
        biometrics: "faceid",
        swap: "871,54",
        display: "450,03",
        battery: newiPhoneBattery,
        rearcamera: "139,66",
        frontcamera: "231,17",
        bottomspeakers: "134,45",
        displayspeaker: "450,03",
        rearglass: null,
        rearsystem: null,
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 13,
        name: "iPhone XR",
        value: "iphone_xr",
        looksfam: "iphone_xr",
        biometrics: "faceid",
        swap: "502,02",
        display: "255,69",
        battery: newiPhoneBattery,
        rearcamera: "139,66",
        frontcamera: "231,17",
        bottomspeakers: "134,45",
        displayspeaker: "255,69",
        rearglass: null,
        rearsystem: null,
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 14,
        name: "iPhone 11",
        value: "iphone_11",
        looksfam: "iphone_11",
        biometrics: "faceid",
        swap: "502,02",
        display: "255,69",
        battery: newiPhoneBattery,
        rearcamera: "139,66",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "255,69",
        rearglass: null,
        rearsystem: null,
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 15,
        name: "iPhone 11 Pro",
        value: "iphone_11_pro",
        looksfam: "iphone_11_pro",
        biometrics: "faceid",
        swap: "790,41",
        display: "383,19",
        battery: newiPhoneBattery,
        rearcamera: "176,26",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "383,19",
        rearglass: null,
        rearsystem: null,
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 16,
        name: "iPhone 11 Pro Max",
        value: "iphone_11_pro_max",
        looksfam: "iphone_11_pro",
        biometrics: "faceid",
        swap: "871,54",
        display: "450,03",
        battery: newiPhoneBattery,
        rearcamera: "176,26",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "450,03",
        rearglass: null,
        rearsystem: null,
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 17,
        name: "iPhone SE (2e Generatie)",
        value: "iphone_se_2",
        looksfam: "iphone_se_2",
        biometrics: "touchid",
        swap: "411,24",
        display: "206,95",
        battery: oldiPhoneBattery,
        rearcamera: "121,36",
        frontcamera: "Onbekend",
        bottomspeakers: "94,64",
        displayspeaker: "206,95",
        rearglass: null,
        rearsystem: null,
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 18,
        name: "iPhone 12",
        value: "iphone_12",
        looksfam: "iphone_12",
        biometrics: "faceid",
        swap: "651,32",
        display: "383,19",
        battery: newiPhoneBattery,
        rearcamera: "219,58",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "383,19",
        rearglass: null,
        rearsystem: "463,42",
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(iphone12sound),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 19,
        name: "iPhone 12 mini",
        value: "iphone_12_mini",
        looksfam: "iphone_12",
        biometrics: "faceid",
        swap: "502,02",
        display: "322,45",
        battery: newiPhoneBattery,
        rearcamera: "219,58",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "322,45",
        rearglass: null,
        rearsystem: "410,35",
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 20,
        name: "iPhone 12 Pro",
        value: "iphone_12_pro",
        looksfam: "iphone_12_pro",
        biometrics: "faceid",
        swap: "790,41",
        display: "383,19",
        battery: newiPhoneBattery,
        rearcamera: "246,37",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "383,19",
        rearglass: null,
        rearsystem: "601,42",
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(iphone12sound),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 21,
        name: "iPhone 12 Pro Max",
        value: "iphone_12_pro_max",
        looksfam: "iphone_12_pro",
        biometrics: "faceid",
        swap: "871,54",
        display: "450,03",
        battery: newiPhoneBattery,
        rearcamera: "246,67",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "450,03",
        rearglass: null,
        rearsystem: "675,70",
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 22,
        name: "iPhone 13",
        value: "iphone_13",
        looksfam: "iphone_13",
        biometrics: "faceid",
        swap: "651,32",
        display: "383,19",
        battery: newiPhoneBattery,
        rearcamera: "219,58",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "142,23",
        rearglass: null,
        rearsystem: "463,42",
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 23,
        name: "iPhone 13 mini",
        value: "iphone_13_mini",
        looksfam: "iphone_13",
        biometrics: "faceid",
        swap: "502,02",
        display: "322,45",
        battery: newiPhoneBattery,
        rearcamera: "219,58",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "142,23",
        rearglass: null,
        rearsystem: "410,35",
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 24,
        name: "iPhone 13 Pro",
        value: "iphone_13_pro",
        looksfam: "iphone_13_pro",
        biometrics: "faceid",
        swap: "790,41",
        display: "383,19",
        battery: newiPhoneBattery,
        rearcamera: "246,67",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "186,63",
        rearglass: null,
        rearsystem: "601,42",
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 25,
        name: "iPhone 13 Pro Max",
        value: "iphone_13_pro_max",
        looksfam: "iphone_13_pro",
        biometrics: "faceid",
        swap: "871,57",
        display: "450,03",
        battery: newiPhoneBattery,
        rearcamera: "246,67",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "186,63",
        rearglass: null,
        rearsystem: "675,70",
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 26,
        name: "iPhone SE (3e Generatie)",
        value: "iphone_se_3",
        looksfam: "iphone_se_3",
        biometrics: "touchid",
        swap: "479,33",
        display: "206,95",
        battery: oldiPhoneBattery,
        rearcamera: "121,36",
        frontcamera: "206,95",
        bottomspeakers: "134,45",
        displayspeaker: "206,95",
        rearglass: null,
        rearsystem: null,
        tapticengine: "203,54",
        lacksrepairoptions: ["iphoneRearglass", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 27,
        name: "iPhone 14",
        value: "iphone_14",
        looksfam: "iphone_14",
        biometrics: "faceid",
        swap: "790,41",
        display: "383,19",
        battery: iPhone14Battery,
        rearcamera: "219,58",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "181,57",
        rearglass: "219,58",
        rearsystem: "527,12",
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 28,
        name: "iPhone 14 Plus",
        value: "iphone_14_plus",
        looksfam: "iphone_14",
        biometrics: "faceid",
        swap: "871,54",
        display: "450,03",
        battery: iPhone14Battery,
        rearcamera: "219,58",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "181,57",
        rearglass: "246,67",
        rearsystem: "601,42",
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 29,
        name: "iPhone 14 Pro",
        value: "iphone_14_pro",
        looksfam: "iphone_14_pro",
        biometrics: "faceid",
        swap: "952,66",
        display: "450,03",
        battery: iPhone14Battery,
        rearcamera: "273,76",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "243,06",
        rearglass: null,
        rearsystem: "675,70",
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 30,
        name: "iPhone 14 Pro Max",
        value: "iphone_14_pro_max",
        looksfam: "iphone_14_pro",
        biometrics: "faceid",
        swap: "1022,20",
        display: "535,09",
        battery: iPhone14Battery,
        rearcamera: "273,76",
        frontcamera: "Onbekend",
        bottomspeakers: "134,45",
        displayspeaker: "243,06",
        rearglass: null,
        rearsystem: "750,00",
        tapticengine: "134,45",
        lacksrepairoptions: ["iphoneHomebutton", "iphoneRearglass"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
];
// IPHONE ISSUES
var iphoneIssues = [
    {
        name: "Scherm",
        value: "display",
        partfam: "display",
        part: "Nieuw scherm",
        id: "iphoneDisplay",
    },
    {
        name: "Batterij",
        value: "battery",
        partfam: "battery",
        part: "Nieuwe batterij",
        id: "iphoneBattery",
    },
    {
        name: "Camera (achter)",
        value: "rearcamera",
        partfam: "rearcamera",
        part: "Nieuwe camera (achter)",
        id: "iphoneRearcam",
    },
    {
        name: "Camera (voor)",
        value: "frontcamera",
        partfam: "display",
        part: "Nieuw scherm",
        id: "iphoneFrontcam",
    },
    {
        name: "Speakers (onder)",
        value: "bottomspeakers",
        partfam: "bottomspeakers",
        part: "Nieuwe speaker",
        id: "iphoneBottomspeakers",
    },
    {
        name: "Speaker (scherm)",
        value: "displayspeaker",
        partfam: "display",
        part: "Nieuw scherm",
        id: "iphoneDisplayspeaker",
    },
    {
        name: "Trilmotor",
        value: "tapticengine",
        partfam: "tapticengine",
        part: "Nieuwe trilmotor",
        id: "iphoneTapticengine",
    },
    {
        name: "Achter frame",
        value: "rearsystem",
        partfam: "swap",
        part: "iPhone omruil",
        id: "iphoneRearhousing",
    },
    {
        name: "Achter glas (iPhone 14)",
        value: "rearglass",
        partfam: "rearglass",
        part: "Ander achter glas",
        id: "iphoneRearglass",
    },
    {
        name: "Thuisknop",
        value: "homebutton",
        partfam: "display",
        part: "Nieuw scherm",
        id: "iphoneHomebutton",
    },
    {
        name: "Vochtschade",
        value: "liquiddamage",
        partfam: "swap",
        part: "iPhone omruil",
        id: "iphoneLiquid",
    },
];
// MAC MODELS
var macModels = [
    {
        name: "MacBook Air (11-inch, 2015)",
        value: "mba_11_2015",
        display: "549,69",
        battery: null,
        batteryonly: "225,13",
        topcase: "359,20",
        mainlogicboard: "549,69",
        looksfam: "mba_2015-2017",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: ["macTouchbar"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Air (13-inch, 2017)",
        value: "mba_13_2017",
        display: "549,69",
        battery: null,
        batteryonly: "260,24",
        topcase: "385,82",
        mainlogicboard: "576,31",
        looksfam: "mba_2015-2017",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: ["macTouchbar"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Air (13-inch, 2018)",
        value: "mba_2018",
        display: "671,11",
        battery: null,
        batteryonly: "367,85",
        topcase: "524,59",
        mainlogicboard: "772,21",
        looksfam: "mba_13_2018-2020",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: ["macTouchbar"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Air (13-inch, 2019)",
        value: "mba_2019",
        display: "671,11",
        battery: null,
        batteryonly: "367,85",
        topcase: "524,59",
        mainlogicboard: "772,21",
        looksfam: "mba_13_2018-2020",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: ["macTouchbar"],
        qualityprogram1: eval(butterflyKeyboard),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Air (13-inch, 2020)",
        value: "mba_2020",
        display: "671,11",
        battery: null,
        batteryonly: "286,86",
        topcase: "524,59",
        mainlogicboard: "637,30",
        looksfam: "mba_13_2018-2020",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: ["macTouchbar"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Air (M1, 2020)",
        value: "mba_2020",
        display: "576,31",
        battery: null,
        batteryonly: "286,86",
        topcase: "524,59",
        mainlogicboard: "610,68",
        looksfam: "mba_13_2018-2020",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: ["macTouchbar"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Air (M2, 2022)",
        value: "mba_2022",
        display: "829,09",
        battery: "327,34",
        batteryonly: null,
        topcase: "744,30",
        mainlogicboard: "804,41",
        looksfam: "mba_m2_2022",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: ["macTouchbar"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook (12-inch, 2017)",
        value: "mb_12_2017",
        display: "586,57",
        battery: "310,26",
        batteryonly: null,
        topcase: "422,70",
        mainlogicboard: "613,19",
        looksfam: "mb_12",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: ["macTouchbar"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (15-inch, 2015)",
        value: "mbpr_2015",
        display: "740,18",
        battery: "484,84",
        batteryonly: null,
        topcase: "744,39",
        mainlogicboard: "890,91",
        looksfam: "mbpr_2012-2015",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: ["macTouchbar"],
        qualityprogram1: eval(mbpr15battery),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (13-inch, 2017 2TB3)",
        value: "mbp_13_2017_2tb3",
        display: "740,18",
        battery: "484,84",
        batteryonly: null,
        topcase: "671,11",
        mainlogicboard: "613,19",
        looksfam: "mbp_2016-2022",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: ["macTouchbar"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (13-inch, 2017 4TB3)",
        value: "mbp_13_2017_4tb3",
        display: "740,18",
        battery: "414,87",
        batteryonly: null,
        topcase: "766,80",
        mainlogicboard: "766,80",
        looksfam: "mbp_2016-2022",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (13-inch, 2018 4TB3)",
        value: "mbp_13_2018_4tb3",
        display: "740,18",
        battery: "414,87",
        batteryonly: null,
        topcase: "766,80",
        mainlogicboard: "867,89",
        looksfam: "mbp_2016-2022",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (13-inch, 2019 2TB3)",
        value: "mbp_13_2019_2tb3",
        display: "890,91",
        battery: "484,84",
        batteryonly: null,
        topcase: "890,81",
        mainlogicboard: "992,01",
        looksfam: "mbp_2016-2022",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: "",
        qualityprogram1: eval(butterflyKeyboard),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (13-inch, 2019 4TB3)",
        value: "mbp_13_2019_4tb3",
        display: "740,18",
        battery: "414,87",
        batteryonly: null,
        topcase: "766,80",
        mainlogicboard: "867,89",
        looksfam: "mbp_2016-2022",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: "",
        qualityprogram1: eval(butterflyKeyboard),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (13-inch, 2020 2TB3)",
        value: "mbp_13_2020_2tb3",
        display: "890,91",
        battery: "484,84",
        batteryonly: null,
        topcase: "890,91",
        mainlogicboard: "867,89",
        looksfam: "mbp_2016-2022",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (13-inch, 2020 4TB3)",
        value: "mbp_13_2018_4tb3",
        display: "890,91",
        battery: "484,84",
        batteryonly: null,
        topcase: "890,91",
        mainlogicboard: "867,89",
        looksfam: "mbp_2016-2022",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (15-inch, 2017)",
        value: "mbp_15_2017",
        display: "867,18",
        battery: "484,84",
        batteryonly: null,
        topcase: "1.037,45",
        mainlogicboard: "1.037,45",
        looksfam: "mbp_2016-2022",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: "",
        qualityprogram1: eval(butterflyKeyboard),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (15-inch, 2018)",
        value: "mbp_15_2018",
        display: "867,18",
        battery: "417,87",
        batteryonly: null,
        topcase: "893,80",
        mainlogicboard: "994,90",
        looksfam: "mbp_2016-2022",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: "",
        qualityprogram1: eval(butterflyKeyboard),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (15-inch, 2019)",
        value: "mbp_15_2019",
        display: "867,18",
        battery: "414,87",
        batteryonly: null,
        topcase: "893,80",
        mainlogicboard: "994,90",
        looksfam: "mbp_2016-2022",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: "",
        qualityprogram1: eval(butterflyKeyboard),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (16-inch, 2019)",
        value: "mbp_16_2019",
        display: "1.048,89",
        battery: "448,84",
        batteryonly: null,
        topcase: "1.037,45",
        mainlogicboard: "1.138,55",
        looksfam: "mbp_16-2019",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (13-inch, 2020, M1)",
        value: "mbp_13_2020_m1",
        display: "766,80",
        battery: "484,84",
        batteryonly: null,
        topcase: "890,91",
        mainlogicboard: "827,79",
        looksfam: "mbp_2016-2022",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (13-inch, 2020, M2)",
        value: "mbp_13_2022_m2",
        display: "768,80",
        battery: "484,84",
        batteryonly: null,
        topcase: "890,91",
        mainlogicboard: "828,08",
        looksfam: "mbp_2016-2022",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (14-inch, 2021)",
        value: "mbp_14_2021",
        display: "1.122,14",
        battery: "484,84",
        batteryonly: null,
        topcase: "890,91",
        mainlogicboard: "992,01",
        looksfam: "mbp_2021",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: ["macTouchbar"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "MacBook Pro (16-inch, 2021)",
        value: "mbp_16_2021",
        display: "1.268,69",
        battery: "484,84",
        batteryonly: null,
        topcase: "1.037,45",
        mainlogicboard: "1.138,55",
        looksfam: "mbp_2021",
        randomshutdown: "onderzoek",
        liquiddamage: "onderzoek",
        lacksrepairoptions: ["macTouchbar"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
];
// MAC ISSUES
var macIssues = [
    {
        name: "Scherm",
        value: "display",
        part: "Nieuw scherm",
        partfam: "display",
        id: "macDisplay",
    },
    {
        name: "Accu",
        value: "battery",
        part: "Nieuwe topcase met accu",
        partfam: "topcase",
        id: "macBattery",
    },
    {
        name: "Webcam",
        value: "webcam",
        part: "Nieuw scherm",
        partfam: "display",
        id: "macWebcam",
    },
    {
        name: "Touch Bar",
        value: "touchbar",
        part: "Nieuwe topcase",
        partfam: "topcase",
        id: "macTouchbar",
    },
    {
        name: "Toetsenbord",
        value: "keyboard",
        part: "Nieuwe topcase",
        partfam: "topcase",
        id: "macKeyboard",
    },
    {
        name: "Onverwacht uitschakelen",
        value: "randomshutdown",
        part: "randomshutdown",
        partfam: "randomshutdown",
        id: "macShutdowns",
    },
    {
        name: "Moederbord problemen",
        value: "mainlogicboard",
        part: "Nieuw Logic Board",
        partfam: "mainlogicboard",
        id: "macLogicboard",
    },
    {
        name: "Vochtschade",
        value: "liquiddamage",
        part: "liquiddamage",
        partfam: "liquiddamage",
        id: "macLiquid",
    },
];
// IPAD MODELS
var ipadModels = [
    {
        id: 0,
        name: "iPad 5 (2017)",
        value: "ipad_5",
        swap: "384,75",
        battery: "152,95",
        looksfam: "ipad_5",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 1,
        name: "iPad 6 (2018)",
        value: "ipad_6",
        swap: "384,75",
        battery: "152,95",
        looksfam: "ipad_6",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 2,
        name: "iPad 7 (2019)",
        value: "ipad_7",
        swap: "384,75",
        battery: "152,95",
        looksfam: "ipad_7",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 3,
        name: "iPad 8 (2020)",
        value: "ipad_8",
        swap: "384,75",
        battery: "Onbekend",
        looksfam: "ipad_8",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 4,
        name: "iPad 9 (2021)",
        value: "ipad_9",
        swap: "384,75",
        battery: "Onbekend",
        looksfam: "ipad_9",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 5,
        name: "iPad 10 (2022) WiFi",
        value: "ipad_10_wifi",
        swap: "484,43",
        battery: "199,31",
        looksfam: "ipad_10",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 6,
        name: "iPad 10 (2022) Cellular",
        value: "ipad_10_cellular",
        swap: "553,96",
        battery: "199,31",
        looksfam: "ipad_10",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 7,
        name: "iPad Air 1",
        value: "ipad_air_1",
        swap: "384,75",
        battery: "199,31",
        looksfam: "ipad_air_1",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 8,
        name: "iPad Air 2",
        value: "ipad_air_2",
        swap: "419,51",
        battery: "199,31",
        looksfam: "ipad_air_2",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 9,
        name: "iPad Air 3",
        value: "ipad_air_3",
        swap: "577,14",
        battery: "199,31",
        looksfam: "ipad_air_3",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 10,
        name: "iPad Air 4",
        value: "ipad_air_4",
        swap: "651,32",
        battery: "199,31",
        looksfam: "ipad_air_4",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 11,
        name: "iPad Air 5 WiFi",
        value: "ipad_air_5_wifi",
        swap: "651,32",
        battery: "199,31",
        looksfam: "ipad_air_5",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 12,
        name: "iPad Air 5 Cellular",
        value: "ipad_air_5_cellular",
        swap: "732,44",
        battery: "199,31",
        looksfam: "ipad_air_5",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 15,
        name: "iPad mini 4",
        value: "ipad_mini_4",
        swap: "419,51",
        battery: "199,31",
        looksfam: "ipad_mini_4",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 16,
        name: "iPad mini 5",
        value: "ipad_mini_5",
        swap: "419,51",
        battery: "199,31",
        looksfam: "ipad_mini_5",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 17,
        name: "iPad mini 6 WiFi",
        value: "ipad_mini_6_wifi",
        swap: "547,01",
        battery: "199,31",
        looksfam: "ipad_mini_6",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 18,
        name: "iPad mini 6 Cellular",
        value: "ipad_mini_6_cellular",
        swap: "593,36",
        battery: "199,31",
        looksfam: "ipad_mini_6",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 19,
        name: "iPad Pro 12,9 (1e gen)",
        value: "ipad_pro_129_1",
        swap: "883,11",
        battery: "199,31",
        looksfam: "ipad_pro_15",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 20,
        name: "iPad Pro 12,9 (2e gen)",
        value: "ipad_pro_129_2",
        swap: "883,11",
        battery: "199,31",
        looksfam: "ipad_pro_17",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 21,
        name: "iPad Pro 12,9 (3e gen)",
        value: "ipad_pro_129_3",
        swap: "936,43",
        battery: "199,31",
        looksfam: "ipad_pro_18",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 22,
        name: "iPad Pro 12,9 (4e gen)",
        value: "ipad_pro_129_4",
        swap: "936,43",
        battery: "199,31",
        looksfam: "ipad_pro_20",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 23,
        name: "iPad Pro 12,9 (5e gen) WiFi",
        value: "ipad_pro_129_5_wifi",
        swap: "1.103,33",
        battery: "199,31",
        looksfam: "ipad_pro_21",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 24,
        name: "iPad Pro 12,9 (5e gen) Cellular",
        value: "ipad_pro_129_5_cell",
        swap: "1.184,46",
        battery: "199,31",
        looksfam: "ipad_pro_21",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 25,
        name: "iPad Pro 12,9 (6e gen) WiFi",
        value: "ipad_pro_129_6_wifi",
        swap: "1.103,33",
        battery: "280,44",
        looksfam: "ipad_pro_21",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 26,
        name: "iPad Pro 12,9 (6e gen) Cellular",
        value: "ipad_pro_129_6_cell",
        swap: "1.184,46",
        battery: "280,44",
        looksfam: "ipad_pro_21",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 27,
        name: "iPad Pro 9,7-inch",
        value: "ipad_pro_97",
        swap: "577,14",
        battery: "199,31",
        looksfam: "ipad_pro_97",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 28,
        name: "iPad Pro 10,5-inch",
        value: "ipad_pro_105",
        swap: "669,87",
        battery: "199,31",
        looksfam: "ipad_pro_105",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 29,
        name: "iPad Pro 11 (1e gen)",
        value: "ipad_pro_11_1",
        swap: "732,44",
        battery: "199,31",
        looksfam: "ipad_pro_11_1",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 30,
        name: "iPad Pro 11 (2e gen)",
        value: "ipad_pro_11_2",
        swap: "732,44",
        battery: "199,31",
        looksfam: "ipad_pro_11_2",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 31,
        name: "iPad Pro 11 (3e gen) WiFi",
        value: "ipad_pro_11_3_wifi",
        swap: "825,17",
        battery: "199,31",
        looksfam: "ipad_pro_11_3",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 32,
        name: "iPad Pro 11 (3e gen) Cellular",
        value: "ipad_pro_11_3_cell",
        swap: "883,11",
        battery: "199,31",
        looksfam: "ipad_pro_11_3",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 33,
        name: "iPad Pro 11 (4e gen) WiFi",
        value: "ipad_pro_11_4_wifi",
        swap: "825,17",
        battery: "245,67",
        looksfam: "ipad_pro_11_3",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        id: 34,
        name: "iPad Pro 11 (4e gen) Cellular",
        value: "ipad_pro_11_4_cell",
        swap: "883,11",
        battery: "245,67",
        looksfam: "ipad_pro_11_3",
        lacksrepairoptions: ["ipadHomebutton"],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
];
// IPAD ISSUES
var ipadIssues = [
    {
        name: "Scherm",
        value: "display",
        part: "iPad omruil",
        partfam: "swap",
        id: "ipadDisplay",
    },
    {
        name: "Batterij",
        value: "battery",
        part: "iPad omruil",
        partfam: "battery",
        id: "ipadBattery",
    },
    {
        name: "Speakers",
        value: "speakers",
        part: "iPad omruil",
        partfam: "swap",
        id: "ipadSpeakers",
    },
    {
        name: "Thuisknop",
        value: "homebutton",
        part: "iPad omruil",
        partfam: "swap",
        id: "ipadHomebutton",
    },
    {
        name: "Camera (voor)",
        value: "frontcamera",
        part: "iPad omruil",
        partfam: "swap",
        id: "ipadFrontcam",
    },
    {
        name: "Camera (achter)",
        value: "rearcamera",
        part: "iPad omruil",
        partfam: "swap",
        id: "ipadRearcam",
    },
    {
        name: "Vochtschade",
        value: "liquiddamage",
        part: "iPad omruil",
        partfam: "swap",
        id: "ipadLiquid",
    },
];
// APPLE WATCH SERIES
var watchSeries = [
    {
        name: "1st Gen (Original 2015)",
        value: "series_0",
        compatmodels: ["sport", "stainless_steel"],
    },
    {
        name: "Series 1",
        value: "series_1",
        compatmodels: ["aluminium"],
    },
    {
        name: "Series 2",
        value: "series_2",
        compatmodels: ["aluminium_nike_gps", "stainless_steel", "edition"],
    },
    {
        name: "Series 3",
        value: "series_3",
        compatmodels: [
            "aluminium_nike_gps",
            "aluminium_nike_cellular, stainless_hermes",
            "edition_ceramic",
        ],
    },
    {
        name: "Series 4",
        value: "series_4",
        compatmodels: [
            "aluminium_nike_gps",
            "aluminium_nike_cellular",
            "stainless_hermes",
        ],
    },
    {
        name: "Series 5",
        value: "series_5",
        compatmodels: [
            "aluminium_nike_gps",
            "aluminium_nike_cellular",
            "stainless_hermes",
            "edition_ceramic",
            "edition_titanium",
        ],
    },
    {
        name: "Series 6",
        value: "series_6",
        compatmodels: [
            "aluminium_nike_gps",
            "aluminium_nike_cellular",
            "stainless_hermes",
            "edition_titanium",
        ],
    },
    {
        name: "Series 7",
        value: "series_7",
        compatmodels: [
            "aluminium_nike_gps",
            "aluminium_nike_cellular",
            "stainless_hermes",
            "edition_titanium",
        ],
    },
    {
        name: "Series 8",
        value: "series_8",
        compatmodels: [
            "aluminium_gps",
            "aluminium_cellular",
            "stainless_hermes",
        ],
    },
    {
        name: "SE (1e gen)",
        value: "se",
        compatmodels: ["aluminium_nike_gps", "aluminium_nike_cellular"],
    },
    {
        name: "SE (2e gen)",
        value: "se_2",
        compatmodels: ["aluminium_gps", "aluminium_cellular"],
    },
    {
        name: "Ultra",
        value: "ultra_2022",
        compatmodels: ["ultra_cellular"],
    },
];
// APPLE WATCH MODELS
var watchModels = [
    {
        name: "Sport",
        value: "sport",
        id: "sport",
    },
    {
        name: "Stainless Steel",
        value: "stainless_steel",
        id: "stainless_steel",
    },
    {
        name: "Aluminium",
        value: "aluminium",
        id: "aluminium",
    },
    {
        name: "Edition",
        value: "edition",
        id: "edition",
    },
    {
        name: "Aluminium & Nike (GPS)",
        value: "aluminium_nike_gps",
        id: "aluminium_nike_gps",
    },
    {
        name: "Aluminium & Nike (Cellular)",
        value: "aluminium_nike_cellular",
        id: "aluminium_nike_cellular",
    },
    {
        name: "Aluminium (GPS)",
        value: "aluminium_gps",
        id: "aluminium_gps",
    },
    {
        name: "Aluminium (Cellular)",
        value: "aluminium_cellular",
        id: "aluminium_cellular",
    },
    {
        name: "Stainless Steel & Hermes",
        value: "stainless_hermes",
        id: "stainless_hermes",
    },
    {
        name: "Edition Ceramic",
        value: "edition_ceramic",
        id: "edition_ceramic",
    },
    {
        name: "Edition Titanium",
        value: "edition_titanium",
        id: "edition_titanium",
    },
    {
        name: "Titanium Cellular",
        value: "ultra_cellular",
        id: "ultra_cellular",
    },
];
// APPLE WATCH ISSUES
var watchIssues = [
    {
        name: "Scherm",
        value: "display",
        part: "Watch omruil",
        partfam: "swap",
        id: "watchDisplay",
    },
    {
        name: "Batterij",
        value: "battery",
        part: "Watch omruil",
        partfam: "battery",
        id: "watchBattery",
    },
    {
        name: "Geluid",
        value: "sound",
        part: "Watch omruil",
        partfam: "swap",
        id: "watchSound",
    },
    {
        name: "Sensoren",
        value: "sensors",
        part: "Watch omruil",
        partfam: "swap",
        id: "watchSensors",
    },
    {
        name: "Vochtschade",
        value: "liquiddamage",
        part: "Watch omruil",
        partfam: "swap",
        id: "watchLiquid",
    },
];
// COMPLETE APPLE WATCHES INFO AND PRICES
var watchPrices = [
    {
        name: "1e Generatie Sport",
        value: "series_0_sport",
        swap: "297,78",
        battery: "127,59",
        looksfam: "1st_gen_sport",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "1e Generatie Stainless Steel",
        value: "series_0_stainless_steel",
        swap: "377,20",
        battery: "127,59",
        looksfam: "1st_gen_stainless",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 1 Aluminium",
        value: "series_1_aluminium",
        swap: "297,78",
        battery: "127,59",
        looksfam: "series_1_alu",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 2 Aluminium & Nike (GPS)",
        value: "series_2_aluminium_nike_gps",
        swap: "343,18",
        battery: "127,59",
        looksfam: "series_2_alu_nike",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 2 Stainless Steel",
        value: "series_2_stainless_steel",
        swap: "377,20",
        battery: "127,59",
        looksfam: "series_2_stainless",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 2 Edition",
        value: "series_2_edition",
        swap: "1.160,09",
        battery: "127,59",
        looksfam: "series_2_edition",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 3 Aluminium & Nike (GPS)",
        value: "series_3_aluminium_nike_gps",
        swap: "247,87",
        battery: "127,59",
        looksfam: "series_3_alu_nike",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 3 Aluminium & Nike (Cellular)",
        value: "series_3_aluminium_nike_cellular",
        swap: "343,18",
        battery: "127,59",
        looksfam: "series_3_alu_nike",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 3 Stainless Steel & Hermes",
        value: "series_3_stainless_hermes",
        swap: "486,13",
        battery: "127,59",
        looksfam: "series_3_stain_her",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 3 Edition Ceramic",
        value: "series_3_edition_ceramic",
        swap: "1.160,09",
        battery: "138,94",
        looksfam: "series_3_edi_cer",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 4 Aluminium & Nike (GPS)",
        value: "series_4_aluminium_nike_gps",
        swap: "433,93",
        battery: "150,28",
        looksfam: "series_4_alu_nike",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 4 Aluminium & Nike (Cellular)",
        value: "series_4_aluminium_nike_cellular",
        swap: "513,35",
        battery: "150,28",
        looksfam: "series_4_alu_nike",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 4 Stainless Steel & Hermes",
        value: "series_4_stainless_hermes",
        swap: "570,10",
        battery: "150,28",
        looksfam: "series_4_stain_her",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 5 Aluminium & Nike (GPS)",
        value: "series_5_aluminium_nike_gps",
        swap: "433,93",
        battery: "150,28",
        looksfam: "series_5_alu_nike",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 5 Aluminium & Nike (Cellular)",
        value: "series_5_aluminium_nike_cellular",
        swap: "513,35",
        battery: "150,28",
        looksfam: "series_5_alu_nike",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 5 Stainless Steel & Hermes",
        value: "series_5_stainless_hermes",
        swap: "570,10",
        battery: "150,28",
        looksfam: "series_5_stain_her",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 5 Edition Titanium",
        value: "series_5_edition_titanium",
        swap: "717,60",
        battery: "150,28",
        looksfam: "series_5_edi_tit",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 5 Edition Ceramic",
        value: "series_5_edition_ceramic",
        swap: "1.160,09",
        battery: "150,28",
        looksfam: "series_5_edi_cer",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 6 Aluminium & Nike (GPS)",
        value: "series_6_aluminium_nike_gps",
        swap: "433,93",
        battery: "150,28",
        looksfam: "series_6_alu_nike",
        lacksrepairoptions: "",
        qualityprogram1: eval(series6display),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 6 Aluminium & Nike (Cellular)",
        value: "series_6_aluminium_nike_cellular",
        swap: "513,35",
        battery: "150,28",
        looksfam: "series_6_alu_nike",
        lacksrepairoptions: "",
        qualityprogram1: eval(series6display),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 6 Stainless Steel & Hermes",
        value: "series_6_stainless_hermes",
        swap: "570,10",
        battery: "150,28",
        looksfam: "series_6_stain_her",
        lacksrepairoptions: "",
        qualityprogram1: eval(series6display),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 6 Edition Titanium",
        value: "series_6_titanium",
        swap: "717,60",
        battery: "150,28",
        looksfam: "series_6_edi_tit",
        lacksrepairoptions: "",
        qualityprogram1: eval(series6display),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "SE Aluminium & Nike (GPS) (1e gen)",
        value: "se_aluminium_nike_gps",
        swap: "327,20",
        battery: "150,28",
        looksfam: "se_alu_nike",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "SE Aluminium & Nike (Cellular) (1e gen)",
        value: "se_aluminium_nike_cellular",
        swap: "377,20",
        battery: "150,28",
        looksfam: "se_alu_nike",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 7 Aluminium & Nike (GPS)",
        value: "series_7_aluminium_nike_gps",
        swap: "513,35",
        battery: "150,28",
        looksfam: "series_7_alu_nike",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 7 Aluminium & Nike (Cellular)",
        value: "series_7_aluminium_nike_cellular",
        swap: "513,35",
        battery: "150,28",
        looksfam: "series_7_alu_nike",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 7 Stainless Steel & Hermes",
        value: "series_7_stainless_hermes",
        swap: "570,10",
        battery: "150,28",
        looksfam: "series_7_stain_her",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 7 Edition Titanium",
        value: "series_7_edition_titanium",
        swap: "717,60",
        battery: "150,28",
        looksfam: "series_7_edi_tit",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 8 Aluminium (GPS)",
        value: "series_8_aluminium_gps",
        swap: "433,93",
        battery: "150,28",
        looksfam: "series_8_alu",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 8 Aluminium (Cellular)",
        value: "series_8_aluminium_cellular",
        swap: "513,35",
        battery: "150,28",
        looksfam: "series_8_alu",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Series 8 Stainless Steel & Hermes",
        value: "series_8_stainless_hermes",
        swap: "570,10",
        battery: "150,28",
        looksfam: "series_8_stain_her",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "SE Aluminium (GPS) (2e gen)",
        value: "se_2_aluminium_gps",
        swap: "297,78",
        battery: "150,28",
        looksfam: "se_2",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "SE Aluminium (Cellular) (2 gen)",
        value: "se_2_aluminium_cellular",
        swap: "354,51",
        battery: "150,28",
        looksfam: "se_2",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "Ultra (Cellular)",
        value: "ultra_2022_ultra_cellular",
        swap: "728,94",
        battery: "150,28",
        looksfam: "ultra_2022",
        lacksrepairoptions: "",
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
];
// AIRPODS MODELS
var airpodsModels = [
    {
        name: "AirPods (1e Generatie)",
        value: "airpods_1",
        // BUDS
        airpodswap: "99,34",
        lostprice: "99,34",
        battery: "77,86",
        // CHARGING CASES
        batterywiredcc: "77,86",
        swapwiredcc: "88,60",
        lostwiredcc: "88,60",
        batterywirelesscc: null,
        swapwirelesscc: null,
        lostwirelesscc: null,
        batterymagsafecc: null,
        swapmagsafecc: null,
        lostmagsafecc: null,
        carryingcase: null,
        looksfam: "airpods_1",
        lacksrepairoptions: [
            "carryingcase-swap",
            "wirelessCase-battery",
            "wirelessCase-damage",
            "wirelessCase-lost",
            "magsafeCase-battery",
            "magsafeCase-damage",
            "magsafeCase-lost",
        ],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "AirPods (2e Generatie)",
        value: "airpods_2",
        // BUDS
        airpodswap: "99,34",
        lostprice: "99,34",
        battery: "77,86",
        // CHARGING CASES
        batterywiredcc: "77,86",
        swapwiredcc: "88,60",
        lostwiredcc: "88,60",
        batterywirelesscc: "77,86",
        swapwirelesscc: "99,34",
        lostwirelesscc: "110,06",
        batterymagsafecc: null,
        swapmagsafecc: null,
        lostmagsafecc: null,
        carryingcase: null,
        looksfam: "airpods_2",
        lacksrepairoptions: [
            "carryingcase-swap",
            "magsafeCase-battery",
            "magsafeCase-damage",
            "magsafeCase-lost",
        ],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "AirPods (3e Generatie)",
        value: "airpods_3",
        // BUDS
        airpodswap: "99,34",
        lostprice: "99,34",
        battery: "77,86",
        // CHARGING CASES
        batterywiredcc: null,
        swapwiredcc: null,
        lostwiredcc: null,
        batterywirelesscc: null,
        swapwirelesscc: null,
        lostwirelesscc: null,
        batterymagsafecc: "77,86",
        swapmagsafecc: "99,34",
        lostmagsafecc: "110,06",
        carryingcase: null,
        looksfam: "airpods_3",
        lacksrepairoptions: [
            "carryingcase-swap",
            "wiredCase-battery",
            "wiredCase-damage",
            "wiredCase-lost",
            "wirelessCase-battery",
            "wirelessCase-damage",
            "wirelessCase-lost",
        ],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "AirPods Pro (1e gen)",
        value: "airpods_pro",
        // BUDS
        airpodswap: "131,54",
        lostprice: "131,54",
        battery: "77,86",
        // CHARGING CASES
        batterywiredcc: null,
        swapwiredcc: null,
        lostwiredcc: null,
        batterywirelesscc: "77,86",
        swapwirelesscc: "131,54",
        lostwirelesscc: "142,29",
        batterymagsafecc: "77,86",
        swapmagsafecc: "131,54",
        lostmagsafecc: "142,29",
        carryingcase: null,
        looksfam: "airpods_pro",
        lacksrepairoptions: [
            "carryingcase-swap",
            "wiredCase-battery",
            "wiredCase-damage",
            "wiredCase-lost",
        ],
        qualityprogram1: eval(cracklingaudio),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "AirPods Pro (2e gen)",
        value: "airpods_pro_2",
        // BUDS
        airpodswap: "131,54",
        lostprice: "131,54",
        battery: "Onbekend",
        // CHARGING CASES
        batterywiredcc: null,
        swapwiredcc: null,
        lostwiredcc: null,
        batterywirelesscc: null,
        swapwirelesscc: null,
        lostwirelesscc: null,
        batterymagsafecc: "Onbekend",
        swapmagsafecc: "131,54",
        lostmagsafecc: "142,29",
        carryingcase: null,
        looksfam: "airpods_pro_2",
        lacksrepairoptions: [
            "carryingcase-swap",
            "wiredCase-battery",
            "wiredCase-damage",
            "wiredCase-lost",
            "wirelessCase-battery",
            "wirelessCase-damage",
            "wirelessCase-lost",
        ],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
    {
        name: "AirPods Max",
        value: "airpods_max",
        // HEADPHONE
        airpodswap: "352,70",
        lostprice: "Nieuw kopen",
        battery: "110,06",
        // CASE
        batterywiredcc: null,
        swapwiredcc: null,
        lostwiredcc: null,
        batterywirelesscc: null,
        swapwirelesscc: null,
        lostwirelesscc: null,
        batterymagsafecc: null,
        swapmagsafecc: null,
        lostmagsafecc: null,
        carryingcase: "100,70",
        looksfam: "airpods_max",
        lacksrepairoptions: [
            "wiredCase-battery",
            "wiredCase-damage",
            "wiredCase-lost",
            "wirelessCase-battery",
            "wirelessCase-damage",
            "wirelessCase-lost",
            "magsafeCase-battery",
            "magsafeCase-damage",
            "magsafeCase-lost",
        ],
        qualityprogram1: eval(emptyQP),
        qualityprogram2: eval(emptyQP),
        qualityprogram3: eval(emptyQP),
        qualityprogram4: eval(emptyQP),
    },
];
// AIRPODS BUDS ISSUES
var airpodsBudsIssues = [
    {
        name: "Audiokwaliteit",
        value: "audioquality",
        part: "Nieuwe AirPod",
        partfam: "airpodswap",
        id: "airpodAudioQual",
    },
    {
        name: "Volume",
        value: "volume",
        part: "Nieuwe AirPod",
        partfam: "airpodswap",
        id: "airpodVolume",
    },
    {
        name: "Batterij",
        value: "battery",
        part: "Nieuwe AirPod",
        partfam: "battery",
        id: "airpodBattery",
    },
    {
        name: "Draadloze verbinding",
        value: "connection",
        part: "Nieuwe AirPod",
        partfam: "airpodswap",
        id: "airpodConnection",
    },
    {
        name: "Verloren AirPod",
        value: "lost",
        part: "Nieuwe AirPod",
        partfam: "airpodswap",
        id: "airpodLost",
    },
];
// AIRPODS CASE ISSUES
var airpodsCaseIssues = [
    {
        name: "Batterij | Wired Charging Case",
        value: "battery-wiredcc",
        part: "Nieuwe Charging Case",
        partfam: "batterywiredcc",
        id: "wiredCase-battery",
    },
    {
        name: "Schade | Wired Charging Case",
        value: "damage-wiredcc",
        part: "Nieuwe Charging Case",
        partfam: "swapwiredcc",
        id: "wiredCase-damage",
    },
    {
        name: "Verloren | Wired Charging Case",
        value: "lost-wiredcc",
        part: "Nieuwe Charging Case",
        partfam: "lostwiredcc",
        id: "wiredCase-lost",
    },
    {
        name: "Batterij | Wireless Charging Case",
        value: "battery-wirelesscc",
        part: "Nieuwe Charging Case",
        partfam: "batterywirelesscc",
        id: "wirelessCase-battery",
    },
    {
        name: "Schade | Wireless Charging Case",
        value: "damage-wirelesscc",
        part: "Nieuwe Charging Case",
        partfam: "swapwirelesscc",
        id: "wirelessCase-damage",
    },
    {
        name: "Verloren | Wireless Charging Case",
        value: "lost-wirelesscc",
        part: "Nieuwe Charging Case",
        partfam: "lostwirelesscc",
        id: "wirelessCase-lost",
    },
    {
        name: "Batterij | MagSafe Charging Case",
        value: "battery-magsafecc",
        part: "Nieuwe Charging Case",
        partfam: "batterymagsafecc",
        id: "magsafeCase-battery",
    },
    {
        name: "Schade | MagSafe Charging Case",
        value: "damage-magsafecc",
        part: "Nieuwe Charging Case",
        partfam: "swapmagsafecc",
        id: "magsafeCase-damage",
    },
    {
        name: "Verloren | MagSafe Charging Case",
        value: "lost-magsafecc",
        part: "Nieuwe Charging Case",
        partfam: "lostmagsafecc",
        id: "magsafeCase-lost",
    },
    {
        name: "Schade | Carrying Case",
        value: "damage-carryingcase",
        part: "Nieuwe Carrying Case",
        partfam: "carryingcase",
        id: "carryingcase-swap",
    },
];
// ISSUES WITH 1 NAME AND 2 OPTIONS TO SWITCH TO
var switchIssues = [
    {
        name: "Glas achterzijde",
        value: "rearsystem",
        givenissue: "rearsystem",
        partfam: "rearsystem",
        part: "Nieuw frame",
        id: "iphoneRearsystem",
    },
    {
        name: "Oorspeaker",
        value: "earspeaker",
        givenissue: "displayspeaker",
        partfam: "earspeaker",
        part: "Nieuwe oorspeaker",
        id: "iphoneEarspeaker",
    },
    {
        name: "Accu",
        value: "batteryonly",
        givenissue: "battery",
        partfam: "batteryonly",
        part: "Nieuwe accu",
        id: "macBatteryonly",
    },
    {
        // MACBOOK 12 INCH ONLY
        part: "Bottom case met accu",
        givenissue: "battery",
        partfam: "batterybottomcase",
    },
];
// IF ISSUE IS SELECTED BUT HAS 2 OPTIONS WITHIN THIS ISSUE, SWITCH
function switchDeviceIssue() {
    // IF SELECTED IPHONE HAS VALUE ON REARSYSTEM AND ISSUE IS REARHOUSING (THEN IT IS IPHONE 12 OR HIGHER, SO CHANGE INFO)
    if (sessionDevice.id >= 18 && deviceSetIssue === "iphoneRearsystem") {
        if (sessionDevice.biometrics === "faceid") {
            repairSubtitle = switchIssues[0];
            repairPrice = sessionDevice.rearsystem;
            switchedPrice = true;
        }
    }
    // IF SELECTED IPHONE HAS VALUE ON DISPLAYSPEAKER AND ISSUE IS DISPLAYSPEAKER (THEN IT IS IPHONE 13 OR HIGHER, SO CHANGE INFO)
    if (
        sessionDevice.displayspeaker &&
        deviceSetIssue === "iphoneDisplayspeaker"
    ) {
        if (sessionDevice.biometrics === "faceid") {
            repairSubtitle = switchIssues[1];
            repairPrice = sessionDevice.displayspeaker;
            switchedPrice = true;
        }
    }
    // IF SELECTED MAC HAS VALUE ON MACBATTERY AND ISSUE IS MACBATTERY, CHANGE INFO
    if (sessionDevice.batteryonly && deviceSetIssue === "macBattery") {
        repairSubtitle = switchIssues[2];
        repairPrice = sessionDevice.batteryonly;
        switchedPrice = true;
    }
    // IF SELECTED MAC IS MACBOOK 12 INCH AND ISSUE IS WITH BATTERY, CHANGE SUBTITLE
    if (
        sessionDevice.value === "mb_12_2017" &&
        deviceSetIssue === "macBattery"
    ) {
        repairSubtitle = switchIssues[3];
        repairPrice = sessionDevice.battery;
        switchedPrice = true;
    }
}
// HIDE MAIN MENU AND SHOW INDIVIDUAL REPAIR TOOLS
function mainShowHide() {
    document.getElementById("chooseProductCategorie").style.display = "none";
    document.getElementById("pricesTool").style.display = "grid";
    document.getElementById("resetEdge").style.display = "block";
}
// CHOOOSE IPHONE IN MAIN MENU AND POPULATE DROPDOWNS
function chooseiPhone() {
    sessionCategorie = "iphone";
    mainShowHide();
    document.getElementById("iphoneRepair").style.display = "block";
    // FILL IN IPHONE MODELS DROPDOWN
    if (fillediPhoneModels === false) {
        for (var i = 0; i < iphoneModels.length; i++) {
            var selector = document.getElementById("iphoneSelectFirst");
            var option = document.createElement("option");
            option.text = iphoneModels[i].name;
            option.value = iphoneModels[i].value;
            selector.add(option);
        }
        console.log("Successfully populated iPhone models dropdown");
    } else {
        console.log("iPhone models dropdown is already populated.");
    }
    fillediPhoneModels = true;
    // FILL IN IPHONE ISSUES DROPDOWN
    if (fillediPhoneIssues === false) {
        for (var i = 0; i < iphoneIssues.length; i++) {
            var selector = document.getElementById("iphoneSelectSecond");
            var option = document.createElement("option");
            option.text = iphoneIssues[i].name;
            option.value = iphoneIssues[i].value;
            option.id = iphoneIssues[i].id;
            selector.add(option);
        }
        console.log("Successfully populated iPhone issues dropdown");
    } else {
        console.log("iPhone issues dropdown is already populated.");
    }
    fillediPhoneIssues = true;
}
// CHOOOSE MACBOOK IN MAIN MENU AND POPULATE DROPDOWNS
function chooseMac() {
    sessionCategorie = "mac";
    mainShowHide();
    document.getElementById("macRepair").style.display = "block";
    // FILL IN MACBOOK MODELS DROPDOWN
    if (filledMacModels === false) {
        for (var i = 0; i < macModels.length; i++) {
            var selector = document.getElementById("macSelectFirst");
            var option = document.createElement("option");
            option.text = macModels[i].name;
            option.value = macModels[i].value;
            selector.add(option);
        }
        console.log("Successfully populated MacBook models dropdown");
    } else {
        console.log("MacBook models dropdown is already populated.");
    }
    filledMacModels = true;
    // FILL IN MACBOOK ISSUES DROPDOWN
    if (filledMacIssues === false) {
        for (var i = 0; i < macIssues.length; i++) {
            var selector = document.getElementById("macSelectSecond");
            var option = document.createElement("option");
            option.text = macIssues[i].name;
            option.value = macIssues[i].value;
            option.id = macIssues[i].id;
            selector.add(option);
        }
        console.log("Successfully populated MacBook issues dropdown");
    } else {
        console.log("MacBook issues dropdown is already populated.");
    }
    filledMacIssues = true;
}
// CHOOOSE IPAD IN MAIN MENU AND POPULATE DROPDOWNS
function chooseiPad() {
    sessionCategorie = "ipad";
    mainShowHide();
    document.getElementById("ipadRepair").style.display = "block";
    // FILL IN IPAD MODELS DROPDOWN
    if (fillediPadModels === false) {
        for (var i = 0; i < ipadModels.length; i++) {
            var selector = document.getElementById("ipadSelectFirst");
            var option = document.createElement("option");
            option.text = ipadModels[i].name;
            option.value = ipadModels[i].value;
            selector.add(option);
        }
        console.log("Successfully populated iPad models dropdown");
    } else {
        console.log("iPad models dropdown is already populated.");
    }
    fillediPadModels = true;
    // FILL IN IPAD ISSUES DROPDOWN
    if (fillediPadIssues === false) {
        for (var i = 0; i < ipadIssues.length; i++) {
            var selector = document.getElementById("ipadSelectSecond");
            var option = document.createElement("option");
            option.text = ipadIssues[i].name;
            option.value = ipadIssues[i].value;
            option.id = ipadIssues[i].id;
            selector.add(option);
        }
        console.log("Successfully populated iPad issues dropdown");
    } else {
        console.log("iPad issues dropdown is already populated.");
    }
    fillediPadIssues = true;
}
// CHOOOSE APPLE WATCH IN MAIN MENU AND POPULATE DROPDOWNS
function chooseWatch() {
    sessionCategorie = "watch";
    mainShowHide();
    document.getElementById("watchRepair").style.display = "block";
    // FILL IN APPLE WATCH MODELS DROPDOWN
    if (filledWatchSeries === false) {
        for (var i = 0; i < watchSeries.length; i++) {
            var selector = document.getElementById("watchSelectFirst");
            var option = document.createElement("option");
            option.text = watchSeries[i].name;
            option.value = watchSeries[i].value;
            selector.add(option);
        }
        console.log("Successfully populated Apple Watch series dropdown");
    } else {
        console.log("Apple Watch series dropdown is already populated.");
    }
    filledWatchSeries = true;
    // FILL IN APPLE WATCH MODELS DROPDOWN
    if (filledWatchModels === false) {
        for (var i = 0; i < watchModels.length; i++) {
            var selector = document.getElementById("watchSelectSecond");
            var option = document.createElement("option");
            option.text = watchModels[i].name;
            option.value = watchModels[i].value;
            option.id = watchModels[i].id;
            selector.add(option);
        }
        console.log("Successfully populated Apple Watch models dropdown");
    } else {
        console.log("Apple Watch models dropdown is already populated.");
    }
    filledWatchModels = true;
    // FILL IN APPLE WATCH ISSUES DROPDOWN
    if (filledWatchIssues === false) {
        for (var i = 0; i < watchIssues.length; i++) {
            var selector = document.getElementById("watchSelectThird");
            var option = document.createElement("option");
            option.text = watchIssues[i].name;
            option.value = watchIssues[i].value;
            option.id = watchIssues[i].id;
            selector.add(option);
        }
        console.log("Successfully populated Apple Watch issues dropdown");
    } else {
        console.log("Apple Watch issues dropdown is already populated.");
    }
    filledWatchIssues = true;
}
// CHOOOSE AIRPODS IN MAIN MENU AND POPULATE DROPDOWNS
function chooseAirPods() {
    sessionCategorie = "airpods";
    mainShowHide();
    document.getElementById("airpodsRepair").style.display = "block";
    // FILL IN IPAD MODELS DROPDOWN
    if (filledAirPodsModels === false) {
        for (var i = 0; i < airpodsModels.length; i++) {
            var selector = document.getElementById("airpodsSelectFirst");
            var option = document.createElement("option");
            option.text = airpodsModels[i].name;
            option.value = airpodsModels[i].value;
            selector.add(option);
        }
        console.log("Successfully populated AirPods models dropdown");
    } else {
        console.log("AirPods models dropdown is already populated.");
    }
    filledAirPodsModels = true;
    // FILL IN AIRPODS BUDS ISSUES DROPDOWN
    if (filledAirPodsBudsIssues === false) {
        for (var i = 0; i < airpodsBudsIssues.length; i++) {
            var selector = document.getElementById("airpodsBudsSelectSecond");
            var option = document.createElement("option");
            option.text = airpodsBudsIssues[i].name;
            option.value = airpodsBudsIssues[i].value;
            option.id = airpodsBudsIssues[i].id;
            selector.add(option);
        }
        console.log("Successfully populated AirPods buds issues dropdown");
    } else {
        console.log("AirPods buds issues dropdown is already populated.");
    }
    filledAirPodsBudsIssues = true;
    // FILL IN AIRPODS CASE ISSUES DROPDOWN
    if (filledAirPodsCaseIssues === false) {
        for (var i = 0; i < airpodsCaseIssues.length; i++) {
            var selector = document.getElementById("airpodsCaseSelectSecond");
            var option = document.createElement("option");
            option.text = airpodsCaseIssues[i].name;
            option.value = airpodsCaseIssues[i].value;
            option.id = airpodsCaseIssues[i].id;
            selector.add(option);
        }
        console.log("Successfully populated AirPods case issues dropdown");
    } else {
        console.log("AirPods case issues dropdown is already populated.");
    }
    filledAirPodsCaseIssues = true;
}
// WITHIN AIRPODS, CHOOSE FOR ISSUE WITH THE BUDS AND HIDE CASE ISSUES
function chooseEarbuds() {
    document.getElementById("airpodsBudsIssueDiv").style.display = "block";
    document.getElementById("airpodsCaseIssueDiv").style.display = "none";
    document.getElementById("earBudsButton").style.backgroundColor = "#f2f2f2";
    document.getElementById("chargingCaseButton").style.backgroundColor =
        "white";
    document.getElementById("MPE1GXG").innerHTML =
        "Stap 4: Geef aan wat je klacht is.";
    toolRightHidden();
    airpodsCategorie = "Buds";
    setIssue = null;
    var resetOtherCategorie = document.getElementById(
        "airpodsCaseSelectSecond"
    );
    resetOtherCategorie.value = "empty";
    console.log("Chosen for AirPods Buds issue");
}
// WITHIN AIRPODS, CHOOSE FOR ISSUE WITH THE CASE AND HIDE BUDS ISSUES
function chooseChargingCase() {
    document.getElementById("airpodsBudsIssueDiv").style.display = "none";
    document.getElementById("airpodsCaseIssueDiv").style.display = "block";
    document.getElementById("earBudsButton").style.backgroundColor = "white";
    document.getElementById("chargingCaseButton").style.backgroundColor =
        "#f2f2f2";
    document.getElementById("MPE1GXG").innerHTML =
        "Stap 4: Geef aan wat je klacht is.";
    toolRightHidden();
    airpodsCategorie = "Case";
    setIssue = null;
    var resetOtherCategorie = document.getElementById(
        "airpodsBudsSelectSecond"
    );
    resetOtherCategorie.value = "empty";
    console.log("Chosen for AirPods Charging Case issue");
}
// SET DEVICE MODEL AND SESSION DEVICE WITH ALL VARIABLES
function setDeviceModel() {
    deviceFromFirstDropdown = document.getElementById(
        sessionCategorie + "SelectFirst"
    ).value;
    // IF FIRST DROPDOWN IS NOT EMPTY, SHOW PRICE AND STUFF
    if (deviceFromFirstDropdown != "empty") {
        firstDropdownEmpty = false;
        // IF ISSUE IS WITH APPLE WATCH, FIND IN DIFFERENT ARRAY
        if (sessionCategorie === "watch") {
            sessionDevice = eval(sessionCategorie + "Series").find(
                (watch) => watch.value === deviceFromFirstDropdown
            );
            sessionSeries = sessionDevice;
            document.getElementById(
                sessionCategorie + "ModelDiv"
            ).style.display = "block";
            if (!invalidCombo) {
                checkConditions();
            }
        } else {
            // IF ISSUE IS WITH AIRPODS, FIND IN DIFFERENT ARRAY
            if (sessionCategorie === "airpods") {
                document.getElementById("airpodsBudsOrCase").style.display =
                    "grid";
            } else {
                document.getElementById(
                    sessionCategorie + "IssueDiv"
                ).style.display = "block";
            }
            sessionDevice = eval(sessionCategorie + "Models").find(
                (device) => device.value === deviceFromFirstDropdown
            );
        }
        // ELSE IF FIRST DROPDOWN IS EMPTY, HIDE SECOND DROPDOWN AND HIDE TOOL RIGHT
    } else {
        firstDropdownEmpty = true;
        if (sessionCategorie != "airpods") {
            document.getElementById(
                sessionCategorie + "IssueDiv"
            ).style.display = "none";
            var resetSecondDropdown = document.getElementById(
                sessionCategorie + "SelectSecond"
            );
            resetSecondDropdown.value = "empty";
        }
        toolRightHidden();
    }
    if (deviceFromFirstDropdown != "empty" && setIssue != "empty") {
        setWatchIssue();
    }
    if (invalidCombo && sessionCategorie === "watch") {
        // DO NOTHING
    } else {
        changeImage();
        checkConditions();
    }
}
// SET CUSTOMERS ISSUE WITH DEVICE
function setDeviceIssue() {
    secondDropdownEmpty = false;
    // IF ISSUE IS WITH AIRPODS, ADD AIRPODS CATEGORIE FOR BUDS OR CASE IN BETWEEN
    if (sessionCategorie === "airpods") {
        setIssue = document.getElementById(
            sessionCategorie + airpodsCategorie + "SelectSecond"
        ).value;
        // SWITCH TO FAMILY OF PART IN STEAD OF PRECISE PART
        airpodsPartFamIssue = eval(
            sessionCategorie + airpodsCategorie + "Issues"
        ).find((device) => device.value === setIssue);
    } else if (sessionCategorie === "watch") {
        setIssue = document.getElementById(
            sessionCategorie + "SelectSecond"
        ).value;
        setWatchIssue();
    } else {
        setIssue = document.getElementById(
            sessionCategorie + "SelectSecond"
        ).value;
        // SWITCH TO FAMILY OF PART IN STEAD OF PRECISE PART
        partFamIssue = eval(sessionCategorie + "Issues").find(
            (device) => device.value === setIssue
        );
    }
    if (!resetting) {
        checkQualityProgram();
    }
}
// SHOW LAST APPLE WATCH DIV WHEN FULL WATCH MODEL IS CONSTRUCTED
function setWatchIssue() {
    if (sessionCategorie === "watch") {
        watchIssue = document.getElementById(
            sessionCategorie + "SelectThird"
        ).value;
        // IF PRODUCT CATEGORIE IS APPLE WATCH, GLUE SERIES AND MODEL (IN SETISSUE) TOGETHER TO COMPLETE MODEL AND SEARCH COMPLETE MODEL IN WATCH SERIES OBJECT ARRAY (ONCE)
        if (deviceFromFirstDropdown != "empty" && setIssue != "empty") {
            completeWatchModel = deviceFromFirstDropdown + "_" + setIssue;
            sessionDevice = eval(sessionCategorie + "Prices").find(
                (watch) => watch.value === completeWatchModel
            );
        }
        watchComboCheck();
        if (!invalidCombo) {
            changeImage();
        }
        if (completeWatchModel != null) {
            document.getElementById(
                sessionCategorie + "IssueDiv"
            ).style.display = "block";
            // SWITCH TO FAMILY OF PART IN STEAD OF PRECISE PART
            watchPartFamIssue = eval(sessionCategorie + "Issues").find(
                (device) => device.value === watchIssue
            );
        }
    }
}
// FIND PRICE OF ISSUE WHERE DEVICE IS GIVEN
function givePrice() {
    invalidCombo = false;
    switchedPrice = false;
    if (!resetting) {
        checkQualityProgram();
    }
    // IF CATEGORIE IS APPLE WATCH AND THIRD DROPDOWN IS STILL EMPTY, WAIT AND DO NOTHING
    if (
        sessionCategorie === "watch" &&
        document.getElementById("watchSelectThird").value === "empty"
    ) {
        // DOING NOTHING
    } else {
        // IF SECOND DROPDOWN IS NOT EMPTY, SHOW PRICE AND STUFF
        if (setIssue != "empty") {
            if (deviceFromFirstDropdown != "empty") {
                if (sessionCategorie === "watch") {
                    deviceSetIssue = watchIssue;
                } else if (sessionCategorie != "airpods") {
                    // GLUE NON APPLE WATCH OR AIRPODS ISSUE TO CATEGORIE NAME AND MAKE CAPITAL LETTER
                    uppercaseSetIssue =
                        setIssue.charAt(0).toUpperCase() + setIssue.slice(1);
                    deviceSetIssue = sessionCategorie + uppercaseSetIssue;
                }
                // CATEGORIE IS APPLE WATCH AND SESSIONSERIES DOES NOT INCLUDE SELECTED MODEL, THROW ERROR
                if (sessionCategorie === "watch" && invalidCombo) {
                    document.getElementById("headTitle").innerHTML = "Helaas";
                    document.getElementById("subTitle").innerHTML =
                        "Deze combinatie is niet mogelijk";
                    document.getElementById("explainButton").style.display =
                        "none";
                    document.getElementById("appointmentButton").style.display =
                        "none";
                    invalidCombo = true;
                    hidePrep();
                    // IF CATEGORIE IS NOT APPLE WATCH AND SESSION DEVICE LACKS REPAIR OPTIONS BUT IS SET, SHOW ERROR MESSAGE
                } else if (
                    sessionCategorie != "watch" &&
                    sessionDevice.lacksrepairoptions.includes(deviceSetIssue)
                ) {
                    document.getElementById("headTitle").innerHTML = "Helaas";
                    document.getElementById("subTitle").innerHTML =
                        "Deze combinatie is niet mogelijk";
                    document.getElementById("explainButton").style.display =
                        "none";
                    document.getElementById("appointmentButton").style.display =
                        "none";
                    hidePrep();
                    // IF SETISSUE IS "ONBEKEND", SET ERROR MESSAGE THAT PRICE IS NOT YET AVAILABLE
                } else if (sessionDevice[setIssue] == "Onbekend") {
                    document.getElementById("headTitle").innerHTML = "Excuses";
                    document.getElementById("subTitle").innerHTML =
                        "Prijs is nog niet beschikbaar";
                    hidePrep();
                    // IF SETISSUE IS "ONDERZOEK", SHOW ERROR THAT MORE INFORMATION CAN ONLY BE PROVIDED AFTER INVESTIGATION
                } else if (sessionDevice[setIssue] == "onderzoek") {
                    document.getElementById("headTitle").innerHTML =
                        "Onderzoek";
                    document.getElementById("subTitle").innerHTML = "Verplicht";
                    document.getElementById("explainButton").style.display =
                        "block";
                    document.getElementById("appointmentButton").style.display =
                        "none";
                } else {
                    // IF PRODUCT CATEGORIE IS APPLE WATCH, GET PRICE FROM DIFFERENT OBJECT ARRAY
                    if (sessionCategorie === "watch") {
                        repairPrice = eval(sessionCategorie + "Prices").find(
                            (watchprice) =>
                                watchprice.value === sessionDevice.value
                        );
                        repairSubtitle = eval(sessionCategorie + "Issues").find(
                            (watchissue) => watchissue.value === watchIssue
                        );
                    } else if (sessionCategorie === "airpods") {
                        // IF PRODUCT CATEGORIE IS AIRPODS, ADD AIRPODS CATEGORIE AND FIND IN THAT ARRAY
                        repairPrice = eval(sessionCategorie + "Models").find(
                            (device) => device.value === sessionDevice.value
                        );
                        repairSubtitle = eval(
                            sessionCategorie + airpodsCategorie + "Issues"
                        ).find((issue) => issue.value === setIssue);
                    } else {
                        // OTHER PRODUCT CATEGORIES GET FROM DEFAULT OBJECT ARRAY
                        repairPrice = eval(sessionCategorie + "Models").find(
                            (device) => device.value === sessionDevice.value
                        );
                        repairSubtitle = eval(sessionCategorie + "Issues").find(
                            (issue) => issue.value === setIssue
                        );
                    }
                    switchDeviceIssue();
                    // CONSTRUCT FINAL PRICES PER APPLE WATCH, AIRPODS AND OTHER CATEGORIES
                    if (sessionCategorie === "watch") {
                        // SHOW ONE OF TWO PRICE OPTIONS BASED ON ISSUE INPUT AND COMPLETE WATCH MODEL
                        if (watchPartFamIssue.partfam === "battery") {
                            finalPrice = repairPrice.battery;
                        } else {
                            finalPrice = repairPrice.swap;
                        }
                    } else if (switchedPrice) {
                        finalPrice = repairPrice;
                    } else if (sessionCategorie === "airpods") {
                        finalPrice = repairPrice[airpodsPartFamIssue.partfam];
                    } else {
                        finalPrice = repairPrice[partFamIssue.partfam];
                    }
                    // CHECK WHETHER THE PRICE ENDS WITH CENTS OR IS ONLY IN EUROS TO ADD ,- OR NOT (comes with free bug...)
                    var euros = "";
                    if (!finalPrice.endsWith(",00")) {
                        euros = "";
                    } else {
                        euros = ",-";
                    }
                    // SET ALL INFORMATION ABOUT THE REPAIR IN RIGHT TOOL
                    console.log(finalPrice);
                    document.getElementById("headTitle").innerHTML =
                        finalPrice + euros;
                    document.getElementById("subTitle").innerHTML =
                        repairSubtitle.part + "";
                    document.getElementById("explainButton").style.display =
                        "block";
                    document.getElementById("appointmentButton").style.display =
                        "none";
                    showPrep();
                }
            }
            // ELSE IF ONLY SECOND DROPDOWN IS EMPTY, HIDE TOOL RIGHT
        } else {
            toolRightHidden();
            secondDropdownEmpty = true;
        }
    }
}
// CHECK WHETHER APPLE WATCH COMBINATION IS VALID TO HELP OTHER FUNCTIONS
function watchComboCheck() {
    if (setIssue != "empty") {
        var value = completeWatchModel;
        // CHECKS FOR MODELS IN COMPATMODELS AND WHETHER SESSIONDEVICE IS MORE THAN "SERIES_"
        if (
            !sessionSeries.compatmodels.includes(setIssue) ||
            value.length <= 8
        ) {
            invalidCombo = true;
            document.getElementById("toolLeft").style.backgroundImage =
                "url('https://amac.nl/media/repair/service_prijzen/specialists.jpg')";
        } else {
            invalidCombo = false;
        }
    }
}
// HIDE AND RESET EVERYTHING IN TOOL RIGHT
function toolRightHidden() {
    document.getElementById("explainButton").style.display = "none";
    document.getElementById("appointmentButton").style.display = "none";
    document.getElementById("headTitle").innerHTML = "Maak je keuze";
    document.getElementById("subTitle").innerHTML = "";
}
// CHECK WHETHER THE SET ISSUE PART EQUALS THE PART OF AN QUALITY PROGRAM WITH THE SESSION DEVICE, ROOM FOR 4 QPs
function checkQualityProgram() {
    // SWITCH BETWEEN "SETISSUE" AND "WATCHISSUE"
    if (sessionCategorie === "watch") {
        watchComboCheck();
        var frontIssue = sessionCategorie;
    } else {
        frontIssue = "set";
    }
    // IF WATCH IS NOT FULLY SET, WAIT
    if (sessionCategorie === "watch" && completeWatchModel === null) {
        // DOING NOTHING
    } else {
        // IF COMBINATION IS INVALID, WAIT AGAIN
        if (invalidCombo) {
            // DOING NOTHING
        } else {
            // CHECK FOR QUALITY PROGRAMS
            if (
                sessionDevice.qualityprogram4.withpart ===
                eval(frontIssue + "Issue")
            ) {
                qualityProgramTitle = sessionDevice.qualityprogram4.title;
                qualityProgramText = sessionDevice.qualityprogram4.text;
                setQualityProgramInfo();
            } else if (
                sessionDevice.qualityprogram3.withpart ===
                eval(frontIssue + "Issue")
            ) {
                qualityProgramTitle = sessionDevice.qualityprogram3.title;
                qualityProgramText = sessionDevice.qualityprogram3.text;
                setQualityProgramInfo();
            } else if (
                sessionDevice.qualityprogram2.withpart ===
                eval(frontIssue + "Issue")
            ) {
                qualityProgramTitle = sessionDevice.qualityprogram2.title;
                qualityProgramText = sessionDevice.qualityprogram2.text;
                setQualityProgramInfo();
            } else if (
                sessionDevice.qualityprogram1.withpart ===
                eval(frontIssue + "Issue")
            ) {
                qualityProgramTitle = sessionDevice.qualityprogram1.title;
                qualityProgramText = sessionDevice.qualityprogram1.text;
                setQualityProgramInfo();
            } else {
                // NO QUALITY PROGRAMS
                console.log(
                    "No quality programs with this model and part combination"
                );
                document.getElementById(
                    "qualityProgramNotification"
                ).style.display = "none";
            }
        }
    }
}
// SHOW QUALITY PROGRAM NOTIFICATION AND SET CORRECT TITLE AND TEXT
function setQualityProgramInfo() {
    if (qualityProgramTitle != "empty") {
        document.getElementById("qualityProgramNotification").style.display =
            "block";
        document.getElementById("qualityProgramTitle").innerHTML =
            qualityProgramTitle;
        document.getElementById("qualityProgramText").innerHTML =
            qualityProgramText;
    }
}
// CHANGE IMAGE TO CURRENTLY SELECTED DEVICE OR BACK TO SPECIALISTS
function changeImage() {
    // IF DEVICE IS APPLE WATCH AND SECOND DROPDOWN IS NOT YET SET, WAIT
    if (sessionCategorie === "watch" && setIssue === "empty") {
        // DO NOTHING
    } else {
        if (deviceFromFirstDropdown === "empty") {
            document.getElementById("toolLeft").style.backgroundImage =
                "url('https://amac.nl/media/repair/service_prijzen/specialists.jpg')";
        } else {
            document.getElementById("toolLeft").style.backgroundImage =
                "url('https://amac.nl/media/repair/service_prijzen/" +
                sessionCategorie +
                "/" +
                sessionDevice.looksfam +
                ".jpg')";
        }
    }
}
// ENABLED AND DISABLED ISSUE OPTIONS BASED ON DEVICE
function checkConditions() {
    if (sessionCategorie === "watch" && setIssue != "empty") {
        if (!completeWatchModel.includes(sessionDevice.value)) {
            var options = document.getElementsByTagName("option");
            for (var i = 0; i < options.length; i++) {
                options[i].removeAttribute("disabled");
            }
            var removeArrayWatch = sessionDevice.compatmodels;
            currentCompatWatches = watchCompatModels.filter(function (el) {
                return !removeArrayWatch.includes(el);
            });
            for (var i = 0; i < currentCompatWatches.length; i++) {
                document
                    .getElementById(currentCompatWatches[i])
                    .setAttribute("disabled", "disabled");
            }
        }
    } else {
        // CHECK WHICH OPTIONS HAVE BEEN DISABLED, RE-ENABLED THEM
        var options = document.getElementsByTagName("option");
        for (var i = 0; i < options.length; i++) {
            options[i].removeAttribute("disabled");
        }
        // THEN CHECK WHAT REPAIR OPTIONS THE SESSION DEVICE LACKS AND DISABLED THOSE
        // IF PRODUCT CATEGORIE IS APPLE WATCH
        if (sessionCategorie === "watch") {
            // REMOVE OWN COMPATIBLE MODELS FROM FULL ARRAY AND USE FURTHER ON
            var removeArrayWatch = sessionDevice.compatmodels;
            currentCompatWatches = watchCompatModels.filter(function (el) {
                return !removeArrayWatch.includes(el);
            });
            for (var i = 0; i < currentCompatWatches.length; i++) {
                document
                    .getElementById(currentCompatWatches[i])
                    .setAttribute("disabled", "disabled");
            }
            // IF PRODUCT CATEGORIE IS NOT APPLE WATCH
        } else {
            if (sessionDevice != null) {
                for (
                    var i = 0;
                    i < sessionDevice.lacksrepairoptions.length;
                    i++
                ) {
                    document
                        .getElementById(sessionDevice.lacksrepairoptions[i])
                        .setAttribute("disabled", "disabled");
                }
            }
        }
    }
}
// RESET AND HIDE EVERYTHING FROM ONE CATEGORIE TO ANOTHER
function reset() {
    resetting = true;
    document.getElementById("chooseProductCategorie").style.display = "grid";
    document.getElementById("pricesTool").style.display = "none";
    var resetFirstDropdown = document.getElementById(
        sessionCategorie + "SelectFirst"
    );
    resetFirstDropdown.value = "empty";
    document.getElementById(sessionCategorie + "Repair").style.display = "none";
    toolRightHidden();
    hidePrep();
    if (sessionCategorie != "watch") {
        checkConditions();
    }
    switch (sessionCategorie) {
        case "airpods":
            var resetAirPodsBudsDropdown = document.getElementById(
                "airpodsBudsSelectSecond"
            );
            resetAirPodsBudsDropdown.value = "empty";
            var resetAirPodsCaseDropdown = document.getElementById(
                "airpodsCaseSelectSecond"
            );
            resetAirPodsCaseDropdown.value = "empty";
            document.getElementById("airpodsBudsOrCase").style.display = "none";
            document.getElementById("airpodsBudsIssueDiv").style.display =
                "none";
            document.getElementById("airpodsCaseIssueDiv").style.display =
                "none";
            document.getElementById("earBudsButton").style.backgroundColor =
                "white";
            document.getElementById(
                "chargingCaseButton"
            ).style.backgroundColor = "white";
            break;
        case "watch":
            var resetThirdDropdown =
                document.getElementById("watchSelectThird");
            resetThirdDropdown.value = "empty";
            var resetSecondDropdown = document.getElementById(
                sessionCategorie + "SelectSecond"
            );
            resetSecondDropdown.value = "empty";
            completeWatchModel = null;
            document.getElementById("watchModelDiv").style.display = "none";
            document.getElementById("watchIssueDiv").style.display = "none";
            break;
        case "iphone":
        case "ipad":
        case "mac":
            var resetSecondDropdown = document.getElementById(
                sessionCategorie + "SelectSecond"
            );
            resetSecondDropdown.value = "empty";
            document.getElementById(
                sessionCategorie + "IssueDiv"
            ).style.display = "none";
            break;
        default:
            console.log("Something went wrong, try to reload.");
            break;
    }
    repairPrice = null;
    deviceSetIssue = "empty";
    setIssue = "empty";
    watchIssue = "empty";
    sessionDevice = null;
    sessionCategorie = null;
    invalidCombo = null;
    switchedPrice = false;
    finalPrice = null;
    deviceFromFirstDropdown = null;
    qualityProgramTitle = "empty";
    qualityProgramText = "empty";
    document.getElementById("MPE1GXG").innerHTML =
        "Stap 1: Kies je type Apple-apparaat.";
    document.getElementById("qualityProgramNotification").style.display =
        "none";
    document.getElementById("resetEdge").style.display = "none";
    document.getElementById("toolLeft").style.backgroundImage =
        "url('https://amac.nl/media/repair/service_prijzen/specialists.jpg')";
    console.log("All successfully reset!");
    resetting = false;
}
// SHOW EXPLAINATION MODAL
// Get the modal
var modal = document.getElementById("explainModal");

// Get the <span> element that closes the modal
var modalClose = document.getElementsByClassName("close")[0];

// When the user clicks on <span> (x), close the modal
modalClose.onclick = function () {
    hideModal();
};

function showModal() {
    if (switchedPrice && sessionDevice.value === "mb_12_2017") {
        var switchedPart = switchIssues.find(
            (switched) => switched.partfam === "batterybottomcase"
        );
    } else if (switchedPrice) {
        var switchedPart = switchIssues.find(
            (switched) => switched.givenissue === setIssue
        );
    }
    var partFamInfoModal = modalTexts.filter((element) => {
        if (switchedPrice) {
            return (
                element.category === sessionCategorie &&
                element.partfam === switchedPart.partfam
            );
        } else if (
            sessionCategorie === "airpods" &&
            airpodsCategorie === "Case"
        ) {
            return (
                element.category === sessionCategorie &&
                element.partfam === "chargingcase"
            );
        } else if (
            sessionCategorie === "airpods" ||
            sessionCategorie === "watch"
        ) {
            return (
                element.category === sessionCategorie &&
                element.partfam ===
                    eval(sessionCategorie + "PartFamIssue.partfam")
            );
        } else {
            return (
                element.category === sessionCategorie &&
                element.partfam === partFamIssue.partfam
            );
        }
    });
    document.getElementById("modalTitle").innerHTML = partFamInfoModal[0].title;
    document.getElementById("modalText").innerHTML = partFamInfoModal[0].text;
    document.getElementById("explainModal").style.display = "block";
}
// HIDE EXPLAINATION MODAL
function hideModal() {
    document.getElementById("explainModal").style.display = "none";
}
// When the user clicks anywhere outside of the modal, close it
window.onclick = function (event) {
    if (event.target == modal) {
        hideModal();
    }
};

// HIDE APPOINTMENT PREP BLOCKS
function hidePrep() {
    var allPreps = document.querySelectorAll("." + sessionCategorie + "-prep");
    for (var i = 0; i < allPreps.length; i++) {
        allPreps[i].style.display = "none";
    }
    var hideTitle = document.querySelectorAll(".preps-title");
    for (var i = 0; i < hideTitle.length; i++) {
        hideTitle[i].style.display = "none";
    }
}
// SHOW APPOINTMENT PREP BLOCKS
function showPrep() {
    var showPrep = document.querySelectorAll("." + sessionCategorie + "-prep");
    for (var i = 0; i < showPrep.length; i++) {
        showPrep[i].style.display = "block";
    }
    var showPrepTitle = document.querySelectorAll(".preps-title");
    for (var i = 0; i < showPrepTitle.length; i++) {
        showPrepTitle[i].style.display = "block";
    }
}

function steps() {
    if (sessionCategorie != "empty") {
        if (sessionCategorie === "watch") {
            document.getElementById("MPE1GXG").innerHTML =
                "Stap 2: Kies je Series.";
        } else {
            document.getElementById("MPE1GXG").innerHTML =
                "Stap 2: Kies je model.";
        }
    } else {
        document.getElementById("MPE1GXG").innerHTML =
            "Stap 1: Kies je type Apple-apparaat.";
    }
    if (deviceFromFirstDropdown != null) {
        if (sessionCategorie === "watch") {
            document.getElementById("MPE1GXG").innerHTML =
                "Stap 3: Kies je uitvoering.";
        } else if (sessionCategorie === "airpods") {
            document.getElementById("MPE1GXG").innerHTML =
                "Stap 3: Kies voor de AirPods of Case.";
        } else {
            document.getElementById("MPE1GXG").innerHTML =
                "Stap 3: Geef aan wat je klacht is.";
        }
    }
    if (setIssue != "empty") {
        if (sessionCategorie === "watch") {
            document.getElementById("MPE1GXG").innerHTML =
                "Stap 4: Geef aan wat je klacht is.";
        } else if (sessionCategorie === "airpods") {
            document.getElementById("MPE1GXG").innerHTML =
                "Stap 5: Maak een afspraak.";
        } else {
            document.getElementById("MPE1GXG").innerHTML =
                "Stap 4: Maak een afspraak.";
        }
    }
    if (
        sessionCategorie === "watch" &&
        watchIssue != "empty" &&
        completeWatchModel != null
    ) {
        document.getElementById("MPE1GXG").innerHTML =
            "Stap 5: Maak een afspraak.";
    }
}
