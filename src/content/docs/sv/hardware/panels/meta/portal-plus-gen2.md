---
title: Meta Portal+ (2:a generationen)
description: Hårdvarufakta och länkar till konfigurationsanvisningar för Meta Portal+ (2:a generationen), en Portal på 14 tum från 2021 som är otestad med Panel Assistant.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
vendor: Meta
model: Portal+ (2:a generationen)
soc: Ej publicerat
android: '10'
screen: 14 tum, 2160 × 1440
support: Otestad
root: Rootåtkomst behövs inte. Metas ADB-reglage förväntas räcka.
webview_ships_with: 'Obekräftat på den här modellen'
webview_can_reach: 'Obekräftat. Firmwaren godtar bara Metas egen WebView, så bara Meta kan höja versionen. Detta framgår av firmwaren men har ännu inte kontrollerats på en enhet.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2:a generationen)
  order: 3
---

**Otestad med Panel Assistant.**

Följ stegen för den testade modellen [Portal 10" (2:a generationen)](/sv/hardware/panels/meta/portal-10-gen2/). De förväntas fungera även här eftersom båda modellerna kör samma programvara från Meta på Android 10.

<a id="setup-and-use"></a>

## Konfiguration och användning

1. Läs [Innan du köper](/sv/hardware/panels/meta/portal-10-gen2/#before-you-buy). Meta-kontot måste förbli inloggat och som standard stängs ADB av vid omstart.
2. [Aktivera ADB](/sv/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Installera Panel Assistant](/sv/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Om du använder profilen för Meta Portal-familjen kan du välja att aktivera **Håll USB-ADB aktiverat** på sidan **Konfigurera** under de avancerade inställningarna för **System**. Efter en omstart kan funktionen återaktivera USB-felsökning men inte nätverksfelsökning.
5. [Skicka in enhetskodnamnet](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) som din Portal rapporterar. Vi har ännu inte själva sett något kodnamn från den här modellen.

Appen [väljer profil](/sv/hardware/panels/meta/#how-to-tell-which-model-you-have) automatiskt. Om din Portal+ rapporterar `cipher` eller `omni` använder appen profilen för Meta Portal-familjen. Annars använder den profilen Generic.

Användare som har undersökt modellen anger kodnamnet `cipher`. Före 1.1.0-rc2 stänger Panel Assistant inte av Metas appkontroll på `cipher`, så appuppdateringar kan nekas.

Som en sista utväg förväntas 10-tumsmodellens [fabriksåterställning](/sv/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) fungera även här. Den raderar allt och du måste logga in hos Meta för att konfigurera enheten igen.

<a id="hardware"></a>

## Hårdvara

|            | Portal+ (2:a generationen)                                       |
| ---------- | ---------------------------------------------------------------- |
| Skärm      | 14 tum, 2160×1440, liggande, vinklingsbart ställ                 |
| SoC        | Ej publicerat                                                    |
| Kamera     | 12 MP, 131° synfält                                              |
| Ljud       | Fyra mikrofoner, två högtalare och en subwoofer                  |
| Integritet | Knapp för att stänga av kamera och mikrofon, inbyggt kameraskydd |
| Nätverk    | Wifi med två frekvensband, Bluetooth 5.1                         |

För en jämförelse, se [specifikationerna för 10-tumsmodellen](/sv/hardware/panels/meta/portal-10-gen2/#specifications). Modellen med vridbar skärm på 15,6 tum är [Portal+ (1:a generationen)](/sv/hardware/panels/meta/portal-gen1/).

## Firmware

I [firmwarekatalogen](/sv/hardware/firmware/builds/meta-portal-plus-gen2/) finns en lista över byggen och nedladdningar.

Enligt en undersökning från användargemenskapen har CVE-2026-43499 testats på firmware `4051355900018050` med kärnan `4.9.227-perf+`. Panel Assistant behöver inte utnyttja sårbarheten och vi har inte testat att utnyttja den. Se [begränsningar och källa](/sv/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Källor

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) och [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics) för skärm, kamera, integritetsreglage och trådlösa anslutningar.
- [Meta for Developers om att konfigurera Portal för Android-appar](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) för Android-version och ADB-förfarande.
