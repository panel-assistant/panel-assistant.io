---
title: Innebygd visning
description: Sett opp panelappens egen dashbordvisning, filtrer entitetene og gjenopprett visningen ved feil.
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

Panelappen viser Home Assistant-dashbordet selv, så du trenger ingen separat dashbordapp. Det veiledede oppsettet velger innebygd visning for deg.

<a id="setting-it-up"></a>

## Oppsett

På et nytt eller nullstilt panel:

1. Velg **Sett opp** på panelet, eller åpne oppsettsiden fra en bærbar datamaskin eller telefon. Med standardporten er adressen `http://<panel>:8888/setup`.
2. Logg på Home Assistant på panelets skjerm eller i nettleseren på datamaskinen eller telefonen.
3. Velg kontoens standardvalg, et dashbord eller en bestemt dashbordfane.
4. Hvis oppsettet spør om entitetsfiltrering, velger du om du vil bruke [entitetsfilteret](#entity-filter).

På et panel som allerede er satt opp:

1. Velg **Besøk** på enhetssiden for panelet i Home Assistant, og åpne deretter **Konfigurer**.
2. Skriv inn Home Assistant-adressen under **Tilkobling til Home Assistant** og velg **Logg på i nettleseren**. Dette fungerer uten root.
3. Vis de avanserte innstillingene på kortet **Dashbord**.
4. Under **Dashbordapp** velger du **Innebygd visning (Panel Assistant)**.

Hvis dashbordet har feil størrelse, kan du endre den avanserte innstillingen **Zoom (%)**, som har standardverdien 100 %, eller se [skalering og tekststørrelse](/nb/manage/display-sizing/).

Hvis panelet skal gå tilbake til startdashbordet når ingen berører det, angir du **Retur til hjemmedashbordet ved inaktivitet (min)** på kortet **Innebygd visning**. `0` slår av funksjonen. **Startdashbord** på kortet **Dashbord** bestemmer hvor panelet går tilbake.

<a id="show-a-page-you-built-yourself"></a>

## Vis en side du har laget selv

Et panel kan vise din egen nettside i et vanlig Home Assistant-dashbord. Du kan bruke det innebygde kortet **Nettside** i Home Assistant uten å installere noe ekstra.

1. Legg siden i mappen `www` i Home Assistant-konfigurasjonen, for eksempel som `www/hallway.html`. Hvis du måtte opprette mappen, starter du Home Assistant på nytt.
2. Legg til en visning på et dashbord i Home Assistant, og sett **Oppsett** til **Panel (ett kort)**.
3. Legg til et **Nettside**-kort i visningen med adressen `/local/hallway.html`.
4. På panelets konfigurasjonsside velger du dette dashbordet under **Startdashbord**. Om nødvendig angir du visningen med alternativet for egendefinert sti.

Siden fyller dashbordet under topplinjen i Home Assistant, og [panelvarsler](/nb/manage/notifications/) vises fortsatt over siden.

Alle som kan nå Home Assistant-instansen din, kan åpne filer i `www` uten å logge inn. Hold derfor passord og tilgangstokener utenfor siden. Hvis siden leser Home Assistant-entiteter via dashbordet og [entitetsfilteret](#entity-filter) er aktivert, må du feste disse entitetene.

<a id="entity-filter"></a>

## Entitetsfilter

Filteret får Home Assistant til å sende panelet bare de entitetene dashbordet bruker. Dette gir som regel den [største forbedringen på et tregt panel](/nb/manage/performance/). Filteret fungerer bare med innebygd visning.

Filteret kan gå glipp av entiteter som egendefinerte kort eller maler trenger. Da kan kort bli borte eller vise utdatert informasjon. For å motta alle entiteter igjen slår du av **Entitetsfiltrering** på siden Konfigurer hvis innstillingen vises, og laster dashbordet inn på nytt. Hvis Panel Assistant 1.1 styrer filteret, fester du i stedet entiteten som mangler.

<a id="automatic-workflow"></a>

### Automatisk arbeidsflyt

1. Velg **Besøk** på enhetssiden for panelet, og åpne deretter **Konfigurer**. Slå på **Entitetsfiltrering** på kortet **Innebygd visning**. Hvis innstillingen mangler, følger du fremgangsmåten for Panel Assistant 1.1 nedenfor.
2. Åpne fanen **Entiteter** og velg **Skann dashbordet nå**. Hvis fanen mangler, følger du samme fremgangsmåte for 1.1.
3. Åpne hver dashbordfane og bruk kontroller, popupvinduer og betinget innhold.
4. Gå gjennom listene over gjeldende, foreslåtte og utdaterte eller støyende entiteter. Løs eventuelle problemer som kontrollene av entitetsfilteret viser over tabellene.
5. Søk etter hver entitet som egendefinerte kort eller maler bruker indirekte, og velg **Festet** for hver av dem.
6. Hvis knappen ved siden av **Skann dashbordet nå** viser **Aktiver automatiske oppdateringer** eller **Bruk regelsettet**, velger du den og bekrefter. **Abonnementet er oppdatert** betyr at filteret allerede er i bruk.
7. Test alle dashbordfanene og fest entiteten for alt som mangler. Se over listene på nytt hver gang du endrer dashbordet.

![Fanen Entiteter i panelets nettgrensesnitt med filteret for entitetsabonnementer, entitetene panelet abonnerer på nå og foreslåtte entiteter](/screenshots/ui-entities-dark.png)

Med Panel Assistant 1.1 og panelapp 1.1 kan Panel Assistant ta over når **Entitetsfiltrering** er slått på. Da forsvinner fanen **Entiteter** og innstillingen **Entitetsfiltrering**.

Åpne **Panel Assistant** i sidemenyen, velg **Alle paneler → Entitetsfilter** og velg dashbordet. Hvis et kort blir borte eller slutter å oppdatere seg, [fester du entiteten der](/nb/manage/performance/#if-panel-assistant-manages-the-filter).

<a id="templates-and-manual-pins"></a>

### Maler og manuelt festede entiteter

Fest alle entiteter som en mal returnerer som kort. Panelet kan ikke finne dem selv, og de blir heller ikke lagt til hvis du velger å fortsette forbi en kontroll av entitetsfilteret. Entiteter som en mal bare leser, trenger du ikke å feste.

<a id="when-the-panel-holds-the-dashboard"></a>

### Når panelet venter med å åpne dashbordet

Panelet kan vise et venteskjermbilde mens filteret ikke er klart. Etter omtrent 90 sekunder kan det åpne dashbordet uten filter og fortsette å sjekke filteret i bakgrunnen.

Panelet kan be deg ta et valg. Du kan ignorere reglene der det er tillatt, og fortsette, slå av filtreringen eller gå gjennom reglene. For å gå gjennom dem velger du **Åpne entitetsinnstillinger** eller åpner `http://<panel>:8888/entities` fra en annen enhet.

Du kan slå på ignorerte regler igjen på siden Entiteter. Etter en oppdatering av panelappen kan panelet selv ignorere enkelte regler.

<a id="reset-learned-data"></a>

### Slett innlærte data

Bruk **Slett innlærte data** på siden Entiteter hvis forslagene er misvisende. Da slettes alle manuelle valg om å feste eller utelate entiteter, valg om å ignorere sikkerhetskontroller og alt panelet har lært om dashbordet. Det aktive filteret beholdes.

<a id="startup-and-recovery"></a>

## Oppstart og gjenoppretting

Dra ned helt fra toppen av skjermen for å laste dashbordet inn på nytt. I panelapp 1.0 drar du ned to ganger raskt etter hverandre for å laste inn hele siden på nytt.

| Hva du ser                                                                                              | Hva du skal gjøre                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Kobler til Home Assistant på nytt …** eller et varsel om at Home Assistant stopper eller er frakoblet | Vent. Panelet fortsetter å prøve.                                                                                                                                                       |
| Instruksjoner for pålogging                                                                             | Home Assistant avviste påloggingen. Følg instruksjonene.                                                                                                                                |
| **Home Assistant må oppdateres**                                                                        | Oppgrader Home Assistant til 2026.4.2 eller nyere, og velg deretter **Prøv igjen**.                                                                                                     |
| **Nettvisningen på dette panelet er for gammel**                                                        | [Oppdater WebView](/nb/hardware/guides/update-the-webview/). Hvis meldingen fortsatt vises, starter du panelet på nytt. **Prøv igjen** alene er ikke nok til å ta i bruk en ny WebView. |
| Startskjermen for administrasjon i stedet for dashbordet                                                | Dashbordsiden krasjet gjentatte ganger. Se [feilsøking](/nb/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).                                        |

<a id="dashboard-appearance-and-the-android-lock"></a>

## Dashbordets utseende og Android-låsen

Du finner disse valgene i de avanserte innstillingene på siden Konfigurer:

| Innstilling                                                          | Hva den gjør                                                                                                                                                                                                                                                                                                                                                                                    |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Skjul navigasjonen i Home Assistant (innebygd)** (av som standard) | Ber Home Assistant om å skjule sin egen navigasjon. Gjelder bare innebygd visning. Låser ikke Android.                                                                                                                                                                                                                                                                                          |
| **Skjul systemlinjer i Android** (på som standard)                   | Skjuler statuslinjen og navigasjonslinjen i Android. Sveip inn fra en kant for å vise linjene igjen. Gjelder bare innebygd visning. Hindrer ikke noen i å forlate appen.                                                                                                                                                                                                                        |
| **Lås Android til dashbord** (av som standard)                       | Skjuler systemlinjene i Android og går tilbake til dashbordet innen omtrent tre sekunder hvis en annen app eller oversikten over nylige apper åpnes. Krever [root og feilsøking over nettverk](/nb/hardware/guides/root-access/) og har ingen virkning uten root. Gjør det vanskeligere å bruke panelet til andre ting, men gir ingen beskyttelse mot noen som er fast bestemt på å omgå låsen. |

Slå på **Skjul navigasjonen i Home Assistant (innebygd)** først når ingen lenger trenger denne navigasjonen på panelet.

Test disse måtene å komme ut av låsen på før du slår på **Lås Android til dashbord**:

- siden Konfigurer
- bryteren **Android-dashbordlås** på panelets enhet i Home Assistant. Bryteren er deaktivert når den opprettes, så aktiver den først
- `adb`
- sju raske trykk i øvre venstre hjørne, som slår av låsen
- de 60 sekundene etter en omstart da panelet er ulåst før låsen trer i kraft igjen.

Med panelappen og integrasjonen i versjon 1.1 kan du velge felles verdier under **Alle paneler → Innstillinger → Innebygd visning**. De gjelder dashbordtema, retur til hjemmedashbordet ved inaktivitet, systemlinjene i Android og navigasjonen i Home Assistant. Hvert panel kan beholde sin egen verdi.

<a id="gestures"></a>

## Bevegelser

I Panel Assistant 1.1 med panelapp 1.1 bruker du kortet **Bevegelser** under **Alle paneler → Innstillinger**. Der velger du hva hver bevegelse gjør på alle paneler. For å endre ett panel velger du **Angi for dette panelet** på kortet **Bevegelser** på panelets konfigurasjonsside.

Som standard skjer det bare noe når du drar ned fra øvre kant. Du kan angi handlinger for følgende bevegelser:

- dra ned fra øvre kant eller sveip inn fra venstre eller høyre kant
- sveip i en hvilken som helst retning med to fingre eller dobbelttrykk med to fingre
- trykk og hold i et hvilket som helst hjørne
- vink.

En bevegelse kan bytte dashbordvisning, åpne et dashbord eller laste det inn på nytt, styre skjermen eller lysstyrken eller starte Assist. Den kan også slå av eller på lysene i panelets område, kjøre et skript eller en automatisering i Home Assistant eller sende en bevegelseshendelse.

Du kan ikke endre sveip opp fra nedre kant, sju trykk i øvre venstre hjørne eller berøring for å vekke skjermen.

<a id="theming"></a>

## Tema

Velg **Dashbordtema** på siden Konfigurer under **Innebygd visning**:

- **Følg Home Assistant** (standard) lar Home Assistant velge lys eller mørk modus.
- **Omgivelseslys** følger lyset i rommet og krever at automatisk lysstyrke er slått på. Et bytte krever et helt minutt med vedvarende lys eller mørke.
- **Mørkt** og **Lyst** gir en fast visning.

Med **Følg Home Assistant** avhenger utgangspunktet av Android-versjonen:

- **Android 13 og nyere:** følger systeminnstillingen fortløpende.
- **Android 10 til 12:** følger systeminnstillingen når dashbordet lastes inn.
- **Android 9 og eldre:** følger bryteren **Mørk modus** under **Skjerm** på siden Konfigurer.

Home Assistant kan fortsatt overstyre panelets valg, for eksempel med et tema som bare har én modus.

<a id="limits"></a>

## Begrensninger

- Innebygd visning krever **Home Assistant 2026.4.2 eller nyere**.
- Den krever en [oppdatert Android System WebView](/nb/hardware/guides/update-the-webview/) med støtte for WebMessage-lyttere og skript ved dokumentstart.
- Den viser én Home Assistant-server per dashbord.
- Den mottar ikke Android-pushvarsler fra Companion-appen. Med panelappen og integrasjonen i versjon 1.1 støtter den [varselkort på panelet](/nb/manage/notifications/).
- Den har ingen filvelger og støtter ikke avspilling av typen casting. Fullskjermvideo på dashbordet fungerer.
- HTTPS med en privat sertifikatutsteder fungerer når du har installert sertifikatutstederens sertifikat på panelet.

[Talestyring med Assist](/nb/manage/voice-assistant/) fungerer med alle dashbordapper på paneler med mikrofon.

<a id="using-a-separate-dashboard-app-instead"></a>

## Bruk en separat dashbordapp

Bruk en separat dashbordapp hvis du trenger flere Home Assistant-servere eller pushvarsler fra Companion-appen.

1. Åpne siden Konfigurer og vis de avanserte innstillingene på kortet **Dashbord**.
2. Under **Dashbordapp** velger du den andre installerte appen. Endringen trer i kraft med én gang. Ikke velg **Auto**, som bruker innebygd visning når den er klar.
