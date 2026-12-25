---
title: JBL Link View (opal)
description: Importér og kontrollér fællesskabsprofilen til JBL Link View-enheder (opal) med Android Things 8.1, som du selv har klargjort.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Brug denne fællesskabsprofil på en JBL Link View (`opal`), som du allerede selv har klargjort. At skærmen står i kataloget, betyder ikke, at panelappen virker på skærmen i dens oprindelige fabrikstilstand. Panel Assistant leverer ingen værktøjer til oplåsning eller flashing.

Profilen bygger på statisk analyse af firmwaren `OIMK.211005.001`, og projektet har ikke afprøvet den på fysisk hardware.

<a id="try-the-profile"></a>

## Afprøv profilen

Gør dette, mens nogen kan se og røre ved skærmen.

1. Følg [fremgangsmåden i fællesskabskataloget](/da/reference/profiles/community/#trying-a-community-profile-safely) for at importere, validere og aktivere `community-jbl-link-view.yaml`. Hent filen fra [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Den kræver Panel Assistant 1.1.
2. Panelappen genstarter. Kontrollér, at profilsiden viser `Unofficial JBL Link View (opal)` som aktiv profil, og at appen ikke er gået tilbage til Generic.
3. Afprøv dæmpning, skærmslukning og vækning ved berøring fra både panelets brugerflade og Home Assistant.
4. Kontrollér, at målingerne af omgivelseslys ændres, når lyset ændrer sig. Deaktivér aldrig `com.google.android.things.sparrow.oem`, da pakken styrer lyssensoren og de fysiske knapper.
5. Afprøv, hvordan du fortryder ændringen, før du lader panelet stå uden opsyn. Vælg **Automatisk** under **Dine paneler** på profilsiden, kontrollér, at profilen skifter, og vælg derefter denne profil igen.

<a id="update-webview"></a>

## Opdatér WebView

Opgradér den forældede fabriksudgave af WebView, som den indbyggede renderer også bruger. Brug en `armeabi-v7a`-udgave af `com.android.webview` til API 27. Denne firmware accepterer ingen andre pakker. Chromium 138 er den nyeste version, profilen tillader.

Systemets certifikater omfatter `ISRG Root X1` (`6187b673.0`), men ikke `ISRG Root X2` (`8794b4e3.0`).

<a id="known-problems"></a>

## Kendte problemer

- **For lav mikrofonlydstyrke:** Med fabriksindstillingerne er lydniveauet for lavt til aktiveringsord eller stemmestyring med Assist. På en `userdebug`-installation skal du føje `DEC1 Volume=108` og `DEC2 Volume=108` til `speaker-dmic-endfire-TERT_MI2S_TX` i `/system/etc/mixer_paths.xml`.
- **Forkert klokkeslæt:** `/system/usr/share/zoneinfo/tzdata` er fra 2021. Opdatér filen, hvis reglerne for sommertid i dit område har ændret sig siden da. Ellers kan uret gå en time forkert.

<a id="hardware-and-profile-facts"></a>

## Fakta om hardware og profil

|                    |                                                                                                                                                                                        |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilfingeraftryk | model `iot_msm8x53_som`, enhed `msm8x53_som` og `ro.oem.product.brand` `jbl`                                                                                                           |
| Matcher ikke       | Lenovo Smart Display 8 og 10 (`amber` / `blueberry`) eller et umærket `iot_msm8x53_som`-printkort                                                                                      |
| SoC                | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), otte Cortex-A53-kerner                                                                                                                |
| Android            | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                       |
| Brugermiljøets ABI | Kun 32-bit `armeabi-v7a` (`ro.product.cpu.abilist64` er tom)                                                                                                                           |
| Skærm              | 800×1280 MIPI-DSI, liggende, 8,0 tommer, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                    |
| Root               | Ikke påkrævet (`su_form: none`, `app_can_su: false`)                                                                                                                                   |
| Sensorer           | Omgivelseslys i Android (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                         |
| Kamera og lyd      | Frontkamera på 5 MP med fysisk skodde, to mikrofoner og to stereohøjttalere på 10 W (optagelse med kamera og mikrofon angives ikke i profilen, før den er afprøvet på fysisk hardware) |
| Relæer og radio    | Ingen relæer, Zigbee eller Thread                                                                                                                                                      |
| Skærmslukning      | `brightness-zero`: bagbelysning med lysstyrke `0` og et lag, der vækker skærmen ved berøring, da firmwaren afviser Androids dvaletilstand                                              |
