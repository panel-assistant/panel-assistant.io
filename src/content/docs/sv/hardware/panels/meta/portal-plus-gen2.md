---
title: Meta Portal+ (2:a generationen)
description: Hårdvarufakta om Meta Portal+ (2:a generationen), en Portal på 14 tum från 2021. Vad du kan vänta dig av Panel Assistant utifrån mätningarna på Portal 10 tum (2:a generationen).
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
vendor: Meta
model: Portal+ (2:a generationen)
soc: Ej publicerat
android: '10'
screen: 14 tum, 2160 × 1440
support: Otestad
root: Ingen rootåtkomst. Metas ADB-reglage förväntas räcka.
webview_ships_with: 'Obekräftat på den här modellen'
webview_can_reach: 'Obekräftat. Att originalfirmwaren bara godtar Metas egen WebView har verifierats på Portal 10" (2:a generationen) och är obekräftat här.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2:a generationen)
  order: 3
---

:::note
**Otestad.** Panel Assistant har ännu inte körts på någon Portal+ (2:a generationen) och vi har inte sett vilket Android-kodnamn den rapporterar. Panelappen väljer familjeprofilen för Meta Portal om enheten rapporterar `cipher`, kodnamnet som användare har hittat för modellen, eller `omni`. Annars används profilen Generic.
:::

Portal+ (2:a generationen) är Portal med stor skärm från 2021. Den har en liggande skärm på 14 tum och ett ställ som går att vinkla. Den ersatte [Portal+ (1:a generationen)](/sv/hardware/panels/meta/portal-gen1/), som hade en vridbar skärm på 15,6 tum. Meta har inte uppgett vilken processor den har. Modellen kör samma Portal-programvara på Android 10 som 10" (2:a generationen). De skillnader som spelar roll för en panel är den större och skarpare skärmen samt kameran.

|            | Portal+ (2:a generationen)                                       | Portal 10" (2:a generationen), uppmätt |
| ---------- | ---------------------------------------------------------------- | -------------------------------------- |
| Skärm      | 14 tum, 2160 × 1440, liggande, vinklingsbart ställ               | 10,1 tum, 1280 × 800                   |
| SoC        | Ej publicerat                                                    | Qualcomm QCS605                        |
| Kamera     | 12 MP, 131° synfält                                              | 13 MP-sensor                           |
| Integritet | Knapp för att stänga av kamera och mikrofon, inbyggt kameraskydd | Skjutreglage med tre lägen             |
| Nätverk    | Wifi med två frekvensband, Bluetooth 5.1                         | Wifi, Bluetooth LE                     |
| Android    | 10                                                               | 10                                     |
| Lansering  | 2021                                                             | 2019                                   |

<a id="setup-and-use"></a>

## Konfiguration och användning

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/sv/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> Detta har inte kontrollerats på den här modellen. Läs avsnitten på sidan om den testade modellen.

- [Innan du köper](/sv/hardware/panels/meta/portal-10-gen2/#before-you-buy) beskriver varför Meta-kontot måste vara inloggat och att ADB stängs av vid omstart.
- [Aktivera ADB](/sv/hardware/panels/meta/portal-10-gen2/#enabling-adb) och [installera Panel Assistant](/sv/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [Det här fungerar](/sv/hardware/panels/meta/portal-10-gen2/#what-works) och [aktuella begränsningar](/sv/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Uppdateringar](/sv/hardware/panels/meta/portal-10-gen2/#updates), [integritet](/sv/hardware/panels/meta/portal-10-gen2/#privacy) och [fabriksåterställning](/sv/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

Vid första starten väljer panelappen profil utifrån vad Portal rapporterar om enheten. Läs mer om [hur panelappen känner igen en Portal](/sv/hardware/panels/meta/#how-to-tell-which-model-you-have). Det mest användbara en ägare kan [rapportera](https://github.com/panel-assistant/android/issues) är vilket enhetskodnamn modellen anger.

## Firmware

I en undersökning från användargemenskapen anges Portal+ (2:a generationen) med kodnamnet `cipher`, firmware `4051355900018050` och kärna `4.9.227-perf+` som en testad kombination för CVE-2026-43499. Se [seriesidans avsnitt om säkerhet och enhetskonfiguration](/sv/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) för möjliga fördelar, begränsningar och källan. Panel Assistant har inte testat exploiten oberoende.

I [firmwarekatalogen för Portal+ (2:a generationen)](/sv/hardware/firmware/builds/meta-portal-plus-gen2/) finns indexerade byggen, Metas ursprungliga nedladdningsadresser och kopior hos Internet Archive.

<a id="sources"></a>

## Källor

- [Revieweds praktiska test](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) och [Stuffs recension](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics) för skärm, kamera, integritetsreglage och trådlösa anslutningar.
- [Meta for Developers om att konfigurera Portal för Android-appar](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) för Android-version och ADB-förfarande.
