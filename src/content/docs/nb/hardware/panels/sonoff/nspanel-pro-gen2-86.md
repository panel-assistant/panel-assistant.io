---
title: Sonoff NSPanel Pro Gen2 86
description: Maskinvareopplysninger om Sonoff NSPanel Pro Gen2 86, varianten med to releer på samme Rockchip-plattform og fastvareserie som 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 tommer, 480 × 480
support: Kun eierrapport
root: Ja, userdebug-bygg med su (eierrapport)
webview_ships_with: '131.0.6778.200 på to enheter hos én eier. Det er ikke fastslått om versjonen var fabrikkinstallert.'
webview_can_reach: 'Ikke fastslått for denne modellen'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dual relay)
    firmware:
      build: ns_relay_4.6.0 and ns_relay_4.7.0 (two units), product PX30_Android11, userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: Rapporten gjelder maskinvaren og nærhetsmålingen. Dashbordet er ikke omtalt.
      - behavior: proximity
        outcome: fails
        notes: Fungerte som en binær Android-sensor med profilen for første generasjon av NSPanel Pro. Etter at 1.0.6 flyttet begge enhetene til Gen2-profilen, kunne den lagrede kalibreringen ikke lenger brukes, og det veiledede oppsettet lot seg ikke fullføre. Råverdien i /sys/class/st_psensor/psensor_value endrer seg med avstanden.
    limitations:
      - Da Sonoffs egen panelapp startet, fjernet den tjenesten Panel Assistant bruker for tilgjengelighet. Eieren lar derfor Sonoff-appen være deaktivert.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
---

:::note
**Selges som et nytt produkt på samme plattform.** Gen2 86 er varianten med to releer i [NSPanel Pro-serien](/nb/hardware/panels/sonoff/). Den følger samme fastvareserie som [86P](/nb/hardware/panels/sonoff/nspanel-pro-86p/), men kjører Android 11 i stedet for 8.1. Fra panelapp 1.0.5 har den en egen NSPanel Pro Gen2-profil som gjenkjenner Gen2-produktet `PX30_Android11` og styrer de to releene. Eieren fxsml har installert Panel Assistant 1.0.6 på to Gen2-enheter og rapportert opplysningene nedenfor. Takk, fxsml. Hvis din Gen2 avviker, kan du bidra med en [feilrapport eller støtterapport](https://github.com/panel-assistant/android/issues/new/choose).
:::

Sonoff selger NSPanel Pro Gen2 86 som et nytt panel til EU-veggbokser på 86 mm, i svart (NSPanel86PB-Relay) og hvitt (NSPanel86PW-Relay). Sammenlignet med 86P er plattformen den samme, mens maskinvaren har to releer, en nyere Zigbee-radio og RK3326-S-varianten av Rockchip-brikken. Start på [seriesiden](/nb/hardware/panels/sonoff/) for opplysninger om alt fra root-tilgang og WebView-oppdateringer til Zigbee-gatewayen. Meld gjerne fra om forskjeller du finner på Gen2.

<a id="initial-debugging-access"></a>

## Første tilgang til feilsøking

De undersøkte internasjonale fastvareversjonene (`4.8.0` til `4.9.6`) bruker samme fremgangsmåte med eWeLink Developer Mode som [de opprinnelige 86P og 120P på 4.x](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access). Når Developer Mode slås på, aktiveres **nettverks-ADB på TCP-port 5555** og USB-feilsøking. Innstillingen lagres i Rockchips `vendor_storage` og brukes på nytt ved hver omstart.

Opplysningene fra fysisk maskinvare stammer fortsatt fra eierrapporter om `4.6.0` og `4.7.0`. Oppførselen i `4.8.0` til `4.9.6` er verifisert ved å undersøke fastvaren, uten testing på fysisk maskinvare. Hvis panelet låser seg, se [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Andre salgsnavn

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, NSPanel Pro Gen2 dual-channel relay smart home control panel, 86 type.

|          |                                                                                                                                 |
| -------- | ------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**, 4 × Cortex-A35 opptil 1,5 GHz, Mali-G31 (ifølge produsenten)                                             |
| Skjerm   | **Kvadratisk, 480×480**, 3,95 tommer (ifølge produsenten)                                                                       |
| RAM      | 2 GB (ifølge produsenten)                                                                                                       |
| Lagring  | 32 GB eMMC (ifølge produsenten)                                                                                                 |
| Android  | **11** (API 30), `userdebug`-bygg med `su`, SELinux i permissiv modus (eierrapport)                                             |
| Releer   | **To**, 5 A per kanal, 10 A samlet resistiv last (ifølge produsenten). Styres av Gen2-profilen fra panelapp 1.0.5               |
| Radioer  | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, mens 86P har MG21), tobånds Wi-Fi, Bluetooth LE                                     |
| Sensorer | Lys og nærhet, høyttaler og mikrofon (ifølge produsenten)                                                                       |
| Kilde    | [Sonoffs produktside](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type) |

<a id="reported-by-an-owner"></a>

## Rapportert av en eier

I [android #227](https://github.com/panel-assistant/android/issues/227) rapporterte fxsml disse opplysningene fra to Gen2 86-enheter med releer, én med fastvaren `ns_relay_4.6.0` og én med `ns_relay_4.7.0`. Opplysningene stemmer på begge enhetene og skiller seg på flere punkter fra den [opprinnelige NSPanel Pro](/nb/hardware/panels/sonoff/).

|                   | Gen2 86 (begge enhetene)                                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Fastvare          | `ns_relay_4.6.0` og `ns_relay_4.7.0`                                                                                         |
| Android           | 11 (API 30), `userdebug`, `su` tilgjengelig, SELinux i permissiv modus                                                       |
| Produkt           | `PX30_Android11`                                                                                                             |
| Lys og nærhet     | `2-0048`: `ls_stk3acx` og `ps_stk3acx` (Sensortek). De opprinnelige panelene bruker `2-0046` med `stk3a5x`                   |
| Berøring          | `1-002e`: `chsc_cap_touch`                                                                                                   |
| Nærhetssignal     | Binært 0 eller 1 via Android-sensoren. Råverdi med flere nivåer i `/sys/class/st_psensor/psensor_value`                      |
| Systemets WebView | 131.0.6778.200 er installert. Det er ikke fastslått om versjonen var fabrikkinstallert eller ble installert ved oppdatering. |

Utgangspunktet for nærhetsmålingen er forskjellig på de to enhetene, som på de opprinnelige panelene. Derfor er det bare endringen fra utgangspunktet som betyr noe. På enheten med 4.7.0 var råverdien omtrent 5 780 når ingen sto foran panelet, omtrent 7 950 med en person i vanlig betjeningsavstand, og 28 000 til 36 000 med en hånd rundt 10 cm unna.

På 1.0.6 lot det veiledede nærhetsoppsettet seg ikke fullføre på noen av enhetene etter byttet fra første generasjons NSPanel Pro-profil til Gen2-profilen. Panelapp 1.0.7 leveres med Gen2-profilrevisjon 1.0.2, som angir mikrofonen og lys- og nærhetssensorene. Appen kan også bruke en kompatibel nærhetskalibrering som er lagret for samme sensor under den forrige profilen. Rapporten om de to enhetene er fra før disse endringene.

<a id="what-carries-over-from-the-86p"></a>

## Dette har Gen2 86 til felles med 86P

Sonoff bruker samme fastvareserie for Gen2 og de opprinnelige panelene. Versjon 4.7.0 dekker begge. Før panelapp 1.0.5 gjenkjente appens NSPanel Pro-profil panelet ut fra kortnavnet RK3326. Installasjon, dashbord, skjermstyring og de felles NSPanel Pro-funksjonene fungerer derfor som på 86P, noe en eier har bekreftet på en Gen2. Fra 1.0.5 har Gen2 en egen profil som også styrer releene. Android-versjonen, sensorbrikken og berøringskontrolleren skiller seg fra 86P som beskrevet ovenfor.
