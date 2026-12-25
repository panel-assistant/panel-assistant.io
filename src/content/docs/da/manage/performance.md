---
title: Ydeevne
description: Gør et langsomt vægpanel hurtigere ved at filtrere dets entiteter, og find derefter ud af, hvad der stadig er langsomt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Hvis dit panel er langsomt, skal du først slå **Entitetsfiltrering** til. Så sender Home Assistant kun de entiteter til panelet, som det har lært, at betjeningspanelet bruger. Vil du måle først, så gå til [Find ud af, hvad der stadig er langsomt](#find-what-is-still-slow).

<a id="1-filter-the-entities"></a>

## 1. Filtrér entiteterne

Filteret virker kun med [den indbyggede visningsmotor](/da/manage/built-in-renderer/). Behold din anden app til betjeningspanelet, hvis du har brug for pushnotifikationer fra Companion til Android.

Den automatiske indlæring kan overse en entitet, som et brugerdefineret kort eller en dynamisk skabelon har brug for. Hvis kortet derefter holder op med at opdatere eller vises som utilgængeligt, så [fastgør dets entitet](#if-a-card-stops-updating). Hvis du har flere paneler, så start med et, du ikke er afhængig af.

Vælg **Besøg** på panelets enhedsside i Home Assistant, og se efter fanen **Entiteter**. Hvis fanen mangler, [styrer Panel Assistant 1.1 filteret](#if-panel-assistant-manages-the-filter).

Hvis fanen findes, skal du følge disse trin. Hvis fanen forsvinder undervejs, har Panel Assistant 1.1 overtaget styringen, så spring resten over.

1. Hvis panelet bruger en anden app til betjeningspanelet, skal du åbne **Konfigurér** og vise de avancerede indstillinger på kortet **Betjeningspanel**. Vælg **Indbygget visningsmotor (Panel Assistant)** under **Betjeningspanelapp**.
2. Slå **Entitetsfiltrering** til på kortet **Indbygget visningsmotor** på siden **Konfigurér**, og lad den være slået til.
3. Åbn fanen **Entiteter**, og vælg **Scan betjeningspanelet nu**. Hvis der står **Scanner…** på knappen, så vent, til scanningen er færdig.
4. Åbn alle betjeningspanelets faner, og brug betjeningselementer, pop op-vinduer og betinget indhold på hver fane.
5. Gennemgå listerne over aktuelle, foreslåede og forældede eller støjende entiteter. Vælg **Fastgjort** for alle entiteter, som [et brugerdefineret kort eller en skabelon har brug for](/da/manage/built-in-renderer/#templates-and-manual-pins), men som mangler på listerne.
6. Løs eventuelle problemer, som kontrollen af entitetsfilteret viser over listerne. Afgræns en bred eller dynamisk regel i betjeningspanelet, eller træf et udtrykkeligt valg, og acceptér advarslen.
7. Hvis der står **Anvend regelsæt** eller **Aktivér automatiske opdateringer** på knappen ved siden af **Scan betjeningspanelet nu**, skal du vælge den og bekræfte. Hvis der står **Abonnementet er ajour**, er filteret allerede i brug.

<a id="if-a-card-stops-updating"></a>

### Hvis et kort holder op med at opdatere

Lad filteret være slået til. Søg efter kortets entitet på fanen **Entiteter**, og vælg **Fastgjort**. Hvis fanen mangler, så [fastgør entiteten i Panel Assistant](#if-panel-assistant-manages-the-filter).

Hvis du vil modtage alle entiteter igen, skal du slå **Entitetsfiltrering** fra på siden **Konfigurér**, hvis indstillingen vises, og genindlæse betjeningspanelet. Hvis Panel Assistant 1.1 styrer filteret, skal du i stedet fastgøre den manglende entitet.

Hvis listerne ikke længere passer til betjeningspanelet, kan du [nulstille de indlærte data](/da/manage/built-in-renderer/#reset-learned-data). Det fjerner også dine fastgørelser.

<a id="if-panel-assistant-manages-the-filter"></a>

### Hvis Panel Assistant styrer filteret

Det kræver Panel Assistant 1.1 og panelappen i version 1.1. Panel Assistant overtager først styringen, når **Entitetsfiltrering** er slået til. Derefter forsvinder panelets egen fane **Entiteter** og indstillingen **Entitetsfiltrering**.

1. Hvis **Entitetsfiltrering** stadig vises som slået fra på panelets side **Konfigurér**, skal du slå den til.
2. Åbn **Panel Assistant** i sidebjælken i Home Assistant, gå til **Alle paneler → Entitetsfilter**, og vælg betjeningspanelet.
3. Hvis et kort holder op med at opdatere, skal du fastgøre dets entitet der. Ændringen sendes til alle paneler, der bruger det pågældende betjeningspanel. Det kan tage et par minutter.

<a id="2-lighten-the-dashboard"></a>

## 2. Gør betjeningspanelet lettere at vise

- Del et tæt pakket betjeningspanel op i fokuserede visninger, og fjern kort, panelet aldrig har brug for.
- Vælg helst indbyggede kort frem for brugerdefinerede kort, der konstant viser animationer eller kører meget JavaScript.
- Test kamera- og grafkort for sig. De kan være langsomme, selv når filteret virker.
- Forenkl visninger, der er meget langsommere end resten. **Genindlæs betjeningspanel** på panelets enhedsside er en midlertidig løsning.

<a id="3-slow-down-noisy-entities"></a>

## 3. Sænk opdateringsfrekvensen for støjende entiteter

Filteret sænker ikke opdateringsfrekvensen for de entiteter, betjeningspanelet viser. Effektmålere, Bluetooth-afstandssensorer og skabeloner, der ændrer sig hurtigt, kan opdatere meget ofte.

Sænk opdateringsfrekvensen, hvor integrationen tillader det. Brug throttle- og deltafiltre i ESPHome, rapporteringsintervaller i Zigbee, `scan_interval` eller mindre hyppige skabelonopdateringer. Kontrollér, at dine automatiseringer og historikvisninger stadig fungerer, før du ændrer mere.

<a id="4-match-the-dashboard-to-the-hardware"></a>

## 4. Tilpas betjeningspanelet til hardwaren

Paneler med PX30 og RK3566 kan vise et fokuseret betjeningspanel godt, men har normalt kun 2 GB RAM. Undgå store kamerastreams, komplekse animationer og meget store historikgrafer. [Hardwaresiderne](/da/hardware/) sammenligner de understøttede paneler.

<a id="find-what-is-still-slow"></a>

## Find ud af, hvad der stadig er langsomt

Vælg **Besøg**, og åbn derefter fanen **Betjeningspanel** i panelappen. Brug den samme visning i betjeningspanelet i omtrent lige lang tid før og efter hver ændring. Sammenlign derefter tallene.

Brug altid **Besøg**, når Panel Assistant 1.1 har overtaget styringen af panelet. På panelets egen adresse viser de første tre punkter nedenfor ingen liveværdier, medmindre **REST API** er slået til.

- **Betjeningspanelets reaktionstid** viser indlæsningstid, uventede genindlæsninger og forsinkelse ved tryk, hvor WebView leverer målinger.
- **Tilstandsstrøm fra Home Assistant** viser opdateringer pr. sekund og antal entiteter. Kortet kan også vise op til tre entiteter med mest trafik.
- **Ydeevne** og **Processer med størst forbrug** viser CPU, RAM, temperatur og de mest aktive processer, når målingerne er tilgængelige.
- **Kamerastream** viser antal seere, bitrate og billedfrekvens på et panel, der tilbyder et kamera.

Med en separat app til betjeningspanelet kan panelappen ikke måle forsinkelse ved tryk. Den viser kun visningsmotorens CPU-forbrug og Androids målinger af gengivelsen, hvis du har rootadgang eller bruger hjælperen.

Med den indbyggede visningsmotor angiver **Sandsynlig årsag** under **Betjeningspanelets reaktionstid** en mulig årsag, og hvor sikker vurderingen er, når én årsag skiller sig ud.

| Det oplever du                                                                                                         | Sandsynlig årsag                                                        |
| ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Forsinkede tryk eller hakkende rulning ved mange opdateringer pr. sekund                                               | En stor entitetsstrøm, nogle gange også krævende kort                   |
| Forsinkede tryk eller hakkende rulning ved få opdateringer                                                             | Krævende kort                                                           |
| Én visning er meget langsommere end de andre                                                                           | Krævende kort, kameraer eller historikgrafer                            |
| Visningen bliver tom, eller visningsmotoren genindlæser igen og igen                                                   | WebView mangler hukommelse, eller visningsmotoren svigter               |
| Entiteter holder op med at opdatere, og derefter kommer mange opdateringer på én gang                                  | En afbrudt forbindelse eller en visningsmotor, der ikke kan følge med   |
| En NSPanel Pro med original firmware bliver langsom ca. ti timer efter opstart, og `guard_process.sh` optager én kerne | [Fejlen i Zigbee-overvågningen](#nspanel-pro-check-the-zigbee-watchdog) |

Hvis tallene holder op med at ændre sig, fordi betjeningspanelet er overbelastet, så [mål fra en computer](/da/reference/development-environment/#measuring-dashboard-performance-from-a-computer). Hvis årsagen stadig er uklar, skal du kopiere **Diagnostikrapport** (`/diag`) fra kortet **Funktioner** ind i en fejlrapport.

<a id="nspanel-pro-check-the-zigbee-watchdog"></a>

## NSPanel Pro: Kontrollér Zigbee-overvågningen

Ældre original firmware til Sonoff NSPanel Pro kan have en fejl i producentens script `guard_process.sh`. Se efter disse tegn på et panel, der ellers er inaktivt:

- `guard_process.sh` bliver ved med at bruge tæt på 100 % af én CPU-kerne. Processen vokser til langt over de normale ca. 9 MB.
- `zgateway` mangler eller kommer ikke længere i gang igen, så Zigbee er utilgængelig.
- Genstart hjælper, men belastningen vender tilbage efter ca. ti timer.

Det fejlbehæftede script kører `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` hvert femte sekund.

En [undersøgelse fra fællesskabet](https://github.com/panel-assistant/android/issues/34) bekræftede fejlen på en NSPanel Pro 120 med original firmware 3.8.0.

Andre firmwareversioner fra 1.x til 3.x kan være berørt, men det er ikke bekræftet. Fællesskabet fandt ikke fejlen ved gennemgang af firmware 4.0.12 og 4.6.0.

Panelets [Zigbee-statussensor](/da/hardware/panels/sonoff/#zigbee-gateway) advarer om netop denne linje.

:::caution
I den linkede fejlrapport beskriver brugeren, der indberettede fejlen, en midlertidig løsning, som bruger root og ADB til at ændre producentens script. Projektet har ikke valideret løsningen uafhængigt. Brug den kun, hvis den nøjagtige linje forekommer præcis én gang i scriptet.
:::

Hvis du retter scriptet:

1. Kontrollér først, at sikkerhedskopien indeholder data. Stop, før du ændrer noget, hvis du ikke finder det, du forventer.
2. Bevar filens ejerskab, filrettigheder og SELinux-metadata.
3. Rul ændringen tilbage, hvis genstarten eller kontrollen mislykkes.
4. Sæt `/vendor` tilbage til skrivebeskyttet tilstand.
5. Kontrollér `zgateway` og dens tilgængelighed i Home Assistant.

En firmwareopdatering, der overskriver `/vendor`, fjerner rettelsen. Fejlen vender kun tilbage, hvis den nye firmware stadig indeholder linjen.

<a id="remote-webview-debugging"></a>

## Fjernfejlfinding af WebView

Brug kun kortet **Fjernfejlfinding af WebView** til at undersøge sidens kildekode. Videresendelsen over netværket kræver root. Uanset hvilken type betjeningspanel du bruger, skal du trykke på **Stop** på kortet, når du er færdig.

Hvis du bruger en separat app til betjeningspanelet, skal du først aktivere appens egen indstilling for fjernfejlfinding af WebView og derefter starte betjeningspanelet igen.

Med den indbyggede visningsmotor kræver videresendelsen **ADB over netværket**. Mens indstillingen er slået til, kan alle på dit netværk muligvis styre panelet.

1. Slå **ADB over netværket** til på panelets side **Konfigurér**. Det er en avanceret indstilling under **System**.
2. Genstart panelet.
3. Slå **ADB over netværket** fra igen, når du er færdig.
