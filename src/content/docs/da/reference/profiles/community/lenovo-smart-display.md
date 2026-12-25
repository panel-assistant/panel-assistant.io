---
title: Lenovo Smart Display 7, 8 og 10
description: Fællesskabsprofiler til Lenovo Smart Display 7 (ivy), 8 (amber) og 10 (blueberry), som ejerne selv har klargjort.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Disse profiler virker kun på skærme, hvor ejeren allerede har installeret et `userdebug`-build af Android Things 8.1. Den låste fabrikssoftware understøttes ikke, og ingen af profilerne passer til den. Panel Assistant låser ikke disse skærme op og flasher dem heller ikke.

Profilerne bygger på firmwareanalyse og er ikke testet på fysisk hardware. Panelappen vælger dem aldrig automatisk.

<a id="import-the-profile"></a>

## Importér profilen

Begge profiler kræver Panel Assistant 1.1.

1. Sammenlign panelets enhedsoplysninger med **Alle værdier skal stemme** nedenfor. Se bort fra forskelle på store og små bogstaver. Knappen **Kontrollér** i trin 3 tjekker ikke dette.

   På [fællesskabssiden](/da/reference/profiles/community/#trying-a-community-profile-safely) kan du se, hvor du finder de vigtigste oplysninger. Kør `adb shell getprop ro.oem.product.name` for at finde `oem_product_name`.

2. Hent filen til din model fra [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial).
3. Følg [vejledningen til fællesskabsprofiler](/da/reference/profiles/community/#trying-a-community-profile-safely) for at importere den.
4. Aktivér kun profilen, mens du kan se og røre ved panelet.

<a id="models-and-match-rules"></a>

## Modeller og matchregler

|                          | Smart Display 8 (`amber`) og 10 (`blueberry`)                                                                                                                                                                          | Smart Display 7 (`ivy`)                                                                                                                                    |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilfil                | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                             | `community-lenovo-smart-display-7.yaml`                                                                                                                    |
| Modelnumre               | `SD-8501F` (8 tommer), `SD-X701B` / `SD-X701F` (10 tommer)                                                                                                                                                             | `CD-17302F` (7 tommer)                                                                                                                                     |
| Alle værdier skal stemme | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` eller `sd-x701f` + `build_display` begynder med `oimk` + `build_type: userdebug` eller `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` begynder med `oimc` + `build_type: userdebug` eller `eng` |
| Chip                     | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                                         | MediaTek `MT8167S` (`mt8516`-printkort)                                                                                                                    |
| Android                  | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                                    | Android Things 8.1 (`OIMC`, API 27)                                                                                                                        |
| Skærm                    | 800×1280 (8,0 tommer) eller 1200×1920 (10,1 tommer)                                                                                                                                                                    | 600×1024 (7,0 tommer)                                                                                                                                      |

Alle tre modeller:

- **Apps:** Kun 32-bit `armeabi-v7a`.
- **Lyssensor:** `TYPE_LIGHT` via `com.google.android.things.sparrow.oem` (VCNL4200 på 7-tommersmodellen).
- **Skærmslukning:** Firmwaren afviser almindelig dvale, så profilen bruger `brightness-zero`. Bagbelysningen slukker helt. Tryk på skærmen for at vække den. Hvis du i stedet afbryder strømmen til skærmen på 8- og 10-tommersmodellerne, kan den heller ikke vækkes ved berøring.
- **WebView:** Kun `com.android.webview`, op til Chromium 138.

En 8-tommersmodel kan identificere sig som `Lenovo Smart Display 10`. Samme profil dækker begge størrelser.

To versioner passer ikke til profilerne:

- **Japansk M10 (`SD-X501F`):** Kan ikke afspille lyd via en højttaler.
- **Smart Display 7 med `ivy-aosp81`:** Du skal bruge din egen kopi af profilen. Tilpas matchreglerne, metoden til skærmslukning, pakkeanbefalingerne og WebView-grænsen. Dette build understøtter almindelig Android-dvale.

<a id="packages-you-can-disable"></a>

## Pakker, du kan deaktivere

Deaktivér aldrig `com.google.android.things.sparrow.oem`. Uden den holder lyssensoren og lydstyrkeknapperne op med at virke. På 8- og 10-tommersmodellerne skal du også beholde `com.google.assistant.gallium.client.androidthingshost`.

Disse pakker kan du trygt deaktivere på alle tre modeller:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Disse pakker kan du kun trygt deaktivere på visse modeller:

- **Smart Display 8 og 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` og `com.google.assistant.core`

<a id="known-problems"></a>

## Kendte problemer

- **Forældet WebView:** [Opdatér WebView](/da/hardware/guides/update-the-webview/). Appens indbyggede gengivelsesmotor bruger også WebView. Vejledningen indeholder ingen builds, som med sikkerhed virker på disse skærme.
- **Let's Encrypt-certifikater:** Systemet mangler `ISRG Root X2`. En reverse proxy bør sende standardcertifikatet med en certifikatkæde til `ISRG Root X1`.
- **For lav mikrofonlydstyrke til stemmestyring på 8- og 10-tommersmodellerne:** Rediger `/system/etc/mixer_paths.xml`. Føj `DEC1 Volume=108` og `DEC2 Volume=108` til `speaker-dmic-endfire-TERT_MI2S_TX`.
- **Intet skærmtastatur:** På 10-tommersmodellen `SD-X701B` med `OIMK` vises Lenovos skærmtastatur muligvis ikke. Brug en anden tastaturapp, eller sæt Wi-Fi op via ADB.
- **Uret går en time forkert:** Sommertiden kan være forkert, indtil du opdaterer `/system/usr/share/zoneinfo/tzdata`.
