---
title: Få tilgang til adb og root
description: Se hvordan du får tilgang til adb og root på hvert av de dokumenterte veggpanelene, og hva panelappen bruker root til.
sidebar:
  label: Tilgang til adb og root
  order: 1
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

Panelappen kan installeres og kjøres uten root, som gir full kontroll over Android. Vanlige apper har ikke slik kontroll. Hvis du vil bruke [ekstrafunksjonene som krever root](#what-root-is-for), går du gjennom sjekklisten nedenfor og følger deretter veiledningen på [siden for panelet ditt](#routes-by-panel).

<a id="before-you-change-anything"></a>

## Før du endrer noe

:::caution
Sørg for at adb fungerer stabilt før du deaktiverer produsentens startskjerm (launcher), innstillinger eller andre apper. Ellers kan du bli låst ute.
:::

- **Godkjenn adb-nøkkelen til datamaskinen**, helst med adb over nettverket.
- **Sørg for at du fortsatt kan navigere.** Hvis panelet ikke har knapper, bruker du navigasjonshandlingene Tilbake og Nylige apper i panelappen.
- **Ta en sikkerhetskopi før du endrer fastvaren.** Når du har fått root-tilgang på en Tuya TPA10 eller Electron WF1589T, [tar du en sikkerhetskopi av fastvaren](/nb/hardware/guides/firmware-backup-and-restore/). Har du en NSPanel Pro, Smatek S9E eller Shelly, leser du i stedet [merknadene for hvert panel](/nb/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
- **Vit hvordan du kommer tilbake.** Hvis panelet låser seg, følger du veiledningen [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/).
- **Vær ved panelet hvis det har PIN-kode.** Noen fremgangsmåter krever `adb disable-verity`, som starter panelet på nytt. Appene på panelet kan ikke starte før noen taster inn PIN-koden.
- **Sjekk [oppdateringer fra produsenten](/nb/hardware/firmware/#firmware-updates-and-capabilities) før du installerer dem eller [setter dem på pause](/nb/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** De kan tilbakestille endringer i tilgangen, men også rette sikkerhetsfeil.

<a id="routes-by-panel"></a>

## Fremgangsmåte for hvert panel

- **[Sonoff NSPanel Pro](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access)**: adb krever ikke passord. `userdebug`-versjonen tillater `adb root`. Tilgangen til utviklermodus varierer med fastvaren fra eWeLink.
- **[Tuya TPA10](/nb/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: adb er passordbeskyttet. På den testede versjonen `2.6.8-beta.33` bruker du panelets egen diagnostikkapp via USB. Root (`su`) er allerede tilgjengelig. Eiere melder at `su` mangler på `2.9.604`, `3.0.605` og `3.6.023`.
- **[Electron WF1589T](/nb/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**: `userdebug`-versjonen tillater `adb root`. Appen styrer LED-lyset uten root.
- **[Electron WF2489T (ZHICAI SMT1019)](/nb/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**: Produksjonsversjonen som selges i butikk, har ikke root. Leverandørens `userdebug`-versjon har det.
- **[SMT156](/nb/hardware/panels/electron/smt156/)**: Den rapporterte installasjonen har ingen `su` som apper kan bruke. `adb root` via USB, produsentens tekniske modus og permanent opplåsing er ikke testet.
- **[Smatek S9E](/nb/hardware/panels/smatek/s9e/)**: Noen enheter leveres med utviklermodus låst opp. Det er rapportert at apper kan bruke `su` på fastvare 1.1.0, men tilgangen varierer med enhet og fastvare.
- **[Shelly Wall Display X2i](/nb/hardware/panels/shelly/wall-display-x2i/)**: På den testede fabrikkfastvaren 2.5.4 kan du låse opp USB-feilsøking i Innstillinger-appen. Det finnes ingen root-tilgang. Du trenger ikke root for å slå skjermen helt av eller styre releene.
- **[Andre Shelly Wall Display-modeller](/nb/hardware/panels/shelly/)**: Ikke testet. Hvis du får koblet til med adb, kan `adb root` fungere på den eldre fastvaren, som er laget for en `userdebug`-grunnversjon.

<a id="what-root-is-for"></a>

## Hva root brukes til

Dashbordet, standardsensorene, lysstyrken og navigasjonsfunksjonene som støttes, fungerer uten root. Avhengig av panelet kan root gi tilgang til følgende:

- **LED-lys, bakgrunnsbelysning på knapper og klimasensorer** der Android hindrer vanlige apper i å få tilgang til dem.
- **Slå bakgrunnsbelysningen helt av.** Uten root kan enkelte paneler bare dimmes til null lysstyrke.
- **Starte panelet på nytt fra appen og endre CPU-regulatoren.** Ingen av delene fungerer uten root.
- **Lås Android til dashbordet**, en innstilling under Konfigurer.
- **Releer og GPIO-linjer** der panelet bare gir tilgang med root.

Uten root kan noen av disse kontrollene fortsatt vises uten å fungere.

<a id="potential-routes-on-other-firmware"></a>

## Mulige fremgangsmåter med annen fastvare

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) er en feil i Linux-kjernen som foreløpig bare er aktuell for videre undersøkelser. Panel Assistant bruker den ikke.

Kjerneversjonen alene viser ikke om fremgangsmåten fungerer med fastvaren din. [Undersøkelsene av Meta Portal](/nb/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) gir en oversikt over rapporterte versjoner og begrensninger. Det er ikke påvist at feilen kan utnyttes på Shelly-paneler eller på fastvareversjoner med rettelser fra produsenten.
