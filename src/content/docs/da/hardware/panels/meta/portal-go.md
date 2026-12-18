---
title: 'Meta Portal Go'
description: 'Hardwareoplysninger om Meta Portal Go, den batteridrevne Portal på 10,1 tommer fra 2021, og hvad du kan forvente af Panel Assistant ud fra målingerne på Portal 10" (2. generation).'
vendor: Meta
model: 'Portal Go'
soc: 'Ikke offentliggjort'
android: '10'
screen: '10,1 tommer, 1280 × 800'
support: 'Ikke testet'
root: 'Ingen root. Metas ADB-kontakt forventes at være tilstrækkelig'
webview_ships_with: 'Ikke fastslået for denne model'
webview_can_reach: 'Ikke fastslået. Begrænsningen til Metas egen WebView på fabriksfirmwaren er verificeret på Portal 10" (2. generation), ikke denne model'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: 'Portal Go'
  order: 4
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Ikke testet.** Der er endnu ikke kørt Panel Assistant på nogen Portal Go, og projektet har ikke set det Android-kodenavn, den rapporterer. I Panel Assistant 1.1 har Portal Go sin egen profil. Panelappen vælger den, hvis enheden rapporterer `terry`, det kodenavn brugere har fundet for modellen. Profilen er endnu ikke efterprøvet på en fysisk enhed og holder kamera og mikrofon slået fra, indtil de er kontrolleret på denne model. Profilen angiver et batteri, så panelet giver Home Assistant sensorer for batteriniveau, -status, -temperatur og -tilstand samt en binær sensor for tilsluttet ekstern strøm.
:::

Portal Go er den bærbare Portal fra 2021. Den har samme skærmstørrelse som 10" (2. generation), 10,1 tommer og 1280×800, samt et batteri på 44 Wh og en ladestation. Som vægpanel ville den normalt stå i ladestationen. Batteriet har især betydning, fordi et panel, der altid er tændt, holder det fuldt opladet. Metas ADB-vejledning omfatter modellen, hvis USB-C-port sidder bag et gummidæksel.

|         | Portal Go                                         | Portal 10" (2. generation), målt |
| ------- | ------------------------------------------------- | -------------------------------- |
| Skærm   | 10,1 tommer, 1280×800                             | 10,1 tommer, 1280×800            |
| SoC     | Ikke offentliggjort                               | Qualcomm QCS605                  |
| Kamera  | 12 MP ultravidvinkel                              | 13 MP-sensor                     |
| Lyd     | Fire mikrofoner, to højttalere og en bashøjttaler | To mikrofoner, én højttaler      |
| Strøm   | Batteri på 44 Wh, ladestation                     | Strømforsyning                   |
| Android | 10                                                | 10                               |
| Udgivet | 2021                                              | 2019                             |

<a id="setup-and-use"></a>

## Opsætning og brug

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/da/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> Det er ikke kontrolleret på denne model. Læs afsnittene på den side.

- [Før du køber](/da/hardware/panels/meta/portal-10-gen2/#before-you-buy) beskriver, hvorfor Meta-kontoen skal forblive logget ind, og hvorfor ADB skal slås til igen efter genstart.
- [Slå ADB til](/da/hardware/panels/meta/portal-10-gen2/#enabling-adb) og [installér Panel Assistant](/da/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [Det virker](/da/hardware/panels/meta/portal-10-gen2/#what-works) og [aktuelle begrænsninger](/da/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Opdateringer](/da/hardware/panels/meta/portal-10-gen2/#updates), [privatliv](/da/hardware/panels/meta/portal-10-gen2/#privacy) og [nulstilling til fabriksindstillinger](/da/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

Ved første opstart vælger panelappen en profil ud fra det, enheden rapporterer. Se [hvordan panelappen genkender en Portal](/da/hardware/panels/meta/#how-to-tell-which-model-you-have). Det mest nyttige, en ejer kan [indsende](https://github.com/panel-assistant/android/issues), er det enhedskodenavn, som modellen rapporterer.

## Firmware

I brugernes undersøgelser er Portal Go rapporteret som afprøvet for CVE-2026-43499 med enhedskodenavnet `terry`, firmware `5051355900018050` og kerne `4.9.227-perf+`. Se [seriens afsnit om sikkerhed og opsætning](/da/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for mulige fordele, begrænsninger og kilden. Panel Assistant har ikke selv testet, om sårbarheden kan udnyttes.

Se [firmwarekataloget for Portal Go](/da/hardware/firmware/builds/meta-portal-go/) for indekserede builds, Metas oprindelige downloadadresser og kopier i Internet Archive.

<a id="sources"></a>

## Kilder

- [Tech Advisor om Portal Go](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) og [Metas tekniske specifikationer for Portal Go](https://www.meta.com/gb/portal/products/portal-go/tech-specs/) beskriver skærm, kamera, lyd og batteri.
- [Meta for Developers om opsætning af Portal til Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) beskriver Android-versionen, ADB-fremgangsmåden og USB-C-porten.
