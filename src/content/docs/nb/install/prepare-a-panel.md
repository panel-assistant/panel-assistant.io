---
title: Klargjør panelet
description: Dette trenger panelet før Panel Assistant kan installeres, og slik oppdaterer du WebView for at det første dashbordet skal vises riktig.
---

Før du legger til panelet, må du klargjøre det for installasjon. En egen sjekk avgjør om det første dashbordet vises riktig. Fremgangsmåten avhenger av modell og fastvare.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Slå på utvikleralternativer og feilsøking

Installasjonsprogrammet snakker med panelet gjennom Androids grensesnitt for feilsøking. Produsenten kan ha slått det av eller begrenset tilgangen. Du slår på feilsøking i Innstillinger på selve panelet. Du trenger ikke installere noe på datamaskinen. På de fleste paneler åpner du **Innstillinger** (Settings), deretter **Om** (About), og trykker sju ganger på **Byggnummer** (Build number) til panelet sier at du er utvikler. Da vises **Utvikleralternativer** (Developer options) i Innstillinger. Noen produsenter skjuler dette valget eller gir det et annet navn. [Maskinvaresidene](/nb/hardware/) beskriver kjente fremgangsmåter og merker dem som er ubekreftet. Under utvikleralternativene aktiverer du **USB-feilsøking** (USB debugging) ved [installasjon via USB](/nb/install/install-over-usb/) eller **ADB over nettverket på TCP-port 5555** ved installasjon over nettverket. Ikke alle paneler har en bryter for ADB over nettverket. Maskinvaresiden for modellen din sier om den har det. Hvis den mangler bryteren, kan du bruke USB så snart du har USB-feilsøking. Hvis USB-tilgangen også er ubekreftet, ber du leverandøren om veiledning for modellen og fastvaren før du velger et installasjonsprogram. Root-tilgang er en egen sak. Panel Assistant kan installeres uten den. Androids trådløse feilsøking med sammenkobling er en egen tilkoblingsmetode som dette installasjonsprogrammet ikke støtter.

Hvis panelet ber om tillatelse til tilkoblingen, må noen godkjenne forespørselen på panelets egen skjerm. Det kan ikke godkjennes eksternt. Merk av for **Tillat alltid fra denne datamaskinen**, og trykk deretter på **Tillat**. Da kan Home Assistant installere og oppdatere appen på panelet.

Panelet husker godkjenningen til du trekker den tilbake, selv om du fjerner appen. Nyere Android-versjoner kan også fjerne godkjenningen hvis den ikke brukes på sju dager. På de fleste paneler kan du trekke den tilbake ved å åpne **Utvikleralternativer** og velge **Tilbakekall godkjenninger for USB-feilsøking**. Dette trekker tilbake godkjenningen for alle datamaskiner som panelet har godkjent. Hvis Home Assistant trenger godkjenningen igjen, ber det deg om den.

Panelet trenger ingen fast adresse. Panel Assistant finner panelet igjen hvis adressen endres.

## 2. Oppdater systemets WebView

Panelet bruker systemets WebView, også kalt nettlesermotoren, til å vise dashbordet. En gammel WebView-versjon kan gi et tomt dashbord eller skjule deler av det.

Både installasjonsprogrammet over nettverket og det via USB kan be om en verifisert, kompatibel oppdatering av nettlesermotoren på støttede paneler. Hvis oppdateringen ikke kan fullføres, kan du fortsatt sette opp og koble til panelet. Du kan fortsette et ufullført forsøk fra reparasjonen for paneloppdateringen i Home Assistant. Velg **Prøv på nytt** (Try again). Den sjekker hva som allerede er gjort før den ber om et nytt forsøk. Mislykkede oppdateringer prøves ikke på nytt etter en tidsplan.

Oppsettsveiviseren varsler når den innebygde nettlesermotoren er for gammel. Du kan fullføre oppsettet og koble til panelet, men det kan hende dashbordet fortsatt ikke vises. Hvis panelet ikke kan installere oppdateringen, følger du [Oppdater systemets WebView](/nb/hardware/guides/update-the-webview/).

## Før du gjør endringer som ikke kan angres

Panel Assistant endrer ikke fastvaren og skaffer ikke root-tilgang. På enkelte paneler kan du gjøre dette manuelt. Noen endringer kan angres, andre kan ikke. Hvis du vurderer det, les [Sikkerhetskopiering og gjenoppretting av fastvare](/nb/hardware/guides/firmware-backup-and-restore/) først. Se [Oppdateringer og gjenoppretting](/nb/manage/updates-and-recovery/) for hva som kan sikkerhetskopieres.
