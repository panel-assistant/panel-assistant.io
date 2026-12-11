---
title: Meta Portal Mini
description: Hårdvarufakta om Meta Portal Mini, en Portal på 8 tum av andra generationen. Den har samma Qualcomm QCS605-plattform som den uppmätta Portal 10 tum (2:a generationen), som ger en fingervisning om hur Panel Assistant kan fungera.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 tum, 1280 × 800
support: Otestad
root: Ingen rootåtkomst. Metas ADB-reglage förväntas räcka.
webview_ships_with: 'Obekräftat på den här modellen'
webview_can_reach: 'Obekräftat. Att originalfirmwaren bara godtar Metas egen WebView har verifierats på Portal 10" (2:a generationen) och är obekräftat här.'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
---

:::note
**Otestad.** Panel Assistant har ännu inte körts på någon Portal Mini. En ägare uppger att enheten identifierar sig som `omni`, samma Android-plattform som [Portal 10" (2:a generationen)](/sv/hardware/panels/meta/portal-10-gen2/), vilket gör att den får den gemensamma Meta Portal-profilen.
:::

Portal Mini är den minsta modellen i andra generationen av Portal, med en skärm på 8 tum. En publicerad genomgång av hårdvaran anger samma processor, Qualcomm **QCS605**, och samma minnesmängd som uppmättes på 10" (2:a generationen). Bortsett från skärmen förväntas den därför fungera som den modellen.

|              | Portal Mini                                        | Portal 10" (2:a generationen), uppmätt |
| ------------ | -------------------------------------------------- | -------------------------------------- |
| Skärm        | 8 tum, 1280 × 800                                  | 10,1 tum, 1280 × 800                   |
| SoC          | Qualcomm QCS605 (TechInsights hårdvarugenomgång)   | Qualcomm QCS605                        |
| RAM          | 3 GB LPDDR4X                                       | Omkring 3 GB                           |
| Lagring      | 8 GB                                               | 6,7 GB för appar och data              |
| Android      | 10                                                 | 10                                     |
| Anslutningar | Wifi 5, Bluetooth 5.0, USB-C bakom högtalargallret | Wifi, Bluetooth LE, USB-C              |
| Lansering    | 2019                                               | 2019                                   |

<a id="setup-and-use"></a>

## Konfiguration och användning

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/sv/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> Detta har inte kontrollerats på den här modellen. Läs avsnitten på sidan om den testade modellen.

- [Innan du köper](/sv/hardware/panels/meta/portal-10-gen2/#before-you-buy) beskriver varför Meta-kontot måste vara inloggat och att ADB stängs av vid omstart.
- [Aktivera ADB](/sv/hardware/panels/meta/portal-10-gen2/#enabling-adb) och [installera Panel Assistant](/sv/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [Det här fungerar](/sv/hardware/panels/meta/portal-10-gen2/#what-works) och [aktuella begränsningar](/sv/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Uppdateringar](/sv/hardware/panels/meta/portal-10-gen2/#updates), [integritet](/sv/hardware/panels/meta/portal-10-gen2/#privacy) och [fabriksåterställning](/sv/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

Vid första starten väljer panelappen profil utifrån vad Portal rapporterar om enheten. Läs mer om [hur panelappen känner igen en Portal](/sv/hardware/panels/meta/#how-to-tell-which-model-you-have). Det mest användbara en ägare kan [rapportera](https://github.com/panel-assistant/android/issues) är vilket enhetskodnamn modellen anger.

## Firmware

I en undersökning från användargemenskapen anges Portal Mini med kodnamnet `omni`, firmware `3051355900018050` och kärna `4.9.227-perf+` som en testad kombination för CVE-2026-43499. Se [seriesidans avsnitt om säkerhet och enhetskonfiguration](/sv/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) för möjliga fördelar, begränsningar och källan. Panel Assistant har inte testat exploiten oberoende.

I [firmwarekatalogen för Portal Mini](/sv/hardware/firmware/builds/meta-portal-mini-8/) finns indexerade byggen, Metas ursprungliga nedladdningsadresser och kopior hos Internet Archive.

<a id="sources"></a>

## Källor

- [TechInsights hårdvarugenomgång av Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804) för QCS605-processorn.
- [Wikipedia om Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal) för skärm, minne, lagring, Android-version, anslutningar och lansering.
