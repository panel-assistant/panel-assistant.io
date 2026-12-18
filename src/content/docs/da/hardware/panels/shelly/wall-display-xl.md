---
title: 'Shelly Wall Display XL'
description: 'Hardwareoplysninger om Shelly Wall Display XL, et RK3566-panel på 10,1 tommer med Android 11 og kodenavnet Blake.'
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: '10,1 tommer'
support: 'Ikke testet'
root: 'Ikke fastslået på denne model'
webview_ships_with: 'Google WebView 131.0.6778.105 på firmwaren i ejerrapporten'
webview_can_reach: 'Ikke fastslået. Hverken den installerede versions underskriver eller opdateringsmetoden er verificeret'
released: '2025-09 (estimat)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

:::danger[Behold firmware 2.8.5 eller ældre]
**Opgrader ikke din Shelly Wall Display XL til firmware 2.8.6 eller 2.8.7, før kompatibiliteten er verificeret.** I firmware 2.8.6 og 2.8.7 er den kontrol, der kunne undtage enkelte modeller fra enhedsejerens låsning af startappen, fjernet. I stedet er der tilføjet overvågning af `ACTION_PREFERRED_ACTIVITY_CHANGED`. Hver gang Stargates hovedaktivitet kører, eller HOME-appen skifter, sætter overvågningen ubetinget Shellys Stargate tilbage som vedvarende foretrukken HOME-app. Firmware 2.8.6 fjerner også **Uninstall all updates**. Se [firmwareadvarslen for modelserien](/da/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Ejere har indsendt diagnostik og rå inputregistreringer i [supporthenvendelsen om XL](https://github.com/panel-assistant/android/issues/165).** De dokumenterer hardware-id’erne og inputkoderne nedenfor. Panel Assistants håndtering af knapper, vækning via nærhed og styring af relæet skal stadig verificeres på en XL. [Siden om Wall Display-serien](/da/hardware/panels/shelly/) beskriver, hvor panelerne fås, hvordan OTA-opdateringerne fungerer, hvordan du får adgang, og hvilke sikkerhedsforhold der gælder for serien.
:::

Wall Display XL har firmwarekodenavnet **Blake**. Det er et 10,1-tommers panel med Rockchip RK3566 (Cortex-A55) og Android 11 og den største og mest avancerede model i [Shelly Wall Display-serien](/da/hardware/panels/shelly/). Det følger det nyere OTA-spor **WallDisplayV2** (arm64-v8a) sammen med [X1i](/da/hardware/panels/shelly/wall-display-x1i/), [X2i](/da/hardware/panels/shelly/wall-display-x2i/), Maverick og Dayna og har adgang til den indbyggede AppStore.

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

**Netværks-ADB på TCP-port 5555 uden en computer er ikke fastslået på denne model.** Hverken den første adgang via USB-fejlfinding eller oplåsning af producentens menu er verificeret på modellen. Fremgangsmåden for [X2i](/da/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er kun bekræftet på X2i. Fælles firmware viser ikke, at den virker her. Spørg Shelly om fremgangsmåden til din model og firmware. Brug først [USB-installationsprogrammet](/da/install/install-over-usb/), når USB-fejlfinding og en USB-dataforbindelse er tilgængelige. Et build med mulighed for root slår ikke i sig selv fejlfinding til.

<a id="also-sold-as"></a>

## Sælges også som

Shelly Wall Display XL, firmwarekodenavn Blake.

|          |                                                                                                                                                                                                                                                                                                                                                                                               |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3566**, Cortex-A55                                                                                                                                                                                                                                                                                                                                                               |
| Skærm    | 10,1 tommer                                                                                                                                                                                                                                                                                                                                                                                   |
| Android  | 11                                                                                                                                                                                                                                                                                                                                                                                            |
| ABI      | arm64-v8a                                                                                                                                                                                                                                                                                                                                                                                     |
| Sensorer | Ejernes diagnostik viser Android-sensorer til lys og nærhedsbaseret vækning. Bevægelseshændelser via `gpio_keys` skal verificeres fysisk både tæt på og længere væk                                                                                                                                                                                                                           |
| Relæ     | 1 udgang                                                                                                                                                                                                                                                                                                                                                                                      |
| Root     | Root er ikke fastslået på denne model. Den nyere OTA-pakke angiver ingen buildtype. På en [Wall Display X2i](/da/hardware/panels/shelly/wall-display-x2i/) med fabriksfirmware 2.5.4 kunne vi åbne udviklerindstillingerne og slå USB-fejlfinding til fra appen Indstillinger. Derefter kunne ADB oprette forbindelse, stadig uden root. Det er ikke testet, om det samme gælder denne model. |
| Udgivet  | Ca. september 2025 (estimat). Shelly lancerede XL i Europa omkring 10. september 2025 ([omtale af lanceringen, Notebookcheck, september 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html))                                                                                                                                               |

:::caution
Den indbyggede Home Assistant-browser på XL havde visnings- og layoutproblemer med Home Assistant-frontend 2025.12 og en forhåndsversion af 2026.1. Se [home-assistant/frontend#28755](https://github.com/home-assistant/frontend/issues/28755) og `#28746` samt [home-assistant/core#162665](https://github.com/home-assistant/core/issues/162665) om kompatibilitet med Core. En app, der brugte systemets WebView på samme enhed, viste siden korrekt. Det viser, at problemet lå i den indbyggede browsers WebView.
:::

<a id="owner-reported-hardware"></a>

## Hardware ifølge ejerrapporter

[Diagnostik og inputregistreringer fra ejere](https://github.com/panel-assistant/android/issues/165) identificerer XL som **Shelly Blake** med en skærm på 1280×800, Android 11 og Google WebView 131.0.6778.105 på den rapporterede firmware. Inputenhederne identificeres ved navn. Deres `event`-numre kan ændre sig fra opstart til opstart eller mellem modeller.

| Inputenhed     | Rapporterede hændelser | Hvad der er fastslået                                                                                                                            |
| -------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `adc-keys`     | `KEY_F1`–`KEY_F4`      | Fire knapper på forsiden, fra øverst til nederst                                                                                                 |
| `rk805 pwrkey` | `KEY_F10`              | Skærmens tænd/sluk-knap                                                                                                                          |
| `gpio_keys`    | `KEY_F5`, `KEY_F6`     | Bevægelseshændelser. Registreringerne tyder på F5 ved nærhed og F6 ved afstand. Det kræver en fysisk kontrol, hvor den faktiske afstand er kendt |

**Understøttelse af knapper og nærhed specifikt til XL findes fra panelappens version 1.0.1.** Appen genkender navnene på inputenhederne ovenfor. Appen kan bruge Androids tilgængelighedstjeneste som adgangsvej med almindelige apprettigheder, hvis tjenesten er slået til. F5/F6 håndteres særskilt som nærhedshændelser og ikke som knaptryk til betjeningspanelet.

De rå Linux-inputhændelser viser ikke, om Android leverer de samme taster til Panel Assistants tilgængelighedstjeneste. Det kræver en registrering på selve enheden uden root, før knaphandlinger eller vækning ved nærhed kan bekræftes. [X2i](/da/hardware/panels/shelly/wall-display-x2i/) har ingen fysiske knapper og kan derfor ikke bruges til at verificere betjeningselementerne på XL.

Androids sensortjeneste viser almindelige sensorer til lys og nærhedsbaseret vækning, som ikke kræver tilladelse. Ejerens registrering viser aktive lysmålinger, men fastslår hverken kalibrerede nærhedsmålinger eller vækning. X2i’s fil med rå sensordata, `/sys/class/st_psensor/psensor_value`, fandtes ikke på denne XL.

Diagnostikken viser også `/sys/class/strelay/relay1`. I Panel Assistant 1.1 tilbyder XL-profilen styring af modellens ene relæ via denne fil med omvendt polaritet. Relæet tændes, når appen skriver `0`. Relæet vises kun, hvis panelappen kan læse og skrive filen uden root. Relæets klemmer virker ikke, når panelet får strøm via USB. Det er endnu ikke bekræftet på en XL, at filen styrer relæet. Den fungerende relæstyring uden udvidede rettigheder, som blev målt på X2i, gælder specifikt den hardware og firmware.

Ejeren afklarede den oprindelige rapport om høj CPU-belastning. Betjeningspanelet viste fire kameraer. Med et tomt betjeningspanel kom den ledige CPU-kapacitet tilbage på ca. **360 % ud af 400 %** fordelt over de fire kerner. Rapporten påviser ingen CPU-fejl i Panel Assistant.

Standardindstillingerne til de nyere Shelly-modeller bygger på [erfaringerne med firmwaren på X2i](/da/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line). Det omfatter fuld slukning af skærmen uden root samt Tilbage og Start, men ingen Seneste apps. Betjeningselementerne på XL skal stadig verificeres fysisk. Det er ikke fastslået, om Panel Assistant kan genstarte denne model uden root eller en hjælper med udvidede rettigheder.

Se [siden om Wall Display-serien](/da/hardware/panels/shelly/) for baggrunden for adgangsmetoden, OTA-adresserne til sporet `WallDisplayV2` og oversigten over firmwareversioner.

<a id="source"></a>

## Kilde

[Shellys vidensbase om Shelly Wall Display XL](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl).
