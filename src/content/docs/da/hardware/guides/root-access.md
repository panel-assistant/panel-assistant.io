---
title: Sådan får du adgang til adb og root
description: Sådan får du adgang til adb og root på hvert af de dokumenterede vægpaneler, og hvad panelappen bruger root til.
sidebar:
  label: Adgang til adb og root
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Du kan installere og køre panelappen uden root. Med root får du fuld kontrol over Android, hvilket almindelige apps ikke har. Hvis du vil bruge [ekstrafunktioner, der kræver root](#what-root-is-for), skal du gennemgå tjeklisten nedenfor og derefter følge vejledningen på [siden for dit panel](#routes-by-panel).

<a id="before-you-change-anything"></a>

## Før du ændrer noget

:::caution
Sørg for, at adb fungerer stabilt, før du deaktiverer producentens startskærm (launcher), indstillinger eller andre apps. Ellers risikerer du at miste adgangen til panelet.
:::

- **Godkend din computers adb-nøgle**, helst med adb via netværket.
- **Sørg for, at du stadig kan navigere.** Hvis panelet ikke har knapper, skal du bruge panelappens navigationshandlinger Tilbage og Seneste apps.
- **Tag en sikkerhedskopi, før du ændrer firmwaren.** Når du har fået root-adgang på et Tuya TPA10 eller Electron WF1589T, skal du [sikkerhedskopiere firmwaren](/da/hardware/guides/firmware-backup-and-restore/). Har du et NSPanel Pro, Smatek S9E eller Shelly, skal du i stedet læse [bemærkningerne for hvert panel](/da/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
- **Sæt dig ind i, hvordan du får adgangen tilbage.** Hvis panelet går i stå, skal du følge vejledningen [Red et panel, der er gået i stå](/da/hardware/guides/rescue-a-stuck-panel/).
- **Vær ved panelet, hvis det har en pinkode.** Nogle metoder kræver `adb disable-verity`, som genstarter panelet. Panelets apps kan ikke starte, før nogen indtaster pinkoden.
- **Tjek [opdateringer fra producenten](/da/hardware/firmware/#firmware-updates-and-capabilities), før du installerer dem eller [sætter dem på pause](/da/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** De kan annullere ændringer i adgangen, men også rette sikkerhedsfejl.

<a id="routes-by-panel"></a>

## Metoder for hvert panel

- **[Sonoff NSPanel Pro](/da/hardware/panels/sonoff/#gaining-adb-and-root-access)**: Ingen adgangskode til adb. `userdebug`-versionen tillader `adb root`. Adgangen til udviklertilstand afhænger af eWeLink-firmwaren.
- **[Tuya TPA10](/da/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: adb er beskyttet med en adgangskode. På den testede version `2.6.8-beta.33` skal du bruge panelets egen diagnoseapp via USB. Root (`su`) findes allerede. Ejere rapporterer, at `su` mangler i `2.9.604` og `3.0.605`.
- **[Electron WF1589T](/da/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**: `userdebug`-versionen tillader `adb root`. Appen styrer LED'en uden root.
- **[Electron WF2489T (ZHICAI SMT1019)](/da/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**: Produktionsversionen til detailsalg har ikke root. Leverandørens `userdebug`-version har root.
- **[SMT156](/da/hardware/panels/electron/smt156/)**: Den rapporterede installation har ingen `su`, som apps kan bruge. `adb root` via USB, producentens teknikertilstand og permanent oplåsning er ikke testet.
- **[Smatek S9E](/da/hardware/panels/smatek/s9e/)**: Nogle enheder leveres med udviklertilstand låst op. Der er rapporter om, at apps kan bruge `su` på firmware 1.1.0, men adgangen varierer efter enhed og firmware.
- **[Shelly Wall Display X2i](/da/hardware/panels/shelly/wall-display-x2i/)**: På den testede fabriksfirmware 2.5.4 kan du låse op for USB-fejlfinding i appen Indstillinger. Der er ingen root-adgang. Du kan slukke skærmen helt og bruge relæerne uden root.
- **[Andre Shelly Wall Displays](/da/hardware/panels/shelly/)**: Ikke testet. Hvis du kan oprette forbindelse med adb, virker `adb root` muligvis på den ældre firmware, som er beregnet til en basisversion af typen `userdebug`.

<a id="what-root-is-for"></a>

## Hvad bruges root til?

Dashboardet, standardsensorerne, lysstyrken og de understøttede navigationsfunktioner fungerer uden root. Afhængigt af panelet kan root give adgang til følgende:

- **LED, knapbelysning og klimasensorer**, når Android forhindrer almindelige apps i at få adgang til dem.
- **Mulighed for at slukke baggrundsbelysningen helt.** Uden root kan nogle paneler kun dæmpe lysstyrken til nul.
- **Genstart af panelet fra appen og skift af CPU-regulator.** Ingen af delene fungerer uden root.
- **Lås Android til dashboardet**, en indstilling under Konfigurer.
- **Relæer og GPIO-linjer**, når panelet kun giver adgang til dem med root.

Uden root kan nogle af disse betjeningselementer stadig være synlige uden at virke.

<a id="potential-routes-on-other-firmware"></a>

## Mulige metoder på anden firmware

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) er en fejl i Linux-kernen, som foreløbig kun er en mulighed, der skal undersøges nærmere. Panel Assistant bruger den ikke.

Kerneversionen alene viser ikke, om metoden virker på din firmware. [Undersøgelsen af Meta Portal](/da/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) beskriver de rapporterede versioner og begrænsninger. Det er ikke påvist, at fejlen kan udnyttes på Shelly-paneler eller på firmwareversioner med rettelser fra producenten.
