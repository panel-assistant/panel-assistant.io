---
title: 'Meta Portal+ (2. generation)'
description: 'Hardwareoplysninger og links til opsætning af Meta Portal+ (2. generation), en 14-tommers Portal fra 2021, der ikke er testet med Panel Assistant.'
vendor: Meta
model: 'Portal+ (2. generation)'
soc: 'Ikke offentliggjort'
android: '10'
screen: '14 tommer, 2160 × 1440'
support: 'Ikke testet'
root: 'Ingen root. Metas ADB-kontakt forventes at være tilstrækkelig'
webview_ships_with: 'Ikke fastslået for denne model'
webview_can_reach: 'Ikke fastslået. Firmwaren accepterer kun Metas egen WebView, så kun Meta kan hæve versionen. Det fremgår af firmwaren, men er endnu ikke kontrolleret på en enhed'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: 'Portal+ (2. generation)'
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Ikke testet med Panel Assistant.**

Følg vejledningen til den testede [Portal 10" (2. generation)](/da/hardware/panels/meta/portal-10-gen2/). Den forventes også at gælde her, fordi begge modeller kører samme Meta-software på Android 10.

<a id="setup-and-use"></a>

## Opsætning og brug

1. Læs [Før du køber](/da/hardware/panels/meta/portal-10-gen2/#before-you-buy). Du skal forblive logget ind på Meta-kontoen, og som standard slås ADB fra ved genstart.
2. [Slå ADB til](/da/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Installér Panel Assistant](/da/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Valgfrit med profilen for Meta Portal-serien: Slå **Hold ADB via USB aktiveret** til på siden **Konfigurer** under de avancerede indstillinger for **System**. Efter en genstart kan funktionen slå USB-fejlfinding til igen, men ikke netværksfejlfinding.
5. [Indsend det kodenavn](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md), som din Portal rapporterer. Vi har endnu ikke selv set et fra denne model.

Appen [vælger selv sin profil](/da/hardware/panels/meta/#how-to-tell-which-model-you-have). Hvis din Portal+ rapporterer `cipher` eller `omni`, bruger den profilen for Meta Portal-serien. Ellers bruger den den generiske profil.

Brugernes undersøgelser angiver `cipher` for denne model. Før 1.1.0-rc2 slår Panel Assistant ikke Metas appkontrol fra på `cipher`, så appopdateringer kan blive afvist.

Som sidste udvej forventes 10"-modellens [nulstilling til fabriksindstillinger](/da/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) også at virke her. Den sletter alt, og du skal logge ind hos Meta for at sætte enheden op igen.

## Hardware

|           | Portal+ (2. generation)                                        |
| --------- | -------------------------------------------------------------- |
| Skærm     | 14 tommer, 2160×1440, liggende, vipbar fod                     |
| SoC       | Ikke offentliggjort                                            |
| Kamera    | 12 MP, synsfelt på 131°                                        |
| Lyd       | Fire mikrofoner, to højttalere og en subwoofer                 |
| Privatliv | Knap til at slå kamera og mikrofon fra, indbygget kameradæksel |
| Netværk   | Dualband-Wi-Fi, Bluetooth 5.1                                  |

Se [specifikationerne for 10"-modellen](/da/hardware/panels/meta/portal-10-gen2/#specifications) til sammenligning. Den drejelige model på 15,6 tommer er [Portal+ (1. generation)](/da/hardware/panels/meta/portal-gen1/).

## Firmware

[Firmwarekataloget](/da/hardware/firmware/builds/meta-portal-plus-gen2/) viser builds og downloads.

Ifølge brugernes undersøgelser er CVE-2026-43499 afprøvet på firmware `4051355900018050` med kerne `4.9.227-perf+`. Panel Assistant har ikke brug for sårbarheden, og vi har ikke testet den. Se [begrænsninger og kilde](/da/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Kilder

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) og [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): skærm, kamera, privatlivsfunktioner og trådløse forbindelser.
- [Meta for Developers: Opsætning af Portal til Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android-version og fremgangsmåde for ADB.
