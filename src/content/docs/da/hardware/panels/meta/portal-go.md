---
title: Meta Portal Go
description: Hvad du kan forvente, når du kører Panel Assistant på Meta Portal Go, den batteridrevne Portal på 10,1 tommer fra 2021. Endnu ikke testet.
vendor: Meta
model: Portal Go
soc: Ikke offentliggjort
android: '10'
screen: 10,1 tommer, 1280 × 800
support: Ikke testet
root: Ingen root. Metas ADB-kontakt forventes at være tilstrækkelig
webview_ships_with: 'Ikke fastslået for denne model'
webview_can_reach: 'Ikke fastslået. Firmwaren accepterer kun Metas egen WebView, så kun Meta kan hæve versionen. Det fremgår af firmwaren, men er endnu ikke kontrolleret på en fysisk enhed'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Ikke testet:** Panel Assistant har endnu ikke kørt på nogen Portal Go. Linkene nedenfor fører til vejledninger for [Portal 10" (2. generation)](/da/hardware/panels/meta/portal-10-gen2/), den model, vi har testet. Det meste bør også gælde her, da begge modeller kører den samme software fra Meta på Android 10.

To ting kan være anderledes på Portal Go:

- **Før 1.1.0-rc2 kan appopdateringer blive afvist.** Tidligere versioner deaktiverer ikke Metas appkontrol, pauseskærm eller bjælke til opadgående stryg på enheder med kodenavnet `terry`. Ifølge brugernes undersøgelser har denne model det kodenavn.
- **Nulstilling til fabriksindstillinger virker muligvis ikke.** Første trin er at trække strømstikket ud, og denne model har et batteri. En nulstilling sletter alt, og du skal logge ind hos Meta for at sætte enheden op igen.

<a id="setup"></a>

## Opsætning

1. Læs [Før du køber](/da/hardware/panels/meta/portal-10-gen2/#before-you-buy). Meta-kontoen skal forblive logget ind, ellers kan du muligvis ikke slå ADB til igen.
2. [Slå ADB til](/da/hardware/panels/meta/portal-10-gen2/#enabling-adb), så din computer kan installere appen via et USB-C-datakabel. USB-C-porten sidder bag et gummidæksel.
3. [Installér Panel Assistant](/da/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Valgfrit: Aktivér **Hold USB-ADB slået til** under de avancerede indstillinger for **System** på panelets side **Konfigurer**. Efter en genstart kan funktionen slå USB-fejlfinding til igen, men ikke netværksfejlfinding.

Se også [hvad der virker](/da/hardware/panels/meta/portal-10-gen2/#what-works), [aktuelle begrænsninger](/da/hardware/panels/meta/portal-10-gen2/#current-limitations), [opdateringer](/da/hardware/panels/meta/portal-10-gen2/#updates), [privatliv](/da/hardware/panels/meta/portal-10-gen2/#privacy) og [nulstilling til fabriksindstillinger](/da/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

<a id="camera-voice-and-battery"></a>

## Kamera, stemme og batteri

Intet af dette er kontrolleret på en Portal Go.

- **Kamera og stemmeassistent:** Begge er som udgangspunkt slået fra. Du kan slå dem til under **Konfigurer**, hvis Android rapporterer et kamera og en mikrofon.
- **Batteri:** Home Assistant bør få sensorer for batteriniveau, -status, -temperatur og -tilstand samt en binær sensor for **Ekstern strøm tilsluttet**. Det kræver Panel Assistant 1.1 og et panel, der rapporterer `terry`.

Hvis du har en Portal Go, må du gerne [indsende](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) [det kodenavn, den rapporterer](/da/hardware/panels/meta/#how-to-tell-which-model-you-have).

## Hardware

|         | Portal Go                                         |
| ------- | ------------------------------------------------- |
| Skærm   | 10,1 tommer, 1280×800                             |
| SoC     | Ikke offentliggjort                               |
| Kamera  | 12 MP ultravidvinkel                              |
| Lyd     | Fire mikrofoner, to højttalere og en bashøjttaler |
| Strøm   | Batteri på 44 Wh, ladestation                     |
| Android | 10                                                |
| Udgivet | 2021                                              |

## Firmware

[Firmwareversioner og downloads til Portal Go](/da/hardware/firmware/builds/meta-portal-go/).

Ifølge brugernes undersøgelser er CVE-2026-43499 testet på `terry` med firmware `5051355900018050` og kerne `4.9.227-perf+`. Panel Assistant har ikke brug for sårbarheden, udnytter den ikke og har ikke testet den. Se [sikkerhedsnotatet](/da/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Kilder

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) og [Metas tekniske specifikationer](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): skærm, kamera, lyd og batteri.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android-version, ADB og USB-C-port.
