---
title: Ytelse
description: Hvorfor et veggpanel kan være tregt med et dashbord som fungerer fint på en telefon, hvordan du måler det, og hvilke endringer som hjelper mest.
---

Et rimelig Android-veggpanel kan reagere tregt, hakke når du ruller, vise en blank side eller slutte å oppdatere, selv om det samme dashbordet fungerer fint på en telefon eller datamaskin. Begynn med arbeidsmengden Home Assistant sender til panelet. Mål deretter hvor mye dashbordinnholdet og maskinvaren har å si, før du antar at panelet må byttes ut.

:::tip
En vanlig årsak er mengden entitetstilstander og oppdateringer fra Home Assistant. [Sammenligningen på video](/nb/manage/drag-race/) (på engelsk) viser to like paneler side om side med ulike visningsmotorer, WebView-motorer og entitetsabonnementer. En stor installasjon kan få et svakt panel til å behandle tusenvis av entiteter det aldri viser. Med [innebygd visning](/nb/manage/built-in-renderer/) er entitetsfiltrering det første du bør prøve.
:::

<a id="measure-before-changing-anything"></a>

## Mål før du endrer noe

Når du velger **Besøk** på enhetssiden for panelet i Home Assistant, åpnes panelet vanligvis i sidemenyen i Panel Assistant. Hvis du når panelet direkte, kan du også åpne nettgrensesnittet på den konfigurerte adressen (for eksempel `http://<panel-ip>:8888/` med standardporten). Åpne fanen **Dashbord** i panelappen. Registrer målinger for den samme visningen i omtrent like lang tid før og etter hver endring, slik at du kan sammenligne resultatene.

- **Dashbordets responsivitet** viser hvor lang tid det tar før visningen kan brukes, og uventede innlastinger på nytt. Der WebView-målinger er tilgjengelige, vises også forsinkelse ved trykk, den tregeste interaksjonen fordelt på tid til inndata, hendelsesbehandling og visning, samt blokkering av hovedtråden.
- **Tilstandsstrøm fra Home Assistant** viser tilstandsoppdateringer per sekund, ukomprimerte JSON-data per tidsenhet, antall tilstander ved første innlasting og et anslag på forsinkelsen på hovedtråden basert på stikkprøver. Når automatisk entitetsinnlæring har målt trafikken for hver entitet, viser kortet også opptil tre entiteter med størst observert mengde tilstandsdata i løpet av omtrent den siste timen, med antall oppdateringer i samme periode.
- **Ytelse** og **Prosessene som bruker mest** viser CPU, RAM, GPU, klokkefrekvens, temperatur og de mest aktive prosessene, der målingene er tilgjengelige.
- **Kamerastrøm**, på paneler som tilbyr et kamera, viser abonnentene som holder økten åpen, hvilken koder som brukes, den forespurte og den leverte bildefrekvensen, samt den leverte bitraten og koderens grense. Kortet opplyser om bildefrekvensen er langt under den forespurte, uten å angi en årsak. Mulige årsaker er kameraets opptakstakt i svakt lys, kodingen og konkurranse om videomaskinvaren. Den forespurte frekvensen reduseres aldri i det skjulte. Hvis økten ikke kan gi strømmen ønsket bildefrekvens, viser kortet både den forespurte verdien og verdien koderen fikk. Kortet viser ingen CPU-måling for kameraet, siden maskinvarekoding bruker både kodekmaskinvaren, kompositoren og appen. Ingen enkelt prosess står for hele belastningen. Se panelets samlede belastning under **Ytelse** og **Prosessene som bruker mest**.
- **Entiteter**, på paneler med lokal styring av entitetsfilteret, viser hva den innebygde visningen abonnerer på, hva den automatiske innlæringen fant, og hvilke dashbordregler du må ta stilling til.
- **Diagnostikkdump** (`/diag`) kan kopieres til en feilrapport hvis årsaken fortsatt er uklar.

I panelapp 1.0.7 heter fanen <span lang="en">**Dashboard**</span>, og rapportlenken heter <span lang="en">**Diagnostics dump**</span>. Den innebygde visningen henter disse nettlesermålingene direkte uten root eller WebView-feilsøking. Ved bruk av en separat dashbordapp kan panelappen vise CPU-bruken til visningsmotoren og Androids målinger for visningen når root eller hjelperen er tilgjengelig. Panelappen kan ikke måle hvor lang tid den andre appen faktisk bruker på interaksjoner.

Målingen av hovedtråden ved tilstandshendelser anslår tiden fra en relevant meldingslytter for Home Assistant til et tilbakekall som er planlagt som en senere oppgave. Den kan omfatte panelappens observatør, andre meldingsbehandlere og mikrooppgaver, og ventetiden på tilbakekallet. Dataraten måler ukomprimerte JSON-data i de observerte WebSocket-meldingene.

Bruk diagrammet med felles tidsakse til å se etter sammenfall. Hvis interaksjoner er trege samtidig som det er mye tilstandstrafikk og tilstandshendelsene opptar mye tid, peker det på størrelsen på tilstandsstrømmen. Treg hendelsesbehandling med lite trafikk peker på JavaScript i dashbordet. Forsinket visning og lange visningsbilder peker på arbeid med layout, animasjon, kamera eller medier. Gjentatt innlasting av visningen peker på minneproblemer eller ustabil visning. Se målingene i sammenheng, for én CPU-måling kan ikke fastslå årsaken alene.

Raden **Sannsynlig årsak** bruker disse reglene forsiktig og viser hvor sikker vurderingen er. Den sier også fra når målingene ikke peker på én dominerende årsak.

<a id="comparing-filtered-and-unfiltered-from-outside-the-panel"></a>

### Sammenlign med og uten filter fra en annen enhet

Hvis det ufiltrerte dashbordet overbelaster WebView, kan målingene på siden slutte å oppdatere. Bidragsytere som vil registrere og sammenligne begge kjøringene fra en annen enhet, kan bruke innsamlingsskriptet i veiledningen for [utviklingsmiljøet](/nb/reference/development-environment/#measuring-dashboard-performance-from-a-computer) (på engelsk).

<a id="optional-remote-webview-debugging"></a>

### Ekstern WebView-feilsøking ved behov

De innebygde målekortene trenger ikke DevTools. Bruk bare kortet **Ekstern WebView-feilsøking** når du trenger å undersøke kildekoden til siden nærmere.

Hvis du bruker en separat dashbordapp, slår du på dens egen innstilling for ekstern WebView-feilsøking og starter dashbordet på nytt. Ellers finner ikke videresendingen appens WebView. Videresending over nettverket krever root.

<a id="rule-out-the-stock-nspanel-pro-zigbee-watchdog-defect"></a>

### Undersøk om Zigbee-overvåkingen i den originale NSPanel Pro-fastvaren belaster panelet

På eldre original Sonoff NSPanel Pro-fastvare med den rekursive tilordningen `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` kan produsentens `guard_process.sh` selv være årsaken til belastningen. En [undersøkelse fra fellesskapet](https://github.com/panel-assistant/android/issues/34) bekreftet feilen på en NSPanel Pro 120 med original fastvare 3.8.0 og rapporterte den på alle de 16 panelene til den som meldte inn feilen. Skriptet legger mappen sin først i strengen hvert femte sekund. Etter omtrent ti timer overskrider miljøvariabelen Linux-grensen for enkeltstrenger ved oppstart av et program. Eksterne kommandoer feiler med `E2BIG`, `sleep` slutter å forsinke løkken, og overvåkingen kan bruke en hel CPU-kjerne. På det tidspunktet kan også omstart av en stoppet `zgateway` mislykkes, slik at Zigbee blir utilgjengelig. Fastvare fra 1.x til 3.x kan være berørt der den samme linjen finnes, men det er ikke uavhengig bekreftet.

Se etter dette mønsteret hvis en NSPanel Pro med original fastvare rapporterer periodisk systembelastning mens panelet ellers står ubrukt:

- `guard_process.sh` bruker nær 100 % av én CPU-kjerne, og prosessens størrelse vokser langt forbi det normale nivået på omtrent 9 MB.
- `zgateway` mangler eller kommer ikke i gang igjen.
- En omstart hjelper, men belastningen kommer tilbake etter omtrent ti timer.

En omstart tilbakestiller bare den voksende miljøvariabelen midlertidig. Den lenkede feilrapporten inneholder en midlertidig løsning med root og ADB fra den som meldte inn feilen. Prosjektet har ikke validert den uavhengig. Bruk løsningen bare hvis den nøyaktige rekursive tilordningen forekommer én gang i produsentens skript. Kontroller først at sikkerhetskopien inneholder data, og behold eierskap, filrettigheter og SELinux-metadata. Stopp før du endrer noe hvis du finner noe uventet. Etter endringen ruller du tilbake hvis omstarten eller kontrollen mislykkes, setter `/vendor` tilbake i skrivebeskyttet tilstand og sjekker både `zgateway` og om den er tilgjengelig i Home Assistant. En fastvareoppdatering som skriver over `/vendor`, fjerner den lokale rettelsen. Feilen kommer bare tilbake hvis den nye fastvaren fortsatt inneholder tilordningen. Fellesskapet fant den ikke i fastvare 4.0.12 og 4.6.0.

Dette er en annen feil enn en `zgateway` som går i en vedvarende aktiv løkke mot en radio som ikke svarer. Zigbee-statussensoren på panelet skiller mellom CPU-bruken til overvåkingen og gatewayen, og viser opplysninger om tilkobling til Zigbee-nettet og omstartshistorikk. Den varsler om den nøyaktige rekursive tilordningen uten å redigere produsentens skript. Etter 15 minutters ventetid kan appen forsøke å begrense problemet hvis den er konfigurert til å kjøre gatewayen, gjenkjenner oppsettet og vet om gatewayen er koblet til Zigbee-nettet. For en gateway som ikke er koblet til, utløser fem påfølgende målinger over 50 % av én kjerne fra overvåkingen eller gatewayen et forsøk. Målingene tas vanligvis med ett minutts mellomrom. Vedvarende høy CPU-bruk alene utløser et varsel for en ruter som har koblet til Zigbee-nettet. Gjentatte omstarter av gatewayen kan utløse et forsøk også når den er tilkoblet. Sensoren viser om forsøket lyktes.

<a id="fixes-in-order-of-impact"></a>

## Tiltak i rekkefølge etter effekt

<a id="1-filter-the-built-in-renderers-entity-subscription"></a>

### 1. Filtrer entitetsabonnementet for innebygd visning

Brukergrensesnittet til Home Assistant abonnerer vanligvis på tilstanden til alle entiteter den påloggede brukeren kan se. Panelet må motta og behandle alle tilstandene selv om dashbordet bare bruker noen få. Innebygd visning kan legge de innlærte dashbordentitetene til i abonnementet, slik at Home Assistant filtrerer strømmen før den pakkes og sendes. Panelet beholder den vanlige autentiserte tilkoblingen til Home Assistant uten proxy eller ekstra server.

Filteret gjelder bare innebygd visning. På paneler med lokal styring av filteret spør veiledet oppsett om det skal slås på før dashbordet lastes inn første gang. På et panel som allerede er satt opp og fortsatt har disse valgene, gjør du følgende:

1. Åpne **Konfigurer** på panelet, og finn **Dashbord**. Velg **Innebygd visning (Panel Assistant)** under **Dashbordapp**, og slå på **Entitetsfiltrering**.
2. Åpne fanen **Entiteter**, og velg **Skann dashbordet nå**.
3. Åpne alle dashbordfaner, og bruk kontroller, popupvinduer og betinget innhold, slik at panelet kan registrere avhengighetene mens de er i bruk.
4. Gå gjennom gjeldende, foreslåtte og utelatte entiteter. Fest alt et egendefinert kort eller en mal trenger indirekte.
5. Avklar eventuelle filterkontroller. Avgrens en bred eller dynamisk dashbordregel der du kan, eller ta et bevisst valg og godta advarselen panelet viser.
6. Velg **Bruk utvalget fra reglene**, la dashbordet lastes inn på nytt, og sammenlign de samme visningene med målekortene på fanen **Dashbord**.

I panelapp 1.0.7 vises valgene <span lang="en">**Configure**, **Dashboard**, **Dashboard app**, **Built-in renderer (Panel Assistant)**, **Entity filtering**, **Entities**, **Scan dashboard now**, **Apply policy set** og **Reset learned data**</span> på engelsk.

Automatisk innlæring kan ikke fastslå alle avhengighetene til egendefinerte kort eller dynamiske maler. Mangler en entitet, kan et kort bli utilgjengelig eller vise utdatert informasjon. Se over resultatet på et panel du ikke er avhengig av først, og la filteret være av til forslaget er troverdig. Du kan alltid gå tilbake til det ufiltrerte abonnementet ved å slå av **Entitetsfiltrering** og laste inn dashbordet på nytt.

Hvis gamle observasjoner eller manuelle valg ikke lenger passer til dashbordet, kan du velge **Slett innlærte data** på siden **Entiteter**. Når du bekrefter, slettes innlærte opplysninger om hvilke entiteter som brukes, manuelt festede og utelatte entiteter, og valg om å ignorere sikkerhetskontroller. Det aktive filteret som er bekreftet å fungere, beholdes, og en ny skanning starter. Filteret beholdes som reserve mens forslaget bygges opp på nytt.

I utviklingsbygg av Panel Assistant-integrasjonen i versjon 1.1 som har **Alle paneler → Entitetsfilter**, kan du se over funn for dashbordet og lagre valg på serveren. Lagring av valg der endrer ikke det aktive filteret på et panel.

<a id="2-lighten-the-dashboard-itself"></a>

### 2. Gjør dashbordet lettere å vise

- Del et tettpakket dashbord opp i fokuserte visninger, og unngå å laste inn kort panelet aldri trenger.
- Velg helst innebygde kort hvis et egendefinert kort stadig animerer, bygger et stort dokumenttre eller kjører JavaScript ofte.
- Følg med på behandling av interaksjoner, lange animasjonsbilder og gjentatte innlastinger av visningen. Hvis én visning dominerer målingene, kan du forenkle den eller bruke panelets knapp for å laste den inn på nytt mens du finner det krevende kortet. Hvis den innebygde entiteten for å laste inn på nytt er tilgjengelig i Home Assistant, kan ID-en se ut som `button.<panel>_reload`.
- Test kamera- og grafkort hver for seg. Dekoding, historikkspørringer og visning kan stå for mesteparten av belastningen selv om entitetsfilteret fungerer.

<a id="3-reduce-unnecessary-updates-at-the-source"></a>

### 3. Reduser unødvendige oppdateringer ved kilden

Entitetsfiltrering skjermer panelet mot entiteter det ikke viser. Det reduserer ikke belastningen fra en entitet panelet trenger. Hvis dashbordet viser en effektmåler, en Bluetooth-avstandssensor, en mal som endres raskt, eller en diagnostikkentitet med mange oppdateringer, kan du redusere oppdateringsfrekvensen ved kilden der integrasjonen tillater det. Det kan også gi mindre arbeid for historikkregistreringen og databasen i hele Home Assistant-installasjonen.

Aktuelle valg er frekvensbegrensning og deltafiltre i ESPHome, rapporteringsintervaller i Zigbee, `scan_interval` i integrasjonen og sjeldnere maloppdateringer. Sjekk at endringen ikke gjør en automatisering eller historikkvisning mindre nyttig før du tar den i bruk overalt.

<a id="4-match-the-remaining-dashboard-to-the-hardware"></a>

### 4. Tilpass det øvrige dashbordet til maskinvaren

Paneler med PX30 og RK3566 kan vise et avgrenset dashbord godt, men de har begrenset ytelse per tråd og vanligvis bare 2 GB RAM. Entitetsfiltrering fjerner unødvendig arbeid med tilstander, men en stor kamerastrøm, en kompleks animasjon eller en svært stor historikkgraf krever fortsatt ressurser. Tilpass dashbordet til den logiske skjermstørrelsen, og test den tyngste visningen fremfor å bedømme bare startfanen. [Maskinvaresidene](/nb/hardware/) sammenligner de støttede panelene.

<a id="checklist"></a>

## Sjekkliste

- [ ] Visningsmotoren dekker behovene til dashbordet, også Android-push fra Companion hvis det trengs
- [ ] På paneler med lokalt filter er automatisk filtrering slått på, dashbordet er skannet og gjennomgått, og filteret er uttrykkelig tatt i bruk
- [ ] Alle faner, popupvinduer og betingede visninger ble brukt under innlæringen
- [ ] Entiteter som egendefinerte kort eller maler trenger, er festet eller tatt høyde for på annen måte
- [ ] Filterkontroller er avklart eller håndtert med et bevisst valg
- [ ] De samme visningene er sammenlignet før og etter filtrering med målekortene på fanen **Dashbord**
- [ ] Hvis siden stopper opp uten filter, er begge kjøringene registrert og validert med måleskriptet
- [ ] Krevende kort, kamerastrømmer og grafer er testet hver for seg
- [ ] Nødvendige entiteter med høy oppdateringsfrekvens er justert ved kilden der det passer
- [ ] På en NSPanel Pro med original Zigbee-programvare er `guard_process.sh` kontrollert
- [ ] Innlasting på nytt er prøvd, også med filteret slått av der det finnes lokale valg

<a id="reference"></a>

## Referanse

<a id="why-a-large-home-assistant-installation-can-slow-a-panel"></a>

### Hvorfor en stor Home Assistant-installasjon kan gjøre et panel tregt

Brukergrensesnittet i Home Assistant holder et WebSocket-abonnement med gjeldende tilstander og alle senere oppdateringer for entitetene brukeren har tilgang til. Uten et avgrenset entitetssett mottar visningen langt mer data enn et fokusert veggdashbord bruker. Hovedtråden i JavaScript må tolke meldingene, oppdatere tilstandsmodellen i brukergrensesnittet og finne ut om noe synlig har endret seg.

Rimelige paneler er spesielt følsomme fordi JavaScript, layout og tegning av siden avhenger mye av én tråd i visningsmotoren. Ekstra CPU-kjerner hjelper med annet arbeid, men fjerner ikke denne forsinkelsen. Begrenset RAM gjør at automatisk minnefrigjøring forstyrrer stadig mer etter hvert som WebView bruker mer minne.

<a id="common-symptoms"></a>

### Vanlige symptomer

| Symptom                                                                                                                       | Sannsynlig årsak                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Forsinkede trykk, treg navigasjon eller hakkete rulling                                                                       | Hovedtråden belastes av en stor entitetsstrøm, krevende kort eller begge deler       |
| Én dashbordvisning er mye tregere enn de andre                                                                                | Krevende kort, kameradekoding, historikkdata eller et stort dokumenttre i visningen  |
| Hele visningen blir blank mens resten av grensesnittet fortsatt vises                                                         | WebView har for lite minne, eller visningen har krasjet                              |
| Dashbordet blir gradvis tregere over flere dager                                                                              | Økende minnebruk, fragmentering eller et kort som samler opp arbeid                  |
| Entitetene slutter å oppdatere og viser så mange endringer samtidig                                                           | Et avbrudd i WebSocket, ny tilkobling eller en visning som ikke klarer å holde tritt |
| Like paneler oppfører seg forskjellig                                                                                         | Ulikt dashbordinnhold, entitetsabonnement, WebView-versjon, oppetid eller varme      |
| En NSPanel Pro med original fastvare begynner å hakke omtrent ti timer etter oppstart, og `guard_process.sh` bruker én kjerne | Den rekursive tilordningen i produsentens Zigbee-overvåking fører til `E2BIG`        |

JavaScript settes på pause en kort stund når minne som ikke lenger brukes, frigjøres. Nær minnegrensen blir pausene lengre og hyppigere. Det kan få visningen til å stoppe opp selv om Android-prosessen fortsatt kjører.
