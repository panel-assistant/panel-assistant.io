---
title: JBL Link View (opal)
description: Hårdvara och installation av den manuellt importerbara communityprofilen för JBL Link View (opal) med Android Things 8.1 som ägaren har förberett.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Den här communityprofilen kan bara importeras manuellt. Den bygger på statisk analys av den fasta programvaran för JBL Link View (`opal`, Android Things 8.1.0 `OIMK.211005.001`) som ägaren har förberett. Projektet levererar den inte med appen, väljer den inte automatiskt och har inte verifierat den på fysisk hårdvara. Panel Assistant tillhandahåller inga verktyg för att låsa upp starthanteraren, använda EDL eller skriva om den fasta programvaran.
:::

JBL Link View (`opal`) är en fristående smartskärm på 8,0 tum. Den har två stereohögtalare på 10 W och en framåtriktad kamera på 5 MP bakom ett fysiskt skjutbart integritetsskydd. Den kör Android Things 8.1.0 (`OIMK.211005.001`) på Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`) med en användarmiljö för enbart 32-bitars `armeabi-v7a`.

|                         |                                                                                                                                                                             |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilens identifierare | modell `iot_msm8x53_som`, enhet `msm8x53_som` och `ro.oem.product.brand` `jbl`                                                                                              |
| SoC                     | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), åtta Cortex-A53-kärnor                                                                                                     |
| Android                 | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                            |
| ABI i användarmiljön    | Enbart 32-bitars `armeabi-v7a` (`ro.product.cpu.abilist64` är tom)                                                                                                          |
| Skärm                   | 800×1280 MIPI-DSI liggande, 8,0 tum, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                             |
| Root                    | Behövs inte (`su_form: none`, `app_can_su: false`)                                                                                                                          |
| Sensorer                | Androids omgivningsljussensor (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                        |
| Kamera och ljud         | Framåtriktad kamera på 5 MP med lucka i ramen, två digitala mikrofoner (DMIC) och två stereohögtalare på 10 W. Inspelningsfunktioner anges efter tester på fysisk hårdvara. |
| Reläer och radio        | Inga inbyggda reläer och ingen Zigbee- eller Thread-radio                                                                                                                   |
| Släckt skärm            | `brightness-zero` (ljusstyrka `0`, svart heltäckande överlägg och väckning genom att trycka på skärmen)                                                                     |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## Så särskiljs tillverkarna för `iot_msm8x53_som`

JBL Link View delar `ro.product.model=iot_msm8x53_som` och `ro.product.device=msm8x53_som` med Lenovo Smart Display 8 och 10 (`amber` / `blueberry`). Profilen kräver dessutom `ro.oem.product.brand=JBL`. Därför matchar den aldrig Lenovo Smart Display eller ett omärkt `iot_msm8x53_som`-kort.

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Egenskaper hos Android Things `OIMK` och paketet som måste behållas

- **Släckt skärm:** `OIMK.211005.001` avvisar Androids standardanrop `PowerManager.goToSleep()` och `lockNow()`. Skärmen släcks genom att sätta bakgrundsbelysningen till `0`, med ett svart heltäckande överlägg som låter dig väcka skärmen genom att trycka på den (`brightness-zero`).
- **Behåll `com.google.android.things.sparrow.oem`.** Paketet (`sparrow.oem`) innehåller Android Things PIO-drivrutin för omgivningsljussensorn och de fysiska knapparna i användarmiljön. Inaktivera aldrig paketet, eftersom avläsningen av omgivningsljus då upphör.
- **Mikrofonförstärkning i `mixer_paths.xml`:** Fabrikens `/system/etc/mixer_paths.xml` saknar `DEC1 Volume` och `DEC2 Volume` på `speaker-dmic-endfire-TERT_MI2S_TX`. Inspelningen ligger då kvar på 0 dB, vilket är för lågt för väckningsord eller röststyrning med Assist. På `userdebug`-installationer som ägaren har förberett behöver `DEC1 Volume=108` och `DEC2 Volume=108` läggas till för att ge användbar förstärkning.
- **`tzdata` från 2021:** Fabrikens `/system/usr/share/zoneinfo/tzdata` använder reglerna från 2021. Klockan kan gå en timme fel i regioner där sommartidsreglerna har ändrats efter 2021 om ägaren inte uppdaterar databasen.

<a id="webview-and-tls-trust"></a>

## WebView och betrodda TLS-certifikat

Användarmiljön är enbart 32-bitars `armeabi-v7a` och `config_webview_packages.xml` tillåter bara `com.android.webview` på API 27. Fabrikens AOSP `com.android.webview` är föråldrad och systemets CA-lager innehåller `ISRG Root X1` (`6187b673.0`), medan `ISRG Root X2` (`8794b4e3.0`) saknas. Uppgradera `com.android.webview` för `armeabi-v7a` på API 27 (högst Chromium 138) eller använd den inbyggda visningen för `armeabi-v7a`.

<a id="first-activation"></a>

## Första aktiveringen

Följ [anvisningarna i communitykatalogen](/sv/reference/profiles/community/) för att importera `docs/profiles/unofficial/community-jbl-link-view.yaml` (i Panel Assistant 1.1). Validera och aktivera profilen medan någon kan se och trycka på skärmen. Efter omstart:

1. Kontrollera att profilsidan visar `Unofficial JBL Link View (opal)` som aktiv och att profilen inte återgår till Generic.
2. Kontrollera dimning, släckning med `brightness-zero` och väckning genom att trycka på skärmen, både från panelens gränssnitt och från Home Assistant.
3. Kontrollera att avläsningarna av omgivningsljus reagerar på ändrade ljusförhållanden. Det bekräftar att `com.google.android.things.sparrow.oem` fortfarande är aktivt.
4. Prova **Roll back** innan du låter skärmen använda profilen utan tillsyn.
