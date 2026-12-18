---
title: Fejlfinding
description: Almindelige problemer med vægpaneler, og hvor du først skal lede efter årsagen.
---

Start på panelets enhedsside i Home Assistant. Her finder du en statussensor og kan hente diagnostik. Vælg **Besøg** på enhedssiden for at åbne panelets egen statusside. Rapporten på `/diag` giver svar på de fleste af spørgsmålene nedenfor.

Hvis du vil følge med i, hvad panelet laver, kan du åbne fanen **Logs** på statussiden. Den viser panelappens egen log i realtid med adgangstokens og adgangskoder skjult. I Panel Assistant 1.1 kan du se loglinjer fra alle tilsluttede paneler på én liste ved at åbne **Alle paneler** i sidepanelet for Panel Assistant og vælge fanen **Logfiler**. Du kan filtrere listen efter panel, kilde (App, System eller Browserkonsol) og laveste logniveau. Når logdestinationen under **Indstillinger** på samme side er sat til Fra, viser fanen nye loglinjer i realtid, men kun så længe den er åben. Fanen opbevarer kun linjerne i hukommelsen, så de forsvinder, når Home Assistant genstartes. En logdestination, du vælger, kan gemme sin egen kopi.

![Logfanen i panelets webgrænseflade viser panelappens log i realtid med et filterfelt og knapper til at følge og sætte logvisningen på pause](/screenshots/ui-logs-dark.png)

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Betjeningspanelet er tomt, vises kun delvist eller giver scriptfejl

Kontrollér først systemets WebView. En forældet WebView er langt den hyppigste årsag til problemer ved første start og kan give netop disse symptomer, selv om det ligner en fejl i panelappen. I [Opdatér systemets WebView](/da/hardware/guides/update-the-webview/) kan du se, hvordan WebView kan opdateres på hvert panel.

Hvis WebView er opdateret, beskriver afsnittet om [opstart og gendannelse](/da/manage/built-in-renderer/#startup-and-recovery), hvad panelet gør, når et betjeningspanel ikke kan indlæses, og hvordan du finder årsagen.

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS og certifikatfejl med Let's Encrypt

Hvis Home Assistant kan indlæses over HTTPS i browseren på din computer, men vægpanelet ikke stoler på certifikatet, så tjek, hvilken Let's Encrypt-kæde til et rodcertifikat din reverse proxy sender, og sammenlign den med rodcertifikaterne nedenfor. I Panel Assistant 1.1 viser linjen `[tls-trust]` i panelets `/diag`-rapport, hvilke af dem panelet stoler på.

- **ISRG Root X1 (`6187b673.0`).** Findes i Androids rodcertifikatlager på alle de vægpaneler, der er arkiveret komplette ROM'er for. Almindelige Let's Encrypt RSA-kæder og standard-ECDSA-certifikater med kæde til X1 valideres på panelerne uden ændringer.
- **ISRG Root X2 (`8794b4e3.0`).** Blandt vægpanelerne med arkiverede komplette ROM'er findes det kun i rodcertifikatlageret på Android 14-paneler (fx Sunworld P76S01 og ZHICAI SMT1019) og i Shelly Wall Display-firmware 2.8.5 og nyere. Det mangler på alle andre arkiverede Android 8.1-, 9-, 10- og 11-paneler.

Hvis TLS-validering mod en Let's Encrypt-reverse proxy fejler på et panel uden `ISRG Root X2` og virker i browseren på computeren, skal du undersøge, om proxyen sender en ren ECDSA-kæde til `ISRG Root X2` uden krydssignering fra `ISRG Root X1`. Konfigurér din reverse proxy eller ACME-klient til at sende standardcertifikatet med kæde til `ISRG Root X1`. Så kan alle paneler validere certifikatkæden med uændret TLS-verificering.

<a id="the-dashboard-is-slow"></a>

## Betjeningspanelet er langsomt

Både panelet og selve betjeningspanelet kan have betydning. I [Ydeevne](/da/manage/performance/) kan du se, hvad panelets statusside kan måle, og hvad der typisk hjælper. [Hardwareoversigten](/da/hardware/) rangerer de understøttede paneler, så du kan vurdere, om betjeningspanelet kræver mere, end hardwaren kan klare.

<a id="the-installer-cannot-reach-the-panel"></a>

## Installationsprogrammet kan ikke få forbindelse til panelet

Ved installation over netværket skal du kontrollere panelets adresse, og at netværksfejlfinding (netværks-ADB på TCP-port 5555) stadig er slået til i panelets egne indstillinger. Nogle paneler slår det fra igen efter en genstart. Hvis panelet beder om godkendelse, skal du godkende på panelets skærm. Ved installation via USB skal du bruge en Chromium-baseret browser. Kontrollér, at USB-kablet er tilsluttet den computer, hvor browseren kører, og at USB-fejlfinding er slået til. Det afhænger af modellen, hvordan du finder udviklerindstillingerne og slår fejlfinding til. Se [Klargør panelet](/da/install/prepare-a-panel/) og [hardwaresiderne](/da/hardware/). Hvis panelet ikke accepterer en netværksforbindelse, kan du [installere via USB](/da/install/install-over-usb/). Panelet behøver da ikke netværks-ADB, men browseren skal fortsat have forbindelse til Home Assistant for at få den verificerede version.

<a id="a-network-install-stopped-partway"></a>

## En netværksinstallation blev afbrudt

Hvis Home Assistant stopper en netværksinstallation, fortæller meddelelsen, hvor langt installationen nåede. Find den beskrivelse nedenfor, der passer til din meddelelse. Undlad at afinstallere Panel Assistant, rydde appens data eller nulstille panelet. Panelets tilstand viser, hvor installationen stoppede.

Hvis panelet allerede er tilføjet, og du fik meddelelsen, da du tillod opdateringer under **Konfigurér** eller i en reparation, skal du prøve igen dér uden at tilføje integrationen igen.

<a id="no-apk-was-installed"></a>

### Der blev ikke installeret nogen APK

<span lang="en">If the message says that no APK was installed or that no panel change was made, the install stopped before it changed anything. Check that the panel is switched on and on your network at the same address, then add the Panel Assistant integration again and enter the same address.</span> Home Assistant kontrollerer panelet igen, før den ændrer noget. Hvis installationen stopper samme sted anden gang, skal du se efter Panel Assistant på panelet. Følg næste afsnit, hvis appen er der.

<a id="installed-but-not-started-or-checked"></a>

### Appen er installeret, men blev ikke startet eller kontrolleret

Hvis meddelelsen siger, at APK-filen er installeret, men at Panel Assistant ikke startede eller ikke bestod statuskontrollen, ligger appen på panelet, og kun det sidste trin mangler. Åbn Panel Assistant fra panelets liste over apps, og vent på opsætningsskærmen. Tilføj derefter Panel Assistant-integrationen igen med samme adresse. Når appen svarer, tilbyder Home Assistant at tilslutte den (»Panel Assistant er installeret, men ikke tilsluttet«) uden at installere noget. <span lang="en">If Home Assistant says the installed app is not the release you chose, choose the version that is installed, which the panel's Android Settings show under Apps › Panel Assistant.</span> Hvis Panel Assistant ikke kan åbnes, eller hvis opsætningsskærmen aldrig vises, skal du undlade at gentage den automatiske installation. Bed om hjælp som beskrevet i næste afsnit.

<a id="the-install-may-have-changed-the-panel"></a>

### Installationen kan have ændret panelet

Hvis meddelelsen siger, at installationsprogrammet »stoppede med et ukendt resultat«, at panelet kan være ændret, eller at Home Assistant ikke kunne verificere resultatet eller fastslå, at det er sikkert at fortsætte, kunne Home Assistant ikke afgøre, hvor langt installationen nåede. Derfor stoppede den. Vent med at prøve automatisk installation igen. Se først på panelet. Hvis Panel Assistants opsætningsskærm eller betjeningspanel vises, eller hvis appen kan åbnes fra panelets liste over apps, skal du følge trinnene i forrige afsnit for at tilslutte appen. Hvis Panel Assistant ikke findes på panelet, skal du bede om hjælp i [integrationens sager på GitHub](https://github.com/panel-assistant/ha-integration/issues). Oplys panelets model, den version, du valgte, hele meddelelsen samt de relevante loglinjer fra installationen i Home Assistant (søg efter `panel_assistant` i loggen).

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Panelets hardware vises ikke i Home Assistant

Hvis nogle entiteter vises, mens andre mangler, skyldes det som regel modellens hardwareprofil. Se på [hardwaresiderne](/da/hardware/), hvilke funktioner de enkelte paneler stiller til rådighed.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Panelet sidder fast med sort skærm eller en frosset app

De fleste vægpaneler har ingen fysiske lydstyrke- eller tænd/sluk-knapper. De sædvanlige råd om Android-gendannelse gælder derfor ikke. [Få et fastlåst panel i gang igen](/da/hardware/guides/rescue-a-stuck-panel/) gennemgår først elsikkerhed og løsninger, der bevarer data, og viser derefter producentens gendannelsesmetode for hvert panel.

## Panelets ur eller tidszone er forkert

I Panel Assistant 1.1 med panelapp 1.1 er **Brug Home Assistants tid og tidszone** slået til som standard. Hvert femte minut tjekker panelet tiden i Home Assistant via den eksisterende forbindelse og retter tid og tidszone, hvis panelet tillader det. Der vises en advarsel, hvis uret går meget forkert, eller hvis tidszonen afviger og ikke kan rettes. Androids indstillinger for automatisk tid og en eventuel NTP-server bevares. Slå indstillingen fra, hvis Android skal styre tiden. Hvis uret går så forkert, at panelet ikke kan oprette en sikker forbindelse, kan det være nødvendigt at rette det manuelt.

<a id="something-else"></a>

## Andre problemer

Hvis du ikke finder svaret her eller i dokumentationen, som webstedet henviser til, kan du spørge i [integrationens sager på GitHub](https://github.com/panel-assistant/ha-integration/issues). Hvis det drejer sig om selve panelappen, kan du bruge [ha-panelds sager på GitHub](https://github.com/panel-assistant/android/issues). Oplys panelmodellen og versionen fra panelets enhedsside, og vedhæft den hentede diagnostik. Det er de oplysninger, man behøver for at kunne begynde fejlfindingen. Følsomme oplysninger er allerede skjult i diagnostikken. Læs den alligevel igennem, før du deler den offentligt, og fjern de oplysninger, der stadig kan identificere dit panel, dit netværk eller din Home Assistant-installation.
