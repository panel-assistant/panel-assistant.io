---
title: adb- en roottoegang verkrijgen
description: Hoe je op elk gedocumenteerd wandpaneel adb- en roottoegang krijgt en waarvoor de paneel-app root gebruikt.
sidebar:
  label: adb- en roottoegang
  order: 1
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

Je kunt de paneel-app zonder root installeren en gebruiken. Met root heb je de volledige controle over Android die gewone apps missen. Wil je de [extra functies die root vereisen](#what-root-is-for) gebruiken? Loop dan eerst de controles hieronder door en volg daarna de instructies op [de pagina van je paneel](#routes-by-panel).

<a id="before-you-change-anything"></a>

## Voordat je iets verandert

:::caution
Zorg dat adb betrouwbaar werkt voordat je het startscherm (de launcher), de instellingenapp of een andere app van de fabrikant uitschakelt. Anders kun je jezelf buitensluiten.
:::

- **Autoriseer de adb-sleutel van je computer**, bij voorkeur met adb via het netwerk.
- **Zorg dat je kunt blijven navigeren.** Heeft het paneel geen knoppen, gebruik dan de navigatieacties Terug en Recente apps van de paneel-app.
- **Maak een back-up voordat je de firmware wijzigt.** Zodra je een Tuya TPA10 of Electron WF1589T hebt geroot, [maak je een back-up van de firmware](/nl/hardware/guides/firmware-backup-and-restore/). Lees voor een NSPanel Pro, Smatek S9E of Shelly in plaats daarvan de [opmerkingen per paneel](/nl/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
- **Weet hoe je terug kunt.** Volg bij een vastgelopen paneel de instructies in [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/).
- **Zorg dat je bij het paneel bent als het een pincode heeft.** Sommige routes vereisen `adb disable-verity`, waardoor het paneel opnieuw opstart. De apps kunnen pas starten als iemand de pincode invoert.
- **Controleer [updates van de fabrikant](/nl/hardware/firmware/#firmware-updates-and-capabilities) voordat je ze installeert of [pauzeert](/nl/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** Ze kunnen wijzigingen in de toegang terugdraaien, maar ook beveiligingslekken verhelpen.

<a id="routes-by-panel"></a>

## Routes per paneel

- **[Sonoff NSPanel Pro](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access)**: Geen adb-wachtwoord. De `userdebug`-build staat `adb root` toe. De toegang tot de ontwikkelaarsmodus hangt af van de eWeLink-firmware.
- **[Tuya TPA10](/nl/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: adb is beveiligd met een wachtwoord. Gebruik op de geteste build `2.6.8-beta.33` de ingebouwde diagnose-app van het paneel via USB; root (`su`) is al aanwezig. Eigenaren melden dat `su` ontbreekt op `2.9.604`, `3.0.605` en `3.6.023`.
- **[Electron WF1589T](/nl/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**: De `userdebug`-build staat `adb root` toe. De app bedient de led zonder root.
- **[Electron WF2489T (ZHICAI SMT1019)](/nl/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**: De productiebuild uit de winkel heeft geen root. De `userdebug`-build van de leverancier wel.
- **[SMT156](/nl/hardware/panels/electron/smt156/)**: De gemelde installatie heeft geen `su` die apps kunnen gebruiken. `adb root` via USB, de engineeringmodus van de fabrikant en blijvende ontgrendeling zijn niet getest.
- **[Smatek S9E](/nl/hardware/panels/smatek/s9e/)**: Sommige exemplaren worden met ontgrendelde ontwikkelaarsmodus geleverd. `su` op appniveau is gemeld op firmware 1.1.0, maar de toegang verschilt per exemplaar en firmwareversie.
- **[Shelly Wall Display X2i](/nl/hardware/panels/shelly/wall-display-x2i/)**: Op de geteste fabrieksfirmware 2.5.4 kun je USB-foutopsporing ontgrendelen via de app Instellingen. Er is geen root. Voor het volledig uitschakelen van het scherm en het bedienen van de relais is geen root nodig.
- **[Andere Shelly Wall Displays](/nl/hardware/panels/shelly/)**: Niet getest. Als je verbinding kunt maken met adb, werkt `adb root` mogelijk op de oudere firmware, die is gericht op een `userdebug`-basisbuild.

<a id="what-root-is-for"></a>

## Waarvoor root dient

Het dashboard, de standaardsensoren, de helderheidsregeling en de ondersteunde navigatie werken zonder root. Afhankelijk van het paneel kan root de volgende extra mogelijkheden bieden:

- **Led, knopverlichting en klimaatsensoren**, als Android die afschermt voor gewone apps.
- **De achtergrondverlichting volledig uitschakelen.** Zonder root kunnen sommige panelen de helderheid alleen op nul zetten.
- **Het paneel vanuit de app opnieuw opstarten en de CPU-governor wijzigen.** Geen van beide werkt zonder root.
- **Android vergrendelen op het dashboard**, een instelling onder Configureren.
- **Relais en GPIO-lijnen**, als het paneel die alleen met root toegankelijk maakt.

Zonder root blijven sommige van deze bedieningselementen mogelijk zichtbaar, maar werken ze niet.

<a id="potential-routes-on-other-firmware"></a>

## Mogelijke routes op andere firmware

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) is een kwetsbaarheid in de Linux-kernel en komt alleen in aanmerking voor onderzoek. Panel Assistant gebruikt deze kwetsbaarheid niet.

De kernelversie alleen toont niet aan dat deze route op je firmware werkt. Het [onderzoek naar Meta Portal](/nl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) vermeldt de gemelde builds en beperkingen. Het is niet aangetoond dat de kwetsbaarheid bruikbaar is op Shelly-panelen of op gepatchte builds van fabrikanten.
