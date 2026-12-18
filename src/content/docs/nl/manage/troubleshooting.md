---
title: Problemen oplossen
description: Wat er meestal misgaat met een wandpaneel en waar je het eerst moet kijken.
sourceCommit: 03a4ef94d2f13624feee19f2a8df41935d3bc2ac
---

Begin bij het apparaat van het paneel in Home Assistant, met zijn statussensor en downloadbare diagnostiek, en de eigen statuspagina van het paneel: kies **Bezoeken** op de apparaatpagina in Home Assistant. Het rapport `/diag` beantwoordt de meeste onderstaande vragen zonder giswerk.

Wil je zien wat het paneel op dit moment doet, dan streamt het tabblad **Logs** op die pagina het eigen logboek van de paneel-app live, met tokens en wachtwoorden onleesbaar gemaakt. In Panel Assistant 1.1 open je **Alle panelen** in de Panel Assistant-zijbalk en kies je **Logboeken** om de regels van alle verbonden panelen in één lijst te zien. Je kunt filteren op paneel, bron (**App**, **Systeem** of **Browserconsole**) en minimumniveau. Staat de bestemming onder **Instellingen** op dezelfde pagina op **Uit**, dan zie je live logregels alleen zolang het tabblad open is. Het tabblad bewaart de regels alleen in het geheugen, dus een herstart van Home Assistant wist ze. Een bestemming die je kiest, kan een eigen kopie bewaren.

![Het tabblad Logs in de webinterface van het paneel, met het live logboek van de paneel-app, een filtervak en bediening voor Volgen en Pauzeren](/screenshots/ui-logs-dark.png)

## Het dashboard is leeg, half getekend of vol scriptfouten

Controleer eerst de systeem-WebView. Dit is verreweg de meest voorkomende fout bij de eerste start, en een oude WebView veroorzaakt precies deze verschijnselen terwijl het op een fout in de paneel-app lijkt. [De systeem-WebView bijwerken](/nl/hardware/guides/update-the-webview/) beschrijft welke updateroute elk paneel heeft.

Is de WebView actueel, dan beschrijft [Opstarten en herstel](/nl/manage/built-in-renderer/#opstarten-en-herstel) wat het paneel doet wanneer een dashboard niet laadt en hoe je de oorzaak kunt zien.

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS- en Let's Encrypt-certificaatfouten

Als Home Assistant via HTTPS in een desktopbrowser laadt maar een wandpaneel meldt dat het certificaat niet wordt vertrouwd, controleer dan naar welk basiscertificaat de Let's Encrypt-keten van je reverse proxy leidt en vergelijk het met de basiscertificaten hieronder. In Panel Assistant 1.1 toont de regel `[tls-trust]` in het `/diag`-rapport van het paneel welke daarvan het paneel vertrouwt.

- **ISRG Root X1 (`6187b673.0`):** aanwezig in de Android-systeemopslag voor vertrouwde CA’s van alle wandpanelen waarvoor een volledige ROM is gearchiveerd. De standaard RSA-ketens van Let's Encrypt en de standaard ECDSA-certificaten met een keten naar X1 worden op deze panelen direct geaccepteerd.
- **ISRG Root X2 (`8794b4e3.0`):** bij de wandpanelen met een gearchiveerde volledige ROM alleen aanwezig in de systeemopslag van Android 14-panelen (zoals Sunworld P76S01 en ZHICAI SMT1019) en Shelly Wall Display met firmware 2.8.5 of nieuwer. Het ontbreekt op alle overige gearchiveerde panelen met Android 8.1, 9, 10 en 11.

Als een paneel zonder `ISRG Root X2` een TLS-validatiefout geeft bij een reverse proxy met Let's Encrypt terwijl desktopbrowsers wel werken, controleer dan of de proxy een uitsluitend op ECDSA gebaseerde `ISRG Root X2`-keten aanbiedt zonder de kruishandtekening van `ISRG Root X1`. Stel de reverse proxy of ACME-client in op het standaardcertificaat met een keten naar `ISRG Root X1`. Zo kan elk paneel de certificaatketen valideren zonder de TLS-controle te verzwakken.

## Het dashboard is traag

Dit ligt deels aan het paneel en deels aan het dashboard. [Prestaties](/nl/manage/performance/) beschrijft wat de statuspagina van het paneel kan meten en wat meestal helpt, en de [hardwarereferentie](/nl/hardware/) rangschikt ondersteunde panelen, zodat je kunt beoordelen of je te veel van de hardware vraagt.

## Het installatieprogramma kan het paneel niet bereiken

Via het netwerk: controleer het paneeladres en of netwerkfoutopsporing (netwerk-ADB op TCP-poort 5555) in de eigen Instellingen van het paneel nog aan staat, want sommige panelen zetten dat na een herstart weer uit. Toont het paneel een autorisatiemelding, keur die dan op het paneelscherm goed. Via USB: zorg dat je een op Chromium gebaseerde browser gebruikt, de kabel naar de computer met de browser loopt en USB-foutopsporing aan staat. Hoe je ontwikkelaarsopties bereikt en foutopsporing inschakelt, verschilt per model en staat in [Het paneel voorbereiden](/nl/install/prepare-a-panel/) en de [hardwarepagina’s](/nl/hardware/). Accepteert het paneel geen netwerkverbinding, [installeer dan via USB](/nl/install/install-over-usb/): het paneel heeft geen netwerk-ADB nodig, terwijl je browser met Home Assistant verbonden blijft voor de geverifieerde release.

## Een netwerkinstallatie stopte halverwege

Wanneer Home Assistant een netwerkinstallatie stopt, vermeldt de melding hoever die kwam. Zoek hieronder de zin die met jouw melding overeenkomt. Verwijder in geen van de gevallen Panel Assistant, wis de appgegevens niet en reset het paneel niet: de toestand van het paneel vertelt waar de installatie stopte.

Waar de onderstaande stappen zeggen dat je de integratie opnieuw moet toevoegen: als het paneel al is toegevoegd en deze melding verscheen bij het toestaan van updates in **Configureren** of een Repair, probeer je het daar opnieuw en voeg je de integratie niet opnieuw toe.

### Er is geen APK geïnstalleerd

Zegt de melding dat er geen APK is geïnstalleerd of geen paneelwijziging is gedaan, dan stopte de installatie voordat iets werd veranderd. Controleer of het paneel aan staat en op hetzelfde adres op je netwerk zit. Voeg de Panel Assistant-integratie opnieuw toe en voer hetzelfde adres in. Home Assistant controleert het paneel opnieuw voordat het iets verandert. Stopt de installatie een tweede keer op dezelfde plek, bekijk dan het paneel en volg het volgende gedeelte als Panel Assistant erop staat.

### Geïnstalleerd maar niet gestart of gecontroleerd

Zegt de melding dat de APK is geïnstalleerd maar Panel Assistant niet startte of niet door de controle kwam, dan staat de app op het paneel en ontbreekt alleen de laatste stap. Open Panel Assistant vanuit de applijst van het paneel en wacht op het instelscherm. Voeg daarna de Panel Assistant-integratie opnieuw toe met hetzelfde adres: wanneer de app antwoordt, biedt Home Assistant aan hem te verbinden ('Panel Assistant is geïnstalleerd maar niet verbonden') en installeert het niets. Zegt Home Assistant dat de geïnstalleerde app niet de gekozen release is, kies dan de versie die geïnstalleerd is. Je vindt die in de Android-instellingen van het paneel onder Apps › Panel Assistant. Opent Panel Assistant niet of verschijnt het instelscherm nooit, probeer de automatische installatie dan niet opnieuw: vraag om hulp zoals het volgende gedeelte beschrijft.

### De installatie heeft het paneel mogelijk gewijzigd

Zegt de melding dat het installatieprogramma “is gestopt met een onbekend resultaat”, dat de installatie het paneel mogelijk heeft gewijzigd, dat Home Assistant het resultaat niet kon verifiëren of niet kan bewijzen dat doorgaan veilig is, dan kon Home Assistant niet vaststellen hoever het paneel kwam en stopt het in plaats van te gokken. Probeer de automatische installatie nog niet opnieuw. Bekijk eerst het paneel: verschijnt het instelscherm of dashboard van Panel Assistant, of opent de app vanuit de applijst, volg dan het bovenstaande gedeelte om het te verbinden. Staat Panel Assistant niet op het paneel, vraag dan hulp in de [integratie-issues](https://github.com/panel-assistant/ha-integration/issues) en vermeld het paneelmodel, de gekozen versie, de volledige melding en de Home Assistant-logregels van de installatie (zoek in het logboek naar `panel_assistant`).

## De hardware van het paneel ontbreekt in Home Assistant

Verschijnen sommige entiteiten wel en andere niet, dan ligt dit meestal aan het hardwareprofiel voor het model en niet aan een verbindingsprobleem. De [hardwarepagina’s](/nl/hardware/) vermelden wat elk paneel beschikbaar stelt.

## Het paneel blijft hangen op een zwart scherm of in een vastgelopen app

De meeste wandpanelen hebben geen fysieke volume- of aan-uitknoppen. De gebruikelijke Android-herstelstappen werken daardoor niet. [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/) begint met elektrische veiligheid en oplossingen zonder gegevensverlies en beschrijft daarna per paneel de herstelprocedure van de fabrikant.

## De klok of tijdzone van het paneel klopt niet

In Panel Assistant 1.1 met versie 1.1 van de paneel-app staat **Tijd en tijdzone van Home Assistant gebruiken** standaard aan. Het paneel controleert elke vijf minuten de tijd van Home Assistant via de bestaande verbinding en neemt wijzigingen van tijd en tijdzone over voor zover het paneel dat toestaat. Kan het paneel een grote tijdsafwijking of een afwijkende tijdzone niet corrigeren, dan verschijnt er een waarschuwing. De Android-instellingen voor automatische tijd en een eventueel ingestelde NTP-server blijven behouden. Zet de optie uit om Android de tijd te laten bijhouden. Als de klok zo ver afwijkt dat het paneel geen beveiligde verbinding kan maken, moet je de tijd mogelijk handmatig corrigeren.

## Iets anders

Staat het antwoord niet op deze site of in de gekoppelde referentiedocumentatie, vraag dan in de [integratie-issues](https://github.com/panel-assistant/ha-integration/issues) of, voor de paneel-app zelf, de [ha-paneld-issues](https://github.com/panel-assistant/android/issues). Vermeld het paneelmodel, de versie op de apparaatpagina en de gedownloade diagnostiek, want elk antwoord begint met die drie. De diagnostiek is al ontdaan van gevoelige gegevens, maar lees haar voordat je haar openbaar plaatst en verwijder overgebleven gegevens die je paneel, netwerk of Home Assistant-installatie identificeren.
