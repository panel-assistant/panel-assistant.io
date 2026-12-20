---
title: Oppdateringer og gjenoppretting
description: Slik holder du appen på panelet oppdatert, og dette kan du gjenopprette hvis noe går galt.
---

## Oppdater et panel

**Fra Home Assistant.** Hvert panel har en oppdateringsentitet. Når en nyere versjon blir publisert, tilbys den i entiteten. Du starter installasjonen med ett trykk. Panel Assistant installerer oppdateringen og bekrefter at panelet fungerer som det skal igjen. Bruk denne fremgangsmåten. I [versjonsnotatene](/nb/release-notes/) kan du se hva som er endret i hver versjon.

En oppdatering starter når Panel Assistant eller du selv uttrykkelig ber om den. Panelappen installerer ikke planlagte oppdateringer. Oppdater panelappen via Home Assistant. Fanen **Install** på panelet har ikke lenger en egen versjonsvelger for appen.

En oppdatering av panelappen som startes fra Home Assistant, kan også installere en verifisert, kompatibel system-WebView på støttede paneler. Hvis trinnet for nettlesermotoren ikke blir fullført, velger du **Try again** i reparasjonen for oppdateringen. Handlingen sjekker hva som allerede er gjort før den ber om et nytt forsøk. Det er ingen planlagte nye forsøk. Andre paneler trenger fortsatt Play Butikk, fastvare fra produsenten eller den manuelle fremgangsmåten i veiledningen for å [oppdatere systemets WebView](/nb/hardware/guides/update-the-webview/).

Fra versjon 1.0.5 lar panelappen nettverks-ADB på et støttet rootet panel være slik fastvaren har satt det opp. Eieren kan slå på **Keep ADB off** i panelets egne innstillinger for å holde det av. Panel Assistant administrerer panelet via appens autentiserte tilkobling i begge tilfeller. Appoppdateringer og støttet vedlikehold bruker denne tilkoblingen og panelets installasjonsprogram med utvidede rettigheter. Den lokale gjenopprettingstjenesten kan åpne nettverks-ADB igjen hvis appens tilkobling ikke lenger fornyes, eller hvis gjenoppretting krever det.

### Paneler som trenger ADB

Når du installerer en oppdatering fra Home Assistant, bruker Panel Assistant ADB automatisk på paneler som ikke kan installere oppdateringen selv. Hvis panelet godtar tilkoblingen uten at noen må trykke på skjermen, dekker det opprinnelige samtykket ditt til installasjon av Panel Assistant også opprettelse og lagring av en ADB-nøkkel for fremtidige oppdateringer. Hvis panelet krever godkjenning på skjermen, viser Home Assistant en reparasjon som navngir panelet og starter godkjenningen. Følg reparasjonen for å godkjenne forespørselen på det panelet.

<a id="a-panel-that-cannot-be-updated"></a>

### Et panel som ikke kan oppdateres

Noen paneler kan bare oppdateres via ADB fordi de ikke kan installere en app selv. På slike paneler er ADB den eneste måten å oppdatere på. Hvis ADB slutter å virke, fortsetter panelet å fungere som vanlig med den versjonen det har. Home Assistant viser da en reparasjon som navngir panelet.

Årsaken er som regel en endring på panelet, ikke i Home Assistant. En fastvareoppdatering fra produsenten, en tilbakestilling til fabrikkinnstillingene eller et valg som gjenoppretter programvaren panelet ble levert med, kan slå av utvikleralternativene i Android igjen. Da blir ADB også slått av. Det kommer ikke noe varsel når dette skjer, fordi panelet selv ikke registrerer noen feil.

På de fleste paneler kan du få oppdateringene til å virke igjen ved å slå på utvikleralternativer og USB-feilsøking. Bruk de samme trinnene som da du klargjorde panelet første gang. Se [Klargjør panelet](/nb/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Hvordan du finner innstillingene, varierer fra panel til panel. Noen produsenter gjør dem først synlige etter en serie trykk på en skjerm med informasjon om enheten.

Hvis reparasjonen fortsatt vises, eller hvis panelet slår av nettverksfeilsøking av seg selv, kobler du panelet til datamaskinen med en USB-kabel. Dette kan for eksempel skje på en Meta Portal etter en omstart eller på en Shelly Wall Display etter en tilbakestilling. Start USB-installasjonsprogrammet fra Home Assistant som beskrevet i [Installer via USB](/nb/install/install-over-usb/#it-starts-inside-home-assistant). Du trenger ikke å fjerne noe først. Hvis appen allerede er på panelet, installerer programmet ingenting. Hvis panelet spør, merker du av for **Always allow from this computer** og trykker på **Allow**. Installasjonsprogrammet slår deretter på nettverksfeilsøking igjen og gir beskjed om at Panel Assistant kan nå panelet igjen. Home Assistant tilbyr da en oppdatering for panelet. Oppdateringen beholder panelets innstillinger og historikk.

Hvis Home Assistant også viser **Allow updates on …** for panelet, kan Home Assistant nå panelet, men panelet har ennå ikke godkjent denne Home Assistant-instansen. Åpne reparasjonen, eller gå til **Innstillinger**, **Enheter og tjenester**, **Panel Assistant**, velg **Konfigurer** for panelet og velg **Allow updates**. Trykk deretter på **Allow** på panelet når du blir bedt om det.

## Hva en oppdatering beskytter

Panel Assistant kontrollerer panelet før den endrer noe. Før Panel Assistant oppdaterer panelappen fra Home Assistant, kontrollerer den at sikkerhetskopien av panelinnstillingene er gyldig. Panel Assistant 1.0.3 beholder opptil fem sikkerhetskopier per panel. Panel Assistant 1.1 beholder sikkerhetskopier etter alder og beholder i tillegg opptil fem av de nyeste øyeblikksbildene fra før oppdateringer per panel.

Ta en egen sikkerhetskopi før en endring du er usikker på. Åpne **Installer** (**Install**) i panelets nettgrensesnitt og velg **Last ned sikkerhetskopi** (**Download backup**) under **Sikkerhetskopi og gjenoppretting** (**Backup & restore**). Ta vare på filen du laster ned. Med en passfrase opprettes en kryptert `.hpb`-fil. Hvis du uttrykkelig velger en ukryptert sikkerhetskopi, får du en `.zip`-fil.

I Panel Assistant 1.1 slås **REST API** på for panelet hvis en gjenoppretting ikke fullføres. Da kan du fortsatt nå panelet over nettverket mens du sjekker resultatet og prøver på nytt. Dette gjelder hvis gjenopprettingen mislykkes eller bare deler av sikkerhetskopien gjenopprettes. Hvis gjenopprettingen avbrytes, slår panelappen på innstillingen neste gang den starter. Du kan slå den av igjen på innstillingssiden til panelet under **Konfigurer** → **System** → **REST API**. En fullført gjenoppretting beholder den gjeldende REST API-innstillingen. Hvis panelet ikke kan lagre endringen, står det i resultatet av gjenopprettingen, og panelappen prøver på nytt neste gang den starter.

## Gjenoppretting

Hvis et dashbord ikke lastes inn etter en oppdatering, skyldes det som regel systemets WebView eller selve dashbordet. Panelet har sin egen fremgangsmåte for [oppstart og gjenoppretting](/nb/manage/built-in-renderer/#startup-and-recovery) i en slik situasjon. Se [Feilsøking](/nb/manage/troubleshooting/) for vanlige årsaker.

Hvis et veggpanel uten knapper har stoppet på en svart skjerm, i en startapp som har låst seg eller i en oppstartssløyfe, begynn med [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/). Der finner du sikkerhetssjekker, gjenoppretting uten sletting av data og produsentens gjenopprettingsmetode for hvert panel.

Gjenoppretting av systemet under appen er en annen sak. Panel Assistant endrer aldri fastvaren på panelet. På noen rootede paneler kan du sikkerhetskopiere og gjenopprette fastvarepartisjonene manuelt. Se [Sikkerhetskopiering og gjenoppretting av fastvare](/nb/hardware/guides/firmware-backup-and-restore/).

:::danger
Gjenoppretting av fastvare er eksperimentell og har ikke blitt testet på en enhet som er blitt ubrukelig. Arbeid med panelets partisjoner kan gjøre det ubrukelig. Les hele veiledningen før du begynner.
:::
