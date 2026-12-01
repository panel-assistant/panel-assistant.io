---
title: Echo Show 5 Gen 2 (LineageOS)
description: Bewijsnotities voor het communityprofiel voor de Amazon Echo Show 5 Gen 2 van één bijdrager, opnieuw geflasht met LineageOS 18.1.
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

:::caution
Dit communityprofiel is alleen via import beschikbaar. Het is gebaseerd op het diagnoserapport dat één bijdrager op GitHub plaatste bij issue [#28](https://github.com/panel-assistant/android/issues/28). Het beschrijft het apparaat waarop die gebruiker LineageOS 18.1 heeft geflasht. Dat is niet het apparaat zoals het wordt verkocht. Onder het meegeleverde Fire OS kan ha-paneld niet draaien. Het project levert dit profiel niet mee, selecteert het niet automatisch en valideert het niet.
:::

Het apparaat uit het rapport is een slim scherm van 5,5 inch uit 2021. De firmware die op het apparaat is geflasht, meldt de apparaatcodenaam `cronos` en het model `Amzn Echo Show 5 (2nd Generation)`. Het communityprofiel vereist dat beide waargenomen waarden binnen dezelfde matchgroep overeenkomen. Het profiel mag pas worden verruimd als een ander diagnoserapport een daadwerkelijke firmwarevariant aantoont.

|                       |                                                                                   |
| --------------------- | --------------------------------------------------------------------------------- |
| Profielvingerafdruk   | apparaat `cronos` plus model `Amzn Echo Show 5 (2nd Generation)`                  |
| SoC                   | MediaTek MT8163, vier kernen                                                      |
| Android               | LineageOS 18.1 / Android 11 (API 30), userdebug                                   |
| ABI                   | armeabi-v7a (32-bits userspace)                                                   |
| Scherm                | 960×480 bij 195 dpi, 5,5 inch                                                     |
| RAM / opslag          | 1 GB / 8 GB                                                                       |
| Root                  | voor apps toegankelijke `su` in Android-stijl op de enige gemelde LineageOS-build |
| Sensoren              | omgevingslicht gemeld; geen Android-nabijheidssensor gemeld                       |
| LED / relais / Zigbee | geen gemeld                                                                       |
| Systeem-WebView       | LineageOS WebView 146 gemeld                                                      |

## Reikwijdte van het profiel

Het profiel [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) selecteert alleen bestaande, gecompileerde Android-mechanismen: het scherm uitschakelen via de reguliere helderheidsregeling, omgevingslicht meten via Android en de gemelde vorm van `su` in Android-stijl. Het declareert geen gedrag voor RGB-LED's, relais, radio's, hardwareknoppen, CPU-governors of schermdichtheid.

De rootdeclaratie legt bevindingen uit één firmware-image vast en verleent geen bevoegdheden. Na activering en herstart moet de actieve driver controleren of de toegangsroute op dat moment beschikbaar is. Een ontbrekende of geblokkeerde route blijft onbeschikbaar. Dat is geen bewijs dat een ander geflasht firmware-image compatibel is.

## Beperkingen

- Ontgrendelen, opnieuw flashen, herstel en het onderhouden van de LineageOS-image van de community vallen buiten het ha-paneld-project. Hier worden geen installatie-instructies of herstelimages aangeboden.
- Het profiel beschrijft niet de eerste generatie Echo Show 5 of enige generatie van de Echo Show 8.
- Het gemelde knooppunt `/sys/class/leds/lcd-backlight` is geen bewijs van een ondersteunde schrijfmethode voor de hardwarematige achtergrondverlichting. De schermbesturing blijft via de gewone Android-route voor helderheid verlopen.
- De gemelde minimale helderheid van 10 komt overeen met de algemene ondergrens van ha-paneld die volledig verduisteren voorkomt en toont geen hardwarelimiet aan.

Gebruik de [procedure voor de communitycatalogus](/nl/reference/profiles/community/) om de YAML te importeren en te valideren. Bekijk een nieuw diagnoserapport dat op het paneel is gemaakt en bevestig na de herstart dat elke verwachte functie werkt. Doe dit voordat je bij gebruik zonder toezicht op het paneel vertrouwt.
