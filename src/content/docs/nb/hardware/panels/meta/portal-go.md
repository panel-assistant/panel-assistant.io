---
title: Meta Portal Go
description: Hva du kan forvente når du kjører Panel Assistant på Meta Portal Go, den batteridrevne 10,1-tommers Portal-modellen fra 2021. Foreløpig ikke testet.
vendor: Meta
model: Portal Go
soc: Ikke offentliggjort
android: '10'
screen: 10,1 tommer, 1280 × 800
support: Ikke testet
root: Ingen root. Metas ADB-bryter forventes å være tilstrekkelig.
webview_ships_with: 'Ikke fastslått for denne modellen'
webview_can_reach: 'Ikke fastslått. Fastvaren godtar bare Metas egen WebView, så bare Meta kan oppgradere den. Dette fremgår av fastvaren, men er ennå ikke sjekket på en fysisk enhet.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Ikke testet:** Ingen Portal Go har kjørt Panel Assistant ennå. Lenkene nedenfor fører til veiledningen for [Portal 10" (2. generasjon)](/nb/hardware/panels/meta/portal-10-gen2/), modellen vi testet. Det meste bør gjelde her også, siden begge kjører samme Meta-programvare på Android 10.

To ting kan være annerledes på Portal Go:

- **Før 1.1.0-rc2 kan appoppdateringer bli avvist.** Tidligere versjoner slår ikke av Metas appkontroll, skjermspareren eller linjen du sveiper opp fra på enheter med kodenavnet `terry`. Ifølge undersøkelser i brukermiljøet er dette kodenavnet for modellen.
- **Tilbakestilling til fabrikkinnstillinger fungerer kanskje ikke.** Første trinn er å koble fra strømmen, og denne modellen har batteri. En tilbakestilling sletter alt, og du må logge på hos Meta for å sette opp enheten på nytt.

<a id="setup"></a>

## Oppsett

1. Les [Før du kjøper](/nb/hardware/panels/meta/portal-10-gen2/#before-you-buy). Du må være logget på Meta-kontoen hele tiden. Ellers kan det hende du ikke får slått på ADB igjen.
2. [Slå på ADB](/nb/hardware/panels/meta/portal-10-gen2/#enabling-adb) slik at datamaskinen kan installere appen via en USB-C-datakabel. USB-C-porten sitter bak et gummideksel.
3. [Installer Panel Assistant](/nb/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Valgfritt: Slå på **Hold USB-ADB aktivert** under de avanserte innstillingene for **System** på panelets **Konfigurer**-side. Etter en omstart kan denne funksjonen slå på USB-feilsøking igjen, men ikke nettverksfeilsøking.

Se også [hva som fungerer](/nb/hardware/panels/meta/portal-10-gen2/#what-works), [gjeldende begrensninger](/nb/hardware/panels/meta/portal-10-gen2/#current-limitations), [oppdateringer](/nb/hardware/panels/meta/portal-10-gen2/#updates), [personvern](/nb/hardware/panels/meta/portal-10-gen2/#privacy) og [tilbakestilling til fabrikkinnstillinger](/nb/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

<a id="camera-voice-and-battery"></a>

## Kamera, tale og batteri

Ingenting av dette er sjekket på en Portal Go.

- **Kamera og taleassistent:** Begge er avslått fra starten. Du kan slå dem på under **Konfigurer** hvis Android rapporterer at enheten har kamera og mikrofon.
- **Batteri:** Home Assistant bør få sensorer for batterinivå, batteristatus, batteritemperatur og batteritilstand samt en binærsensor for **Ekstern strøm tilkoblet**. Dette krever Panel Assistant 1.1 og et panel som rapporterer `terry`.

Hvis du har en Portal Go, kan du gjerne [sende inn](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) [kodenavnet den rapporterer](/nb/hardware/panels/meta/#how-to-tell-which-model-you-have).

<a id="hardware"></a>

## Maskinvare

|         | Portal Go                                          |
| ------- | -------------------------------------------------- |
| Skjerm  | 10,1 tommer, 1280×800                              |
| SoC     | Ikke offentliggjort                                |
| Kamera  | 12 MP ultravidvinkel                               |
| Lyd     | Fire mikrofoner, to høyttalere og en basshøyttaler |
| Strøm   | 44 Wh-batteri, ladestasjon                         |
| Android | 10                                                 |
| Lansert | 2021                                               |

<a id="firmware"></a>

## Fastvare

[Fastvareversjoner og nedlastinger for Portal Go](/nb/hardware/firmware/builds/meta-portal-go/).

Ifølge undersøkelser i brukermiljøet er `terry` med fastvare `5051355900018050` og kjerne `4.9.227-perf+` testet for CVE-2026-43499. Panel Assistant trenger ikke denne sårbarheten, bruker den ikke og har heller ikke testet den. Se [sikkerhetsmerknaden](/nb/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Kilder

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) og [Metas tekniske spesifikasjoner](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): skjerm, kamera, lyd og batteri.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android-versjon, ADB og USB-C-port.
