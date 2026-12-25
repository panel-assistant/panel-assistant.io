---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Sådan afprøver du fællesskabsprofilen til Lenovo Smart Clock 2 (CD-24502F, Helios) med fabriksudgaven af Android 10 Go.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Brug denne fællesskabsprofil på et Lenovo Smart Clock 2 (`LenovoCD-24502F`, printkort `Helios`), som du allerede selv har klargjort. Profilen bygger på fabriksfirmwaren `1.2.2`. Projektet har ikke testet den på et fysisk ur.

Panel Assistant leverer ingen værktøjer til at låse uret op eller flashe det. USB-data føres gennem kontakterne på den magnetiske dockingstation. Der er ingen USB-port. Uret har hverken rootadgang, frontkamera, relæer eller Zigbee- eller Thread-radio.

<a id="first-activation"></a>

## Første aktivering

1. Hold dig inden for rækkevidde af uret, og følg [fremgangsmåden i fællesskabskataloget](/da/reference/profiles/community/#trying-a-community-profile-safely) for at importere, kontrollere og aktivere `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`. Profilen kræver Panel Assistant 1.1. [Kataloget](/da/reference/profiles/community/#catalogue) har et link til mappen med filen.
2. Kontrollér efter genstart, at profilsiden viser `Unofficial Lenovo Smart Clock 2 (CD-24502F)` som aktiv profil og ikke Generisk.
3. Afprøv dæmpning, skærmslukning og vækning fra både panelets brugerflade og Home Assistant.
4. Kontrollér, at målingerne af omgivelseslys og nærhed ændrer sig. Afprøv derefter lydstyrkeknapperne og skyderen på bagsiden til at slå mikrofonen fra.
5. Øv dig i at skifte tilbage, før du lader uret stå uden opsyn. Vælg **Automatisk** under **Dine paneler** på profilsiden, kontrollér, at profilen skifter, og vælg derefter denne profil igen.

**Rul tilbage til den seneste fungerende profil** under **Gendannelse** er ikke tilgængelig, mens der er valgt en profil til uret. Vælg **Automatisk** i stedet.

<a id="webview-and-memory"></a>

## WebView og hukommelse

Opgradér systemets WebView, `com.android.webview`, til en 32-bit `armeabi-v7a`-udgave. Fabriksudgaven er forældet. Undgå ældre Bromite-udgaver, da de har regressionsfejl ved brug af en reverse proxy.

Den indbyggede renderer bruger samme WebView og kræver derfor også opgraderingen. Projektet har ikke bekræftet, at en bestemt udgave eller installationsmetode fungerer på dette ur.

Brug enkle betjeningspaneler, fx et ur til natbordet eller kompakte flisekort tilpasset skærmen på 480×800. Med 1 GB RAM kan et tungt betjeningspanel eller et betjeningspanel, der kører samtidig med en kamerastream, få Android til at lukke apps.

<a id="vendor-packages"></a>

## Producentpakker

Når du bruger Panel Assistant som launcher, kan du uden problemer deaktivere følgende fabrikspakker:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-modtager)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) og `com.tonly.helios.ota` (`AsseccoryOTA`, OTA til dockingstationen)

Lad `com.google.oem` være aktiveret, medmindre du har bekræftet, at dit ur ikke bruger den.

<a id="hardware-and-software"></a>

## Hardware og software

|                             |                                                                                                                                                                        |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilfingeraftryk          | model `lenovocd-24502f`                                                                                                                                                |
| SoC                         | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                       |
| Android                     | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                               |
| Brugermiljøets ABI          | Kun 32-bit `armeabi-v7a` (`ro.product.cpu.abilist64` er tom). `arm64-v8a`-apps kan ikke køre                                                                           |
| Skærm                       | 480×800 WVGA, 4,0 tommer, `ro.sf.lcd_density=240`                                                                                                                      |
| RAM                         | 1 GB (`low_ram`)                                                                                                                                                       |
| Root                        | Ingen (`su_form: none`, `app_can_su: false`)                                                                                                                           |
| Sensorer                    | Omgivelseslys og nærhed i Android fra to mulige kilder (`stk3x1x` / `ltr559`) samt accelerometer til registrering af bank og aktivering af snooze (`mc3416` / `da213`) |
| Fysiske betjeningselementer | Lydstyrke op og ned samt en skyder på bagsiden til at slå mikrofonen fra (aktiv ved lavt logikniveau) (`KEY_MICMUTE`, tastkode 248)                                    |
| Kamera, relæer og radio     | Intet frontkamera (`camera: false`), ingen indbyggede relæer og ingen Zigbee- eller Thread-radio                                                                       |
| Skærmslukning               | `brightness-zero` som standard (fabriksudgaven af Android 10 Go understøtter også almindelig dvale)                                                                    |

Systemets certifikatlager indeholder `ISRG Root X1` (`6187b673.0`), men mangler `ISRG Root X2` (`8794b4e3.0`).
