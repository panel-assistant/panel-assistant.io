---
title: Een paneel toevoegen
description: Een paneel toevoegen vanuit Home Assistant, via het netwerk of via een USB-kabel.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Vervang je een defect paneel? Lees dan eerst [Een defect paneel vervangen](/nl/manage/replace-a-panel/).

[Bereid eerst het paneel voor](/nl/install/prepare-a-panel/). Open op een nieuwe Sonoff NSPanel Pro ook minstens één keer de ingebouwde eWeLink-app op het paneel.

Zit het paneel nog in de doos of maakt de software van de fabrikant netwerktoegang lastig? [Installeer dan via USB](/nl/install/install-over-usb/).

<a id="over-the-network"></a>

## Via het netwerk

1. Ga in Home Assistant naar **Instellingen**, **Apparaten en diensten** en voeg **Panel Assistant** toe.
2. Voer het adres van het paneel in. Je vindt het in de lijst met verbonden apparaten op je router.
3. Als het paneel vraagt om foutopsporing toe te staan, vink je **Altijd toestaan vanaf deze computer** aan en tik je op **Toestaan**.
4. Bevestig de installatie in Home Assistant.
5. Rond de installatiewizard af op het scherm van het paneel of scan de QR-code om dit vanaf een telefoon te doen. Je geeft het paneel een naam en kiest het dashboard.

Home Assistant voegt het paneel vervolgens toe als apparaat.

Als Panel Assistant meldt dat de oude app nog op het paneel draait, [vervang die dan eerst](/nl/home-assistant/repairs/#old-app-needs-090). Stopt de installatie halverwege, kijk dan bij [Problemen oplossen](/nl/manage/troubleshooting/#a-network-install-stopped-partway).

[Verbind vervolgens het paneel](/nl/home-assistant/connect-a-panel/) om de hardware ervan in Home Assistant te gebruiken.

<a id="what-setup-changes"></a>

## Wat er verandert bij het instellen

<a id="on-the-panel"></a>

### Op het paneel

Panel Assistant brengt alleen wijzigingen aan tijdens een installatie of update, of tijdens een reparatie die je bevestigt om de installatie of update af te ronden. Vanaf versie 1.1 kunnen updates [automatisch verlopen](/nl/manage/updates-and-recovery/#automatic-updates).

Als je een instelling terugzet, blijft die zo staan tot de volgende update. De toegankelijkheidsservice en foutopsporing via het netwerk op panelen met roottoegang zijn uitzonderingen. Die staan hieronder beschreven.

- **Startscherm.** Bij elke installatie of update wordt de app ingesteld als startscherm van het paneel, tenzij je een andere dashboard-app hebt gekozen.
- **Machtigingen.** Een machtiging die je hebt uitgezet, blijft uit. De app krijgt:
  - toegang tot de camera en microfoon als het paneel die heeft. De [camerastream](/nl/reference/security/#what-the-panel-opens) staat standaard uit
  - toestemming om meldingen te tonen op Android 13 of hoger
  - rechten om systeeminstellingen te wijzigen, over andere apps heen te worden weergegeven, eigen updates te installeren en beveiligde instellingen te wijzigen
- **Spraakassistent.** Op veel panelen met een microfoon staat de spraakassistent bij de eerste start aan en luistert hij naar een activeringswoord. Om dit te stoppen, zet je [**Spraakassistent**](/nl/manage/voice-assistant/#turn-it-on) uit op de kaart **Spraak** op de pagina **Configureren** van het paneel.
- **Foutopsporing via het netwerk.** Panel Assistant werkt de app bij via ADB op poort 5555. Bij een nieuwe USB-installatie probeert het installatieprogramma foutopsporing via het netwerk in te schakelen. Op sommige panelen blijft die na een herstart niet ingeschakeld.
  - Vanaf versie 1.0.5 van de paneel-app laat een paneel met roottoegang de instelling voor foutopsporing via het netwerk staan zoals de firmware die heeft ingesteld.
  - Op ondersteunde panelen met roottoegang kun je in de instellingen van het paneel zelf **ADB uitgeschakeld houden** aanzetten. Dan blijft de poort gesloten zolang het paneel verbonden is met Home Assistant. Panel Assistant gebruikt dan de eigen verbinding van de app.
- **Apparaatbeheerder.** Als de schermvergrendeling van Android het scherm kan uitschakelen, kan de app toestemming krijgen om het scherm te vergrendelen.
- **Toegankelijkheidsservice.** De app schakelt de service bij elke start in. Als je de service uitzet, schakelt de app die meestal binnen enkele seconden weer in. De app gebruikt de service voor de volgende acties:
  - het indrukken van fysieke knoppen doorgeven aan Home Assistant
  - Terug en Recente apps tonen op panelen zonder navigatieknoppen
  - vanaf de paneelpagina schermafbeeldingen maken (op Android 11 of hoger) en tikken uitvoeren op panelen zonder roottoegang
  - zichzelf kiezen wanneer Android vraagt welke app het startscherm moet zijn
  - op Installeren drukken wanneer Android om bevestiging van een update van de app zelf vraagt
  - op een Meta Portal bij het opstarten het verzoek van Meta om een overlay te tonen sluiten en de apparaatnaam instellen
- **Browser-engine.** Op ondersteunde panelen die dat nodig hebben, kan WebView van Android worden bijgewerkt. WebView geeft je dashboard weer. Als de update mislukt, kun je [de configuratie toch afronden](/nl/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Weergave- en tekstgrootte.** Worden eenmalig ingesteld op modellen die dit nodig hebben.
- **Schermtime-out.** Wordt bij de eerste start op de langste stand gezet. Om dit te voorkomen, zet je **Dimmen bij inactiviteit voorkomen** uit in de instellingen van de app.
- **Opstartgeluid.** Op een paneel met roottoegang dempt de app bij de eerste start het bel- en meldingsvolume. Om dit te voorkomen, zet je **Opstartgeluid dempen** uit.
- **Meta Portal.**
  - De schermbeveiliging van Meta wordt uitgezet.
  - Het bedieningscentrum van Meta geeft de balk voor omhoog vegen niet meer over andere apps heen weer.
  - Panel Assistant probeert de pakketverificatie van Android uit te zetten, zodat de app zichzelf kan bijwerken. Als dat lukt, controleert de Portal vóór het installeren van nieuwe apps niet meer of ze door Meta zijn ondertekend.
- **Shelly Wall Display.** De launcher van Shelly toont de overlay in de hoek niet meer over andere apps heen.

Home Assistant voert ook zelf acties uit:

- Nadat een paneel met roottoegang opnieuw is gestart, start Home Assistant het root-hulpprogramma van de app opnieuw als het is gestopt.
- Als de firmware van Shelly de app op een Wall Display X2i stopt, gebruikt Home Assistant foutopsporing via het netwerk om op de startknop te drukken en de app opnieuw te openen.

Lees [Voordat je ha-paneld verwijdert](/nl/manage/removal-risks/) voordat je de configuratie ongedaan maakt. Bij het verwijderen worden de app en de instellingen ervan gewist. Op sommige panelen kun je daarna niet meer bij de instellingen van Android.

Open vervolgens in Home Assistant het menu **Configureren** van het paneel en kies **Van dit paneel verwijderen**. Panel Assistant probeert het startscherm, de weergave- en tekstgrootte en de gewijzigde instellingen van de fabrikant te herstellen.

Bij het verwijderen wordt foutopsporing via het netwerk niet uitgeschakeld. Vanaf 1.1.0-rc2 wordt ook een update van de browserengine ongedaan gemaakt als die met paneelapp 1.1.0-rc2 of later is geïnstalleerd. Andere updates blijven behouden.

<a id="on-your-network-and-online"></a>

### Op je netwerk en online

- **Apparaten die zichzelf aankondigen.** Elk Android-apparaat dat foutopsporing via het netwerk aankondigt, wordt als paneel aangeboden. Dat geldt ook voor elke Shelly Wall Display die zichzelf aankondigt.
- **Panelen die andere apps kennen.** Als je Paneel toevoegen opent, zoekt Panel Assistant naar panelen die Fully Kiosk, Shelly, ESPHome of de Companion-app al kennen. Daarbij controleert Panel Assistant kort hun poorten voor foutopsporing via het netwerk en voor de app.
- **Achtergrondcontrole.** Vanaf versie 1.1 wordt deze controle ook uitgevoerd als Home Assistant minstens 15 minuten actief is, tenzij Home Assistant bezig blijft. Gevonden panelen verschijnen onder Ontdekt.
  - Wil je de controle stoppen, ga dan in de zijbalk naar **Alle panelen**, **Instellingen**. Zet onder _Panelen die andere apps kennen_ de optie _Zoek ze nadat Home Assistant is gestart_ uit.
- **Online.**
  - De pagina van het USB-installatieprogramma wordt geladen vanaf install.panel-assistant.io.
  - Home Assistant controleert elke zes uur op panel-assistant.io of er nieuwe releases van de app zijn. Als dat mislukt, zoekt Home Assistant op GitHub naar nieuwe releases.
  - WebView-updates worden gedownload van panel-assistant.io.
