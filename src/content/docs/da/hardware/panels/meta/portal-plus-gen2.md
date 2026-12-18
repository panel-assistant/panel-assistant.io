---
title: 'Meta Portal+ (2. generation)'
description: 'Hardwareoplysninger om Meta Portal+ (2. generation), en 14-tommers Portal fra 2021, og hvad du kan forvente af Panel Assistant ud fra målingerne på Portal 10" (2. generation).'
vendor: Meta
model: 'Portal+ (2. generation)'
soc: 'Ikke offentliggjort'
android: '10'
screen: '14 tommer, 2160 × 1440'
support: 'Ikke testet'
root: 'Ingen root. Metas ADB-kontakt forventes at være tilstrækkelig'
webview_ships_with: 'Ikke fastslået for denne model'
webview_can_reach: 'Ikke fastslået. Begrænsningen til Metas egen WebView på fabriksfirmwaren er verificeret på Portal 10" (2. generation), ikke denne model'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: 'Portal+ (2. generation)'
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Ikke testet.** Der er endnu ikke kørt Panel Assistant på nogen Portal+ (2. generation), og vi har ikke set det Android-kodenavn, den rapporterer. Panelappen vælger profilen for Meta Portal-serien, hvis enheden rapporterer `cipher`, det kodenavn brugere har fundet for modellen, eller `omni`. Ellers bruger den den generiske profil.
:::

Portal+ (2. generation) er modellen med den store skærm fra 2021. Den har en liggende skærm på 14 tommer på en vipbar fod og afløser den drejelige [Portal+ (1. generation)](/da/hardware/panels/meta/portal-gen1/) på 15,6 tommer. Meta har ikke oplyst, hvilken processor den bruger. Den kører samme Portal-software på Android 10 som 10" (2. generation). Til brug som panel er forskellene den større, skarpere skærm og kameraet.

|           | Portal+ (2. generation)                                        | Portal 10" (2. generation), målt |
| --------- | -------------------------------------------------------------- | -------------------------------- |
| Skærm     | 14 tommer, 2160×1440, liggende, vipbar fod                     | 10,1 tommer, 1280×800            |
| SoC       | Ikke offentliggjort                                            | Qualcomm QCS605                  |
| Kamera    | 12 MP, synsfelt på 131°                                        | 13 MP-sensor                     |
| Privatliv | Knap til at slå kamera og mikrofon fra, indbygget kameradæksel | Skydeknap med tre positioner     |
| Netværk   | Dualband-Wi-Fi, Bluetooth 5.1                                  | Wi-Fi, Bluetooth LE              |
| Android   | 10                                                             | 10                               |
| Udgivet   | 2021                                                           | 2019                             |

<a id="setup-and-use"></a>

## Opsætning og brug

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/da/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> Det er ikke kontrolleret på denne model. Læs afsnittene på den side.

- [Før du køber](/da/hardware/panels/meta/portal-10-gen2/#before-you-buy) beskriver, hvorfor Meta-kontoen skal forblive logget ind, og hvorfor ADB skal slås til igen efter genstart.
- [Slå ADB til](/da/hardware/panels/meta/portal-10-gen2/#enabling-adb) og [installér Panel Assistant](/da/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [Det virker](/da/hardware/panels/meta/portal-10-gen2/#what-works) og [aktuelle begrænsninger](/da/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Opdateringer](/da/hardware/panels/meta/portal-10-gen2/#updates), [privatliv](/da/hardware/panels/meta/portal-10-gen2/#privacy) og [nulstilling til fabriksindstillinger](/da/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

Ved første opstart vælger panelappen en profil ud fra det, enheden rapporterer. Se [hvordan panelappen genkender en Portal](/da/hardware/panels/meta/#how-to-tell-which-model-you-have). Det mest nyttige, en ejer kan [indsende](https://github.com/panel-assistant/android/issues), er det enhedskodenavn, som modellen rapporterer.

## Firmware

I brugernes undersøgelser er Portal+ (2. generation) rapporteret som afprøvet for CVE-2026-43499 med enhedskodenavnet `cipher`, firmware `4051355900018050` og kerne `4.9.227-perf+`. Se [seriens afsnit om sikkerhed og opsætning](/da/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for mulige fordele, begrænsninger og kilden. Panel Assistant har ikke selv testet, om sårbarheden kan udnyttes.

Se [firmwarekataloget for Portal+ (2. generation)](/da/hardware/firmware/builds/meta-portal-plus-gen2/) for indekserede builds, Metas oprindelige downloadadresser og kopier i Internet Archive.

<a id="sources"></a>

## Kilder

- [Reviewed afprøvede Portal+](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review), og [Stuff anmeldte enheden](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics). De beskriver skærm, kamera, privatlivsfunktioner og radioer.
- [Meta for Developers om opsætning af Portal til Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) beskriver Android-versionen og ADB-fremgangsmåden.
