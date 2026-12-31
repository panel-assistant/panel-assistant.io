---
title: Meta Portal Go
description: Vad du kan vänta dig när du kör Panel Assistant på Meta Portal Go, en batteridriven Portal på 10,1 tum från 2021. Ännu otestad.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
vendor: Meta
model: Portal Go
soc: Ej publicerat
android: '10'
screen: 10,1 tum, 1280 × 800
support: Otestad
root: Ingen rootåtkomst. Metas ADB-reglage förväntas räcka.
webview_ships_with: 'Inte fastställt för den här modellen'
webview_can_reach: 'Inte fastställt. Enhetens firmware godtar bara Metas WebView, så bara Meta kan höja versionen. Detta framgår av enhetens firmware men har ännu inte kontrollerats på ett exemplar.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
---

**Otestad:** Panel Assistant har ännu inte körts på någon Portal Go. Länkarna nedan leder till anvisningar för [Portal 10" (2:a generationen)](/sv/hardware/panels/meta/portal-10-gen2/), modellen vi testade. Det mesta bör gälla även här eftersom båda kör samma programvara från Meta på Android 10.

Två saker kan skilja sig på Portal Go:

- **Före 1.1.0-rc2 kan appuppdateringar nekas.** Tidigare versioner stänger inte av Metas appkontroll, skärmsläckare eller fält för att svepa uppåt på enheter med kodnamnet `terry`. Enligt undersökningar i användargemenskapen är det kodnamnet för den här modellen.
- **Fabriksåterställningen kanske inte fungerar.** Första steget är att koppla bort strömmen, och den här modellen har ett batteri. En återställning raderar allt, och du måste logga in hos Meta för att konfigurera enheten igen.

<a id="setup"></a>

## Konfiguration

1. Läs [Innan du köper](/sv/hardware/panels/meta/portal-10-gen2/#before-you-buy). Meta-kontot måste förbli inloggat, annars kanske du inte kan aktivera ADB igen.
2. [Aktivera ADB](/sv/hardware/panels/meta/portal-10-gen2/#enabling-adb) så att datorn kan installera appen via en USB-C-datakabel. USB-C-porten sitter bakom ett gummiskydd.
3. [Installera Panel Assistant](/sv/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Valfritt: aktivera **Håll USB-ADB aktiverat** under de avancerade inställningarna för **System** på panelens sida **Konfigurera**. Efter en omstart kan funktionen aktivera USB-felsökning igen, men inte nätverksfelsökning.

Se även [det här fungerar](/sv/hardware/panels/meta/portal-10-gen2/#what-works), [aktuella begränsningar](/sv/hardware/panels/meta/portal-10-gen2/#current-limitations), [uppdateringar](/sv/hardware/panels/meta/portal-10-gen2/#updates), [integritet](/sv/hardware/panels/meta/portal-10-gen2/#privacy) och [fabriksåterställning](/sv/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

<a id="camera-voice-and-battery"></a>

## Kamera, röst och batteri

Inget av detta har kontrollerats på en Portal Go.

- **Kamera och röstassistent:** båda är avstängda från början. Du kan aktivera dem under **Konfigurera** om Android rapporterar att det finns en kamera och en mikrofon.
- **Batteri:** Home Assistant bör få sensorer för batterinivå, batteristatus, batteritemperatur och batterihälsa samt en binär sensor för **Extern ström ansluten**. Detta kräver Panel Assistant 1.1 och en panel som rapporterar `terry`.

Om du har en Portal Go får du gärna [skicka in](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) [kodnamnet den rapporterar](/sv/hardware/panels/meta/#how-to-tell-which-model-you-have).

<a id="hardware"></a>

## Hårdvara

|                  | Portal Go                                          |
| ---------------- | -------------------------------------------------- |
| Skärm            | 10,1 tum, 1280×800                                 |
| SoC              | Ej publicerat                                      |
| Kamera           | 12 MP ultravidvinkel                               |
| Ljud             | Fyra mikrofoner, två högtalare och en bashögtalare |
| Strömförsörjning | Batteri på 44 Wh, laddningsdocka                   |
| Android          | 10                                                 |
| Lansering        | 2021                                               |

## Firmware

[Firmwarebyggen och nedladdningar för Portal Go](/sv/hardware/firmware/builds/meta-portal-go/).

I en undersökning från användargemenskapen anges `terry` med firmware `5051355900018050` och kärna `4.9.227-perf+` som en testad kombination för CVE-2026-43499. Panel Assistant behöver inte och använder inte den här sårbarheten och har inte testat den. Se [säkerhetsanmärkningen](/sv/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Källor

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) och [Metas tekniska specifikationer](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): skärm, kamera, ljud och batteri.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android-version, ADB och USB-C-port.
