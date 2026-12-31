---
title: Klargjør panelet
description: Slå på feilsøking før du legger til et panel, og sjekk at WebView kan vise dashbordet ditt.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Sjekk [maskinvaresiden](/nb/hardware/) for panelet ditt først. Fremgangsmåten avhenger av modell og fastvare.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Utvikleralternativer og feilsøking er slått på

1. På de fleste paneler åpner du **Innstillinger**, deretter **Om**. Trykk sju ganger på **Byggnummer** til panelet sier at du er utvikler.
2. Åpne **Utvikleralternativer** i Innstillinger.
3. Hvis du skal installere med kabel ([via USB](/nb/install/install-over-usb/)), slår du på **USB-feilsøking**. Hvis du skal installere over nettverket, slår du på **ADB over nettverket på TCP-port 5555**.
4. Hvis panelets egen skjerm ber deg godkjenne tilkoblingen, merker du av for **Tillat alltid fra denne datamaskinen** og trykker deretter på **Tillat**. Da kan Home Assistant installere og oppdatere appen på panelet.

Noen produsenter skjuler disse innstillingene eller gir dem andre navn. Med enkelte fastvareversjoner på Sonoff NSPanel Pro må du først bruke [eWeLink-appen på telefonen eller en datamaskin med adb](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access).

Maskinvaresiden for modellen din sier om den har en bryter for ADB over nettverket. Hvis du ikke får tilgang over nettverket, bruker du USB. Hvis det står på siden at USB-tilgangen også er ubekreftet, ber du leverandøren om veiledning før du installerer.

På Sonoff NSPanel Pro 120P kan bruk av USB slette appene og innstillingene på panelet, så [prøv nettverket først](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access).

Androids trådløse feilsøking med sammenkobling er en egen tilkoblingsmetode som dette installasjonsprogrammet ikke støtter.

Du trenger verken root-tilgang eller fast adresse for å installere. Panel Assistant finner panelet igjen hvis adressen endres.

<a id="withdraw-the-approval"></a>

### Trekk tilbake godkjenningen

Panelet husker godkjenningen selv om du fjerner appen. Nyere Android-versjoner kan fjerne godkjenningen hvis den ikke brukes på sju dager. Hvis Home Assistant trenger godkjenningen igjen, blir du bedt om å godkjenne på nytt.

På de fleste paneler kan du trekke den tilbake ved å åpne **Utvikleralternativer** og velge **Tilbakekall godkjenninger for USB-feilsøking**. Dette trekker tilbake godkjenningen for alle datamaskiner.

<a id="2-the-system-webview-is-current"></a>

## 2. Systemets WebView er oppdatert

Systemets WebView viser dashbordet ditt. Med en gammel WebView-versjon kan dashbordet bli helt eller delvis tomt. Oppsettsveiviseren varsler deg hvis versjonen er for gammel.

Både ved installasjon over nettverket og via USB kan installasjonsprogrammet be om en oppdatering som er bekreftet kompatibel med panelet, hvis panelet støtter dette. Hvis oppdateringen ikke fullføres, kan du fullføre veiviseren på panelet. Home Assistant venter da til panelet kan vise dashbordet ditt. For å prøve på nytt åpner du reparasjonen for paneloppdateringen under **Innstillinger**, **System**, **Reparasjoner** i Home Assistant og velger **Prøv på nytt**.

Hvis oppdateringen ikke kan installeres, følger du [Oppdater systemets WebView](/nb/hardware/guides/update-the-webview/).

<a id="before-you-root-or-reflash-a-panel"></a>

## Før du skaffer deg root-tilgang eller installerer fastvaren på nytt på et panel

Panel Assistant skaffer ikke root-tilgang og installerer ikke fastvaren på nytt. Hvis du gjør dette manuelt, kan enkelte endringer ikke angres. Les først om [sikkerhetskopiering og gjenoppretting av fastvare](/nb/hardware/guides/firmware-backup-and-restore/) og [hva som kan sikkerhetskopieres](/nb/manage/updates-and-recovery/).
