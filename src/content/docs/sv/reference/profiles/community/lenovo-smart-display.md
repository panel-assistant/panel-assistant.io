---
title: Lenovo Smart Display 7, 8 och 10
description: Communityprofiler för Lenovo Smart Display 7 (ivy), 8 (amber) och 10 (blueberry) som ägaren har förberett.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Profilerna fungerar bara på skärmar där ägaren redan har installerat ett `userdebug`-bygge av Android Things 8.1. Den låsta fabriksprogramvaran stöds inte och ingen av profilerna matchar den. Panel Assistant låser inte upp skärmarna och skriver inte om deras fasta programvara.

Profilerna bygger på analys av den fasta programvaran och har inte testats på fysisk hårdvara. Panelappen väljer dem aldrig automatiskt.

<a id="import-the-profile"></a>

## Importera profilen

Båda profilerna kräver Panel Assistant 1.1.

1. Jämför panelens enhetsuppgifter med **Alla måste stämma** nedan. Bortse från skillnader mellan stora och små bokstäver. Knappen **Kontrollera** i steg 3 kontrollerar inte detta.

   På [communitysidan](/sv/reference/profiles/community/#trying-a-community-profile-safely) ser du var du hittar de viktigaste uppgifterna. Kör `adb shell getprop ro.oem.product.name` för att få fram `oem_product_name`.

2. Ladda ner filen för din modell från [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial).
3. Följ [anvisningarna för communityprofiler](/sv/reference/profiles/community/#trying-a-community-profile-safely) för att importera den.
4. Aktivera profilen bara när du kan se och trycka på panelen.

<a id="models-and-match-rules"></a>

## Modeller och matchningsregler

|                   | Smart Display 8 (`amber`) och 10 (`blueberry`)                                                                                                                                                                       | Smart Display 7 (`ivy`)                                                                                                                                  |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilfil         | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                           | `community-lenovo-smart-display-7.yaml`                                                                                                                  |
| Modellnummer      | `SD-8501F` (8"), `SD-X701B` / `SD-X701F` (10")                                                                                                                                                                       | `CD-17302F` (7")                                                                                                                                         |
| Alla måste stämma | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` eller `sd-x701f` + `build_display` börjar med `oimk` + `build_type: userdebug` eller `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` börjar med `oimc` + `build_type: userdebug` eller `eng` |
| Chip              | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                                       | MediaTek `MT8167S` (kort `mt8516`)                                                                                                                       |
| Android           | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                                  | Android Things 8.1 (`OIMC`, API 27)                                                                                                                      |
| Skärm             | 800×1280 (8,0") eller 1200×1920 (10,1")                                                                                                                                                                              | 600×1024 (7,0")                                                                                                                                          |

För alla tre modellerna gäller följande:

- **Appar:** enbart 32-bitars `armeabi-v7a`.
- **Ljussensor:** `TYPE_LIGHT` via `com.google.android.things.sparrow.oem` (VCNL4200 på 7-tumsmodellen).
- **Släckt skärm:** den fasta programvaran tillåter inte vanligt viloläge, så profilen använder `brightness-zero`. Bakgrundsbelysningen släcks helt. Tryck på skärmen för att väcka den. Om du i stället stänger av strömmen till skärmen på 8- och 10-tumsmodellerna går det inte längre att väcka den genom att trycka på den.
- **WebView:** enbart `com.android.webview`, upp till Chromium 138.

En 8-tumsmodell kan identifiera sig som `Lenovo Smart Display 10`. Samma profil gäller för båda storlekarna.

Två varianter matchar inte profilerna:

- **Japansk M10 (`SD-X501F`):** kan inte spela upp ljud via högtalare.
- **Smart Display 7 med `ivy-aosp81`:** du behöver en egen kopia av profilen. Anpassa matchningsreglerna, metoden för att släcka skärmen, paketrekommendationerna och versionsgränsen för WebView. Det här bygget stöder vanligt Android-viloläge.

<a id="packages-you-can-disable"></a>

## Paket du kan inaktivera

Inaktivera aldrig `com.google.android.things.sparrow.oem`. Utan det slutar ljussensorn och volymknapparna att fungera. Behåll också `com.google.assistant.gallium.client.androidthingshost` på 8- och 10-tumsmodellerna.

Det är säkert att inaktivera följande paket på alla tre modellerna:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Det är bara säkert att inaktivera följande paket på vissa modeller:

- **Smart Display 8 och 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` och `com.google.assistant.core`

<a id="known-problems"></a>

## Kända problem

- **Gammal WebView:** [uppdatera WebView](/sv/hardware/guides/update-the-webview/). Appens inbyggda renderingsmotor använder också WebView. Inget bygge i guiden har bekräftats fungera på de här skärmarna.
- **Let's Encrypt-certifikat:** systemet saknar `ISRG Root X2`. En omvänd proxyserver bör leverera standardcertifikatet med en certifikatkedja till `ISRG Root X1`.
- **För låg mikrofonnivå för röststyrning på 8- och 10-tumsmodellerna:** redigera `/system/etc/mixer_paths.xml`. Lägg till `DEC1 Volume=108` och `DEC2 Volume=108` i `speaker-dmic-endfire-TERT_MI2S_TX`.
- **Inget skärmtangentbord:** Lenovos skärmtangentbord kan utebli på 10-tumsmodellen `SD-X701B` med `OIMK`. Använd en annan tangentbordsapp eller konfigurera Wi-Fi via ADB.
- **Klockan går en timme fel:** sommartiden kan bli fel tills du uppdaterar `/system/usr/share/zoneinfo/tzdata`.
