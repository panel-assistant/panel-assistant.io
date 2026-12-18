---
title: Shelly Wall Display XL
description: Maskinvareopplysninger om Shelly Wall Display XL, et 10,1-tommers panel med RK3566, Android 11 og kodenavnet Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 tommer
support: Ikke testet
root: Ikke fastslått på denne modellen
webview_ships_with: 'Google WebView 131.0.6778.105 på fastvaren eierne rapporterte'
webview_can_reach: 'Ikke fastslått. Signaturen til installert WebView og oppdateringsmåten er fortsatt ubekreftet.'
released: '2025-09 (anslag)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

:::danger[Behold fastvare 2.8.5 eller eldre]
**Ikke oppgrader din Shelly Wall Display XL til fastvare 2.8.6 eller 2.8.7 før kompatibiliteten er verifisert.** I fastvare 2.8.6 og 2.8.7 er kontrollen som kunne unnta enkelte modeller fra enhetseierens låsing av startappen, fjernet. I stedet er det lagt til overvåking av `ACTION_PREFERRED_ACTIVITY_CHANGED`. Hver gang Stargates hovedaktivitet kjører eller HOME-appen endres, setter overvåkingen uten vilkår Shellys Stargate tilbake som vedvarende foretrukket HOME-app. Fastvare 2.8.6 fjerner også **Uninstall all updates**. Se [fastvareadvarselen for modellserien](/nb/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Eiere har levert diagnostikk og rålogger over inndata i [XL-rapporten](https://github.com/panel-assistant/android/issues/165).** Disse bekrefter maskinvareidentifikatorene og inndatakodene nedenfor. Knappestyring, vekking ved nærhet og reléstyring i Panel Assistant må fortsatt verifiseres på en XL. På [seriesiden for Wall Display](/nb/hardware/panels/shelly/) finner du kilder, OTA-mekanismen for fastvare, tilgangsmåten og sikkerhetsmerknadene som gjelder hele serien.
:::

Wall Display XL, med fastvarekodenavn **Blake**, er et panel på 10,1 tommer med Rockchip RK3566 (Cortex-A55) og Android 11. Det er den største og kraftigste modellen i [Shelly Wall Display-serien](/nb/hardware/panels/shelly/). Den følger den nyere OTA-kanalen **WallDisplayV2** (arm64-v8a) sammen med [X1i](/nb/hardware/panels/shelly/wall-display-x1i/), [X2i](/nb/hardware/panels/shelly/wall-display-x2i/), Maverick og Dayna, og har tilgang til den innebygde AppStore.

<a id="initial-debugging-access"></a>

## Førstegangstilgang til feilsøking

**ADB over nettverket på TCP-port 5555 uten datamaskin er ikke bekreftet på denne modellen.** Førstegangsaktivering av USB-feilsøking og opplåsing gjennom leverandørens meny er også ubekreftet. [Fremgangsmåten for X2i](/nb/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er bare bekreftet på X2i. Felles fastvare er ingen garanti for at den virker her. Be Shelly om fremgangsmåten for din modell og fastvare. Bruk [USB-installasjonsprogrammet](/nb/install/install-over-usb/) først når USB-feilsøking og en USB-datatilkobling er tilgjengelige. Et bygg med mulighet for root aktiverer ikke feilsøking i seg selv.

<a id="also-sold-as"></a>

## Selges også som

Shelly Wall Display XL, fastvarekodenavn Blake.

|          |                                                                                                                                                                                                                                                                                                                                                                         |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3566**, Cortex-A55                                                                                                                                                                                                                                                                                                                                         |
| Skjerm   | 10,1 tommer                                                                                                                                                                                                                                                                                                                                                             |
| Android  | 11                                                                                                                                                                                                                                                                                                                                                                      |
| ABI      | arm64-v8a                                                                                                                                                                                                                                                                                                                                                               |
| Sensorer | Eierdiagnostikken lister Android-sensorer for lys og for nærhet med vekking. Bevegelseshendelser via `gpio_keys` må sjekkes fysisk både nær sensoren og lenger unna.                                                                                                                                                                                                    |
| Relé     | 1 utgang                                                                                                                                                                                                                                                                                                                                                                |
| Root     | Ikke fastslått på denne modellen. Den nyere OTA-oppdateringen oppgir ingen byggtype. På en [Wall Display X2i](/nb/hardware/panels/shelly/wall-display-x2i/) testet med fabrikkfastvare 2.5.4 kan utvikleralternativer og USB-feilsøking låses opp i Innstillinger. Deretter kan ADB koble til, fortsatt uten root. Om det samme gjelder denne modellen, er ikke testet. |
| Lansert  | Rundt september 2025 (anslag). Shelly lanserte XL i Europa rundt 10. september 2025 ([lanseringsomtale, Notebookcheck, september 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html)).                                                                                                                               |

:::caution
Den innebygde Home Assistant-nettleseren på XL hadde visnings- og layoutproblemer med Home Assistant-grensesnittet 2025.12 og en forhåndsversjon av 2026.1 (fulgt opp i [home-assistant/frontend#28755](https://github.com/home-assistant/frontend/issues/28755) og `#28746`, med Core-kompatibilitet i [home-assistant/core#162665](https://github.com/home-assistant/core/issues/162665)). En app som brukte systemets WebView på samme enhet, viste grensesnittet riktig. Det viser at problemet lå i den innebygde nettleserens WebView.
:::

<a id="owner-reported-hardware"></a>

## Maskinvare rapportert av eiere

[Diagnostikk og registrerte inndata fra eiere](https://github.com/panel-assistant/android/issues/165) identifiserer XL som **Shelly Blake**, med en skjerm på 1280×800, Android 11 og Google WebView 131.0.6778.105 på den rapporterte fastvaren. Inndataenhetene gjenkjennes på navnene sine. `event`-numrene kan endres mellom omstarter eller modeller.

| Inndataenhet   | Rapporterte hendelser | Det som er fastslått                                                                                                                               |
| -------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `adc-keys`     | `KEY_F1`–`KEY_F4`     | Fire knapper på forsiden, i rekkefølge ovenfra og ned                                                                                              |
| `rk805 pwrkey` | `KEY_F10`             | Av/på-knapp for skjermen                                                                                                                           |
| `gpio_keys`    | `KEY_F5`, `KEY_F6`    | Bevegelseshendelser. Loggene tyder på at F5 betyr nær og F6 betyr langt unna. Det må bekreftes med en fysisk test der faktisk avstand registreres. |

**Støtte for knappene og nærhetssignalet på XL er tilgjengelig fra panelapp 1.0.1.** Appen gjenkjenner navnene på inndataenhetene ovenfor og har en tilgangsvei via tilgjengelighetstjenesten i Android med vanlige apptillatelser når tjenesten er aktivert. F5/F6 behandles separat som nærhetshendelser og utløser ingen knappetrykk på dashbordet.

Rå inndatahendelser fra Linux bekrefter ikke at Android leverer de samme tastene til tilgjengelighetstjenesten til Panel Assistant. Hendelser må registreres på enheten gjennom denne tilgangen uten root før vi kan bekrefte knappehandlinger eller vekking ved nærhet. [X2i](/nb/hardware/panels/shelly/wall-display-x2i/) har ingen fysiske knapper og kan derfor ikke brukes til å verifisere betjeningselementene på XL.

Androids sensortjeneste lister vanlige lyssensorer og nærhetssensorer med vekking som ikke krever tillatelse. Eierens opptak viser aktive lysmålinger, men bekrefter verken kalibrerte nærhetsmålinger eller at skjermen vekkes. X2is råsensorfil `/sys/class/st_psensor/psensor_value` fantes ikke på denne XL-enheten.

Diagnostikkeksporten lister også `/sys/class/strelay/relay1`. I Panel Assistant 1.1 tilbyr XL-profilen styring av det ene releet via denne filen med omvendt polaritet. Releet slås på når appen skriver `0`. Releet vises bare når panelappen kan lese og skrive filen uten root. Releklemmene virker ikke når panelet får strøm via USB. Det er ennå ikke bekreftet på en XL at filen styrer releet. Den fungerende tilgangen uten utvidede privilegier som ble målt på X2i, gjelder bare den maskinvaren og fastvaren.

Eieren oppklarte den første rapporten om høy CPU-bruk. Dashbordet viste fire kameraer. Et tomt dashbord ga ca. **360 % ledig av 400 %** til sammen på de fire kjernene. Rapporten påviser ingen CPU-feil i Panel Assistant.

Standardinnstillingene for nyere Shelly-modeller bygger på [funnene om fastvaren i X2i](/nb/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line), inkludert at skjermen slås helt av uten root, og at Tilbake og Hjem fungerer uten Nylige apper. Betjeningselementene på XL må fortsatt verifiseres fysisk. Det er ikke fastslått om Panel Assistant kan starte denne modellen på nytt uten root eller et hjelpeprogram med utvidede privilegier.

Se [seriesiden for Wall Display](/nb/hardware/panels/shelly/) for bakgrunnen for tilgangsmåten, endepunktene for OTA-oppdatering (kanalen `WallDisplayV2`) og fastvarehistorikken.

<a id="source"></a>

## Kilde

[Shellys kunnskapsbase for Wall Display XL](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl).
