---
title: Ydeevne
description: Hvorfor et vægpanel kan være langsomt med et betjeningspanel, der kører godt på en telefon, hvordan du måler det, og hvilke ændringer der hjælper mest.
---

Et billigt Android-vægpanel kan reagere langsomt, hakke under rulning, vise en tom side eller holde op med at opdatere, selv om det samme betjeningspanel fungerer fint på en telefon eller computer. Undersøg først, hvor meget arbejde Home Assistant sender til panelet. Mål derefter, hvad betjeningspanelets indhold og hardwarens begrænsninger betyder, før du overvejer at udskifte panelet.

:::tip
En almindelig årsag er mængden af entitetstilstande og opdateringer fra Home Assistant. [Sammenligningen på video](/da/manage/drag-race/) (på engelsk) viser to ens paneler med forskellige visningsmotorer, WebView-motorer og entitetsabonnementer side om side. En stor installation kan få et langsomt panel til at behandle tusindvis af entiteter, det aldrig viser. Med [den indbyggede visningsmotor](/da/manage/built-in-renderer/) er entitetsfiltrering det første, du bør prøve.
:::

<a id="measure-before-changing-anything"></a>

## Mål, før du ændrer noget

Når du vælger **Besøg** på panelets enhedsside i Home Assistant, åbner panelet normalt i Panel Assistants sidebjælke. Hvis panelet kan nås direkte, kan du også åbne dets webgrænseflade på den konfigurerede adresse (f.eks. `http://<panel-ip>:8888/` med standardporten). Åbn fanen **Oversigt** i panelappen. Registrér målinger for den samme visning i omtrent lige lang tid før og efter hver ændring, så resultaterne kan sammenlignes.

- **Betjeningspanelets reaktionstid** viser, hvor lang tid der går, før du kan bruge visningen, samt uventede genindlæsninger. Hvor WebView leverer målinger, vises også forsinkelse ved tryk, den langsomste interaktion opdelt i tid til input, hændelsesbehandling og visning, samt blokering af hovedtråden.
- **Tilstandsstrøm fra Home Assistant** viser tilstandsopdateringer pr. sekund, mængden af ukomprimeret JSON pr. tidsenhed, antallet af tilstande ved første indlæsning og et skøn over forsinkelser i hovedtråden baseret på stikprøver. Hvis automatisk entitetsindlæring har målt trafikken for de enkelte entiteter, viser kortet også op til tre entiteter med den største målte mængde tilstandsdata i løbet af den seneste times tid samt deres antal opdateringer i perioden.
- **Ydeevne** og **Processer med størst forbrug** viser CPU, RAM, GPU, clockfrekvens, temperatur og de mest aktive processer, når målingerne er tilgængelige.
- **Kamerastream**, på et panel der tilbyder et kamera, viser, hvilke abonnenter der holder sessionen åben, hvilken encoder der bruges, den ønskede og den leverede billedfrekvens samt den leverede bitrate og encoderens øvre grænse. Hvis den leverede billedfrekvens er meget lavere end den ønskede, viser kortet forskellen uden at udpege en årsag. Mulige årsager er kameraets optagetakt i svagt lys, kodningen eller konkurrence om videohardwaren. Den ønskede billedfrekvens sænkes aldrig i det skjulte. Hvis sessionen ikke kan levere den ønskede billedfrekvens til en stream, viser kortet den ønskede værdi og den værdi, encoderen fik. Kortet viser ingen CPU-måling for kameraet, fordi hardwarekodning bruger både codec-hardwaren, kompositoren og appen. Ingen enkelt proces tegner sig for hele belastningen. Læs panelets samlede belastning under **Ydeevne** og **Processer med størst forbrug**.
- **Entiteter**, på paneler med lokal styring af entitetsfilteret, viser, hvad den indbyggede visningsmotor abonnerer på, hvad den automatiske indlæring fandt, og hvilke regler der stadig kræver et valg.
- **Diagnostikrapport** (`/diag`) kan kopieres til en fejlrapport, hvis årsagen stadig er uklar.

I panelapp 1.0.7 hedder fanen <span lang="en">**Dashboard**</span>, og linket til rapporten hedder <span lang="en">**Diagnostics dump**</span>. Den indbyggede visningsmotor indsamler browsermålingerne direkte uden root eller WebView-fejlfinding. Med en separat app til betjeningspanelet kan panelappen vise CPU-forbrug for visningsmotoren og Androids målinger af visningen, hvis root eller hjælperen er tilgængelig. Den kan ikke måle den anden apps faktiske reaktionstid.

Tallet for hovedtråden ved tilstandshændelser anslår tiden fra en relevant Home Assistant-meddelelseslytter til et tilbagekald planlagt til en senere opgave. Det kan omfatte panelappens observatør, andre hændelsesfunktioner og mikroopgaver samt ventetiden på tilbagekaldet. Dataraten er mængden af ukomprimeret JSON i de observerede WebSocket-meddelelser pr. tidsenhed.

Brug diagrammet, hvor målingerne deler tidsakse, til at lede efter sammenfald. Hvis forsinkede interaktioner falder sammen med høj tilstandstrafik og lang tid brugt på tilstandshændelser, kan årsagen være tilstandsstrømmens størrelse. Langsom hændelsesbehandling med lav trafik peger på JavaScript i betjeningspanelet. Forsinket visning og lange billedrenderinger peger på layout, animation, kamera eller mediearbejde. Gentagne genindlæsninger peger på hukommelsesproblemer eller en ustabil visningsmotor. Vurdér målingerne samlet, da en enkelt CPU-måling ikke kan afgøre årsagen.

Rækken **Sandsynlig årsag** bruger disse regler forsigtigt og viser, hvor sikker vurderingen er. Den fortæller også, når målingerne ikke peger på én dominerende årsag.

<a id="comparing-filtered-and-unfiltered-from-outside-the-panel"></a>

### Sammenlign med og uden filter fra en anden enhed

Hvis visningen uden filter overbelaster WebView, kan målingerne på siden holde op med at opdatere. Bidragydere, der vil registrere og sammenligne begge kørsler fra en anden enhed, kan bruge indsamlingsscriptet i afsnittet om [udviklingsmiljøet](/da/reference/development-environment/#measuring-dashboard-performance-from-a-computer) (på engelsk).

<a id="optional-remote-webview-debugging"></a>

### Fjernfejlfinding af WebView efter behov

De indbyggede målekort behøver ikke DevTools. Brug kun kortet **Fjernfejlfinding af WebView**, når du skal undersøge sidens kildekode nærmere.

Hvis du bruger en separat app til betjeningspanelet, skal du først aktivere dens egen fjernfejlfinding af WebView og starte betjeningspanelet igen. Ellers kan videresendelsen ikke finde appens WebView. Videresendelsen over netværket kræver root.

<a id="rule-out-the-stock-nspanel-pro-zigbee-watchdog-defect"></a>

### Undersøg, om Zigbee-overvågningen i den originale NSPanel Pro-firmware belaster panelet

På ældre original Sonoff NSPanel Pro-firmware med den rekursive tildeling `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` kan producentens `guard_process.sh` selv være årsag til belastningen. En [undersøgelse fra fællesskabet](https://github.com/panel-assistant/android/issues/34) bekræftede fejlen på en NSPanel Pro 120 med original firmware 3.8.0 og rapporterede den på alle 16 paneler hos brugeren. Scriptet føjer sin mappe til begyndelsen af strengen hvert femte sekund. Efter omtrent ti timer overskrider miljøvariablen Linux-grænsen for en enkelt streng ved programstart. Eksterne kommandoer fejler med `E2BIG`, `sleep` holder op med at forsinke løkken, og overvågningen kan optage en hel CPU-kerne. Den kan da også fejle ved genstart af en stoppet `zgateway`, så Zigbee bliver utilgængelig. Firmware fra 1.x til 3.x kan være berørt, hvis den indeholder samme linje, men det er ikke uafhængigt bekræftet.

Se efter dette mønster, hvis en NSPanel Pro med original firmware melder om tilbagevendende systembelastning uden anden aktivitet:

- `guard_process.sh` bruger tæt på 100 % af én CPU-kerne, og processen vokser til langt over de normale ca. 9 MB.
- `zgateway` mangler eller kommer ikke i gang igen.
- Genstart hjælper, men belastningen vender tilbage efter ca. ti timer.

En genstart nulstiller kun den voksende miljøvariabel midlertidigt. Brugeren har beskrevet en midlertidig løsning med root og ADB i den linkede fejlrapport. Projektet har ikke valideret løsningen uafhængigt. Brug den kun, hvis den nøjagtige rekursive tildeling optræder præcis én gang i producentens script. Kontrollér først, at sikkerhedskopien indeholder data, og bevar ejerskab, filrettigheder og SELinux-metadata. Stop før ændringer, hvis du finder noget uventet. Efter ændringen skal du rulle tilbage, hvis genstarten eller kontrollen mislykkes, sætte `/vendor` tilbage til skrivebeskyttet tilstand og kontrollere både `zgateway` og dens tilgængelighed i Home Assistant. En firmwareopdatering, der overskriver `/vendor`, fjerner den lokale rettelse. Fejlen vender kun tilbage, hvis den nye firmware stadig indeholder tildelingen. Fællesskabet fandt den ikke i firmware 4.0.12 og 4.6.0.

Dette er en anden fejl end en `zgateway`, der kører i en konstant aktiv løkke mod en radio, der ikke svarer. Panelets Zigbee-statussensor viser særskilt CPU-forbruget for overvågningen og gatewayen, oplysninger om tilslutning til Zigbee-nettet og genstartshistorik. Den advarer om netop den rekursive tildeling uden at redigere producentens scripts. Efter en frist på 15 minutter kan appen forsøge at begrænse problemet, hvis den er konfigureret til at køre gatewayen, genkender opsætningen og ved, om gatewayen er tilsluttet Zigbee-nettet. For en gateway, der ikke er tilsluttet, udløser fem på hinanden følgende målinger over 50 % af én kerne for overvågningen eller gatewayen et forsøg. Målingerne tages normalt med ét minuts mellemrum. Vedvarende høj CPU-belastning alene udløser en advarsel for en tilsluttet router. Gentagne genstarter af gatewayen kan udløse et forsøg, selv når den er tilsluttet. Sensoren viser, om forsøget lykkedes.

<a id="fixes-in-order-of-impact"></a>

## Ændringer i rækkefølge efter virkning

<a id="1-filter-the-built-in-renderers-entity-subscription"></a>

### 1. Filtrér den indbyggede visningsmotors entitetsabonnement

Home Assistants brugerflade abonnerer normalt på tilstanden for alle entiteter, den indloggede bruger kan se. Panelet skal modtage og behandle alle tilstandene, selv om betjeningspanelet kun bruger nogle få. Den indbyggede visningsmotor kan føje de indlærte entiteter for betjeningspanelet til abonnementet. Så filtrerer Home Assistant strømmen, før den pakkes og sendes. Panelet bruger sin almindelige godkendte forbindelse til Home Assistant uden proxy eller ekstra server.

Filteret gælder kun den indbyggede visningsmotor. På paneler med lokal styring af filteret spørger den guidede opsætning, om det skal aktiveres før første indlæsning. På et panel, der allerede er sat op og stadig har disse indstillinger, gør du følgende:

1. Åbn **Konfigurér** på panelet, og find **Betjeningspanel**. Vælg **Indbygget visningsmotor (Panel Assistant)** under **Betjeningspanelapp**, og slå **Entitetsfiltrering** til.
2. Åbn fanen **Entiteter**, og vælg **Scan betjeningspanelet nu**.
3. Åbn alle betjeningspanelets faner, og brug betjeningselementer, pop op-vinduer og betinget indhold, så panelet kan registrere afhængighederne, mens de bruges.
4. Gennemgå de aktuelle, foreslåede og udeladte entiteter. Fastgør alt, som brugerdefinerede kort eller skabeloner bruger indirekte.
5. Afklar eventuelle filterkontroller. Afgræns brede eller dynamiske regler i betjeningspanelet, hvor det er muligt, eller vælg bevidst at acceptere panelets advarsel.
6. Vælg **Anvend det sæt, reglerne har valgt**, lad betjeningspanelet genindlæse, og sammenlign de samme visninger ved hjælp af målekortene på fanen **Oversigt**.

I panelapp 1.0.7 vises valgene <span lang="en">**Configure**, **Dashboard**, **Dashboard app**, **Built-in renderer (Panel Assistant)**, **Entity filtering**, **Entities**, **Scan dashboard now**, **Apply policy set** og **Reset learned data**</span> på engelsk.

Automatisk indlæring kan ikke fastslå alle afhængigheder for brugerdefinerede kort eller dynamiske skabeloner. Hvis en entitet mangler, kan et kort blive utilgængeligt eller vise gamle data. Gennemgå først resultatet på et panel, du ikke er afhængig af, og hold filteret slået fra, indtil forslaget er troværdigt. Du kan altid vende tilbage til det ufiltrerede abonnement ved at slå **Entitetsfiltrering** fra og genindlæse.

Hvis gamle observationer eller manuelle valg ikke længere passer til betjeningspanelet, kan du bruge **Nulstil indlærte data** på fanen **Entiteter**. Når du bekræfter, ryddes de indlærte oplysninger om, hvilke entiteter der bruges, samt manuelle fastgørelser, udeladelser og valg om at ignorere sikkerhedskontroller. Det aktive, fungerende filter bevares, og en ny scanning starter. Filteret bliver liggende som reserve, mens forslaget genopbygges.

I udviklingsudgaver af Panel Assistant-integrationen i version 1.1 med **Alle paneler → Entitetsfilter** kan du gennemgå resultaterne for betjeningspanelet og gemme valg på serveren. De valg ændrer ikke et panels aktive filter.

<a id="2-lighten-the-dashboard-itself"></a>

### 2. Gør betjeningspanelet lettere at vise

- Del et tæt pakket betjeningspanel op i fokuserede visninger. Undgå at indlæse kort, panelet aldrig bruger.
- Vælg helst indbyggede kort, hvis et brugerdefineret kort hele tiden animerer, opbygger et stort dokumenttræ eller hyppigt kører JavaScript.
- Hold øje med behandling af interaktioner, lange animationsbilleder og genindlæsninger af visningsmotoren. Hvis én visning dominerer, kan du forenkle den eller bruge panelets genindlæsningsknap som midlertidig løsning, mens du finder det krævende kort. Hvis panelets indbyggede genindlæsningsentitet er tilgængelig i Home Assistant, kan dens id ligne `button.<panel>_reload`.
- Test kamera- og grafkort for sig. Afkodning, historikforespørgsler og visning kan stå for det meste af belastningen, selv når entitetsfilteret virker.

<a id="3-reduce-unnecessary-updates-at-the-source"></a>

### 3. Begræns unødvendige opdateringer ved kilden

Entitetsfiltrering skåner panelet for entiteter, det ikke viser. Det reducerer ikke arbejdet for en entitet, panelet behøver. Hvis betjeningspanelet viser f.eks. en effektmåler, en Bluetooth-afstandssensor, en skabelon der ændrer sig hurtigt, eller en diagnoseentitet med mange opdateringer, så sænk kildens opdateringsfrekvens, hvis integrationen tillader det. Det kan også reducere arbejdet for historikregistreringen og databasen i hele Home Assistant-installationen.

Brug f.eks. frekvensbegrænsning og deltafiltre i ESPHome, rapporteringsintervaller i Zigbee, integrationens `scan_interval` eller mindre hyppige skabelonopdateringer. Kontrollér, at ændringen ikke gør en automatisering eller historikvisning mindre brugbar, før du bruger den alle steder.

<a id="4-match-the-remaining-dashboard-to-the-hardware"></a>

### 4. Tilpas resten af betjeningspanelet til hardwaren

Paneler med PX30 og RK3566 kan vise et fokuseret betjeningspanel godt, men ydelsen for en enkelt tråd er begrænset, og de har normalt kun 2 GB RAM. Entitetsfiltrering fjerner unødvendigt arbejde med tilstande, men en stor kamerastream, en kompleks animation eller en meget stor historikgraf kræver stadig ressourcer. Tilpas betjeningspanelet til panelets logiske skærmstørrelse, og afprøv den mest krævende visning. [Hardwaresiderne](/da/hardware/) sammenligner de understøttede paneler.

<a id="checklist"></a>

## Tjekliste

- [ ] Visningsmotoren opfylder betjeningspanelets krav, herunder Android-push fra Companion, hvis det er nødvendigt
- [ ] På paneler med lokalt filter er automatisk entitetsfiltrering slået til, og betjeningspanelet er scannet, gennemgået og filteret udtrykkeligt anvendt
- [ ] Alle faner, pop op-vinduer og betingede visninger blev brugt under indlæringen
- [ ] Entiteter, som brugerdefinerede kort eller skabeloner afhænger af, er fastgjort eller dækket på anden måde
- [ ] Filterkontrollerne er afklaret eller håndteret med et bevidst valg
- [ ] De samme visninger er sammenlignet før og efter filtrering med målekortene på fanen **Oversigt**
- [ ] Hvis siden går i stå uden filter, er begge kørsler registreret og valideret med målescriptet
- [ ] Krævende kort, kamerastreams og grafer er afprøvet enkeltvis
- [ ] Nødvendige entiteter med hyppige opdateringer er justeret ved kilden, hvor det er relevant
- [ ] På en NSPanel Pro med original Zigbee-software er `guard_process.sh` kontrolleret
- [ ] Genindlæsning er prøvet, også med filteret slået fra, hvis det kan styres lokalt

<a id="reference"></a>

## Baggrund

<a id="why-a-large-home-assistant-installation-can-slow-a-panel"></a>

### Hvorfor en stor Home Assistant-installation kan gøre et panel langsomt

Home Assistants brugerflade bruger et WebSocket-abonnement til den aktuelle tilstand og alle efterfølgende opdateringer for entiteterne, som brugeren har adgang til. Uden et begrænset entitetssæt modtager visningsmotoren langt flere data, end et afgrænset betjeningspanel bruger. JavaScripts hovedtråd skal fortolke meddelelserne, opdatere brugerfladens tilstandsmodel og afgøre, om noget synligt har ændret sig.

Billige paneler er særligt følsomme, fordi JavaScript, layout og tegning af siden i høj grad afhænger af én tråd i visningsmotoren. Ekstra CPU-kerner hjælper med andet arbejde, men fjerner ikke den forsinkelse. Med begrænset RAM forstyrrer den automatiske frigivelse af hukommelse mere og mere, efterhånden som WebViews hukommelsesforbrug vokser.

<a id="common-symptoms"></a>

### Almindelige symptomer

| Symptom                                                                                                                   | Sandsynlig årsag                                                                    |
| ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Forsinkede tryk, langsom navigation eller hakkende rulning                                                                | Hovedtråden er belastet af en stor entitetsstrøm, krævende kort eller begge dele    |
| Én visning er meget langsommere end de andre                                                                              | Krævende kort, videoafkodning, historikdata eller et stort dokumenttræ i visningen  |
| Hele betjeningspanelet bliver tomt, mens den øvrige brugerflade stadig vises                                              | WebView mangler hukommelse, eller visningsmotoren har fejlet                        |
| Visningen bliver gradvist dårligere over flere dage                                                                       | Stigende hukommelsesforbrug, fragmentering eller et kort, der ophober arbejde       |
| Entiteter holder op med at opdatere og viser derefter mange ændringer på én gang                                          | WebSocket-afbrydelse, ny forbindelse eller en visningsmotor, der ikke kan følge med |
| Lignende paneler opfører sig forskelligt                                                                                  | Forskelle i indhold, entitetsabonnement, WebView-version, oppetid eller varme       |
| En NSPanel Pro med original firmware begynder at hakke ca. ti timer efter opstart, og `guard_process.sh` optager én kerne | Den rekursive tildeling i producentens Zigbee-overvågning fører til `E2BIG`         |

JavaScript sættes kortvarigt på pause, når hukommelse, der ikke længere bruges, frigives. Tæt på hukommelsesgrænsen bliver pauserne længere og hyppigere. Det kan få visningen til at gå i stå, selv om Android-processen stadig kører.
