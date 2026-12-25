---
title: Lenovo Smart Display 7, 8 og 10
description: Fellesskapsprofiler for Lenovo Smart Display 7 (ivy), 8 (amber) og 10 (blueberry) klargjort av eieren.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Disse profilene fungerer bare på skjermer der eieren allerede har installert et `userdebug`-bygg av Android Things 8.1. Den låste fabrikkprogramvaren støttes ikke, og ingen av profilene passer til den. Panel Assistant låser ikke opp eller flasher disse skjermene.

Profilene bygger på analyse av fastvaren og er ikke testet på fysisk maskinvare. Panelappen velger dem aldri automatisk.

<a id="import-the-profile"></a>

## Importer profilen

Begge profilene krever Panel Assistant 1.1.

1. Sammenlign enhetsopplysningene for panelet med **Alt må stemme** nedenfor. Se bort fra forskjeller mellom store og små bokstaver. Knappen **Kontroller** i trinn 3 sjekker ikke dette.

   [Fellesskapssiden](/nb/reference/profiles/community/#trying-a-community-profile-safely) viser hvor du finner de viktigste opplysningene. For å finne `oem_product_name` kjører du `adb shell getprop ro.oem.product.name`.

2. Last ned filen for modellen din fra [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial).
3. Følg [fremgangsmåten for fellesskapsprofiler](/nb/reference/profiles/community/#trying-a-community-profile-safely) for å importere den.
4. Aktiver profilen bare mens du kan se og berøre panelet.

<a id="models-and-match-rules"></a>

## Modeller og samsvarskrav

|               | Smart Display 8 (`amber`) og 10 (`blueberry`)                                                                                                                                                                              | Smart Display 7 (`ivy`)                                                                                                                                        |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilfil     | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                                 | `community-lenovo-smart-display-7.yaml`                                                                                                                        |
| Modellnumre   | `SD-8501F` (8"), `SD-X701B` / `SD-X701F` (10")                                                                                                                                                                             | `CD-17302F` (7")                                                                                                                                               |
| Alt må stemme | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` eller `sd-x701f` + `build_display` som begynner med `oimk` + `build_type: userdebug` eller `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` som begynner med `oimc` + `build_type: userdebug` eller `eng` |
| Brikke        | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                                             | MediaTek `MT8167S` (kort `mt8516`)                                                                                                                             |
| Android       | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                                        | Android Things 8.1 (`OIMC`, API 27)                                                                                                                            |
| Skjerm        | 800×1280 (8,0") eller 1200×1920 (10,1")                                                                                                                                                                                    | 600×1024 (7,0")                                                                                                                                                |

Alle tre modellene:

- **Apper:** Kun 32-biters `armeabi-v7a`.
- **Lyssensor:** `TYPE_LIGHT` via `com.google.android.things.sparrow.oem` (VCNL4200 på 7-tommersmodellen).
- **Skjerm av:** Fastvaren tillater ikke vanlig hvilemodus, så profilen bruker `brightness-zero`. Baklyset slukkes helt. Trykk på skjermen for å vekke den. Hvis du i stedet slår av strømmen til skjermen på 8- og 10-tommersmodellene, slutter også vekking ved berøring å virke.
- **WebView:** Kun `com.android.webview`, opptil Chromium 138.

En 8-tommersmodell kan oppgi navnet `Lenovo Smart Display 10`. Samme profil dekker begge størrelsene.

To varianter passer ikke til profilene:

- **Japansk M10 (`SD-X501F`):** Kan ikke spille av lyd gjennom en høyttaler.
- **Smart Display 7 med `ivy-aosp81`:** Du trenger en egen kopi av profilen. Tilpass samsvarskravene, metoden for å slå av skjermen, pakkeanbefalingene og versjonsgrensen for WebView. Dette bygget støtter vanlig Android-hvilemodus.

<a id="packages-you-can-disable"></a>

## Pakker du kan deaktivere

Deaktiver aldri `com.google.android.things.sparrow.oem`. Uten denne pakken slutter lyssensoren og volumknappene å virke. Behold også `com.google.assistant.gallium.client.androidthingshost` på 8- og 10-tommersmodellene.

Disse pakkene kan du trygt deaktivere på alle tre modellene:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Disse pakkene kan du trygt deaktivere bare på modellene som er angitt:

- **Smart Display 8 og 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` og `com.google.assistant.core`

<a id="known-problems"></a>

## Kjente problemer

- **Gammel WebView:** [Oppdater WebView](/nb/hardware/guides/update-the-webview/). Appens innebygde visningsmotor bruker også WebView. Det er ikke bekreftet at noen av byggene i veiledningen fungerer på disse skjermene.
- **Let's Encrypt-sertifikater:** Systemet mangler `ISRG Root X2`. En omvendt proxy bør levere standardsertifikatet med sertifikatkjede til `ISRG Root X1`.
- **For lavt mikrofonnivå for talestyring på 8- og 10-tommersmodellene:** Rediger `/system/etc/mixer_paths.xml`. Legg til `DEC1 Volume=108` og `DEC2 Volume=108` i `speaker-dmic-endfire-TERT_MI2S_TX`.
- **Skjermtastaturet vises ikke:** Lenovos skjermtastatur kan utebli på 10-tommersmodellen `SD-X701B` med `OIMK`. Bruk en annen tastaturapp eller sett opp Wi-Fi med ADB.
- **Klokken viser én time feil:** Sommertiden kan være feil frem til du oppdaterer `/system/usr/share/zoneinfo/tzdata`.
