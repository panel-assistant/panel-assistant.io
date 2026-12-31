---
title: Fejlfinding
description: Almindelige problemer med vægpaneler, og hvor du først skal lede efter årsagen.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Hvis ingen af afsnittene nedenfor passer til dit problem, skal du åbne panelets egen rapport:

1. Åbn **Indstillinger → Enheder og tjenester → Panel Assistant** i Home Assistant. Åbn panelets enhedsside, og kontrollér dets statussensor.
2. Vælg **Besøg**.
3. Åbn **Diagnostikudtræk** (`/diag`) på kortet **Funktioner**.

Hvis Home Assistant ikke kan få forbindelse til panelet, skal du kontrollere panelets strømforsyning og netværk. Åbn derefter `http://<panel-address>:8888/diag` i en browser.

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Betjeningspanelet er tomt, vises kun delvist eller er fuldt af scriptfejl

1. Kontrollér systemets WebView, som viser betjeningspanelet. En forældet WebView er den hyppigste årsag. I [Opdatér systemets WebView](/da/hardware/guides/update-the-webview/) kan du se, hvordan du opdaterer WebView på dit panel.
2. Tryk på **Genindlæs betjeningspanel** på panelets enhedsside.
3. I Panel Assistant 1.1 skal du [aktivere og trykke på **Genstart betjeningspanelappen**](/da/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app), hvis det indbyggede betjeningspanel bliver ved med at hænge. Knappen findes kun på understøttede paneler.

Hvis WebView er opdateret, kan du se afsnittet om [opstart og gendannelse](/da/manage/built-in-renderer/#startup-and-recovery).

<a id="the-dashboard-is-slow"></a>

## Betjeningspanelet er langsomt

I [Ydeevne](/da/manage/performance/) kan du se, hvad du skal måle, og hvad der typisk hjælper.

<a id="the-installer-cannot-reach-the-panel"></a>

## Installationsprogrammet kan ikke få forbindelse til panelet

Via netværket:

1. Kontrollér panelets adresse på routerens liste over enheder.
2. Kontrollér i panelets indstillinger, at netværksfejlfinding (netværks-ADB på TCP-port 5555) stadig er slået til. Nogle paneler slår det fra igen efter en genstart.
3. Hvis panelet beder dig om at godkende forbindelsen, skal du gøre det.

Via USB:

1. Brug Chrome, Edge eller en anden Chromium-baseret browser på den computer, som kablet er tilsluttet.
2. Kontrollér, at USB-fejlfinding er slået til, og prøv derefter et andet kabel.

[Klargør panelet](/da/install/prepare-a-panel/) og [hardwaresiderne](/da/hardware/) forklarer, hvordan du slår fejlfinding til. Hvis panelet ikke accepterer en netværksforbindelse, kan du [installere via USB](/da/install/install-over-usb/).

<a id="a-network-install-stopped-partway"></a>

## En netværksinstallation blev afbrudt

Undlad at afinstallere Panel Assistant, rydde appens data eller nulstille panelet.

Find din meddelelse nedenfor, og følg trinnene.

Er panelet allerede tilføjet, og var du ved at tillade opdateringer under **Konfigurér** eller i en reparation? Så prøv igen dér. Tilføj ikke integrationen igen, heller ikke hvis du bliver bedt om det i et af trinnene.

<a id="no-apk-was-installed"></a>

### Der blev ikke installeret nogen APK

Meddelelsen siger, at der ikke blev installeret noget, eller at appen eller APK-filen (appens installationsfil) ikke blev installeret. Den kan også sige, at der ikke blev foretaget ændringer på panelet.

1. Kontrollér, at panelet er tændt og tilsluttet dit netværk på samme adresse.
2. Tilføj Panel Assistant-integrationen igen, og angiv den adresse.
3. Hvis installationen stopper samme sted igen, og Panel Assistant findes på panelet, skal du følge næste afsnit. Ellers skal du [bede om hjælp](#the-install-may-have-changed-the-panel).

<a id="installed-but-not-started-or-checked"></a>

### Appen er installeret, men blev ikke startet eller kontrolleret

Meddelelsen siger, at Panel Assistant er installeret, men at Home Assistant ikke kunne starte appen, få forbindelse til den eller afslutte kontrollen af den.

1. Åbn Panel Assistant fra panelets liste over apps, og vent på opsætningsskærmen eller betjeningspanelet. Hvis ingen af dem vises, skal du ikke prøve den automatiske installation igen. [Bed om hjælp](#the-install-may-have-changed-the-panel).
2. Tilføj Panel Assistant-integrationen igen med samme adresse. Når appen svarer, installerer Home Assistant ikke noget.
3. Hvis du ser »Afslut opsætningen af dette panel«, skal du vælge **Åbn opsætningsguiden** og gennemføre den.
4. Hvis du ser »Panel Assistant er installeret, men ikke tilsluttet«, skal du vælge **Opret forbindelse til Home Assistant**.

Home Assistant kan oplyse, at panelet allerede har en anden build. Åbn i så fald appen på panelet, luk dialogboksen, og tilføj panelet igen.

<a id="the-install-may-have-changed-the-panel"></a>

### Installationen kan have ændret panelet

Meddelelsen siger, at installationen stoppede undervejs, at den muligvis ikke blev fuldført, eller at det ikke kunne bekræftes, at den blev fuldført. I ældre versioner står der, at installationsprogrammet »stoppede med et ukendt resultat« eller ikke kan fastslå, at det er sikkert at fortsætte.

Forsøg ikke at installere automatisk igen endnu. Vælg først **Prøv igen** i en reparation, når du har tjekket panelet og [supportrapporten](/da/home-assistant/support-report/). Se på panelet:

- **Panel Assistant vises eller kan åbnes fra listen over apps:** Følg [afsnittet ovenfor](#installed-but-not-started-or-checked) for at tilslutte appen.
- **Panel Assistant findes ikke på panelet:** Bed om hjælp i [integrationens sager på GitHub](https://github.com/panel-assistant/ha-integration/issues). Oplys panelets model, den version, du valgte, hele meddelelsen og de loglinjer fra Home Assistant, der indeholder `panel_assistant`.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Panelets hardware vises ikke i Home Assistant

Se på [hardwaresiderne](/da/hardware/), hvilke funktioner de enkelte paneler stiller til rådighed.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Panelet sidder fast med sort skærm eller en frosset app

Følg vejledningen [Få et fastlåst panel i gang igen](/da/hardware/guides/rescue-a-stuck-panel/). Læs først rådene om elsikkerhed. Hvis panelet ikke kan reddes, kan du se [Udskift et defekt panel](/da/manage/replace-a-panel/).

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS og certifikatfejl med Let's Encrypt

Dette gælder, hvis det kun er panelet, der melder, at det ikke stoler på certifikatet. Kontrollér, om din reverse proxy sender en ren ECDSA-kæde til `ISRG Root X2` uden krydssignering fra `ISRG Root X1`. Konfigurér i så fald din reverse proxy eller ACME-klient til at sende standardcertifikatet med kæde til `ISRG Root X1`.

Vægpaneler med en komplet ROM i arkivet har følgende rodcertifikater:

- **ISRG Root X1 (`6187b673.0`):** Findes på alle panelerne.
- **ISRG Root X2 (`8794b4e3.0`):** Findes på Android 14-paneler som Sunworld P76S01 og ZHICAI SMT1019. Findes også i Shelly Wall Display-firmware 2.8.5 og nyere. Det mangler på alle andre arkiverede Android 8.1-, 9-, 10- og 11-paneler.

I Panel Assistant 1.1 viser linjen `[tls-trust]` i panelets `/diag`-rapport, hvilke af dem panelet stoler på.

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## Panelets ur eller tidszone er forkert

I Panel Assistant 1.1 med panelapp 1.1 skal du kontrollere, at **Brug Home Assistants tid og tidszone** er slået til. Hvert femte minut tjekker panelet tiden i Home Assistant.

Hvis uret går så forkert, at panelet ikke kan oprette en sikker forbindelse, kan det være nødvendigt at rette det manuelt.

<a id="see-the-panels-live-log"></a>

## Se panelets log i realtid

- **Panel Assistant 1.1:** Åbn **Alle paneler** i sidepanelet for Panel Assistant, og vælg **Logfiler**.
- **Panel Assistant 1.0:** Brug fanen **Logfiler** på panelets egen side.

I 1.1 skal du holde fanen åben. Medmindre du angiver en logdestination, viser fanen kun loglinjer, mens den er åben. Når Home Assistant genstartes, ryddes loggen.

<a id="something-else"></a>

## Andre problemer

Spørg i [integrationens sager på GitHub](https://github.com/panel-assistant/ha-integration/issues) eller i [sager om ha-paneld på GitHub](https://github.com/panel-assistant/android/issues), hvis det drejer sig om selve panelappen. Oplys panelmodellen og versionen fra panelets enhedsside, og vedhæft den diagnostik, du har hentet fra siden.

Læs diagnostikken igennem, før du deler den. Fjern alle oplysninger, der kan identificere dit panel, dit netværk eller din Home Assistant-installation.
