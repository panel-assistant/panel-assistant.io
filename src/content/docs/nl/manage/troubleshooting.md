---
title: Problemen oplossen
description: Wat er meestal misgaat met een wandpaneel en waar je het eerst moet kijken.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Staat je probleem hieronder niet vermeld, open dan het eigen rapport van het paneel:

1. Open in Home Assistant **Instellingen → Apparaten & diensten → Panel Assistant**. Open de apparaatpagina van het paneel en controleer de statussensor.
2. Kies **Bezoeken**.
3. Open op de kaart **Mogelijkheden** de **Diagnostische dump** (`/diag`).

Kan Home Assistant het paneel niet bereiken, controleer dan de voeding en netwerkverbinding van het paneel. Open daarna `http://<panel-address>:8888/diag` in een browser.

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Het dashboard is leeg, wordt maar deels weergegeven of staat vol scriptfouten

1. Controleer de systeem-WebView die het dashboard weergeeft. Een verouderde WebView is de meest voorkomende oorzaak. [De systeem-WebView bijwerken](/nl/hardware/guides/update-the-webview/) beschrijft hoe je de WebView op jouw paneel bijwerkt.
2. Druk op **Dashboard opnieuw laden** op de apparaatpagina van het paneel.
3. Blijft het ingebouwde dashboard hangen, [schakel dan **Dashboard-app opnieuw starten** in en druk op de knop](/nl/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app) in Panel Assistant 1.1. Alleen ondersteunde panelen hebben deze knop.

Is de WebView actueel, zie dan [Opstarten en herstel](/nl/manage/built-in-renderer/#startup-and-recovery).

<a id="the-dashboard-is-slow"></a>

## Het dashboard is traag

Zie [Prestaties](/nl/manage/performance/) voor wat je kunt meten en wat meestal helpt.

<a id="the-installer-cannot-reach-the-panel"></a>

## Het installatieprogramma kan het paneel niet bereiken

Via het netwerk:

1. Controleer het adres van het paneel in de apparatenlijst van je router.
2. Controleer in de instellingen van het paneel of netwerkfoutopsporing (netwerk-ADB op TCP-poort 5555) nog aanstaat. Sommige panelen zetten dit na een herstart uit.
3. Vraagt het paneel om toestemming voor de verbinding, geef die dan.

Via USB:

1. Gebruik Chrome, Edge of een andere op Chromium gebaseerde browser op de computer waarop de kabel is aangesloten.
2. Controleer of USB-foutopsporing aanstaat en probeer daarna een andere kabel.

[Het paneel voorbereiden](/nl/install/prepare-a-panel/) en de [hardwarepagina’s](/nl/hardware/) leggen uit hoe je foutopsporing inschakelt. Accepteert het paneel geen netwerkverbinding, [installeer dan via USB](/nl/install/install-over-usb/).

<a id="a-network-install-stopped-partway"></a>

## Een netwerkinstallatie stopte halverwege

Verwijder Panel Assistant niet, wis de appgegevens niet en reset het paneel niet.

Zoek hieronder je melding en volg de bijbehorende stappen.

Is het paneel al toegevoegd en was je bezig updates toe te staan via **Configureren** of een reparatie? Probeer het dan daar opnieuw. Voeg de integratie niet opnieuw toe, ook als een stap dat aangeeft.

<a id="no-apk-was-installed"></a>

### Er is geen APK geïnstalleerd

De melding zegt dat er niets is geïnstalleerd, dat de app of de APK (het installatiebestand van de app) niet is geïnstalleerd of dat er niets aan het paneel is gewijzigd.

1. Controleer of het paneel aanstaat en op hetzelfde adres met je netwerk is verbonden.
2. Voeg de Panel Assistant-integratie opnieuw toe en voer dat adres in.
3. Stopt de installatie weer op hetzelfde punt en staat Panel Assistant op het paneel, volg dan het volgende gedeelte. Zo niet, [vraag dan om hulp](#the-install-may-have-changed-the-panel).

<a id="installed-but-not-started-or-checked"></a>

### Geïnstalleerd maar niet gestart of gecontroleerd

De melding zegt dat Panel Assistant is geïnstalleerd, maar dat Home Assistant de app niet kon starten of bereiken, of de controle niet kon afronden.

1. Open Panel Assistant vanuit de applijst van het paneel en wacht tot het instelscherm of het dashboard verschijnt. Verschijnt geen van beide, probeer de automatische installatie dan niet opnieuw. [Vraag om hulp](#the-install-may-have-changed-the-panel).
2. Voeg de Panel Assistant-integratie opnieuw toe met hetzelfde adres. Als de app antwoordt, installeert Home Assistant niets.
3. Zie je "Het instellen van dit paneel voltooien", kies dan **De installatiewizard openen** en doorloop de wizard.
4. Zie je "Panel Assistant is geïnstalleerd maar niet verbonden", kies dan **Verbinden met Home Assistant**.

Home Assistant kan melden dat er al een andere build op het paneel staat. Open dan de app op het paneel, sluit het dialoogvenster en voeg het paneel opnieuw toe.

<a id="the-install-may-have-changed-the-panel"></a>

### De installatie heeft het paneel mogelijk gewijzigd

De melding geeft aan dat de installatie halverwege is gestopt, mogelijk niet is voltooid of dat niet kon worden bevestigd dat de installatie is voltooid. In oudere versies staat er dat het installatieprogramma "is gestopt met een onbekend resultaat" of niet kan aantonen dat het veilig is om door te gaan.

Probeer de automatische installatie nog niet opnieuw. Kies bij een reparatie pas **Opnieuw proberen** nadat je het paneel en het [ondersteuningsrapport](/nl/home-assistant/support-report/) hebt gecontroleerd. Kijk op het paneel:

- **Panel Assistant is zichtbaar of opent vanuit de applijst:** volg [het bovenstaande gedeelte](#installed-but-not-started-or-checked) om de app te verbinden.
- **Panel Assistant staat niet op het paneel:** vraag om hulp in de [integratie-issues](https://github.com/panel-assistant/ha-integration/issues). Vermeld het paneelmodel, de gekozen versie, de volledige melding en de Home Assistant-logregels met `panel_assistant`.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## De hardware van het paneel ontbreekt in Home Assistant

De [hardwarepagina’s](/nl/hardware/) vermelden wat elk paneel beschikbaar stelt.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Het paneel blijft hangen op een zwart scherm of in een vastgelopen app

Volg de stappen in [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/). Lees eerst de adviezen over elektrische veiligheid. Lukt het niet om het paneel te herstellen, zie dan [Een defect paneel vervangen](/nl/manage/replace-a-panel/).

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS- en Let's Encrypt-certificaatfouten

Dit geldt als alleen het paneel meldt dat het certificaat niet wordt vertrouwd. Controleer of je reverse proxy een uitsluitend op ECDSA gebaseerde `ISRG Root X2`-keten aanbiedt zonder de kruishandtekening van `ISRG Root X1`. Stel in dat geval de proxy of ACME-client in op het standaardcertificaat met een keten naar `ISRG Root X1`.

De wandpanelen waarvoor een volledige ROM is gearchiveerd, hebben de volgende basiscertificaten:

- **ISRG Root X1 (`6187b673.0`):** aanwezig op al deze panelen.
- **ISRG Root X2 (`8794b4e3.0`):** aanwezig op Android 14-panelen, zoals Sunworld P76S01 en ZHICAI SMT1019. Ook aanwezig op Shelly Wall Display met firmware 2.8.5 of nieuwer. Ontbreekt op alle overige gearchiveerde panelen met Android 8.1, 9, 10 en 11.

In Panel Assistant 1.1 toont de regel `[tls-trust]` in het `/diag`-rapport van het paneel welke van deze basiscertificaten het paneel vertrouwt.

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## De klok of tijdzone van het paneel klopt niet

Controleer in Panel Assistant 1.1 met versie 1.1 van de paneel-app of **Tijd en tijdzone van Home Assistant gebruiken** aanstaat. Het paneel controleert elke vijf minuten de tijd van Home Assistant.

Als de klok zo ver afwijkt dat het paneel geen beveiligde verbinding kan maken, moet je de tijd mogelijk handmatig corrigeren.

<a id="see-the-panels-live-log"></a>

## Het logboek van het paneel live bekijken

- **Panel Assistant 1.1:** open **Alle panelen** in de Panel Assistant-zijbalk en kies **Logboeken**.
- **Panel Assistant 1.0:** gebruik het tabblad **Logboeken** op de eigen pagina van het paneel.

Houd in 1.1 het tabblad open. Tenzij je een logbestemming instelt, zie je alleen logregels zolang het tabblad open is. Een herstart van Home Assistant wist de logregels.

<a id="something-else"></a>

## Iets anders

Vraag om hulp in de [integratie-issues](https://github.com/panel-assistant/ha-integration/issues) of, voor de paneel-app zelf, in de [ha-paneld-issues](https://github.com/panel-assistant/android/issues). Vermeld het paneelmodel en de versie op de apparaatpagina van het paneel en voeg de daar gedownloade diagnostiek toe.

Lees de diagnostiek voordat je die plaatst. Verwijder alle gegevens die je paneel, netwerk of Home Assistant-installatie identificeren.
