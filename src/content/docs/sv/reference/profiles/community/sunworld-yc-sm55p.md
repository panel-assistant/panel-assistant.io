---
title: Sunworld YC-SM55P
description: Evidensnoteringar för användarprofilen som omfattar en bidragsgivares 5,5-tums Sunworld YC-SM55P med Portworld P76S01-kort.
sourceCommit: 9ed23605515042202889b6c00a0373444df17a42
---

:::caution
Detta är en användarprofil som bara kan importeras manuellt, baserad på en bidragsgivares diagnostikrapport och en avbildning av tillverkarens fasta programvara som tillhandahållits via GitHub [#129](https://github.com/panel-assistant/android/issues/129). Den medföljer inte, väljs inte automatiskt och har inte validerats av projektet.
:::

Den rapporterade panelen säljs som en 5,5-tums Sunworld YC-SM55P och använder Portworld YC-P76S01-kortet. Den kör Android 14 på Rockchip RK3576S och ägaren har gett den root med Magisk. Den inskickade tillverkaravbildningen bekräftar kort, skärm, pekfunktion och knapphårdvara utan att enbart förlita sig på det körande Android-systemet. Samma P76S01-kortserie används också i 8-tums **YC-SM08P** (`P76S01-…-SM08P-…`, även såld som Wiren Board ”Wall panel 8 inches Portworld”, ALLNET ”Touch Display Tablet 8 Zoll” och herry-24 ”Android Panel 8 Zoll POR-Serie”). Den har samma `rk3576s_u`-byggidentitet, en användarmiljö med enbart 64-bitars `arm64-v8a`, en lista över tillåtna WebView-paket med enbart `com.google.android.webview` och aktivt låg rörelseingång på `/sys/ex_ctl/human`.

|                                |                                                                                                                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Profilfingeravtryck            | modell `rk3576s_u`, enhet `rk3576s_u` och produktversion `1.0.0` (i Panel Assistant 1.1 matchar den medföljande profilen `sunworld-p76s01` mönstret `P76S01-*`)                            |
| Varianter                      | 5,5-tums `YC-SM55P` (`P76S01-…-55P-…`) och 8-tums `YC-SM08P` (`P76S01-…-SM08P-…`)                                                                                                          |
| SoC                            | Rockchip RK3576S, fyra Cortex-A72- och fyra Cortex-A53-kärnor                                                                                                                              |
| Android                        | Android 14 (API 34), userdebug                                                                                                                                                             |
| Rapporterad fast programvara   | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                                                          |
| Undersökt tillverkaravbildning | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                                              |
| Skärm                          | 720×1280, 5,5 tum; logisk densitet 240 dpi på den rapporterade panelen                                                                                                                     |
| RAM / lagring                  | 3,8 GB / 62,5 GB på den rapporterade panelen                                                                                                                                               |
| Root                           | Magisk installerat av ägaren; `su` i Android-stil som appen kan nå och ha-panelds root-hjälpprogram var aktiva i rapporten                                                                 |
| Pekfunktion / knappar          | CHSC kapacitiv pekfunktion och vanliga Android-volymknappar                                                                                                                                |
| Rörelseingång                  | `/sys/ex_ctl/human` (aktivt låg, `"0"` = rörelse detekterad, `"1"` = ingen rörelse. Rådata slutar med `\n\0`, inklusive en NUL-byte som måste tas bort tillsammans med ASCII-blanktecken.) |
| Lysdiod                        | Ingen RGB-lysdiod för panelen. Den fasta programvarans aktivitetslysdiod för eMMC är ingen panelbelysning för användaren och lämnas orörd                                                  |
| Skärmsläckning                 | `brightness-zero`; PWM-bakgrundsbelysningen är bekräftad, men en väg som verkligen bryter panelens ström har inte testats                                                                  |

<a id="why-it-is-import-only"></a>

## Varför den bara kan importeras manuellt

Den fasta programvaran identifierar sig som `rk3576s_u` med produktversion `1.0.0`. Det är generiska Rockchip-byggvärden snarare än ett unikt fingeravtryck för en butiksprodukt, så om profilen medföljde skulle den kunna väljas på en annan P76S01-panel. Manuell import lämnar valet hos en ägare som kan bekräfta produkten framför sig. I Panel Assistant 1.1 matchar den medföljande profilen `sunworld-p76s01` det kortspecifika prefixet `P76S01-` i firmwarebyggets visnings-ID på både `YC-SM55P` och `YC-SM08P`.

Profilen anger avsiktligt ingen fysisk skärmdensitet. Produktannonsen anger en diagonal på 5,5 tum, men den fasta programvarans panelmått verkar vara generiska kortdata snarare än en tillförlitlig mätning av slutprodukten.

<a id="hardware-still-to-confirm"></a>

## Hårdvara som återstår att bekräfta

Tillverkaravbildningen innehåller enhetsträdsposter för AHT20 temperatur och luftfuktighet, EM3071x ljus och närhet samt en GC2145-kamera. Matchande poster finns också på de körande I2C-bussarna, men en nod i enhetsträdet bevisar inte att komponenten är monterad, exponeras för Android eller kan användas av ha-paneld. Rapportören säger att slutprodukten saknar kamera och närhetssensor, så detta utkast deklarerar ingen av dessa valfria enheter.

Den fasta programvaran innehåller också Portworld-verktyget `com.portworld.humansensor` (`BodyInductionService`). Det läser av `/sys/ex_ctl/human` varannan sekund. Om `persist.sys.humansensor.switch=true` försätter det skärmen i vila 30 sekunder efter att rörelsen har upphört. På fysisk YC-SM08P-hårdvara har det bekräftats att `/sys/ex_ctl/human` ger aktivt låga värden, `"0\n\0"` (rörelse detekterad) eller `"1\n\0"` (ingen rörelse), med en avslutande NUL-byte (`0x00`). I Panel Assistant 1.1 tar panelappen bort den byten tillsammans med ASCII-blanktecken. Låt `persist.sys.humansensor.switch=false` stå kvar eller inaktivera `com.portworld.humansensor` om Panel Assistant styr skärmens väckning och viloläge.

<a id="first-activation"></a>

## Första aktiveringen

Följ [proceduren för användarkatalogen](/sv/reference/profiles/community/) för din installerade version för att kontrollera och prova [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml). Ha någon vid panelen som kan se och röra den. När panelappen kommer tillbaka:

1. Bekräfta att den körande profilen är `Unofficial Sunworld YC-SM55P (P76S01)` med den revision du provade. Verifiera att appen inte har återställt den tidigare profilen.
2. Kontrollera ljusstyrka, skärmsläckning och väckning genom beröring både från panelens gränssnitt och Home Assistant.
3. Kontrollera volymknappar, ljuduppspelning och mikrofon om butiksenheten har en.
4. Dokumentera om data för omgivningsljus, närhet, temperatur, luftfuktighet eller kamera är fysiskt tillgängliga. En enhetspost på I2C-bussen fastställer inte att komponenten är monterad.
5. Medan någon fortfarande är vid panelen ska du verifiera och testa återställning innan du förlitar dig på profilen utan tillsyn. I den släppta panelappen 1.0 använder du <span lang="en">**Rollback**</span> på fliken <span lang="en">**Profile**</span> när det är tillgängligt. I utvecklingsversioner av Panel Assistant 1.1 med en kompatibel panelapp väljer du testpanelen under <span lang="en">**Panel tools**</span> och kontrollerar <span lang="en">**Recovery**</span>. En central tilldelning eller standardprofilpolicy kan åsidosätta eller hindra återställning.

Lägg bara till en version av fast programvara i `tested_firmware` efter att exakt den revisionen har testats på den versionen och resultatet har dokumenterats. Deklarera en valfri enhet bara när ett test i drift bekräftar att den är monterad och användbar.
