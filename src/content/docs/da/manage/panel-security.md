---
title: Bruger og netværkssikkerhed for panelet
description: Vælg den Home Assistant-konto, panelet bruger, og planlæg dets netværksadgang.
---

<a id="which-home-assistant-account-does-the-panel-use"></a>

## Hvilken Home Assistant-konto bruger panelet?

Når du tilføjer et nyt panel fra Panel Assistant, starter panelets browserlogin normalt med den Home Assistant-konto, du allerede er logget ind med på din computer. Kontoen kan indlæse kontrolpaneler og kommunikere med Home Assistant i det omfang, dens rettigheder tillader det.

Ved en førstegangsinstallation over netværket med Panel Assistant 1.1 og en kompatibel panelapp kan panelet skifte til den fælles Panel Assistant-konto, der kun kan bruges lokalt. Du skal foretage opsætningen som administrator i Home Assistant, og panelet skal oprette forbindelse til Home Assistant via en HTTPS-forbindelse, som panelet stoler på. Panel Assistant opretter denne bruger uden administratorrettigheder efter behov. Installationer via USB og paneler, der bruger HTTP, beholder login fra opsætningen. Eksisterende paneler beholder deres nuværende login, indtil du vælger at ændre det. Du kan bruge en separat, eksisterende bruger uden administratorrettigheder, hvis du vil give adgang til kontrolpaneler uden at give adgang til Home Assistants indstillinger.

Home Assistant gemmer også et standardkontrolpanel og et tema for hver bruger. Panelbrugeren kan have sit eget kontrolpanel og udseende til væggen, uden at det ændrer dine valg på telefonen eller computeren. Den indbyggede visning bruger standardkontrolpanelet, når **Startkontrolpanel** står på **Automatisk**. Et kontrolpanel, du vælger i panelets indstillinger, har forrang. Under **Kontrolpanelets tema** kan du vælge **Følg Home Assistant**, **Lyst** eller **Mørkt** for dette panel uden at ændre valget mellem lyst og mørkt i Home Assistant-profilen. Et navngivet Home Assistant-tema, der kun har én tilstand, bruger stadig sin egen tilstand.

Under **Home Assistant → Brugerprofil → Generelt** kan du vælge sidebjælkens punkter og rækkefølge, sprog, tidszone og tal-, dato- og tidsformater for panelbrugeren. Sidebjælkens indstillinger gælder, når sidebjælken er synlig. Den indbyggede visning skjuler den fastgjorte sidebjælke ved første start. Hvis du skjuler et punkt i sidebjælken, ændrer det ikke adgangen til punktet. Se [Home Assistants vejledning til brugerprofilen](https://www.home-assistant.io/docs/configuration/user-configuration/) for mere om kontoindstillingerne.

<a id="change-the-panels-sign-in"></a>

### Skift den konto, panelet logger ind med

Åbn **Panel Assistant** i Home Assistant, vælg panelet, og åbn fanen **Konfigurér**. Under **Login i browser** vælger du **Tilslut igen** og derefter **Kopiér link**. Åbn linket i et privat browservindue, log ind på Home Assistant som den eksisterende bruger, panelet skal bruge, og lad browseren vende tilbage til panelet. Et privat vindue hjælper, hvis du allerede er logget ind som administrator i din sædvanlige browser. Du kan også åbne **Konfigurér** direkte på panelet og starte login i browseren derfra. Hvis Home Assistant derefter melder under **Indstillinger → Reparationer**, at panelets bruger ikke stemmer overens med den forventede, skal du bekræfte, at den viste nye bruger er den, du valgte.

Browseren skal kunne nå både Home Assistant og panelets lokale adresse for at gennemføre login. Panelet skal også kunne nå Home Assistant. Hvis du har åbnet **Konfigurér** via Home Assistant på afstand, og browseren ikke kan nå panelets lokale adresse, skal du gennemføre login, mens du er på panelets netværk, eller direkte på panelet.

<a id="put-the-panel-on-a-separate-network"></a>

## Sæt panelet på et separat netværk

Panelet kan bruge et VLAN uden internetadgang, hvis firewallen stadig lader panelet og Home Assistant nå hinanden, og en browser på dit netværk kan nå panelet, når nogen skal logge ind. Panelet bruger Home Assistants lokale adresse til login og til at vise kontrolpanelet. Home Assistant skal også kunne nå panelet for at administrere og opdatere det.

Panel Assistant kan hente en verificeret opdatering til panelappen på den maskine, der kører Home Assistant, og sende den til panelet over det lokale netværk. Home Assistant skal stadig have adgang til opdateringskilden. På understøttede paneler kan Panel Assistant også hente en verificeret WebView-opdatering og sende den via panelets godkendte forbindelse, også som led i en opdatering af panelappen. Det virker, selv hvis panelet ikke selv har internetadgang. Hvis Home Assistant ikke kan levere WebView-filen, forsøger panelet at hente den direkte. Ved den første installation over netværket henter panelet også selv filen i det administrerede WebView-trin. De direkte downloads kræver internetadgang på panelet. Tag også højde for den [fremgangsmåde til at opdatere WebView](/da/hardware/guides/update-the-webview/), som dit panel understøtter.

Netværksadskillelse begrænser, hvilke enheder der kan nå panelets webgrænseflade og API. Det ændrer ikke rettighederne for en Home Assistant-konto, der allerede er logget ind på panelet. Hvis panelet bruger en administratorkonto, har det stadig administratorrettigheder på et isoleret VLAN. Vælg en konto og firewallregler, der passer til den tillid, du har til panelet på væggen og til det lokale netværk.

Panelets webgrænseflade og de almindelige betjeningsfunktioner forudsætter et lokalt netværk, du stoler på. Se [sikkerhedsreferencen](/da/reference/security/) for detaljer om netværksadgang og panelets tillidsmodel.
