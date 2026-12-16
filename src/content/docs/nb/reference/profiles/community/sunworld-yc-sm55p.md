---
title: Sunworld YC-SM55P
description: Evidensmerknader for fellesskapsprofilen som dekker én bidragsyters 5,5-tommers Sunworld YC-SM55P på Portworld P76S01-kortet.
sourceCommit: 9ed23605515042202889b6c00a0373444df17a42
---

:::caution
Dette er en fellesskapsprofil som bare kan importeres, basert på én bidragsyters diagnostikkrapport og et fastvarebilde fra produsenten levert gjennom GitHub [#129](https://github.com/panel-assistant/android/issues/129). Den følger ikke med appen, velges ikke automatisk og er ikke validert av prosjektet.
:::

Det rapporterte panelet selges som en 5,5-tommers Sunworld YC-SM55P og bruker Portworld YC-P76S01-kortet. Det kjører Android 14 på en Rockchip RK3576S og fikk root-tilgang av eieren med Magisk. Det innsendte fastvarebildet fra produsenten bekrefter kortet, skjermen, berøringsmaskinvaren og tastene uten å bygge bare på Android-systemet som kjører. Den samme P76S01-kortfamilien brukes også i den 8-tommers **YC-SM08P** (`P76S01-…-SM08P-…`, også solgt som Wiren Board «Wall panel 8 inches Portworld», ALLNET «Touch Display Tablet 8 Zoll» og herry-24 «Android Panel 8 Zoll POR-Serie»). Den har samme `rk3576s_u`-byggidentitet, rent 64-biters `arm64-v8a`-brukermiljø, liste over tillatte WebView-implementeringer med bare `com.google.android.webview` og aktivt lav bevegelsesinngang på `/sys/ex_ctl/human`.

|                          |                                                                                                                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilens identifikasjon | modell `rk3576s_u`, enhet `rk3576s_u` og produktversjon `1.0.0` (i Panel Assistant 1.1 samsvarer den medfølgende profilen `sunworld-p76s01` med `P76S01-*`)                     |
| Varianter                | 5,5-tommers `YC-SM55P` (`P76S01-…-55P-…`) og 8-tommers `YC-SM08P` (`P76S01-…-SM08P-…`)                                                                                          |
| SoC                      | Rockchip RK3576S, fire Cortex-A72- og fire Cortex-A53-kjerner                                                                                                                   |
| Android                  | Android 14 (API 34), userdebug                                                                                                                                                  |
| Rapportert fastvare      | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                                               |
| Undersøkt produsentbilde | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                                   |
| Skjerm                   | 720×1280, 5,5 tommer; logisk 240 dpi på det rapporterte panelet                                                                                                                 |
| RAM / lagring            | 3,8 GB / 62,5 GB på det rapporterte panelet                                                                                                                                     |
| Root                     | Magisk installert av eieren; Android-lignende `su` tilgjengelig fra appen og root-hjelperen til ha-paneld var aktive i rapporten                                                |
| Berøring / taster        | Kapasitiv CHSC-berøring og Androids vanlige volumtaster                                                                                                                         |
| Bevegelsesinngang        | `/sys/ex_ctl/human` (aktivt lav, `"0"` = bevegelse registrert, `"1"` = ingen bevegelse. Rådata har avsluttende `\n\0` med NUL-byte, som må fjernes sammen med ASCII-blanktegn.) |
| LED                      | Ingen RGB-LED for panelet. Fastvarens aktivitets-LED for eMMC er ikke en panellampe for brukeren og røres ikke                                                                  |
| Skjerm av                | `brightness-zero`; PWM-baklyset er bekreftet, men en rute som faktisk slår av strømmen til panelet, er ikke testet                                                              |

<a id="why-it-is-import-only"></a>

## Hvorfor den bare kan importeres

Fastvaren identifiserer seg som `rk3576s_u` med produktversjon `1.0.0`. Dette er generiske Rockchip-byggverdier fremfor en unik identifikasjon av detaljproduktet. Å levere profilen med appen ville derfor kunne velge den på et annet P76S01-panel. Manuell import lar valget ligge hos en eier som kan bekrefte produktet foran seg. I Panel Assistant 1.1 samsvarer den medfølgende `sunworld-p76s01`-profilen med det kortspesifikke prefikset `P76S01-` i fastvarens visnings-ID på både `YC-SM55P` og `YC-SM08P`.

Profilen oppgir bevisst ingen fysisk skjermtetthet. Salgsoppføringen angir en diagonal på 5,5 tommer, men panelmålene i fastvaren ser ut til å være generiske kortdata fremfor en pålitelig måling av det ferdige produktet.

<a id="hardware-still-to-confirm"></a>

## Maskinvare som fortsatt må bekreftes

Produsentbildet inneholder enhetstreoppføringer for AHT20 temperatur og luftfuktighet, EM3071x lys og nærhet samt et GC2145-kamera. Tilsvarende oppføringer finnes også på I2C-bussene som kjører, men en node i enhetstreet beviser ikke at en komponent er montert, eksponert for Android eller brukbar av ha-paneld. Rapportøren sier at det ferdige produktet ikke har kamera eller nærhetssensor. Dette utkastet oppgir derfor ingen av disse valgfrie enhetene.

Fastvaren inneholder også Portworld-verktøyet `com.portworld.humansensor` (`BodyInductionService`). Det leser `/sys/ex_ctl/human` hvert andre sekund. Hvis `persist.sys.humansensor.switch=true`, setter det skjermen i hvile 30 sekunder etter at bevegelsen opphører. På fysisk YC-SM08P-maskinvare er det bekreftet at `/sys/ex_ctl/human` returnerer aktivt lave verdier, `"0\n\0"` (bevegelse registrert) eller `"1\n\0"` (ingen bevegelse), med en avsluttende NUL-byte (`0x00`). I Panel Assistant 1.1 fjerner panelappen denne byten sammen med ASCII-blanktegn. Behold `persist.sys.humansensor.switch=false` eller deaktiver `com.portworld.humansensor` hvis Panel Assistant styrer vekking og hvile for skjermen.

<a id="first-activation"></a>

## Første aktivering

Følg [fremgangsmåten for fellesskapskatalogen](/nb/reference/profiles/community/) for den installerte versjonen for å kontrollere og prøve [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml). Ha noen ved panelet som kan se og berøre det. Når panelappen er tilbake:

1. Bekreft at profilen som kjører, er `Unofficial Sunworld YC-SM55P (P76S01)` med revisjonen du prøvde. Kontroller at appen ikke har gjenopprettet den forrige profilen.
2. Kontroller lysstyrke, skjerm av og oppvåkning ved berøring fra både panelets grensesnitt og Home Assistant.
3. Kontroller volumtastene, lydavspilling og mikrofonen hvis detaljenheten har en.
4. Registrer om omgivelseslys, nærhet, temperatur, luftfuktighet eller kameradata er fysisk tilgjengelig. En enhetsoppføring på I2C-bussen fastslår ikke at komponenten er montert.
5. Mens noen fortsatt er ved panelet, kontroller og test gjenoppretting før du stoler på profilen uten tilsyn. I den utgitte panelappen 1.0 bruker du <span lang="en">**Rollback**</span> på fanen <span lang="en">**Profile**</span> når det er tilgjengelig. I utviklingsbygg av Panel Assistant 1.1 med en kompatibel panelapp velger du testpanelet under <span lang="en">**Panel tools**</span> og sjekker <span lang="en">**Recovery**</span>. En sentral tildeling eller standardpolicy for profiler kan overstyre eller forhindre gjenoppretting.

Legg et fastvarebygg til `tested_firmware` først etter at den nøyaktige revisjonen er testet på dette bygget og resultatet er registrert. Oppgi en valgfri enhet bare når en test på fysisk maskinvare bekrefter at den er montert og brukbar.
