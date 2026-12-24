---
title: Klargør panelet
description: Hvad panelet skal kunne, før Panel Assistant kan installeres, og hvordan systemets WebView påvirker visningen af det første betjeningspanel.
---

Én ting skal være på plads, før du kan tilføje panelet. En anden afgør, om det første betjeningspanel vises korrekt. Fremgangsmåden afhænger af model og firmware.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Slå udviklerindstillinger og fejlretning til

Installationsprogrammet kommunikerer med panelet via fejlretningsgrænsefladen i Android, som producenten kan have deaktiveret eller begrænset. Det skal slås til på selve panelet i dets egne indstillinger. Du skal ikke installere noget på computeren. På de fleste paneler åbner du **Indstillinger** og derefter **Om** og trykker syv gange på **Buildnummer**, indtil panelet siger, at du er udvikler. Derefter vises **Udviklerindstillinger** i Indstillinger. Nogle producenter skjuler eller omdøber indstillingen. [Hardwaresiderne](/da/hardware/) beskriver de kendte trin og markerer de fremgangsmåder, der ikke er bekræftet. Slå **USB-fejlretning** til i udviklerindstillingerne, hvis du bruger [USB](/da/install/install-over-usb/), eller **ADB via netværk på TCP-port 5555**, hvis du bruger netværket. Ikke alle paneler har en indstilling til ADB via netværk. Hardwaresiden for din model fortæller, om indstillingen findes. Hvis den mangler, kan du installere via USB, når USB-fejlretning er tilgængelig. Hvis adgang via USB også er ubekræftet, skal du bede leverandøren om instruktioner til din model og firmware, før du vælger en installationsmetode. Root-adgang er et separat spørgsmål, og Panel Assistant behøver den ikke til installationen. Funktionen Trådløs fejlretning i Android bruger parring. Det er en anden forbindelsesmetode, som installationsprogrammet ikke understøtter.

Hvis panelet beder om tilladelse til forbindelsen, skal en person godkende anmodningen på panelets egen skærm. Den kan ikke godkendes på afstand. Sæt flueben ved **Tillad altid fra denne computer**, og tryk derefter på **Tillad**. Så kan Home Assistant installere og opdatere appen på panelet.

Panelet husker godkendelsen, indtil du tilbagekalder den, også hvis du fjerner appen. Nyere Android-versioner kan også fjerne godkendelsen efter syv dage uden brug. På de fleste paneler kan du tilbagekalde den ved at åbne **Udviklerindstillinger** og vælge **Tilbagekald godkendelser til USB-fejlretning**. Det tilbagekalder godkendelsen for alle computere, som panelet har godkendt. Hvis Home Assistant får brug for godkendelsen igen, spørger det dig.

Panelet behøver ingen fast adresse. Panel Assistant finder panelet igen, hvis adressen ændres.

## 2. Systemets WebView er opdateret

Panelet viser betjeningspanelet med systemets WebView, også kaldet panelets browsermotor. En gammel WebView kan få betjeningspanelet til at være tomt eller kun delvist vist.

Installationsprogrammerne til både netværk og USB kan anmode om en verificeret, kompatibel opdatering af browsermotoren på understøttede paneler. Hvis opdateringen ikke kan fuldføres, kan du stadig konfigurere og parre panelet. Et uafsluttet forsøg kan fortsættes fra panelets opdateringsreparation under Reparationer i Home Assistant. Vælg **Prøv igen**. Integrationen kontrollerer, hvilke trin allerede er udført, før den anmoder om et nyt forsøg. Mislykkede opdateringer forsøges ikke igen efter en tidsplan.

Opsætningsguiden advarer, hvis den indbyggede browsermotor er for gammel. Du kan gøre opsætningen og parringen færdig, selv om betjeningspanelet muligvis stadig ikke vises. Hvis panelet ikke kan installere opdateringen, skal du følge [Opdatér systemets WebView](/da/hardware/guides/update-the-webview/).

## Før du laver ændringer, der ikke kan fortrydes

Panel Assistant flasher eller rooter ikke panelet selv. På nogle paneler kan du selv få root-adgang eller flashe firmwaren. Nogle af de ændringer kan rulles tilbage, andre kan ikke. Hvis du vælger den vej, skal du først læse [Sikkerhedskopiering og gendannelse af firmware](/da/hardware/guides/firmware-backup-and-restore/) og se [Opdateringer og gendannelse](/da/manage/updates-and-recovery/) for at finde ud af, hvad du kan sikkerhedskopiere.
