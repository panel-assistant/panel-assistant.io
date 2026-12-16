---
title: Lenovo Smart Display 7, 8 och 10
description: Dokumentation för de separata communityprofilerna för Lenovo Smart Display 7 (ivy), 8 (amber) och 10 (blueberry) som ägaren har förberett.
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
De här communityprofilerna kan bara importeras manuellt. De bygger på statisk analys av fast programvara för `userdebug`-byggen av Android Things 8.1 (`OIMK` / `OIMC`) som ägaren har förberett. De hör enbart till den separata kategorin för communityprofiler. Projektet levererar dem inte med appen, väljer dem inte automatiskt och har inte verifierat dem på fysisk hårdvara. Panel Assistant tillhandahåller inga verktyg för att låsa upp starthanteraren, använda EDL eller skriva om den fasta programvaran. Ägaren ansvarar för förberedelse, återställning och ROM-underhåll utanför projektet.
:::

Lenovos smartskärmar med Android Things har förlorat stödet från molntjänsten. De är uppdelade i två hårdvarufamiljer med samma 32-bitars `armeabi-v7a`-användarmiljö på Android 8.1 (API 27) och samma hantering av kringutrustning i Android Things. 8- och 10-tumsmodellerna (`amber` och `blueberry`) använder Qualcomm Snapdragon 624, medan 7-tumsmodellen (`ivy`) använder MediaTek MT8167S.

|                         | Smart Display 8 (`amber`) och 10 (`blueberry`)                                                                                                                                         | Smart Display 7 (`ivy`)                                                                                                                                                             |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilfil               | `community-lenovo-smart-display-8-10.yaml` (i Panel Assistant 1.1, under [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (i Panel Assistant 1.1, under [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Modellnummer            | `SD-8501F` (8"), `SD-X701B` / `SD-X701F` (10"), `SD-X501F` (M10 Japan utan högtalarförstärkare)                                                                                        | `CD-17302F` (7")                                                                                                                                                                    |
| Profilens identifierare | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                         | `model: iot_mt8167s_xl` + `device: mt8167s_xl`, eller `oem_product_name: cd-17302f`, eller `model: cd-17302f`                                                                       |
| SoC                     | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                         | MediaTek `MT8167S` (kort `mt8516`)                                                                                                                                                  |
| Android och ABI         | Android Things 8.1 (`OIMK`, API 27, `userdebug`), enbart `armeabi-v7a`                                                                                                                 | Android Things 8.1 (`OIMC`, API 27, `userdebug`) eller communityns `ivy-aosp81`, enbart `armeabi-v7a`                                                                               |
| Skärm                   | 800×1280 (8,0", `amber`) eller 1200×1920 (10,1", `blueberry`)                                                                                                                          | 600×1024 (7,0", `ivy`)                                                                                                                                                              |
| Omgivningsljus          | Android `TYPE_LIGHT` via `com.google.android.things.sparrow.oem`                                                                                                                       | VCNL4200 `TYPE_LIGHT` via `com.google.android.things.sparrow.oem` (`OIMC`) eller drivrutinen för `ivy-aosp81`                                                                       |
| Släckt skärm            | `brightness-zero` (bakgrundsbelysning 0, svart överlägg och väckning genom att trycka på skärmen)                                                                                      | `brightness-zero` på `OIMC`. Vanligt Android-viloläge finns på `ivy-aosp81`.                                                                                                        |
| WebView och TLS         | Enbart `com.android.webview` (`armeabi-v7a`, högst Chromium 138) eller inbyggd visning. `ISRG Root X1` finns, `ISRG Root X2` saknas.                                                   | Enbart `com.android.webview` (`armeabi-v7a`, högst Chromium 138) eller inbyggd visning. `ISRG Root X1` finns, `ISRG Root X2` saknas.                                                |

<a id="scope-and-owner-provisioned-boundary"></a>

## Profilernas omfattning och ägarens förberedelser

Panel Assistant låser aldrig upp starthanterare, kör aldrig EDL-laddare och skriver aldrig om systempartitioner. Profilerna gäller bara om ägaren redan har förberett sin hårdvara med ett `userdebug`-bygge av Android Things 8.1 (`OIMK` / `OIMC`) eller communityns fullständiga AOSP-system (`ivy-aosp81`). Låst fabriksprogramvara stöds inte.

<a id="screen-off-and-wake-behaviour"></a>

## Släckning och väckning av skärmen

På Android Things-byggena `OIMK` och `OIMC` avvisar `PowerManagerService` alla begäranden om vila (`goToSleep()` och `lockNow()`). Om strömmen till Himax MIPI-DSI-panelen stängs av på `amber` eller `blueberry` upphör möjligheten att väcka skärmen genom att trycka på den. Båda communityprofilerna använder därför `brightness-zero`. Bakgrundsbelysningen blir helt mörk när ljusstyrkan sätts till `0`, medan ett svart, heltäckande överlägg låter dig väcka skärmen genom att trycka på den. Ägare som använder communityns fullständiga AOSP-system (`ivy-aosp81`) på 7-tumsmodellen kan använda vanligt Android-viloläge om de föredrar att ändra metoden lokalt.

<a id="keep-list-and-package-disable-recommendations"></a>

## Paket som ska behållas eller kan inaktiveras

Båda profilerna har valfria och rekommenderade inställningar för att inaktivera oanvända gränssnitts- och telemetripaket från Google och Android Things. Tillverkarens tjänst för kringutrustning behöver behållas:

- **Inaktivera aldrig `com.google.android.things.sparrow.oem`.** På Android Things `OIMK` och `OIMC` körs Android Things PIO-drivrutin för omgivningsljussensorn (inklusive VCNL4200-sensorn på `ivy`) och de fysiska volymknapparna i användarmiljön i `sparrow.oem`. Om paketet inaktiveras slutar avläsningen av omgivningsljus och de fysiska volymknapparna att fungera. Behåll också `com.google.assistant.gallium.client.androidthingshost` på `OIMK`.
- **Kan inaktiveras på ett säkert sätt på `amber` / `blueberry` (`OIMK`):** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` och `com.google.android.things.customcheckin`.
- **Kan inaktiveras på ett säkert sätt på `ivy` (`OIMC`):** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` och `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Hårdvara och kända egenheter

- **Så skiljs 8-tumsmodellen (`amber`) från 10-tumsmodellen (`blueberry`).** Många ägare kör 10-tumsavbildningen `blueberry` med `OIMK` på 8-tumsmodellen `amber`. Då visar `ro.oem.product.model` värdet `Lenovo Smart Display 10` på båda modellerna. Profilen kontrollerar `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` och `ro.oem.product.brand=Lenovo` (för att utesluta `iot_msm8x53_som` från andra tillverkare). Den skiljer storlekarna åt med den fysiska skärmupplösningen (`800×1280` respektive `1200×1920`).
- **Japansk M10-variant utan högtalarljud.** `SD-X501F` (Japan M10) kombinerar `blueberry`-kortet med en 8-tumsskärm utan högtalarförstärkare. Därför saknar den varianten uppspelning via högtalare.
- **Mikrofonförstärkning på `amber` / `blueberry` (`mixer_paths.xml`).** Fabrikens `/system/etc/mixer_paths.xml` definierar varken `DEC1 Volume` eller `DEC2 Volume` på `speaker-dmic-endfire-TERT_MI2S_TX` (0 dB som standard, för lågt för väckningsord eller röstinspelning med Assist). Ägare som vill spela in röst på `userdebug`-byggen måste lägga till `DEC1 Volume=108` och `DEC2 Volume=108` i `/system/etc/mixer_paths.xml`.
- **Enbart 32-bitars `armeabi-v7a` i användarmiljön och betrodda TLS-certifikat.** `ro.product.cpu.abilist64` är tom på alla tre modeller, så APK-filer och binärpaket för 64-bitars `arm64-v8a` kan inte köras. Systemets WebView kan uppgraderas till `com.android.webview` för `armeabi-v7a` upp till Chromium 138 på Android 8.1 (API 27). Det går också att använda den inbyggda visningen för `armeabi-v7a`. Systemets CA-lager innehåller `ISRG Root X1` (`6187b673.0`), medan `ISRG Root X2` (`8794b4e3.0`) saknas. Omvända proxyservrar som använder Let's Encrypt-certifikat bör leverera standardcertifikatet med kedja till `ISRG Root X1`.
- **Skärmtangentbord och tidszonsdatabas.** Lenovos skärmtangentbord visas ibland inte på 10-tumsmodellen `SD-X701B` med `OIMK`. Använd då ett annat skärmtangentbord (IME) eller konfigurera Wi-Fi via ADB. Standardbyggena `OIMK` (2021) och `OIMC` (2019) har äldre versioner av `/system/usr/share/zoneinfo/tzdata`. Den visade tiden kan avvika med en timme under sommartid om ägaren inte uppdaterar filerna.

<a id="first-activation"></a>

## Första aktiveringen

Följ [anvisningarna i communitykatalogen](/sv/reference/profiles/community/) för att importera `community-lenovo-smart-display-8-10.yaml` eller `community-lenovo-smart-display-7.yaml` från [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) (tillgängliga i Panel Assistant 1.1). Kontrollera att uppgifterna i förhandsvisningen stämmer med enheten och aktivera profilen medan du kan se och trycka på panelen.
