---
title: Firmware
description: Bekijk geïndexeerde firmwarebuilds van Sonoff, Shelly en Meta Portal per model en versie, met vastgelegde beschikbaarheid en archieflinks.
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
sidebar:
  label: Overzicht
  order: 0
---

Fabrikanten van wandpanelen publiceren bijna niets over hun firmware. Download-URL’s staan nergens vermeld, wijzigen zonder aankondiging en verdwijnen zodra een nieuwere versie uitkomt. Ook ontbreken releasenotities vaak. De firmware-index legt vast wat er gevonden is. Zo kun je een bekende build nog vinden, verifiëren en, als er een archiefkopie bestaat, terughalen nadat de fabrikant die heeft verwijderd.

## Wat de index vastlegt

Per firmwarebestand registreert de index het model, de versie, de download-URL en de bestandsgrootte, met beschikbaarheidscontroles en Wayback-opnamen waar die zijn vastgelegd. [Bekijk alle geïndexeerde builds per model en versie](/nl/hardware/firmware/builds/). De [bronbestanden](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) combineren catalogusgegevens van Sonoff en Shelly met handmatig gecontroleerde pakketmetadata van Meta Portal. De dagelijkse URL-monitor levert de beschikbaarheidsgeschiedenis voor Sonoff en Shelly.

:::note
De index bevat alleen builds die zijn gevonden. Een ontbrekende vermelding zegt niet of de fabrikant die build heeft uitgebracht.
:::

## Firmware per fabrikant

- [Sonoff NSPanel Pro](/nl/hardware/firmware/nspanel-pro/) beschrijft het URL-schema van het CoolKit-CDN, hoe je een URL verifieert, het updatepad en de flashprocedure die op de hardware is geverifieerd. De [builds voor 86P en 120P](/nl/hardware/firmware/builds/) staan apart in de index.
- Voor de Shelly Wall Display staan de OTA-kanalen, update-eindpunten en het bestandsformaat op de [pagina over de Shelly Wall Display-reeks](/nl/hardware/panels/shelly/#ota-mechanisme-van-de-firmware). De [buildindex](/nl/hardware/firmware/builds/) koppelt gedeelde OTA-kanalen aan elk gedocumenteerd model.
- [Meta Portal](/nl/hardware/panels/meta/): de [buildindex](/nl/hardware/firmware/builds/) bevat handmatig gecontroleerde pakketmetadata en links naar gearchiveerde downloads van de fabrikant.
- De twee geanalyseerde originele firmware-images van de Smatek S9E en hun verschillen staan op de [Smatek S9E-pagina](/nl/hardware/panels/smatek/s9e/#firmwareversies).

Lees [Firmware back-uppen en herstellen](/nl/hardware/guides/firmware-backup-and-restore/) voordat je de firmware op een paneel wijzigt.

<span id="firmware-updates-and-capabilities"></span>

## Firmware-updates en functies

Bij het beoordelen van nieuwe paneelreeksen en firmwareversies van fabrikanten houdt Panel Assistant rekening met beveiligingspatches en toegangsmogelijkheden die voor de eigenaar nuttig zijn, waaronder mogelijke [toegangsroutes via CVE-2026-43499](/nl/hardware/guides/root-access/#mogelijke-routes-op-andere-firmware). Een download in de index bewijst niet dat de build is beoordeeld.

Als is vastgesteld dat een update een toegangsmogelijkheid sluit die nuttige Panel Assistant-functies mogelijk maakt, moeten de aanwijzingen voor het model de exacte werkende en getroffen builds noemen, welke functie verloren gaat, wat de gevolgen voor de beveiliging zijn van het behoud van de oudere build en welke herstelmogelijkheid er is. Uitstel van die specifieke update kan dan worden aangeraden als het nut van de functie in die opstelling opweegt tegen het beveiligingsnadeel. Deze afweging geeft geen algemeen advies om kwetsbare firmware te behouden of een paneel te downgraden.

Vergelijk voor je beslissing je exacte model en build met die aanwijzingen. Een fix in upstream Linux bewijst niet dat de fabrikant die heeft uitgebracht. Een ongewijzigde kernelversie bewijst evenmin dat de fix ontbreekt. Zolang geverifieerd bewijs voor de specifieke build ontbreekt, zijn zowel het behoud van de functie als de kwetsbaarheidsstatus onbekend.
