---
title: De ingebouwde renderer
description: Stel de dashboardweergave van de paneel-app in, filter entiteiten en herstel de weergave bij problemen.
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

De paneel-app tekent je Home Assistant-dashboard zelf, dus je hebt geen afzonderlijke dashboardapp nodig. De begeleide installatie kiest deze ingebouwde renderer voor je.

<a id="setting-it-up"></a>

## Instellen

Op een nieuw of gereset paneel:

1. Kies **Instellen** op het paneel of open de instelpagina vanaf een laptop of telefoon. Met de standaardpoort is dat `http://<panel>:8888/setup`.
2. Meld je aan bij Home Assistant op het scherm van het paneel of in de browser van je laptop of telefoon.
3. Kies de standaardinstelling van je account, een dashboard of een specifiek tabblad van een dashboard.
4. Vraagt de installatie naar entiteitsfiltering, kies dan of je het [entiteitsfilter](#entity-filter) wilt gebruiken.

Op een paneel dat al is ingesteld:

1. Kies **Bezoeken** op de apparaatpagina van het paneel in Home Assistant en open **Configureren**.
2. Voer onder **Home Assistant-verbinding** de Home Assistant-URL in en kies **Inloggen via de browser**. Dit werkt zonder root.
3. Toon de geavanceerde instellingen op de kaart **Dashboard**.
4. Kies onder **Dashboard-app** de optie **Ingebouwde renderer (Panel Assistant)**.

Heeft het dashboard de verkeerde grootte, pas dan **Zoom (%)** aan, een geavanceerde instelling die standaard op 100% staat, of zie [Beeldschermgrootte](/nl/manage/display-sizing/).

Wil je dat het paneel terugkeert naar het startdashboard als niemand het aanraakt, stel dan **Terug naar startdashboard bij inactiviteit (min)** in op de kaart **Ingebouwde renderer**. Met `0` schakel je dit uit. Onder **Startdashboard** op de kaart **Dashboard** kies je waarnaar het paneel terugkeert.

<a id="show-a-page-you-built-yourself"></a>

## Een zelfgemaakte pagina weergeven

Een paneel kan je eigen webpagina weergeven in een gewoon Home Assistant-dashboard. Hiervoor gebruik je de ingebouwde kaart **Webpagina** van Home Assistant. Je hoeft niets extra's te installeren.

1. Plaats de pagina in de map `www` van je Home Assistant-configuratie, bijvoorbeeld als `www/hallway.html`. Als je de map moest aanmaken, start je Home Assistant opnieuw op.
2. Voeg in Home Assistant een weergave toe aan een dashboard en stel de **Indeling** in op **Paneel (één kaart)**.
3. Voeg hieraan een kaart **Webpagina** toe met het adres `/local/hallway.html`.
4. Kies op de configuratiepagina van het paneel dat dashboard onder **Startdashboard**. Geef zo nodig de weergave op via de optie voor een aangepast pad.

De pagina vult het dashboard onder de bovenbalk van Home Assistant en [paneelmeldingen](/nl/manage/notifications/) verschijnen er nog steeds overheen.

Iedereen die je Home Assistant kan bereiken, kan bestanden in `www` openen zonder in te loggen. Zet dus geen wachtwoorden of toegangstokens op de pagina. Als de pagina via het dashboard Home Assistant-entiteiten uitleest en het [entiteitsfilter](#entity-filter) is ingeschakeld, zet die entiteiten dan vast.

<a id="entity-filter"></a>

## Entiteitsfilter

Met het filter stuurt Home Assistant alleen de entiteiten naar het paneel die het dashboard gebruikt. Dit is meestal de [grootste verbetering op een traag paneel](/nl/manage/performance/). Het filter werkt alleen met de ingebouwde renderer.

Het filter kan entiteiten missen die aangepaste kaarten of templates nodig hebben. Daardoor kunnen kaarten ontbreken of verouderde gegevens tonen. Wil je weer alle entiteiten ontvangen, schakel dan **Entiteitsfiltering** uit op de pagina Configureren als die optie zichtbaar is en herlaad het dashboard. Beheert Panel Assistant 1.1 het filter, zet dan in plaats daarvan de ontbrekende entiteit vast.

<a id="automatic-workflow"></a>

### Automatische werkwijze

1. Kies **Bezoeken** op de apparaatpagina van het paneel en open **Configureren**. Schakel op de kaart **Ingebouwde renderer** de optie **Entiteitsfiltering** in. Ontbreekt die optie, volg dan de stappen voor Panel Assistant 1.1 hieronder.
2. Open het tabblad **Entiteiten** en kies **Dashboard nu scannen**. Ontbreekt dat tabblad, volg dan dezelfde stappen voor 1.1.
3. Bezoek elk dashboardtabblad en gebruik de bedieningselementen, pop-ups en voorwaardelijke inhoud.
4. Controleer de lijsten met huidige en voorgestelde entiteiten en met entiteiten die verouderd zijn of veel onnodige updates geven. Los eventuele problemen op die de entiteitsfiltercontroles boven de tabellen aangeven.
5. Zoek elke entiteit die aangepaste kaarten of templates indirect gebruiken en zet die op **Vastgezet**.
6. Staat op de knop naast **Dashboard nu scannen** de tekst **Automatische updates inschakelen** of **Beleidsset toepassen**, kies die knop dan en bevestig. **Abonnement is up-to-date** betekent dat het filter al in gebruik is.
7. Test elk dashboardtabblad en zet de entiteit van elk ontbrekend onderdeel vast. Controleer de lijsten opnieuw telkens als je het dashboard wijzigt.

![Het tabblad Entiteiten van de webinterface van het paneel, met het abonnementsfilter voor entiteiten, de entiteiten waarop het paneel nu is geabonneerd en de voorgestelde entiteiten](/screenshots/ui-entities-dark.png)

Met Panel Assistant 1.1 en versie 1.1 van de paneel-app kan Panel Assistant het beheer overnemen zodra **Entiteitsfiltering** aanstaat. Het tabblad **Entiteiten** en de instelling **Entiteitsfiltering** verdwijnen dan.

Open **Panel Assistant** in de zijbalk, ga naar **Alle panelen → Entiteitsfilter** en kies het dashboard. Verdwijnt een kaart of wordt die niet meer bijgewerkt, [zet de bijbehorende entiteit dan daar vast](/nl/manage/performance/#if-panel-assistant-manages-the-filter).

<a id="templates-and-manual-pins"></a>

### Templates en handmatig vastzetten

Zet elke entiteit vast die een template als kaart teruggeeft. Het paneel kan deze entiteiten niet zelf vinden. Doorgaan na een entiteitsfiltercontrole voegt ze ook niet toe. Entiteiten die een template alleen leest, hoef je niet vast te zetten.

<a id="when-the-panel-holds-the-dashboard"></a>

### Wanneer het paneel wacht met het openen van het dashboard

Het paneel kan een wachtscherm tonen zolang het filter nog niet klaar is. Na ongeveer 90 seconden kan het paneel het dashboard ongefilterd openen en het filter op de achtergrond blijven controleren.

Het paneel kan je om een besluit vragen. Je kunt regels die daarvoor in aanmerking komen negeren en doorgaan, de filtering uitschakelen of de regels bekijken. Kies **Entiteitsinstellingen openen** om de regels te bekijken of open `http://<panel>:8888/entities` vanaf een ander apparaat.

Je kunt genegeerde regels weer inschakelen op de pagina Entiteiten. Na een update van de paneel-app kan het paneel zelf sommige regels negeren.

<a id="reset-learned-data"></a>

### Geleerde gegevens resetten

Zijn de suggesties misleidend, kies dan **Geleerde gegevens resetten** op de pagina Entiteiten. Hiermee wis je alle handmatig vastgezette en uitgesloten entiteiten uit de lijsten, genegeerde veiligheidsbeslissingen en alles wat het paneel over het dashboard heeft geleerd. Het actieve filter blijft behouden.

<a id="startup-and-recovery"></a>

## Opstarten en herstel

Trek vanaf de uiterste bovenrand van het scherm omlaag om het dashboard te herladen. Trek in versie 1.0 van de paneel-app tweemaal kort achter elkaar omlaag om volledig te herladen.

| Wat je ziet                                                                                            | Wat je moet doen                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Opnieuw verbinding maken met Home Assistant…** of een melding dat Home Assistant stopt of offline is | Wacht even. Het paneel blijft het proberen.                                                                                                                                                           |
| Aanmeldinstructies                                                                                     | Home Assistant heeft de aanmelding geweigerd. Volg de instructies.                                                                                                                                    |
| **Upgrade van Home Assistant vereist**                                                                 | Werk Home Assistant bij naar 2026.4.2 of nieuwer en kies **Opnieuw proberen**.                                                                                                                        |
| **De webviewer van dit paneel is te oud**                                                              | [Werk de WebView bij](/nl/hardware/guides/update-the-webview/). Blijft de melding staan, start het paneel dan opnieuw op. Met alleen **Opnieuw proberen** herkent het paneel een nieuwe WebView niet. |
| De beheerlauncher in plaats van het dashboard                                                          | De dashboardpagina bleef crashen. Zie [Problemen oplossen](/nl/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).                                                   |

<a id="dashboard-appearance-and-the-android-lock"></a>

## Uiterlijk van het dashboard en Android-vergrendeling

Deze opties vind je in de geavanceerde instellingen op de pagina Configureren:

| Optie in Configureren                                               | Wat de optie doet                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Navigatie van Home Assistant verbergen (native)** (standaard uit) | Vraagt Home Assistant om de navigatie te verbergen. Alleen voor de ingebouwde renderer. Vergrendelt Android niet.                                                                                                                                                                                                                                                                                                  |
| **Android-systeembalken verbergen** (standaard aan)                 | Verbergt de status- en navigatiebalk van Android. Veeg vanaf een schermrand om ze te tonen. Alleen voor de ingebouwde renderer. Voorkomt niet dat iemand de app verlaat.                                                                                                                                                                                                                                           |
| **Android vergrendelen op het dashboard** (standaard uit)           | Verbergt de Android-systeembalken en keert binnen ongeveer drie seconden terug naar het dashboard wanneer iemand een andere app of het overzicht van recente apps opent. Vereist [roottoegang en netwerkdebugging](/nl/hardware/guides/root-access/) en heeft zonder root geen effect. Ontmoedigt het zomaar verlaten van het dashboard, maar biedt geen beveiliging tegen iemand die vastbesloten is dat te doen. |

Schakel **Navigatie van Home Assistant verbergen (native)** pas in als niemand die navigatie op het paneel meer nodig heeft.

Test voordat je **Android vergrendelen op het dashboard** inschakelt hoe je de vergrendeling kunt omzeilen of uitschakelen:

- de pagina Configureren;
- de schakelaar **Android-dashboardvergrendeling** bij het paneelapparaat in Home Assistant. Deze is bij het aanmaken uitgeschakeld, dus schakel hem eerst in;
- `adb`;
- zeven snelle tikken in de linkerbovenhoek om de vergrendeling uit te schakelen;
- de 60 seconden na een herstart waarin het paneel ontgrendeld blijft voordat de vergrendeling weer ingaat.

Met versie 1.1 van de paneel-app en integratie stel je via **Alle panelen → Instellingen → Ingebouwde renderer** gedeelde waarden in voor het dashboardthema, terugkeer bij inactiviteit, de Android-systeembalken en de navigatie van Home Assistant. Elk paneel kan een eigen waarde behouden.

<a id="gestures"></a>

## Gebaren

In Panel Assistant 1.1 met versie 1.1 van de paneel-app bepaal je op de kaart **Gebaren** onder **Alle panelen → Instellingen** wat elk gebaar op alle panelen doet. Wil je dit voor één paneel wijzigen, kies dan **Instellen voor dit paneel** op de kaart **Gebaren** op de pagina Configureren van dat paneel.

Standaard gebeurt er alleen iets als je vanaf de bovenrand omlaag trekt. Je kunt deze gebaren instellen:

- vanaf de bovenrand omlaag trekken of vanaf de linker- of rechterrand naar binnen vegen;
- met twee vingers in een willekeurige richting vegen of met twee vingers dubbel tikken;
- een willekeurige hoek ingedrukt houden;
- zwaaien.

Met een gebaar kun je de dashboardweergave wijzigen, een dashboard openen of herladen, het scherm of de helderheid regelen of Assist starten. Je kunt ook de verlichting in de ruimte van het paneel in- of uitschakelen, een Home Assistant-script of -automatisering uitvoeren of een gebaargebeurtenis versturen.

Omhoog vegen vanaf de onderrand, zeven keer in de linkerbovenhoek tikken en het scherm activeren door aanraking kun je niet wijzigen.

<a id="theming"></a>

## Thema’s

Stel op de pagina Configureren onder **Ingebouwde renderer** het **Dashboard-thema** in:

- **Home Assistant volgen** (standaard) laat Home Assistant kiezen tussen licht en donker.
- **Omgevingslicht** volgt het licht in de kamer en werkt alleen als Automatische helderheid aanstaat. Het thema verandert pas als het een volle minuut licht of donker blijft.
- **Donker** en **Licht** leggen het uiterlijk vast.

Bij **Home Assistant volgen** hangt het uitgangspunt af van de Android-versie:

- **Android 13 en nieuwer:** volgt wijzigingen in de systeeminstelling direct.
- **Android 10 tot en met 12:** volgt de systeeminstelling bij het laden van het dashboard.
- **Android 9 en ouder:** volgt de schakelaar **Donkere modus** op de pagina Configureren onder **Weergave**.

Home Assistant kan de keuze van het paneel nog steeds overschrijven, bijvoorbeeld met een thema dat maar één modus heeft.

<a id="limits"></a>

## Beperkingen

- De renderer vereist **Home Assistant 2026.4.2 of nieuwer**.
- De renderer vereist een [actuele Android System WebView](/nl/hardware/guides/update-the-webview/) met ondersteuning voor een WebMessage-listener en scripts die starten zodra het document begint te laden.
- De renderer toont één Home Assistant-server per dashboard.
- De renderer ontvangt geen Android-pushmeldingen van de Companion-app. Met versie 1.1 van de paneel-app en integratie ondersteunt de renderer [meldingskaarten op het paneel](/nl/manage/notifications/).
- De renderer heeft geen bestandskiezer en ondersteunt geen weergave zoals bij casten. Dashboardvideo op volledig scherm werkt wel.
- HTTPS met een private certificaatautoriteit werkt zodra je die autoriteit op het paneel installeert.

[Assist-spraakbediening](/nl/manage/voice-assistant/) werkt met elke dashboardapp op een paneel met een microfoon.

<a id="using-a-separate-dashboard-app-instead"></a>

## Een afzonderlijke dashboardapp gebruiken

Gebruik een afzonderlijke dashboardapp als je meerdere Home Assistant-servers of pushmeldingen van de Companion-app nodig hebt.

1. Open de pagina Configureren en toon de geavanceerde instellingen op de kaart **Dashboard**.
2. Kies onder **Dashboard-app** de andere geïnstalleerde app. De wijziging gaat meteen in. Kies niet **Auto**, want die optie gebruikt de ingebouwde renderer zodra die klaar is.
