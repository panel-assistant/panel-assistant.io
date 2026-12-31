---
title: 'Reparaties'
description: 'Zo los je elke reparatiemelding van Panel Assistant in Home Assistant op.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Open **Instellingen → Systeem → Reparaties** in Home Assistant en kies de melding van Panel Assistant. Met **Meer informatie** open je de bijbehorende sectie hieronder. Is die er niet, volg dan de instructies in de reparatiemelding.

Als geen van de reparatiemeldingen het probleem verklaart, raadpleeg dan [Problemen oplossen](/nl/manage/troubleshooting/).

<a id="panel-assistant-van-panel-halen"></a>

<a id="remove-panel-assistant-from-panel"></a>

## Panel Assistant van &lt;panel&gt; verwijderen

Er verandert niets op het paneel totdat je dit bevestigt.

- **De app behouden:** kies **Panel Assistant behouden**.
- **De app verwijderen:** kies **Panel Assistant verwijderen**, lees [wat er bij het verwijderen gebeurt en hoe je de app opnieuw installeert](/nl/manage/removal-risks/) en selecteer vervolgens **Verzend**.

Als het verwijderen lukt, wordt het paneel ook uit Home Assistant verwijderd. Als de reparatiemelding je vraagt om Home Assistant op het paneel toe te staan, doe dat dan en bevestig het verwijderen opnieuw.

<a id="panel-app-too-old"></a>

## Paneelapp te oud

Open **Instellingen → Systeem → Updates** in Home Assistant, installeer de app-update voor dit paneel en wacht tot het paneel opnieuw verbinding maakt. Als er geen update beschikbaar is, volg dan de [handleiding voor een paneel dat niet kan worden bijgewerkt](/nl/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Installeer niet op goed geluk een oudere versie.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Paneel gebruikt nog de oude app

Vanaf versie 1.0 kan Panel Assistant de oude ha-paneld-app niet automatisch migreren. Als je de app vervangt, wordt het paneel in Home Assistant als nieuw apparaat toegevoegd en begint de geschiedenis opnieuw.

1. Open **Installeren** in de webinterface van de oude app en kies **Instellingen exporteren**. Gebruik in versies ouder dan 0.9.5 **Bundel exporteren** op de pagina **Configureren**.

   Sla het bestand op voordat je de app verwijdert. Wachtwoorden en tokens worden standaard niet geëxporteerd, dus noteer de wachtwoorden en tokens die je later weer nodig hebt.

2. Lees [welke gevolgen het verwijderen voor je paneel kan hebben](/nl/manage/removal-risks/) voordat je het startscherm wijzigt. Laat ADB via het netwerk ingeschakeld op poort **5555**, zodat Panel Assistant de nieuwe app kan installeren.

   Start het paneel niet opnieuw op tussen het verwijderen van de oude app en het installeren van de nieuwe. Vanuit sommige startschermen kun je de Android-instellingen niet openen. Dit geldt onder meer voor Shelly Wall Displays en Sonoff NSPanel Pro-panelen met een firmwareversie lager dan 4.0.0.

   Je hebt de Android-instellingen nodig als het paneel niet in Panel Assistant staat of als de versie van de oude app lager is dan 0.9.8. Controleer nu of je [de Android-instellingen vanuit de oude app kunt openen](/nl/manage/removal-risks/#opening-android-settings-from-ha-paneld). Lukt dat niet, stop dan hier en blijf de oude app gebruiken.

   Als je de oude app hebt gebruikt om apps van de fabrikant uit te schakelen, open dan de pagina **Installeren** van de oude app en kies **Startscherm herstellen**. Selecteer in versies ouder dan 0.9.8 **Opnieuw inschakelen** naast elke app onder **Pakketten van de fabrikant** (op de pagina **Configureren** in versies ouder dan 0.9.5).

3. Verwijder de oude app. Als het paneel in Panel Assistant staat en versie 0.9.8 of hoger van de oude app gebruikt, open dan het menu **Configureren** van het paneel in Home Assistant.

   Kies **Van dit paneel verwijderen** en selecteer **Verzend**. Hiermee verwijder je de oude app van het paneel en het paneel uit Home Assistant.

   Open in alle andere gevallen, of als het verwijderen stopt met een fout die je niet kunt verhelpen, de Android-instellingen vanuit de oude app. Kies onder Apps eerst een andere startscherm-app als standaard. Open vervolgens ha-paneld en kies **Verwijderen**.

   Als je de Android-instellingen niet kunt openen of geen andere startscherm-app kunt kiezen, verwijder de app dan niet. Blijf de oude app gebruiken. Reset het paneel niet.

4. Verwijder het paneel uit Panel Assistant als het daar nog staat. [Voeg het paneel vervolgens toe](/nl/install/installing-ha-paneld/) met de huidige versie van Panel Assistant. Kies de nieuwste 1.0-versie als je om een versie wordt gevraagd. Appversie 1.1.0-rc2 en nieuwere versies kunnen de instellingen van de oude app niet importeren.

   Rond de configuratie van het paneel af op de pagina waar de link naartoe leidt. Ga vervolgens terug naar Home Assistant en selecteer **Verzend**.

5. Open **Installeren** in de webinterface van de nieuwe app, kies **Instellingen importeren…** en selecteer je exportbestand. Controleer de wijzigingen voordat je ze toepast.

   De MQTT-instellingen worden niet overgenomen. De standaardinstellingen van de oude app kunnen die van de nieuwe app overschrijven. Controleer daarom de spraakassistent en het entiteitsfilter op de pagina **Configureren**.

6. Open **Configureren → Verbinding met Home Assistant** en kies **Opnieuw verbinden** naast **Aanmelden via de browser**. Bij het importeren kan een deel van de aanmeldgegevens worden gewist.

   Controleer of het dashboard wordt geladen en het paneel verbinding maakt met Home Assistant. Werk vervolgens de automatiseringen bij die de oude entiteiten gebruiken.

<a id="panel-permissions"></a>

## Machtigingen voor het paneel

Sommige paneelfuncties werken pas als Android er toestemming voor geeft. Het dashboard blijft werken.

1. Open op het paneel de Android-instellingen → Apps → Panel Assistant. Geef toestemming voor de camera, de microfoon en meldingen als die opties worden vermeld.
2. Sta onder Speciale app-toegang de opties Systeeminstellingen wijzigen en Weergeven over andere apps toe.
3. Schakel Panel Assistant in onder Toegankelijkheid.
4. Ga terug naar de reparatiemelding en selecteer **Verzend**.

Toegang tot de camera is nodig zolang de camera is ingeschakeld. Toegang tot de microfoon is nodig zolang de camera of de spraakfunctie is ingeschakeld.

<a id="finish-setting-up"></a>

## Configuratie voltooien

1. Zorg dat het paneel is ingeschakeld en verbinding heeft. Rond zo nodig de configuratiewizard van het paneel af.
2. Wacht tot alle lopende installaties of updates op dat paneel zijn voltooid.
3. Open de reparatiemelding, kies **Configuratie nu voltooien** als die optie beschikbaar is en selecteer **Verzend**.
4. Geef op het paneel toestemming voor Home Assistant als daarom wordt gevraagd. Als Android om apparaatbeheerdersrechten vraagt, geef dan toestemming zodat de app het scherm kan vergrendelen.

Als het nog steeds niet lukt, verhelp dan het probleem dat in de reparatiemelding onder **Resultaat van de controle** staat en probeer het opnieuw.

Wil je het paneel laten zoals het is, kies dan **Niet meer vragen** als die optie beschikbaar is. Bij de volgende installatie of update die je voor dat paneel start, wordt de configuratiestap opnieuw uitgevoerd.

<a id="panel-proximity-setup"></a>

## Nabijheidssensor van het paneel instellen

Je kunt het paneel pas met een handbeweging activeren als de nabijheidssensor is ingesteld. Activeren door aanraking blijft mogelijk op panelen die dit ondersteunen.

1. Ga op de pagina **Configureren** van dit paneel naar **Aanwezigheid en activering** en kies **Nabijheidssensor op paneel instellen**.
2. Ga voor het paneel staan en volg de instructies op het scherm.

Als je dit niet wilt of de configuratie niet kunt voltooien, schakel dan **Activeren met een handbeweging** uit of kies **Negeren** bij de reparatiemelding.

Voor de automatische slaapstand kan dezelfde configuratie nodig zijn als **Aanwezigheid** is ingesteld op **Automatisch**, **Handmatig** of **Hybride**. De automatische slaapstand wordt onderbroken totdat de sensor is gekalibreerd. Op sommige panelen kunnen de modi **Automatisch** en **Hybride** leren van je aanrakingen.

<a id="dashboard-unfiltered"></a>

## Dashboard ongefilterd

Het paneel laadt alle entiteiten van Home Assistant in plaats van alleen de entiteiten die het dashboard gebruikt.

1. Open dit paneel in de zijbalk van Panel Assistant en ga vervolgens naar **Entiteiten** om te zien waarop het paneel wacht.
2. Geef daar aan wat er met de gemarkeerde regels moet gebeuren als daarom wordt gevraagd.
3. Als Home Assistant de aanmelding heeft geweigerd, meld je dan opnieuw aan via **Configureren**.
4. Als Panel Assistant een nieuwere browserengine voor het paneel aanbiedt, installeer die dan.

Het paneel keert vervolgens terug naar het gefilterde dashboard en de reparatiemelding verdwijnt automatisch.

<a id="voice-microphone-silent"></a>

## Microfoon van de spraakassistent registreert alleen stilte of constant achtergrondgeluid

Het paneel luistert niet naar een activeringswoord omdat er bij de microfooncontrole alleen stilte of constant achtergrondgeluid is opgenomen.

1. Open dit paneel in de zijbalk van Panel Assistant en ga vervolgens naar **Configureren → Spraakassistent**.
2. Schakel de spraakassistent uit en weer in om de controle opnieuw uit te voeren.
3. Als de controle nog steeds mislukt, wijzig dan **Audiobron**, een geavanceerde instelling op dezelfde kaart.

Zodra de controle slaagt, verdwijnt de reparatiemelding. De melding verdwijnt ook als je de spraakfunctie uitschakelt.

<a id="voice-microphone-no-audio"></a>

## Geen audio van de microfoon van de spraakassistent

Het paneel luistert niet naar een activeringswoord omdat er bij de microfooncontrole geen audio is ontvangen. Volg de stappen onder [Microfoon van de spraakassistent registreert alleen stilte of constant achtergrondgeluid](#voice-microphone-silent).

<a id="voice-microphone-no-audio-detail"></a>

## Geen audio van de microfoon van de spraakassistent (met foutdetails)

Bij de microfooncontrole is geen audio ontvangen. In de reparatiemelding zie je de fout die het paneel heeft gemeld. Volg de stappen onder [Microfoon van de spraakassistent registreert alleen stilte of constant achtergrondgeluid](#voice-microphone-silent).

<a id="wake-word-kept"></a>

## Activeringswoord behouden

Dit paneel heeft een eigen model met dezelfde activeringswoord-ID en gebruikt daarom het gedeelde model niet. Als dat de bedoeling was, hoef je niets te doen.

Open het paneel in Panel Assistant en ga naar **Configureren**, **Activeringswoorden** om het gedeelde model te gebruiken. Geef in 1.1 eerst de geavanceerde instellingen van de kaart **Spraak** weer.

Importeer daar het bijbehorende .json-manifest en het bijbehorende .tflite-bestand van het gedeelde model. Hiermee vervang je de gedeelde kopie en worden mogelijk ook andere panelen bijgewerkt.

Toont het paneel in plaats daarvan **Wijzigen in Alle panelen**? Volg dan de instructies voor [het vervangen van een gedeeld activeringswoord](/nl/manage/custom-wake-words/#replacing-a-shared-wake-word). Je hebt beide bestanden en een nieuwe naam voor het activeringswoord nodig. Laat alles zoals het is als je de bestanden niet hebt.

<a id="wake-word-refused"></a>

## Activeringswoord geweigerd

Dit paneel heeft het gedeelde activeringswoord geweigerd. De andere activeringswoorden van het paneel werken nog steeds.

1. Gebruik de reden die in de reparatiemelding staat om het microWakeWord-model te corrigeren of opnieuw te trainen.
2. Open dit paneel in Panel Assistant en ga naar **Configureren**, **Activeringswoorden**.
3. Geef in 1.1 eerst de geavanceerde instellingen van de kaart **Spraak** weer. Importeer het bijbehorende .json-manifest en het bijbehorende .tflite-bestand. Hiermee vervang je de gedeelde kopie en worden mogelijk ook andere panelen bijgewerkt.
4. Selecteer het activeringswoord als je wilt dat het paneel ernaar luistert.

Toont het paneel in plaats daarvan **Wijzigen in Alle panelen**? Volg dan met de gecorrigeerde bestanden de instructies voor [het vervangen van een gedeeld activeringswoord](/nl/manage/custom-wake-words/#replacing-a-shared-wake-word). Behoud het oude activeringswoord totdat het nieuwe werkt, want als je het verwijdert, verdwijnt het van alle panelen.

<a id="volume-number-removed"></a>

## Numerieke volume-entiteit verwijderd

De mediaspeler van het paneel regelt nu het volume. De afzonderlijke numerieke volume-entiteit is verwijderd.

1. Open Automatiseringen of Scripts en zoek de automatiseringen of scripts die in de reparatiemelding staan.
2. Vervang de acties number.set_value voor de verwijderde numerieke entiteit door media_player.volume_set voor de mediaspeler van het paneel.
3. Stel volume_level in op een waarde tussen 0 en 1, bijvoorbeeld 0.5 voor 50%.
4. Werk alle andere verwijzingen naar de oude numerieke entiteit bij, sla de wijzigingen op en controleer of elke verwijzing werkt. Negeer daarna de reparatiemelding.

<a id="restart-required"></a>

## Opnieuw opstarten vereist

Home Assistant gebruikt nog de vorige versie van Panel Assistant. Open de reparatiemelding en selecteer **Verzend** wanneer je klaar bent om Home Assistant opnieuw op te starten.

<a id="panel-user-mismatch"></a>

## Paneelgebruiker komt niet overeen

Een aangemelde gebruiker van Home Assistant heeft gevraagd om verbinding te maken als dit paneel. Selecteer **Verzend** alleen als je de in de reparatiemelding genoemde gebruiker voor dit paneel hebt ingesteld. Als je dit verzoek niet verwachtte, sluit je het dialoogvenster en negeer je de reparatiemelding.

Als het paneel al een ander account heeft, wordt dat account na bevestiging niet meer geaccepteerd.

<a id="no-update-route"></a>

## Geen updatemogelijkheid

Volg [de handleiding voor een paneel dat niet kan worden bijgewerkt](/nl/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Herstel de toegang voor foutopsporing of maak opnieuw verbinding via USB, maar alleen als de handleiding dat aangeeft.

Het paneel blijft werken met de huidige appversie.

<a id="merged-panel-identity"></a>

## Samengevoegde paneelidentiteit

Meerdere panelen melden dezelfde identiteit, waardoor Home Assistant ze niet van elkaar kan onderscheiden.

1. Werk de app op alle betrokken panelen bij, zodat elk paneel zijn eigen identiteit meldt.
2. Verwijder het samengevoegde apparaat in Home Assistant. Hiermee verwijder je ook de bedieningselementen, sensoren, opslaggeschiedenis en activeringsopnamen van het apparaat, maar niet de app op het paneel of de instellingen ervan.
3. Voeg elk paneel afzonderlijk opnieuw toe.
4. Controleer alle entiteiten die door een eerdere versie zijn uitgeschakeld. Ze worden niet automatisch hersteld.

<a id="installer-failure"></a>

## Fout in installatieprogramma

Open het [ondersteuningsrapport](/nl/home-assistant/support-report/#copy-the-report-instead) in de reparatiemelding, neem de vermelde oorzaak weg en kies **Opnieuw proberen**.

Start geen nieuwe automatische installatie, verwijder de app niet en reset het paneel niet zolang je niet weet wat er is geïnstalleerd. Zie [de installatie herstellen](/nl/manage/troubleshooting/#a-network-install-stopped-partway).

Met **Fout wissen** verwijder je het rapport en blijft het paneel ongewijzigd.

<a id="installer-failure-authorization-failed"></a>

## Fout in installatieprogramma: autorisatie mislukt

De installatie is gestopt voordat er iets op het paneel is gewijzigd. Voeg het paneel opnieuw toe met hetzelfde adres en geef Home Assistant toestemming op het paneel als daarom wordt gevraagd. Lukt dat niet, stuur dan een [ondersteuningsrapport](/nl/home-assistant/support-report/).

<a id="installer-failure-preflight-rejected"></a>

## Fout in installatieprogramma: paneel afgekeurd bij voorafgaande controle

De app is niet geïnstalleerd omdat het paneel niet door een controle kwam. Verhelp het probleem dat in het [ondersteuningsrapport](/nl/home-assistant/support-report/#copy-the-report-instead) staat. Controleer of je nog steeds het juiste paneel en de gewenste versie hebt geselecteerd en kies **Opnieuw proberen**.

<a id="installer-failure-artifact-rejected"></a>

## Fout in installatieprogramma: installatiebestand geweigerd

De app is niet geïnstalleerd omdat de versie niet kon worden geverifieerd of voorbereid. Verhelp het probleem dat in het [ondersteuningsrapport](/nl/home-assistant/support-report/#copy-the-report-instead) staat en probeer het opnieuw via de reparatiemelding.

<a id="installer-failure-transport-failed"></a>

## Fout in installatieprogramma: overdracht mislukt

Home Assistant kon de overdracht of installatie van de app niet voltooien. Herstel de verbinding met het paneel en kies **Opnieuw proberen**. Panel Assistant controleert het paneel voordat het verdergaat.

<a id="installer-failure-install-failed"></a>

## Fout in installatieprogramma: installatie mislukt

Android heeft de installatie geweigerd. Verhelp de Android-fout die in het [ondersteuningsrapport](/nl/home-assistant/support-report/#copy-the-report-instead) staat en kies **Opnieuw proberen**.

<a id="installer-failure-launch-failed"></a>

## Fout in installatieprogramma: opstarten mislukt

De app is geïnstalleerd, maar is niet gestart. Open Panel Assistant vanuit de applijst van het paneel en kies **Opnieuw proberen**. Lees het [ondersteuningsrapport](/nl/home-assistant/support-report/#copy-the-report-instead) als de app niet opent.

<a id="installer-failure-health-check-failed"></a>

## Fout in installatieprogramma: statuscontrole mislukt

Home Assistant kreeg geen antwoord van de app op TCP-poort 8888.

1. Controleer of het paneel aanstaat en met het gebruikelijke netwerk is verbonden. Open vervolgens Panel Assistant op het paneel.
2. Controleer in je router of het adres van het paneel overeenkomt met het adres dat je in Home Assistant hebt ingevoerd.
3. Als dat zo is, sta dan in je firewall of netwerkregels toe dat Home Assistant het paneel via TCP-poort 8888 bereikt.
4. Voeg het paneel opnieuw toe met het huidige adres.
5. Kies **Fout wissen** als de reparatiemelding daarna nog steeds zichtbaar is.

<a id="installer-failure-ambiguous-mutation"></a>

## Fout in installatieprogramma: onduidelijk of er iets is gewijzigd

Panel Assistant kan niet vaststellen of de mislukte poging iets op het paneel heeft gewijzigd. Verwijder de app niet, wis de appgegevens niet en reset het paneel niet om de melding te laten verdwijnen.

Lees het [ondersteuningsrapport](/nl/home-assistant/support-report/#copy-the-report-instead) in de reparatiemelding.

Als Panel Assistant op het paneel staat en je de app kunt openen, kies je **Opnieuw proberen**. [Vraag anders om hulp](/nl/manage/troubleshooting/#the-install-may-have-changed-the-panel) voordat je het opnieuw probeert.

<a id="installer-failure-verification-required"></a>

## Fout in installatieprogramma: verificatie vereist

Panel Assistant moet het paneel controleren voordat het iets anders installeert.

Verwijder de app niet, wis de appgegevens niet en reset het paneel niet om de melding te laten verdwijnen. Lees het [ondersteuningsrapport](/nl/home-assistant/support-report/#copy-the-report-instead).

Als Panel Assistant op het paneel staat en je de app kunt openen, kies je **Opnieuw proberen**. [Vraag anders om hulp](/nl/manage/troubleshooting/#the-install-may-have-changed-the-panel) voordat je het opnieuw probeert.

<a id="installer-failure-update"></a>

## Fout in installatieprogramma: update

Home Assistant kon niet bevestigen dat de update is voltooid. Mogelijk is de app al bijgewerkt, maar de browserengine (WebView) nog niet. Verwijder de app niet en reset het paneel niet zolang je hierover twijfelt.

1. Als de reparatiemelding de optie **Updates toestaan** biedt, gebruik die dan om Home Assistant toestemming te geven op het paneel.
2. Lees het [ondersteuningsrapport](/nl/home-assistant/support-report/#copy-the-report-instead) en verhelp het verbindings- of installatieprobleem dat erin staat.
3. Kies **Opnieuw proberen**. Als alleen de browserengine nog moet worden bijgewerkt en de appversie is bevestigd, wordt de app niet opnieuw geïnstalleerd.

Als de browserengine niet kan worden bijgewerkt, raadpleeg dan de [WebView-handleiding](/nl/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Fout in installatieprogramma: nieuwe poging onderbroken

Een veiligheidscontrole of onverwachte fout heeft de nieuwe poging onderbroken. Installeer de app niet opnieuw, verwijder de app niet en reset het paneel niet zolang je niet zeker weet wat er is geïnstalleerd.

Neem de oorzaak weg die in het [ondersteuningsrapport](/nl/home-assistant/support-report/#copy-the-report-instead) staat. Controleer of je nog steeds het juiste paneel en de gewenste versie hebt geselecteerd en kies **Opnieuw proberen**.

<a id="panel-address-unreachable"></a>

## Paneeladres onbereikbaar

Home Assistant kan het paneel nog steeds bedienen, maar het opgeslagen adres van het paneel reageert niet meer. Verbind het paneel opnieuw met je netwerk of [voeg hetzelfde paneel opnieuw toe](/nl/install/installing-ha-paneld/) met het huidige adres. Keur geen ander paneel op dat adres goed.

<a id="panel-address-unverified"></a>

## Paneeladres niet geverifieerd

Home Assistant kan het paneel nog steeds bedienen, maar kon het adres van het paneel niet verifiëren. Verbind het paneel opnieuw met je netwerk of [voeg hetzelfde paneel opnieuw toe](/nl/install/installing-ha-paneld/) met het huidige adres. Keur geen ander paneel op dat adres goed.

<a id="panel-identity-mismatch"></a>

## Paneelidentiteit komt niet overeen

Mogelijk reageert er een ander paneel of een andere installatie op het adres van dit paneel. Daarom wordt de status van het paneel niet geaccepteerd en wordt de bediening geblokkeerd.

Controleer het paneel en het adres. Als het paneel een ander adres heeft gekregen, voeg het dan opnieuw toe met het huidige adres. Keur nooit een andere identiteit goed enkel omdat die het oude adres gebruikt.

<a id="panel-link-shared"></a>

## Gedeelde paneelkoppeling

Panel Assistant kan niet bepalen bij welke bestaande vermelding een opnieuw geïnstalleerd paneel hoort. Behoud de vermeldingen van panelen die je nog gebruikt. Verwijder alleen ongebruikte vermeldingen of voeg het opnieuw geïnstalleerde paneel afzonderlijk toe.

<a id="panel-identity-confirmation"></a>

## Paneelidentiteit bevestigen

Panel Assistant kon panelen met een nieuwe identiteit niet koppelen aan hun bestaande configuratie. Controleer de naam en het adres van elk paneel in de lijst. Selecteer **Verzend** alleen als elk paneel in de lijst bij zijn eigen bestaande configuratie hoort.

<a id="installer-failure-adb-authorization"></a>

## Installatiefout: ADB-autorisatie

1. Kies **Updates toestaan** in de reparatie en selecteer **Verzend**.
2. Vink op het genoemde paneel **Altijd toestaan vanaf deze computer** aan en tik op **Toestaan**.
3. Ga terug naar de reparatie en kies **Opnieuw proberen**.

<a id="adb-update-authorization"></a>

## Autorisatie voor updates via ADB

Home Assistant kan dit paneel pas bijwerken als het paneel daar toestemming voor geeft. Open de reparatie en selecteer **Verzend**. Vink op het genoemde paneel **Altijd toestaan vanaf deze computer** aan en tik op **Toestaan**.

<a id="home-assistant-certificate"></a>

## Home Assistant-certificaat

Het paneel is aangemeld, maar kan het certificaat op het ingestelde Home Assistant-adres niet verifiëren. Voor certificaatherstel heb je Panel Assistant 1.1 nodig en een paneel-app die certificaatherstel ondersteunt.

1. Als de reparatie aangeeft dat het herstel bezig is, geef het paneel dan de tijd om opnieuw verbinding te maken.
2. Controleer anders of het adres op het paneel naar jouw Home Assistant verwijst.
3. Controleer of het certificaat nog geldig is en ook voor dat adres geldt.
4. Als een reverse proxy het certificaat aanbiedt, stel dan op de proxy een certificaat in dat het paneel al vertrouwt. Je kunt ook een Home Assistant-adres met een vertrouwd certificaat gebruiken.

Sommige panelen kunnen na vijf minuten zonder verbinding de beheerde ADB-toegang via het netwerk opnieuw openen voor certificaatherstel. Ze sluiten die toegang weer zodra ze opnieuw verbinding maken.

<a id="local-https-for-new-panels"></a>

### Lokaal HTTPS voor nieuwe panelen

Als Home Assistant via onbeveiligd HTTP werkt, kun je een apart HTTPS-adres voor nieuwe panelen toevoegen. Hiervoor heb je Panel Assistant 1.1.0-rc2 of nieuwer nodig en een paneel-app die dit ondersteunt.

1. Open in Home Assistant **Instellingen → Apparaten & diensten → Panel Assistant** en kies bij een willekeurig paneel **Configureren**.
2. Kies **Lokale HTTPS**, schakel **Lokaal HTTPS inschakelen voor nieuwe panelen** in en selecteer **Verzenden**.

Het adres gebruikt TCP-poort 8124 op het gedetecteerde privé-adres van Home Assistant. Je huidige HTTP-poort, bestaande clients en geconfigureerde panelen blijven ongewijzigd.

Rond de aanmelding op een nieuw paneel af zodat het paneel het adres en het certificaat kan gebruiken.

<a id="panel-storage-low"></a>

## Weinig opslagruimte op het paneel

Het paneel werkt nog, maar mogelijk is er te weinig ruimte voor de volgende app-update.

1. Start het paneel opnieuw op en ontgrendel het als daarom wordt gevraagd.
2. Als de reparatie na tien minuten nog zichtbaar is, verwijder dan ongebruikte apps via de Android-instellingen van het paneel.

Behoud Panel Assistant en de appgegevens op het paneel. Als je de appgegevens wist, verdwijnen de instellingen en de koppeling.

<a id="another-home-assistant"></a>

## Andere Home Assistant

Dit paneel is geconfigureerd voor een andere Home Assistant. Als je het hier toevoegt, blijven de opgeslagen server en het account ongewijzigd.

Als het paneel bij de andere server hoort, laat de instellingen dan ongewijzigd en negeer deze reparatie. Wil je het paneel hier verbinden, volg dan deze stappen:

1. Open op het scherm van het paneel zelf **Configureren** en vervolgens **Home Assistant-verbinding**.
2. Voer het adres van deze Home Assistant in en sla het op.
3. Maak opnieuw verbinding en meld je aan met het account dat het paneel moet gebruiken.

<a id="entity-filter-not-converged"></a>

## Entiteitsfilter nog niet gesynchroniseerd

Het paneel heeft dezelfde update van het entiteitsfilter al minstens 30 minuten niet geaccepteerd. Het dashboard blijft de vorige verzameling entiteiten gebruiken. Deze reparatie is beschikbaar vanaf Panel Assistant 1.1.

Als er iets op het dashboard ontbreekt of verouderd is, start je het paneel opnieuw op. Ontgrendel het paneel als daarom wordt gevraagd. De reparatie verdwijnt zodra het paneel de update accepteert.

<a id="entity-filter-analysis-unavailable"></a>

## Analyse van entiteitsfilter niet beschikbaar

Panel Assistant kon een dashboard niet lezen of analyseren. Controleer of het dashboard in Home Assistant opent. Als de status niet verandert, kijk dan bij **Instellingen → Systeem → Logboeken** of er fouten van Panel Assistant zijn.

Deze status is beschikbaar vanaf Panel Assistant 1.1.

<a id="panel-storage-writes"></a>

## Schrijfacties naar de paneelopslag

Het paneel werkt nog steeds. De laatste tijd heeft het zoveel gegevens naar de opslag geschreven dat die voortijdig kan slijten. De reparatie toont hoeveel gegevens het paneel per dag schrijft en welke limiet voor dit paneel geldt.

1. Installeer alle app-updates die Home Assistant voor dit paneel aanbiedt. Nieuwere versies van de app schrijven minder gegevens.
2. Verwijder via de Android-instellingen van het paneel de apps die je niet gebruikt. Laat Panel Assistant en de bijbehorende gegevens op het paneel staan.
3. Als de reparatie een week later nog zichtbaar is, open die dan en kies **Vraag het de ontwikkelaar**. Laat **Automatisch** geselecteerd en selecteer **Verzend**.

Eén dag met veel schrijfacties, bijvoorbeeld door een app-update, veroorzaakt deze reparatie meestal niet. De reparatie verschijnt pas bij een hoog gemiddelde over drie tot zeven dagen en verdwijnt vanzelf zodra dat gemiddelde daalt. Dat kan enkele dagen duren.

Wil je eerder zien of een wijziging heeft geholpen, kijk dan bij **Per dag naar opslag geschreven** op de apparaatpagina van het paneel. Deze waarde heeft betrekking op de afgelopen dag.

Deze reparatie is beschikbaar vanaf Panel Assistant 1.1.

<a id="home-screen-kept"></a>

## Startscherm behouden

Android behoudt op dit paneel zijn eigen launcher als startscherm. Panel Assistant blijft actief en de configuratie is voltooid. Selecteer **Negeer**.

<a id="root-access-lost"></a>

## Roottoegang verloren

Start het paneel opnieuw op om weer roottoegang te krijgen. Als het paneel geen schermvergrendeling heeft, kan Home Assistant het vanuit de reparatiemelding opnieuw opstarten. Start het anders handmatig opnieuw op en ontgrendel het.
