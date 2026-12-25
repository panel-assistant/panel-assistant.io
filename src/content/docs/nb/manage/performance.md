---
title: Ytelse
description: Få fart på et tregt veggpanel ved å filtrere entitetene, og finn deretter ut hva som fortsatt er tregt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Hvis panelet er tregt, slår du først på **Entitetsfiltrering**. Da får panelet bare de entitetene som Home Assistant har lært at dashbordet bruker. Vil du måle først, går du til [Finn ut hva som fortsatt er tregt](#find-what-is-still-slow).

<a id="1-filter-the-entities"></a>

## 1. Filtrer entitetene

Filteret fungerer bare med [innebygd visning](/nb/manage/built-in-renderer/). Behold den andre dashbordappen hvis du trenger pushvarsler fra Companion for Android.

Automatisk innlæring kan overse en entitet som et egendefinert kort eller en dynamisk mal trenger. Hvis kortet da slutter å oppdatere seg eller vises som utilgjengelig, [fester du entiteten](#if-a-card-stops-updating). Har du flere paneler, begynner du med et du ikke er avhengig av.

Velg **Besøk** på enhetssiden for panelet i Home Assistant, og se etter fanen **Entiteter**. Hvis fanen mangler, [styrer Panel Assistant 1.1 filteret](#if-panel-assistant-manages-the-filter).

Hvis fanen finnes, følger du disse trinnene. Hvis fanen forsvinner underveis, har Panel Assistant 1.1 tatt over, så hopp over resten.

1. Hvis panelet bruker en annen dashbordapp, åpner du **Konfigurer** og viser de avanserte innstillingene på kortet **Dashbord**. Velg **Innebygd visning (Panel Assistant)** under **Dashbordapp**.
2. På kortet **Innebygd visning** på siden **Konfigurer** slår du på **Entitetsfiltrering** og lar den stå på.
3. Åpne fanen **Entiteter**, og velg **Skann dashbordet nå**. Hvis det står **Skanner…** på knappen, venter du til skanningen er ferdig.
4. Åpne alle dashbordfanene, og bruk kontrollene, popupvinduene og det betingede innholdet på hver fane.
5. Gå gjennom listene over gjeldende entiteter, foreslåtte entiteter og utdaterte eller støyende entiteter. Velg **Festet** for hver entitet som [et egendefinert kort eller en mal trenger](/nb/manage/built-in-renderer/#templates-and-manual-pins), men som mangler i listene.
6. Løs eventuelle problemer som vises over listene ved kontroll av entitetsfilteret. Avgrens en bred eller dynamisk dashbordregel, eller ta et uttrykkelig valg og godta advarselen.
7. Hvis det står **Bruk regelsettet** eller **Aktiver automatiske oppdateringer** på knappen ved siden av **Skann dashbordet nå**, velger du den og bekrefter. Hvis det står **Abonnementet er oppdatert**, er filteret allerede i bruk.

<a id="if-a-card-stops-updating"></a>

### Hvis et kort slutter å oppdatere seg

La filteret stå på. Søk etter entiteten til kortet på fanen **Entiteter**, og velg **Festet**. Hvis fanen mangler, [fester du entiteten i Panel Assistant](#if-panel-assistant-manages-the-filter).

For å motta alle entiteter igjen slår du av **Entitetsfiltrering** på siden **Konfigurer** hvis innstillingen vises, og laster inn dashbordet på nytt. Hvis Panel Assistant 1.1 styrer filteret, fester du den manglende entiteten i stedet.

Hvis listene ikke lenger stemmer med dashbordet, kan du [slette innlærte data](/nb/manage/built-in-renderer/#reset-learned-data). Da løsnes også alle entitetene du har festet.

<a id="if-panel-assistant-manages-the-filter"></a>

### Hvis Panel Assistant styrer filteret

Dette krever Panel Assistant 1.1 og versjon 1.1 av panelappen. Panel Assistant tar først over når **Entitetsfiltrering** er slått på. Da forsvinner fanen **Entiteter** og innstillingen **Entitetsfiltrering** på selve panelet.

1. Hvis siden **Konfigurer** på panelet fortsatt viser at **Entitetsfiltrering** er slått av, slår du den på.
2. Åpne **Panel Assistant** i sidemenyen i Home Assistant, gå til **Alle paneler → Entitetsfilter**, og velg dashbordet.
3. Hvis et kort slutter å oppdatere seg, fester du entiteten til kortet der. Endringen sendes til alle paneler som bruker dashbordet. Det kan ta noen minutter.

<a id="2-lighten-the-dashboard"></a>

## 2. Gjør dashbordet lettere å vise

- Del et tettpakket dashbord opp i fokuserte visninger, og fjern kort panelet aldri trenger.
- Velg helst innebygde kort fremfor egendefinerte kort med stadige animasjoner eller mye JavaScript.
- Test kamera- og grafkort hver for seg. De kan være trege selv om filteret fungerer.
- Forenkle visninger som er mye tregere enn resten. **Last inn dashbordet på nytt** på enhetssiden for panelet er en midlertidig løsning.

<a id="3-slow-down-noisy-entities"></a>

## 3. Reduser oppdateringsfrekvensen for støyende entiteter

Filteret reduserer ikke oppdateringsfrekvensen for entiteter som dashbordet viser. Effektmålere, Bluetooth-avstandssensorer og maler som endres raskt, kan oppdateres svært ofte.

Reduser oppdateringsfrekvensen der integrasjonen tillater det. Bruk throttle- og deltafiltre i ESPHome, rapporteringsintervaller i Zigbee, `scan_interval` eller sjeldnere maloppdateringer. Sjekk at automatiseringene og historikkvisningene fortsatt fungerer før du gjør flere endringer.

<a id="4-match-the-dashboard-to-the-hardware"></a>

## 4. Tilpass dashbordet til maskinvaren

Paneler med PX30 og RK3566 kan vise et avgrenset dashbord godt, men de har vanligvis bare 2 GB RAM. Unngå store kamerastrømmer, komplekse animasjoner og svært store historikkgrafer. [Maskinvaresidene](/nb/hardware/) sammenligner de støttede panelene.

<a id="find-what-is-still-slow"></a>

## Finn ut hva som fortsatt er tregt

Velg **Besøk**, og åpne fanen **Dashbord** i panelappen. Bruk den samme dashbordvisningen i omtrent like lang tid før og etter hver endring. Sammenlign deretter målingene.

Bruk alltid **Besøk** når Panel Assistant 1.1 har tatt over styringen av panelet. På panelets egen adresse viser de tre første oppføringene nedenfor ingen sanntidsmålinger med mindre **REST API** er slått på.

- **Dashbordets responsivitet** viser innlastingstid, uventede omlastinger og forsinkelse ved trykk der WebView-målinger er tilgjengelige.
- **Tilstandsstrøm fra Home Assistant** viser antall oppdateringer per sekund og antall entiteter. Kortet kan også vise opptil tre entiteter med mest trafikk.
- **Ytelse** og **Prosessene som bruker mest** viser CPU-bruk, RAM-bruk, temperatur og de mest aktive prosessene der målingene er tilgjengelige.
- **Kamerastrøm** viser antall seere, bitrate og bildefrekvens på paneler som tilbyr et kamera.

Med en separat dashbordapp kan panelappen ikke måle forsinkelse ved trykk. Den viser CPU-bruken til visningsmotoren og Androids gjengivelsesmålinger bare med root-tilgang eller hjelperen.

Med innebygd visning viser **Sannsynlig årsak** under **Dashbordets responsivitet** årsaken og hvor sikker vurderingen er, hvis én årsak peker seg ut.

| Det du ser                                                                                                             | Sannsynlig årsak                                                         |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Forsinkede trykk eller hakkete rulling ved mange oppdateringer per sekund                                              | En stor entitetsstrøm, noen ganger også krevende kort                    |
| Forsinkede trykk eller hakkete rulling ved få oppdateringer                                                            | Krevende kort                                                            |
| Én visning er mye tregere enn de andre                                                                                 | Krevende kort, kameraer eller historikkgrafer                            |
| Visningen blir blank, eller visningsmotoren laster inn på nytt gjentatte ganger                                        | WebView har for lite minne, eller visningsmotoren svikter                |
| Entitetene slutter å oppdatere seg, og så kommer mange oppdateringer på én gang                                        | Et tilkoblingsbrudd eller en visningsmotor som ikke klarer å holde tritt |
| En NSPanel Pro med original fastvare blir treg omtrent ti timer etter oppstart, og `guard_process.sh` bruker én kjerne | [Feilen i Zigbee-overvåkingen](#nspanel-pro-check-the-zigbee-watchdog)   |

Hvis målingene slutter å endre seg fordi dashbordet er overbelastet, kan du [måle fra en datamaskin](/nb/reference/development-environment/#measuring-dashboard-performance-from-a-computer). Hvis årsaken fortsatt er uklar, kopierer du **Diagnostikkdump** (`/diag`) fra kortet **Funksjoner** inn i en feilrapport.

<a id="nspanel-pro-check-the-zigbee-watchdog"></a>

## NSPanel Pro: Sjekk Zigbee-overvåkingen

Eldre original fastvare for Sonoff NSPanel Pro kan ha en feil i produsentens `guard_process.sh`-skript. Se etter disse tegnene når panelet ellers står ubrukt:

- `guard_process.sh` bruker vedvarende nær 100 % av én CPU-kjerne. Prosessens minnebruk øker til langt over det normale nivået på rundt 9 MB.
- `zgateway` mangler eller kommer ikke lenger i gang igjen, slik at Zigbee blir utilgjengelig.
- En omstart hjelper, men belastningen kommer tilbake etter omtrent ti timer.

Skriptet med feilen kjører `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` hvert femte sekund.

En [undersøkelse fra fellesskapet](https://github.com/panel-assistant/android/issues/34) bekreftet feilen på en NSPanel Pro 120 med original fastvare 3.8.0.

Andre fastvareversjoner fra 1.x til 3.x kan være berørt, men det er ikke bekreftet. Fellesskapet fant ikke feilen ved gjennomgang av fastvare 4.0.12 og 4.6.0.

Panelets [Zigbee-statussensor](/nb/hardware/panels/sonoff/#zigbee-gateway) varsler om akkurat denne linjen.

:::caution
I den lenkede feilrapporten foreslår den som meldte inn feilen, en midlertidig løsning som bruker root og ADB til å endre produsentens skript. Prosjektet har ikke selv bekreftet at løsningen fungerer. Ikke bruk løsningen med mindre akkurat denne linjen forekommer én og bare én gang i skriptet.
:::

Hvis du reparerer skriptet:

1. Kontroller først at sikkerhetskopien inneholder data. Stopp før du endrer noe hvis treffet ikke er som forventet.
2. Behold filens eierskap, filrettigheter og SELinux-metadata.
3. Rull tilbake hvis omstarten eller kontrollen mislykkes.
4. Sett `/vendor` tilbake i skrivebeskyttet tilstand.
5. Sjekk `zgateway` og om den er tilgjengelig i Home Assistant.

En fastvareoppdatering som skriver over `/vendor`, fjerner rettelsen. Feilen kommer bare tilbake hvis den nye fastvaren fortsatt inneholder linjen.

<a id="remote-webview-debugging"></a>

## Ekstern WebView-feilsøking

Bruk kortet **Ekstern WebView-feilsøking** bare til å undersøke kildekoden til siden. Videresending over nettverket krever root. Uansett hvilken type dashbord du bruker, trykker du på **Stopp** på kortet når du er ferdig.

Hvis du bruker en separat dashbordapp, slår du først på appens egen innstilling for ekstern WebView-feilsøking og starter deretter dashbordet på nytt.

Med innebygd visning krever videresendingen **ADB over nettverket**. Så lenge innstillingen er på, kan det hende at hvem som helst på nettverket ditt kan styre panelet.

1. På siden **Konfigurer** på panelet slår du på **ADB over nettverket**, en avansert innstilling under **System**.
2. Start panelet på nytt.
3. Når du er ferdig, slår du av **ADB over nettverket** igjen.
