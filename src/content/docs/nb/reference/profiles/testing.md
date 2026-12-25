---
title: Testing og feilsøking av profiler
description: Slik tester du en panelprofil på fysisk maskinvare, dokumenterer resultatene og gjenoppretter panelet hvis profilen ikke fungerer som den skal.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Test profilen trinnvis på et panel du kan se og berøre. Valideringen sjekker bare at det er trygt å lese filen, ikke at den beskriver panelet ditt riktig.

<a id="before-activation"></a>

## Før aktivering

Når du tester en profil på et eksternt panel, må du ikke starte panelet på nytt, avinstallere appen eller flashe fastvaren. Etter en omstart kan det hende at ha-paneld ikke starter på et PIN-låst panel før noen låser det opp.

1. Åpne profilinnstillingene for din versjon:
   - **Panelapp 1.0:** Åpne siden **Profil** på panelet.
   - **Panel Assistant 1.1 med panelapp 1.1:** **Alle paneler** → **Profiler**. Velg panelet under **Panelverktøy**, og åpne deretter **Gjenoppretting**.
2. Sjekk at den gjeldende profilen fungerer, og hvilken profil du kan gå tilbake til.
3. Ta vare på nøyaktige YAML-kopier av både den aktive og den nye revisjonen.
4. Sjekk at du kan åpne [panelets lokale side](/nb/home-assistant/connect-a-panel/#open-the-status-page), og at et vanlig dashbord er konfigurert.

<a id="staged-test-sequence"></a>

## Test trinn for trinn

<a id="stage-1-identity-and-matching-only"></a>

### Trinn 1: Bare identitet og samsvar

1. Begynn med metadata, krav og presise [samsvarsregler](/nb/reference/profiles/format/#match-rules). Utelat valgfri maskinvare.
2. Kontroller YAML-filen uten å aktivere den.
   - **1.0:** Importer og valider den.
   - **1.1:** Velg panelet under **Kontroller på**, og velg **Kontroller**.
3. Bekreft at panelet ditt gir treff, og at lignende paneler ikke gjør det. Dette er særlig viktig for paneler som deler en Rockchip-referansemodell. Gi eventuelle brede reservegrupper lavere grenprioritet, og test at en eksakt regel for et annet produkt får forrang.
4. Lagre profilen, og ta den deretter i bruk.
   - **1.0:** Lagre en inaktiv lokal revisjon, og aktiver den deretter.
   - **1.1:** Lagre en uavhengig profil, og tilordne den deretter til testpanelet. Hvis du lagrer endringer i en delt profil, kan alle paneler som følger den, bli oppdatert.
5. Bekreft at riktig revisjon kjører, og at de grunnleggende funksjonene fortsatt virker.
6. Test at du kan gå tilbake til den forrige profilen.
   - **1.0:** Bruk **Rull tilbake**.
   - **1.1:** Finn panelet under **Dine paneler**, og velg den tidligere profilen eller **Automatisk**.

I 1.1 er **Rull tilbake til sist fungerende profil** utilgjengelig så lenge panelet eller paneltypen har en tilordnet profil. Bruk punkt 6 i stedet.

<a id="stage-2-standard-android-capabilities"></a>

### Trinn 2: Standard Android-funksjoner

Legg til skjerm- og sensoropplysninger og vanlige Android-funksjoner. Kontroller lysstyrke, lyd, navigasjon, dashbordet, lys- og nærhetssensorer og funksjonsrapporten.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Trinn 3: Passive kandidater og funn fra skrivebeskyttede kontroller

Legg til mulige tilgangsbaner eller fastvarevarianter som støttes av passiv diagnostikk. Sammenlign det som er deklarert, med resultatene under kjøring. Et navn i fastvaren er ikke bevis nok. Panelet må gjøre grensesnittet tilgjengelig og tillate bruk av det.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Trinn 4: Én maskinvarekontroll som er synlig for brukeren, om gangen

Test én LED, én knapp, ett relé eller én skjermkontroll per revisjon. Sørg for at du kan gjenopprette panelet uten å bruke den nye kontrollen.

- **Skjerm av:** Test først at berøring eller en fysisk knapp vekker panelet. Det er ikke nok at du kan vekke det fra Home Assistant eller med nærhetssensoren.
- **Knapper og andre inndata:** Bekreft hendelsesnode, type, kode og hva som skjer når du trykker og slipper. Sjekk om eksklusiv tilgang til inndataene blokkerer en nødvendig Android-handling. Ta aldri eksklusiv kontroll over strøm- eller navigasjonsinndata ut fra hendelsesnummeret alene.
- **Reléer og maskinvare koblet til strømnettet:** Bli ved panelet, og bruk en elektrisk sikker testlast. Sjekk at du kan slå både av og på. Anta aldri at et relé finnes ut fra sysfs-noder alene.

<a id="stage-5-authority-dependent-behaviour"></a>

### Trinn 5: Oppførsel som avhenger av rettigheter

Test tilgang via root eller en hjelper først når alt ovenfor fungerer. Sjekk at du har den aktuelle tilgangen. Test deretter hva som skjer når hjelperen mangler, `su` avvises, en node er utilgjengelig eller en avlest verdi har feil format. Hver feil skal håndteres på en trygg måte.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Trinn 6: Omstart, oppgradering og gjenoppretting

1. Start ha-paneld på nytt ved å bytte til den forrige profilen og tilbake igjen. Start bare panelet på nytt hvis du står ved det og det ellers er trygt.
2. Bekreft at den valgte revisjonen kommer tilbake, at tap av rettigheter rapporteres, og at panelets lokale side fortsatt fungerer hvis en driversjekk mislykkes.
3. Bekreft at endringer i funksjonene legger til nye entiteter i Home Assistant og fjerner gamle.

<a id="what-to-record"></a>

## Hva du bør dokumentere

Diagnostikken på `http://<panel-ip>:8888/diag` viser panelets identitet, versjoner og funksjoner.

- panelprodusent og modell samt den nøyaktige produktversjonsstrengen fra Android
- profil-ID, versjon, revisjon og innholdets hashverdi
- ha-paneld-versjon
- Android-versjon og ABI
- tilgangsveien som faktisk er tilgjengelig: standard Android, hjelper, leverandørens `su` eller det deklarerte alternativet
- diagnostikkopplysninger som støtter drivervalget
- observert fysisk resultat og resultatet av gjenopprettingen
- fastvareversjoner som er testet, og viktige versjoner som ikke er testet
- eventuelle funksjoner som mangler, som du nektes tilgang til, eller som fungerer med begrensninger

Ikke publiser paneladresser, panel-ID-er, Wi-Fi-opplysninger eller MQTT-legitimasjon. Utelat Home Assistant-adresser, tokener, dashbordinnhold og private appdata.

<a id="troubleshooting"></a>

## Feilsøking

<a id="the-panel-is-dark-or-unresponsive"></a>

### Panelet er mørkt eller svarer ikke

Stopp testingen. Bruk en annen enhet til å gå tilbake til den sist fungerende profilen som beskrevet i punkt 6 i [trinn 1](#stage-1-identity-and-matching-only). Hvis du ikke får det til, eller skjermen forblir mørk, følger du veiledningen [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/) for å gjenopprette lysstyrken eller bakgrunnslyset.

Ikke behold en profil som kan gjøre skjermen mørk uten at du kan vekke den på selve panelet.

<a id="the-yaml-will-not-import"></a>

### YAML-filen kan ikke importeres

Gå til feltbanen, linjen og kolonnen som er angitt i feilmeldingen. Se etter duplikatnøkler, feil innrykk, ukjente felt, feil verdityper, drivere eller alternativer som ikke støttes, eller et nyere skjema. Sjekk feltene mot [formatreferansen](/nb/reference/profiles/format/).

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Valideringen melder at profilen krever en nyere kjerne eller en driver som mangler

Oppdater ha-paneld til en kompatibel utgivelse, eller fjern det profilen ikke trenger. Du kan ikke legge til en manglende driver ved å installere en hjelper eller gi root-tilgang.

<a id="the-profile-does-not-match"></a>

### Profilen gir ikke treff

Sammenlign [utkastets fingeravtrykk](/nb/reference/profiles/#starting-from-generic) nøyaktig med regelen, inkludert leverandørens tegnsetting og produktversjonens format. Korriger den snevre regelen fremfor å legge til et bredt alias for brikken. Hvis to medfølgende profiler står likt, bruker panelet Generic. Rett opp rekkefølgen slik at eksakte treff kommer før reservevalg.

Panelet velger aldri en lokal profil eller en fellesskapsprofil ut fra samsvarsprioritet. På et frittstående panel må du aktivere profilen selv. Et administrert panel følger den tilordnede profilen eller den delte standardprofilen som gjelder for panelet.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Profilen valideres, men en funksjon er utilgjengelig

Sjekk kortet **Funksjoner** på [statussiden](/nb/home-assistant/connect-a-panel/#open-the-status-page). Noden kan mangle i fastvaren, Androids sikkerhetssystem (SELinux) kan nekte appen tilgang, eller en privilegert tilgangsvei kan være utilgjengelig. Modellen din kan mangle maskinvaren.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Aktiveringen står som ventende, og siden mister forbindelsen

Det er normalt at forbindelsen brytes kortvarig når appen starter på nytt. Koble til igjen og sjekk om den nye profilen er aktiv, fortsatt venter eller ble rullet tilbake automatisk. I 1.1 sjekker du hvilken versjon panelet rapporterer at det kjører. En lagret tilordning alene bekrefter ikke at profilen er aktivert.

<a id="the-candidate-auto-rolled-back"></a>

### Kandidaten ble rullet tilbake automatisk

1. Behold den sist fungerende revisjonen aktiv. I 1.1 sjekker du om en tilordning eller en delt standardprofil kan overstyre eller blokkere gjenopprettingen.
2. Eksporter eller behold profilen som mislyktes, og les aktiveringsdiagnostikken. Ikke aktiver den samme filen om og om igjen.
3. Begrens endringen til én funksjon, bekreft kravene og rettighetene, og test den som en ny revisjon.

<a id="a-save-preview-or-activation-is-stale"></a>

### Forhåndsvisningen for lagring eller aktiveringen er utdatert

- **1.0, lagring:** Valider den uendrede YAML-filen på nytt, og prøv **Lagre revisjon** igjen.
- **1.0, aktivering:** Last katalogen på nytt, sammenlign igjen og aktiver nøyaktig den revisjonen du kontrollerte.
- **1.1:** Hvis noen andre har endret den delte profilen, laster du den på nytt og sammenligner igjen. Bruk **Rediger en kopi** i stedet hvis du vil beholde ditt eget utkast.

<a id="the-local-profile-catalogue-is-full"></a>

### Den lokale profilkatalogen er full

I 1.0 eksporterer du revisjonene du fortsatt trenger, og sletter deretter gamle, inaktive lokale revisjoner på siden **Profil**. Aktive, ventende og sist fungerende revisjoner kan ikke slettes.

Panelapp 1.1 fjerner eldre importerte revisjoner av en profil når en nyere revisjon fra Panel Assistant kjører. Appen beholder revisjonene den trenger for gjenoppretting. **Slett denne versjonen…** fjerner bare kopien i Home Assistant.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant viser fortsatt en fjernet entitet

Vent til panelet har koblet til igjen før du sletter entiteter manuelt.
