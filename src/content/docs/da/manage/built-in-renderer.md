---
title: Den indbyggede visningsmotor
description: Sådan viser panelappen selv dit Home Assistant-betjeningspanel, genopretter visningen efter fejl og filtrerer de entiteter, den modtager.
---

Panelappen viser dit Home Assistant-betjeningspanel i sin egen WebView. Efter en genstart af appen kan den hurtigt åbne det seneste betjeningspanel, som Home Assistant har bekræftet for samme server, konto og valg af startpanel. Imens opdaterer appen listen over betjeningspaneler i baggrunden. Hvis Home Assistant melder, at betjeningspanelet er fjernet, eller at kontoens standardvalg er ændret, skifter panelet til det aktuelle valg.

Mens betjeningspanelet kører, kan appen opdage, at forbindelsen er gået i stå, frigøre hukommelse, som WebView har optaget, og begrænse følgerne af nedbrud i visningsmotoren. Den indbyggede forbindelse gør det også muligt at filtrere betjeningspanelets entiteter. Panelet fungerer fortsat med én app, som skal installeres og opdateres.

Den indbyggede visningsmotor er det anbefalede valg til visning af betjeningspanelet og vælges i den guidede opsætning. Du kan også bruge en separat app til betjeningspanelet, f.eks. hvis panelet skal kunne bruge flere Home Assistant-servere eller modtage Companion-appens Android-pushmeddelelser (se [Begrænsninger](#limits)). Hvis panelet har en mikrofon, håndterer dets egen [stemmeassistent](/da/manage/voice-assistant/) stemmestyringen med Assist, uanset hvilken app der viser betjeningspanelet.

<a id="startup-and-recovery"></a>

## Opstart og genoprettelse

Visningsmotoren bruger Home Assistants dokumenterede grænseflade `?external_auth=1`, så panelappen kan se, hvornår betjeningspanelet har oprettet forbindelse. Den gør følgende:

- Genåbner det senest bekræftede betjeningspanel efter en genstart af appen, mens den opdaterer Home Assistants liste over betjeningspaneler i baggrunden. Først kører en kort kompatibilitetskontrol. Det gemte betjeningspanel er knyttet til serveren, kontoen og det konfigurerede betjeningspanel. Panelet bruger et udtrykkeligt valgt betjeningspanel eller en valgt fane, når valget er tilgængeligt.
- Sætter betjeningspanelet på pause, mens skærmen er slukket, og genoptager det, når skærmen vågner. Hvis siden stadig indlæses, når skærmen slukkes, får den kort tid til at fortsætte før pausen.
- Genindlæser et betjeningspanel, som er åbnet, men aldrig fik forbindelse. Efter gentagne fejl øges tiden mellem forsøgene, og panelet viser **Opretter forbindelse til Home Assistant igen…**, frem for browserens fejlside.
- Gentager kontroller, der kan lykkes igen, med stigende ventetid. Hvis login afvises permanent, stopper forsøgene, og panelet viser, hvordan du logger ind via browseren. Hvis Home Assistant-versionen er for gammel, eller WebView er inkompatibel, viser panelet, hvad der skal opdateres, og venter på opdateringen.
- Frigør optaget hukommelse ved at genindlæse siden, mens skærmen er slukket.
- Håndterer nedbrud i visningsmotoren og begrænser antallet af nye forsøg. Hvis siden bliver ved med at gå ned, vender panelet tilbage til administrationsmenuen.
- Viser en meddelelse direkte i panelappen, når Home Assistant melder, at det lukker ned, eller går offline. Meddelelsen forsvinder først, når panelet har bekræftet, at Home Assistant er tilbage.

Med standardbevægelsen kan du trække ned fra skærmens øverste kant for at opdatere visningen. Træk ned to gange hurtigt efter hinanden for at genindlæse hele siden. Visningsmotoren kan også vende tilbage til startpanelet efter en periode uden aktivitet, afspille kamerastreams automatisk og bruge HTTPS med en privat certifikatudsteder, som brugeren har installeret. Med **Skjul Android-systemlinjer** fylder betjeningspanelet skærmen helt ud. Stryg ind fra en kant for at få systemlinjerne frem igen. På paneler med appens egen navigationslinje henter **Betjeningspanel** visningen frem uden at genindlæse den. **Genindlæs betjeningspanelet** er en særskilt handling ved fejl.

I Panel Assistant 1.1 med panelapp 1.1 vælger du på kortet **Bevægelser** under **Alle paneler → Indstillinger**, hvad hver bevægelse gør på alle paneler. Du kan trække ned fra overkanten, stryge ind fra venstre eller højre kant, stryge i en vilkårlig retning med to fingre, dobbelttrykke med to fingre, holde fingeren i et hjørne eller vinke. Mulige handlinger er bl.a. at gå tilbage, skifte til næste eller forrige visning, åbne et betjeningspanel, genindlæse, vække eller slukke skærmen, ændre lysstyrken og starte Assist. Andre handlinger køres i Home Assistant: tænd eller sluk lyset i panelets område, kør et script eller en automatisering, eller send en bevægelseshændelse. Panel Assistant bruger panelets navn og område, så det samme valg virker i alle rum. En bevægelse med en af disse handlinger vises også på panelets hændelsesentitet **Bevægelse**, så en automatisering kan reagere på den. Som standard har kun trækket ned fra overkanten en handling. På siden **Konfigurér** kan du under **Bevægelser på dette panel** vælge en særskilt handling for hver bevægelse. Resten følger **Alle paneler**. Stryg op fra underkanten, syv tryk i øverste venstre hjørne og berøring for at vække skærmen fungerer ens på alle paneler.

**Zoom (%)** ændrer visningens størrelse. Standardværdien er 100 %. Visningsmotoren tilføjer et punkt (**App-indstillinger**) til Home Assistants sidebjælke, som åbner panelets konfigurationsside. Ved første kørsel skjuler den den fastgjorte sidebjælke og holder forbindelsen aktiv uden brugeraktivitet. Du kan åbne sidebjælken eller ændre disse standardvalg senere. Med den særskilte indstilling **Skjul navigationen i Home Assistant (indbygget)** beder panelet Home Assistant om at fjerne sin navigation, mens den indbyggede kiosktilstand er aktiv. Hvis visningen blot har den forkerte størrelse, kan du se [Skalering og tekststørrelse](/da/manage/display-sizing/).

<a id="requirements-and-compatibility"></a>

## Krav og kompatibilitet

Den indbyggede visningsmotor kræver begge dele:

- **Home Assistant 2026.4.2 eller nyere**.
- Android System WebView med understøttelse af WebMessage-lyttere og scripts ved dokumentstart til Home Assistants indbyggede værtsgrænseflade.

For de fleste er en opdateret Android System WebView tilstrækkelig. Panelappen kontrollerer disse WebView-funktioner og Home Assistant-versionen, før den indlæser betjeningspanelet. Hvis Home Assistant midlertidigt er utilgængelig, kan appen genbruge en kompatibel version, som den tidligere har bekræftet på samme Home Assistant-adresse.

Hvis panelet viser **Home Assistant skal opgraderes**, skal du opdatere Home Assistant og vælge **Prøv igen**. Det kan kun afhjælpes ved at opdatere Home Assistant.

Hvis panelet viser, at dets webviser er for gammel (<span lang="en">**This panel’s web viewer is too old**</span>), skal du følge vejledningen i [opdatering af WebView](/da/hardware/guides/update-the-webview/). Når du starter en opdatering af panelappen i Home Assistant, kan den også installere en verificeret, kompatibel WebView, hvis panelet tillader det. På andre paneler skal du bruge metoden i vejledningen. Vælg **Prøv igen** efter opdateringen af WebView.

Den indbyggede visningsmotor beholder den samme isolerede forbindelse mellem appen og websiden, hvis kompatibilitetskontrollen mislykkes. En anden app til betjeningspanelet kan hjælpe, hvis Home Assistant ikke kan opdateres. Apps, der bruger samme system-WebView, er stadig afhængige af dens funktioner.

<a id="setting-it-up"></a>

## Opsætning

Vælg **Sæt op** på et nyt eller nulstillet panel, eller åbn opsætningssiden på en computer eller telefon (f.eks. `http://<panel>:8888/setup` med standardporten). Den guidede opsætning vælger visningsmotoren, logger ind på Home Assistant og vælger kontoens standard, et betjeningspanel eller en bestemt fane. På paneler med lokale indstillinger til entitetsfiltrering spørger opsætningen også til filtrering, før det første betjeningspanel indlæses. Godkendelsen foregår i administratorens browser, så du ikke skal indtaste loginoplysninger på panelet.

På et panel, der allerede er sat op, vælger du **Besøg** på panelets enhedsside i Home Assistant og åbner **Konfigurér**. Indtast Home Assistant-adressen under **Forbindelse til Home Assistant**, vælg **Login i browser**, og vælg derefter **Indbygget visningsmotor (Panel Assistant)** under **Betjeningspanelapp**.

I panelapp 1.0.7 vises webgrænsefladens relevante punkter på engelsk, bl.a. <span lang="en">**Configure**, **Home Assistant connection**, **Browser sign-in**, **Dashboard app**, **Built-in renderer (Panel Assistant)**, **Dashboard**, **Entity filtering**, **Entities**, **Scan dashboard now**, **Apply policy set** og **Reset learned data**</span>.

<a id="dashboard-appearance-and-the-android-lock"></a>

## Betjeningspanelets udseende og Android-låsen

De avancerede indstillinger på siden **Konfigurér** har tre uafhængige funktioner:

| Indstilling                                                                  | Hvad den ændrer                                                                                                                                                                                                                                                                                                                                        | Hvad den ikke ændrer                                                                                                                                                                                                  |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Skjul navigationen i Home Assistant (indbygget)** (slået fra som standard) | Beder Home Assistants brugerflade om at skjule sin egen navigation, når forbindelsen er oprettet. Kun i den indbyggede visningsmotor.                                                                                                                                                                                                                  | Den låser ikke Android, skjuler ikke Androids systemlinjer og indsætter eller ændrer ikke CSS på betjeningspanelet. Hvis Home Assistant afviser eller ikke understøtter anmodningen, vises betjeningspanelet uændret. |
| **Skjul Android-systemlinjer** (slået til som standard)                      | Skjuler Androids status- og navigationslinjer, så betjeningspanelet fylder hele skærmen. Stryg ind fra en kant for at vise dem igen. Kun i den indbyggede visningsmotor.                                                                                                                                                                               | Den forhindrer ikke, at nogen forlader appen, og skjuler ikke Home Assistants egne menuer og navigation.                                                                                                              |
| **Lås Android til kontrolpanelet** (slået fra som standard)                  | Når root og netværksfejlfinding er tilgængelige, skjules Androids systemlinjer, og panelet vender tilbage til det valgte betjeningspanel inden for ca. tre sekunder, hvis en anden app eller oversigten over seneste apps åbnes. Det gør det sværere at forlade appen ved et tilfælde, men hindrer ikke en person, der bevidst forsøger at omgå låsen. | Den ændrer ikke betjeningspanelets udseende og har ingen virkning uden root. Efter en genstart er panelet ulåst i 60 sekunder til genoprettelse, hvorefter den gemte lås træder i kraft igen.                         |

Hvis ingen længere har brug for Home Assistants navigation på panelet, kan du slå **Skjul navigationen i Home Assistant (indbygget)** til for at få en enklere visning. **Skjul Android-systemlinjer** er allerede slået til. Slå kun Android-låsen til, hvis du vil gøre det sværere at forlade appen ved et tilfælde, og afprøv først, hvordan du kan låse op: siden **Konfigurér**, kontakten i Home Assistant, `adb`, syv hurtige tryk øverst til venstre eller de 60 sekunder efter en genstart.

Med panelappen og integrationen i version 1.1 kan du under **Alle paneler → Indstillinger → Indbygget visningsmotor** i Panel Assistant vælge fælles værdier for betjeningspanelets tema, tilbagevenden til startpanelet ved inaktivitet, Androids systemlinjer og Home Assistants navigation. Det enkelte panel kan beholde sin egen værdi for hver indstilling og derefter gå tilbage til den fælles værdi. I Panel Assistant 1.1 findes **Skjul Android-systemlinjer** også som en konfigurationsentitet på panelets enhed i Home Assistant, deaktiveret ved oprettelse.

<a id="entity-filter"></a>

## Entitetsfilter

:::caution
Automatisk indlæring kan ikke fastslå alle afhængigheder for et brugerdefineret kort eller en dynamisk skabelon. Hvis der mangler entiteter, kan kort forsvinde eller vise forældede oplysninger. Gennemgå de indlærte entiteter, når du har ændret et betjeningspanel, og sørg for at vide, hvordan du slår filteret fra.
:::

Filteret bruges kun af den indbyggede visningsmotor. Det ændrer brugerfladens abonnement på Home Assistant, så Home Assistant filtrerer tilstandene, før de pakkes og sendes til panelet. Andre apps til betjeningspanelet påvirkes ikke. [Ydeevne](/da/manage/performance/) forklarer, hvorfor dette som regel er den ændring, der hjælper mest på et langsomt panel.

<a id="automatic-workflow"></a>

### Automatisk indlæring

Følg disse trin på paneler, hvor entitetsfiltrering administreres lokalt.

1. Vælg **Besøg** på panelets enhedsside i Home Assistant. Åbn **Konfigurér** og dernæst **Betjeningspanel**, vælg **Indbygget visningsmotor (Panel Assistant)**, og slå **Entitetsfiltrering** til.
2. Åbn fanen **Entiteter**, og vælg **Scan betjeningspanelet nu**.
3. Åbn alle betjeningspanelets faner, og brug betjeningselementer, pop op-vinduer og betinget indhold, så panelet kan registrere deres afhængigheder, mens de bruges.
4. Gennemgå listerne over aktuelle, foreslåede og udeladte entiteter. Fastgør dem, brugerdefinerede kort eller skabeloner bruger indirekte, og afklar eventuelle filterkontroller, der vises over tabellerne.
5. Vælg **Anvend det sæt, reglerne har valgt**, når forslaget er klar. Panelet viser det gamle og det nye antal entiteter, beder om bekræftelse og genindlæser derefter betjeningspanelet med det filtrerede abonnement.

![Fanen Entiteter i panelets webgrænseflade med abonnementsfilteret, de aktuelle entiteter og de foreslåede entiteter](/screenshots/ui-entities-dark.png)

Siden **Entiteter** forklarer, hvorfor hver entitet blev fundet, og gemmer dine manuelle fastgørelser og udeladelser. Brede eller dynamiske regler, som panelet genkender, bliver ved med at blive vist, indtil du retter dem eller vælger, hvordan de skal håndteres. Der kan stadig være adfærd, som panelet ikke genkender. Afprøv derfor alle faner efter aktivering af filteret. Hvis noget mangler, skal du slå **Entitetsfiltrering** fra på siden **Konfigurér** og genindlæse, før du tilpasser forslaget.

<a id="when-the-panel-holds-the-dashboard"></a>

### Når panelet venter med at åbne betjeningspanelet

Hvis automatisk filtrering er slået til, og filteret endnu ikke er klar, kan visningsmotoren vise en venteskærm i appen, før betjeningspanelet åbnes. Venter panelet stadig efter ca. 90 sekunder, kan det åbne betjeningspanelet uden filter, mens det kontrollerer filteret i baggrunden. Kravene til login og kompatibilitet med Home Assistant gælder stadig. På paneler med lokal filtrering gentages en første scanning, der ikke er afsluttet eller er mislykket, med stigende ventetid. Hvis Home Assistant afviser panelets loginoplysninger, vises en loginvejledning. Finder scanningen en regel, hvis omfang den ikke kan afgrænse, f.eks. et betjeningspanel genereret af en strategi eller en vælger uden afgrænsning, kan panelet bede dig om at se bort fra de regler, der må ignoreres, og fortsætte, slå filteret fra eller gennemgå reglerne på siden **Entiteter**. Du kan vælge på panelet eller fra en anden enhed på netværket. Vælg **Besøg** på panelets enhedsside i Home Assistant, og åbn derefter **Entiteter** (f.eks. `http://<panel>:8888/entities` med standardporten). Venteskærmen viser også adressen.

Når scanningen afventer et valg, undgår panelet at scanne kataloget igen og igen. Første gang kontrollerer det efter fem minutter, om betjeningspanelet er ændret. Derefter øger det intervallet op til en time. Det kan scanne igen, hvis konfigurationen, kontoens standardvalg eller panelets Home Assistant-indstillinger ændres, eller hvis du træffer valget.

En opdatering af panelappen kan kræve en ny scanning af et betjeningspanel, der allerede bruger et filter. Finder den regler, der må ignoreres, kan panelet registrere dem som ignorerede og genoptage filtreret visning, hvis det kan bevare alle tidligere accepterede entiteter, og der ikke er nogen blokerende regel tilbage. Reglerne vises fortsat på siden **Entiteter**, hvor de kan slås til igen. Denne genoprettelse gælder kun for en scanning, der kræves af opdateringen. Regler, som ikke kan ignoreres, f.eks. hvis et betjeningspanel er for stort at analysere, kan stadig få panelet til at vente som beskrevet ovenfor.

<a id="templates-and-manual-pins"></a>

### Skabeloner og manuel fastgørelse

Panelappen kører ikke de skabeloner til betjeningspanelet, som Home Assistant behandler på serveren. Den kan derfor ikke se, hvilke entiteter en skabelon returnerer, og gætter ikke. De to måder, skabeloner bruger entiteter på, håndteres forskelligt.

Entiteter, som en skabelon kun **læser**, f.eks. en tilstand i en betingelse, kræver ingen handling. Home Assistant behandler selv skabelonen og sender resultatet til panelet via et særskilt abonnement, som filteret ikke påvirker. Disse entiteter skal derfor ikke stå på listerne på siden **Entiteter**. Hvis du tilføjer dem, bliver abonnementet blot større.

Entiteter, som en skabelon **returnerer**, bliver derimod til kort på betjeningspanelet. Kortene læser deres tilstand via det filtrerede abonnement, som derfor skal indeholde entiteterne. Panelet kan ikke finde dem uden at køre skabelonen. Hvis du vælger at fortsætte efter en kontrol af entitetsregistreringen, bliver de heller ikke tilføjet. Valget lader kun automatiske opdateringer fortsætte uden dem.

Skriv en del af entitetens navn eller id i søgefeltet øverst på siden **Entiteter** for at tilføje den. Søgningen dækker hele Home Assistant-kataloget, der er synkroniseret med panelet, også entiteter, som endnu ikke er fundet automatisk. Den viser, hvor mange resultater der er i hver tabel. Vælg **Fastgjort** for hver nødvendig entitet. En manuel fastgørelse bevares, indtil du fjerner den, også når betjeningspanelet ændres eller scannes igen.

<a id="reset-learned-data"></a>

### Nulstilling af indlærte data

Brug **Nulstil indlærte data** på siden **Entiteter**, hvis gamle observationer eller tidligere manuelle valg giver et misvisende forslag. Når du bekræfter, ryddes de indlærte oplysninger om, hvilke entiteter der bruges på betjeningspanelet, og datagrundlaget for dem. Manuelle fastgørelser, udeladelser og valg om at ignorere sikkerhedskontroller ryddes også. Panelet bevarer det senest bekræftede aktive filter og Home Assistant-kataloget, der bruges til at navngive foreslåede entiteter. En ny scanning starter, hvis indlæring er slået til. Nulstillingen genopbygger altså forslaget, mens det aktive filter stadig begrænser, hvilke tilstande Home Assistant sender.

<a id="theming"></a>

## Tema

**Kontrolpanelets tema** under **Konfigurér** og den indbyggede visningsmotor afgør, hvem der vælger mellem lyst og mørkt:

- **Følg Home Assistant** (standard) lader Home Assistant vælge. Panelet leverer kun et udgangspunkt. På Android 13 og nyere følger det systemets indstilling løbende. På Android 10 til 12 bruges systemets indstilling, når betjeningspanelet indlæses. På Android 9 og ældre bruger panelet **Mørk tilstand** under **Skærm** på siden **Konfigurér**. Et tema valgt i Home Assistant har forrang.
- **Omgivende lys** vælger lyst eller mørkt ud fra den rummodel, som automatisk lysstyrke bruger. Automatisk lysstyrke skal være slået til. Indtil der er brugbare målinger, følger temaet Home Assistant. Et skift kræver et helt minut med vedvarende lys eller mørke.
- **Mørkt** og **Lyst** lader panelet vælge en fast visning.

Når panelet gennemtvinger en tilstand, ændrer det kun valget mellem lyst og mørkt. Temaets navn og de brugerdefinerede farver bevares. Vælger du **Følg Home Assistant** igen, gendannes den forrige tilstand, eller automatisk tilstand, hvis der ikke var valgt en. Panelets valg gemmes aldrig på Home Assistant-kontoen.

Et navngivet Home Assistant-tema med kun én tilstand kan stadig bestemme udseendet. Hvis Home Assistant tilsidesætter panelets valg, vises det på kortet **Driftsdiagnostik** i panelets webgrænseflade. Linjen `[renderer]` i rapporten `/diag` indeholder også `theme_overridden=true`.

Panelets webgrænseflade har sine egne temaindstillinger og følger altid den browser, du bruger til at åbne den.

<a id="using-a-separate-dashboard-app-instead"></a>

## Brug en separat app til betjeningspanelet

Hvis panelet har brug for en af de funktioner, der er nævnt under [Begrænsninger](#limits), skal du åbne **Konfigurér** og vælge den anden installerede app under **Betjeningspanelapp**. Gem ændringen for at skifte app. Vælg den anden app direkte, da **automatisk** bruger den indbyggede visningsmotor, når den er klar.

<a id="limits"></a>

## Begrænsninger

- **Én Home Assistant-server pr. betjeningspanel.** Den indbyggede visningsmotor modtager ikke Companion-appens Android-pushmeddelelser. Med panelappen og integrationen i version 1.1 understøtter den [meddelelseskort på panelet](/da/manage/notifications/) med en lokal meddelelseslyd på understøttede paneler. Hvis du vil bruge flere servere eller Companion-appens pushmeddelelser, skal du bruge en separat app til betjeningspanelet, der understøtter det. Et panel med mikrofon bruger sin egen [stemmeassistent](/da/manage/voice-assistant/) til Assist, uanset hvilken app der viser betjeningspanelet.
- **Ingen filvælger eller afspilning via casting.** Visningsmotoren understøtter video i fuld skærm på betjeningspanelet.
- Home Assistants brugerflade kræver stadig en **kompatibel system-WebView**. En forældet WebView udløser en advarsel i panelets webgrænseflade. Opdatér den med [metoden til dit panel](/da/hardware/guides/update-the-webview/).
- Login i browser og avanceret installation uden brugerinput fungerer begge uden root.
