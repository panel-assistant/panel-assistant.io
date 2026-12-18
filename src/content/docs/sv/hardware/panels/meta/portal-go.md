---
title: Meta Portal Go
description: Hårdvarufakta om Meta Portal Go, en batteridriven Portal på 10,1 tum från 2021. Vad du kan vänta dig av Panel Assistant utifrån mätningarna på Portal 10 tum (2:a generationen).
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
vendor: Meta
model: Portal Go
soc: Ej publicerat
android: '10'
screen: 10,1 tum, 1280 × 800
support: Otestad
root: Ingen rootåtkomst. Metas ADB-reglage förväntas räcka.
webview_ships_with: 'Obekräftat på den här modellen'
webview_can_reach: 'Obekräftat. Att originalfirmwaren bara godtar Metas egen WebView har verifierats på Portal 10" (2:a generationen) och är obekräftat här.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
---

:::note
**Otestad.** Panel Assistant har ännu inte körts på någon Portal Go och projektet har inte sett vilket Android-kodnamn den rapporterar. I Panel Assistant 1.1 har Portal Go en egen profil. Panelappen väljer den när enheten rapporterar `terry`, kodnamnet som användare har hittat för modellen. Profilen är ännu inte bekräftad på ett exemplar och håller kameran och mikrofonen avstängda tills de har kontrollerats på modellen. Eftersom profilen anger ett batteri får Home Assistant sensorer för batterinivå, batteristatus, batteritemperatur och batterihälsa samt en binär sensor för ansluten extern ström.
:::

Portal Go är den bärbara Portal-modellen från 2021. Den har samma skärmstorlek som 10" (2:a generationen), 10,1 tum och 1280 × 800, samt ett batteri på 44 Wh och en laddningsdocka. Som väggpanel skulle den normalt stå i dockan. Batteriet har främst betydelse eftersom en panel som alltid är på håller det fulladdat. Modellen omfattas av Metas ADB-dokumentation och USB-C-porten sitter bakom ett gummiskydd.

|                  | Portal Go                                          | Portal 10" (2:a generationen), uppmätt |
| ---------------- | -------------------------------------------------- | -------------------------------------- |
| Skärm            | 10,1 tum, 1280 × 800                               | 10,1 tum, 1280 × 800                   |
| SoC              | Ej publicerat                                      | Qualcomm QCS605                        |
| Kamera           | 12 MP ultravidvinkel                               | 13 MP-sensor                           |
| Ljud             | Fyra mikrofoner, två högtalare och en bashögtalare | Två mikrofoner, en högtalare           |
| Strömförsörjning | Batteri på 44 Wh, laddningsdocka                   | Nätadapter                             |
| Android          | 10                                                 | 10                                     |
| Lansering        | 2021                                               | 2019                                   |

<a id="setup-and-use"></a>

## Konfiguration och användning

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/sv/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> Detta har inte kontrollerats på den här modellen. Läs avsnitten på sidan om den testade modellen.

- [Innan du köper](/sv/hardware/panels/meta/portal-10-gen2/#before-you-buy) beskriver varför Meta-kontot måste vara inloggat och att ADB stängs av vid omstart.
- [Aktivera ADB](/sv/hardware/panels/meta/portal-10-gen2/#enabling-adb) och [installera Panel Assistant](/sv/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [Det här fungerar](/sv/hardware/panels/meta/portal-10-gen2/#what-works) och [aktuella begränsningar](/sv/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Uppdateringar](/sv/hardware/panels/meta/portal-10-gen2/#updates), [integritet](/sv/hardware/panels/meta/portal-10-gen2/#privacy) och [fabriksåterställning](/sv/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

Vid första starten väljer panelappen profil utifrån vad Portal rapporterar om enheten. Läs mer om [hur panelappen känner igen en Portal](/sv/hardware/panels/meta/#how-to-tell-which-model-you-have). Det mest användbara en ägare kan [rapportera](https://github.com/panel-assistant/android/issues) är vilket enhetskodnamn modellen anger.

## Firmware

I en undersökning från användargemenskapen anges Portal Go med kodnamnet `terry`, firmware `5051355900018050` och kärna `4.9.227-perf+` som en testad kombination för CVE-2026-43499. Se [seriesidans avsnitt om säkerhet och enhetskonfiguration](/sv/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) för möjliga fördelar, begränsningar och källan. Panel Assistant har inte testat exploiten oberoende.

I [firmwarekatalogen för Portal Go](/sv/hardware/firmware/builds/meta-portal-go/) finns indexerade byggen, Metas ursprungliga nedladdningsadresser och kopior hos Internet Archive.

<a id="sources"></a>

## Källor

- [Tech Advisor om Portal Go](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) och [Metas tekniska specifikationer för Portal Go](https://www.meta.com/gb/portal/products/portal-go/tech-specs/) för skärm, kamera, ljud och batteri.
- [Meta for Developers om att konfigurera Portal för Android-appar](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) för Android-version, ADB-förfarande och USB-C-port.
