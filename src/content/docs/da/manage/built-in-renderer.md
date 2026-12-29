---
title: Den indbyggede visningsmotor
description: Sæt panelappens egen visning af betjeningspanelet op, filtrer entiteterne, og gendan visningen efter fejl.
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

Panelappen viser selv dit Home Assistant-betjeningspanel, så du behøver ingen separat app til det. Den guidede opsætning vælger den indbyggede visningsmotor for dig.

<a id="setting-it-up"></a>

## Opsætning

På et nyt eller nulstillet panel:

1. Vælg **Sæt op** på panelet, eller åbn opsætningssiden på en bærbar computer eller telefon. Med standardporten er adressen `http://<panel>:8888/setup`.
2. Log ind på Home Assistant på panelets skærm eller i browseren på computeren eller telefonen.
3. Vælg kontoens standard, et betjeningspanel eller en bestemt fane på et betjeningspanel.
4. Hvis opsætningen spørger om entitetsfiltrering, skal du vælge, om du vil bruge [entitetsfilteret](#entity-filter).

På et panel, der allerede er sat op:

1. Vælg **Besøg** på panelets enhedsside i Home Assistant, og åbn derefter **Konfigurér**.
2. Indtast Home Assistant-adressen under **Forbindelse til Home Assistant**, og vælg **Login i browser**. Det fungerer uden root.
3. Vis de avancerede indstillinger på kortet **Betjeningspanel**.
4. Vælg **Indbygget visningsmotor (Panel Assistant)** under **Betjeningspanelapp**.

Hvis betjeningspanelet har den forkerte størrelse, kan du ændre **Zoom (%)**, en avanceret indstilling med standardværdien 100 %, eller se [Skalering og tekststørrelse](/da/manage/display-sizing/).

Hvis panelet skal vende tilbage til hovedbetjeningspanelet, når ingen rører skærmen, skal du indstille **Tilbage til startpanelet ved inaktivitet (min)** på kortet **Indbygget visningsmotor**. `0` slår funktionen fra. **Startkontrolpanel** på kortet **Betjeningspanel** bestemmer, hvor panelet vender tilbage til.

<a id="show-a-page-you-built-yourself"></a>

## Vis en side, du selv har lavet

Et panel kan vise din egen webside i et almindeligt Home Assistant-dashboard. Det kan du gøre med Home Assistants indbyggede kort **Webside** uden at installere noget ekstra.

1. Læg siden i mappen `www` i din Home Assistant-konfiguration, f.eks. som `www/hallway.html`. Hvis du måtte oprette mappen, skal du genstarte Home Assistant.
2. Tilføj en visning til et dashboard i Home Assistant, og indstil dens **Layout** til **Panel (ét kort)**.
3. Tilføj et **Webside**-kort til visningen med adressen `/local/hallway.html`.
4. Vælg dette dashboard under **Startkontrolpanel** på panelets konfigurationsside. Angiv om nødvendigt dashboardets visning via indstillingen for brugerdefineret sti.

Siden fylder dashboardet under Home Assistants topbjælke, og [panelnotifikationer](/da/manage/notifications/) vises stadig oven på siden.

Alle, der kan få forbindelse til din Home Assistant, kan åbne filer i `www` uden at logge ind, så undlad at gemme adgangskoder og adgangstokens på siden. Hvis siden læser Home Assistant-entiteter via dashboardet, og [entitetsfilteret](#entity-filter) er aktiveret, skal du fastgøre disse entiteter.

<a id="entity-filter"></a>

## Entitetsfilter

Filteret får Home Assistant til kun at sende de entiteter til panelet, som betjeningspanelet bruger. Det er som regel [den ændring, der hjælper mest på et langsomt panel](/da/manage/performance/). Filteret virker kun med den indbyggede visningsmotor.

Filteret kan overse entiteter, som brugerdefinerede kort eller skabeloner har brug for. Det kan få kort til at forsvinde eller vise forældede oplysninger. Hvis du vil modtage alle entiteter igen, skal du slå **Entitetsfiltrering** fra på siden Konfigurér, hvis indstillingen vises, og genindlæse betjeningspanelet. Hvis Panel Assistant 1.1 administrerer filteret, skal du i stedet fastgøre den manglende entitet.

<a id="automatic-workflow"></a>

### Automatisk arbejdsgang

1. Vælg **Besøg** på panelets enhedsside, og åbn derefter **Konfigurér**. Slå **Entitetsfiltrering** til på kortet **Indbygget visningsmotor**. Hvis indstillingen mangler, skal du følge trinnene for Panel Assistant 1.1 nedenfor.
2. Åbn fanen **Entiteter**, og vælg **Scan betjeningspanelet nu**. Hvis fanen mangler, skal du følge de samme trin for version 1.1.
3. Åbn alle betjeningspanelets faner, og brug betjeningselementer, pop op-vinduer og betinget indhold på hver fane.
4. Gennemgå listerne over aktuelle og foreslåede entiteter samt entiteter, der er forældede eller giver mange unødige opdateringer. Løs eventuelle problemer, som kontrollen af entitetsfilteret viser over tabellerne.
5. Søg efter hver entitet, som brugerdefinerede kort eller skabeloner bruger indirekte, og vælg **Fastgjort** for den.
6. Hvis der står **Aktivér automatiske opdateringer** eller **Anvend regelsæt** på knappen ved siden af **Scan betjeningspanelet nu**, skal du vælge den og bekræfte. **Abonnementet er ajour** betyder, at filteret allerede er i brug.
7. Afprøv alle betjeningspanelets faner, og fastgør entiteten for alt, hvad der mangler. Gennemgå listerne igen, hver gang du ændrer betjeningspanelet.

![Fanen Entiteter i panelets webgrænseflade med abonnementsfilteret, de entiteter, panelet abonnerer på, og de foreslåede entiteter](/screenshots/ui-entities-dark.png)

Med Panel Assistant 1.1 og panelapp 1.1 kan Panel Assistant overtage styringen, når **Entitetsfiltrering** er slået til. Fanen **Entiteter** og indstillingen **Entitetsfiltrering** forsvinder så.

Åbn **Panel Assistant** i sidebjælken og derefter **Alle paneler → Entitetsfilter**, og vælg betjeningspanelet. Hvis et kort forsvinder eller ikke længere opdateres, skal du [fastgøre dets entitet der](/da/manage/performance/#if-panel-assistant-manages-the-filter).

<a id="templates-and-manual-pins"></a>

### Skabeloner og manuel fastgørelse

Fastgør alle entiteter, som en skabelon returnerer som kort. Panelet kan ikke selv finde dem, og de bliver heller ikke tilføjet, hvis du vælger at fortsætte efter en kontrol af entitetsfilteret. Entiteter, som en skabelon kun læser, behøver du ikke at fastgøre.

<a id="when-the-panel-holds-the-dashboard"></a>

### Når panelet venter med at åbne betjeningspanelet

Panelet kan vise en venteskærm, mens filteret endnu ikke er klar. Efter ca. 90 sekunder kan det åbne betjeningspanelet uden filter og fortsætte med at kontrollere filteret i baggrunden.

Panelet kan bede dig om at træffe et valg. Du kan se bort fra de regler, der må ignoreres, og fortsætte, slå filtreringen fra eller gennemgå reglerne. Hvis du vil gennemgå dem, skal du vælge **Åbn entitetsindstillinger** eller åbne `http://<panel>:8888/entities` fra en anden enhed.

Du kan slå ignorerede regler til igen på siden Entiteter. Efter en opdatering af panelappen kan panelet selv vælge at ignorere nogle regler.

<a id="reset-learned-data"></a>

### Nulstilling af indlærte data

Brug **Nulstil indlærte data** på siden Entiteter, hvis forslagene er misvisende. Det rydder dine manuelle fastgørelser og udeladelser, dine valg om at ignorere sikkerhedskontroller og alt, hvad panelet har lært om betjeningspanelet. Det aktive filter bevares.

<a id="startup-and-recovery"></a>

## Opstart og genoprettelse

Træk ned helt fra skærmens øverste kant for at genindlæse betjeningspanelet. I panelapp 1.0 skal du trække ned to gange hurtigt efter hinanden for at genindlæse hele siden.

| Det ser du                                                                                                              | Det skal du gøre                                                                                                                                                                                           |
| ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Opretter forbindelse til Home Assistant igen…** eller en meddelelse om, at Home Assistant lukker ned eller er offline | Vent. Panelet bliver ved med at prøve.                                                                                                                                                                     |
| Loginvejledning                                                                                                         | Home Assistant afviste dit login. Følg vejledningen.                                                                                                                                                       |
| **Home Assistant skal opgraderes**                                                                                      | Opgrader Home Assistant til 2026.4.2 eller nyere, og vælg derefter **Prøv igen**.                                                                                                                          |
| **Panelets webviser er for gammel**                                                                                     | [Opdatér WebView](/da/hardware/guides/update-the-webview/). Hvis meddelelsen stadig vises, skal du genstarte panelet. Det er ikke nok at vælge **Prøv igen**, for at panelet kan registrere en ny WebView. |
| Administratorens startskærm i stedet for betjeningspanelet                                                              | Betjeningspanelets side blev ved med at gå ned. Se [fejlfinding](/da/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).                                                  |

<a id="dashboard-appearance-and-the-android-lock"></a>

## Betjeningspanelets udseende og Android-låsen

Disse funktioner findes i de avancerede indstillinger på siden Konfigurér:

| Indstilling                                                                  | Hvad den gør                                                                                                                                                                                                                                                                                                                                                                                           |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Skjul navigationen i Home Assistant (indbygget)** (slået fra som standard) | Beder Home Assistant om at skjule sin egen navigation. Kun i den indbyggede visningsmotor. Låser ikke Android.                                                                                                                                                                                                                                                                                         |
| **Skjul Android-systemlinjer** (slået til som standard)                      | Skjuler Androids status- og navigationslinjer. Stryg ind fra en kant for at vise dem igen. Kun i den indbyggede visningsmotor. Forhindrer ikke, at nogen forlader appen.                                                                                                                                                                                                                               |
| **Lås Android til betjeningspanelet** (slået fra som standard)               | Skjuler Androids systemlinjer og vender tilbage til betjeningspanelet inden for ca. tre sekunder, hvis en anden app eller oversigten over seneste apps åbnes. Kræver [root og netværksfejlfinding](/da/hardware/guides/root-access/) og har ingen virkning uden root. Det gør det sværere at bruge panelet til andre formål, men beskytter ikke mod en person, der er fast besluttet på at omgå låsen. |

Slå først **Skjul navigationen i Home Assistant (indbygget)** til, når ingen længere har brug for navigationen på panelet.

Før du slår **Lås Android til betjeningspanelet** til, skal du afprøve mulighederne for at låse op:

- siden Konfigurér
- kontakten **Android-lås til betjeningspanelet** på panelets enhed i Home Assistant, som er deaktiveret ved oprettelsen, så aktivér den først
- `adb`
- syv hurtige tryk i øverste venstre hjørne, som slår låsen fra
- de 60 sekunder efter en genstart, hvor panelet er ulåst, før låsen træder i kraft igen.

Med panelappen og integrationen i version 1.1 kan du under **Alle paneler → Indstillinger → Indbygget visningsmotor** vælge fælles værdier for betjeningspanelets tema, tilbagevenden til startpanelet ved inaktivitet, Androids systemlinjer og Home Assistants navigation. Det enkelte panel kan beholde sin egen værdi.

<a id="gestures"></a>

## Bevægelser

I Panel Assistant 1.1 med panelapp 1.1 vælger du på kortet **Bevægelser** under **Alle paneler → Indstillinger**, hvad hver bevægelse gør på alle paneler. Hvis du vil ændre indstillingen for ét panel, skal du vælge **Indstil for dette panel** på kortet **Bevægelser** på panelets side Konfigurér.

Som standard sker der kun noget, når du trækker ned fra overkanten. Du kan indstille følgende bevægelser:

- træk ned fra overkanten eller stryg ind fra venstre eller højre kant
- stryg i en vilkårlig retning med to fingre eller dobbelttryk med to fingre
- hold fingeren i et af hjørnerne
- vink.

En bevægelse kan skifte visning på betjeningspanelet, åbne eller genindlæse et betjeningspanel, styre skærmen eller lysstyrken eller starte Assist. Den kan også tænde eller slukke lyset i panelets område, køre et script eller en automatisering i Home Assistant eller sende en bevægelseshændelse.

Du kan ikke ændre, hvad der sker, når du stryger op fra underkanten, trykker syv gange i øverste venstre hjørne eller rører skærmen for at vække den.

<a id="theming"></a>

## Tema

Vælg **Betjeningspanelets tema** på siden Konfigurér under **Indbygget visningsmotor**:

- **Følg Home Assistant** (standard) lader Home Assistant vælge mellem lyst og mørkt.
- **Omgivende lys** følger lyset i rummet og kræver, at Automatisk lysstyrke er slået til. Et skift kræver et helt minut med vedvarende lys eller mørke.
- **Mørkt** og **Lyst** giver en fast visning.

Med **Følg Home Assistant** afhænger udgangspunktet af Android-versionen:

- **Android 13 og nyere:** følger systemets indstilling løbende.
- **Android 10 til 12:** følger systemets indstilling, når betjeningspanelet indlæses.
- **Android 9 og ældre:** følger indstillingen **Mørk tilstand** under **Skærm** på siden Konfigurér.

Home Assistant kan stadig tilsidesætte panelets valg, f.eks. med et tema, der kun har én tilstand.

<a id="limits"></a>

## Begrænsninger

- Visningsmotoren kræver **Home Assistant 2026.4.2 eller nyere**.
- Den kræver en [opdateret Android System WebView](/da/hardware/guides/update-the-webview/) med understøttelse af WebMessage-lyttere og scripts ved dokumentstart.
- Den viser én Home Assistant-server pr. betjeningspanel.
- Den modtager ikke Companion-appens Android-pushmeddelelser. Med panelappen og integrationen i version 1.1 understøtter den [meddelelseskort på panelet](/da/manage/notifications/).
- Den har ingen filvælger eller afspilning via casting. Video i fuld skærm på betjeningspanelet fungerer.
- HTTPS med en privat certifikatudsteder fungerer, når du har installeret udstederens certifikat på panelet.

[Stemmestyring med Assist](/da/manage/voice-assistant/) fungerer med alle apps til betjeningspanelet på et panel med mikrofon.

<a id="using-a-separate-dashboard-app-instead"></a>

## Brug en separat app til betjeningspanelet

Brug en separat app, hvis du har brug for flere Home Assistant-servere eller Companion-appens pushmeddelelser.

1. Åbn siden Konfigurér, og vis de avancerede indstillinger på kortet **Betjeningspanel**.
2. Vælg den anden installerede app under **Betjeningspanelapp**. Ændringen træder i kraft med det samme. Vælg ikke **Automatisk**, da den indstilling bruger den indbyggede visningsmotor, når den er klar.
