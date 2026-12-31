---
title: Beveiligingsmodel
description: Hoe je de toegang tot een paneel beperkt, wat de paneel-app op je netwerk openstelt en hoe elk onderdeel beveiligd is.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Houd het paneel op een vertrouwd netwerk en [beperk welke apparaten het kunnen bereiken](/nl/manage/panel-security/#put-the-panel-on-a-separate-network) via je router of firewall.

De webservice van het paneel gebruikt onversleutelde HTTP. Een apparaat op je netwerk kan de webservice bereiken zonder zich aan te melden.

Controleer daarna deze instellingen:

- **[Verouderde REST API](/nl/reference/api/#the-rest-api-is-deprecated)**: staat standaard uit als Panel Assistant 1.1 het paneel met versie 1.1 van de paneel-app beheert.
- **APK-installatie op dit paneel toestaan**: staat standaard aan. Haal het vinkje weg om **Een APK installeren** uit te schakelen.
- **Netwerk-ADB**: deze instelling staat standaard uit, maar bij een nieuwe installatie via USB probeert de app ADB op poort 5555 te openen. Als de firmware van het paneel zelf ADB opent, blijft ADB open.
- **[Spraakassistent](/nl/manage/voice-assistant/#turn-it-on)**: staat op veel panelen met een microfoon bij het opstarten aan en luistert naar een activeringswoord.
- **ADB uitgeschakeld houden**: staat standaard uit en is beschikbaar op ondersteunde panelen met root. Deze instelling sluit ADB zolang het paneel met Home Assistant verbonden is. Als die verbinding wegvalt, kan ADB weer opengaan.

<a id="who-the-panel-trusts"></a>

## Wie het paneel vertrouwt

- **Panel Assistant**: verzoeken lopen via de geauthenticeerde Home Assistant-verbinding van het paneel en vereisen daar beheerdersrechten.
- **Je lokale netwerk**: de webservice heeft geen API-token en geen lijst met toegestane apparaten. De lijst met toegestane IP-adressen van Home Assistant en `ip_ban` gelden niet voor deze webservice.
- **Software op het paneel**: het paneel vertrouwt de apps die er al op staan. Aanvallers met root- of bestandstoegang vallen buiten het beveiligingsmodel, net als versleuteling van opgeslagen aanmeldgegevens.

<a id="what-the-panel-opens"></a>

## Wat het paneel openstelt

| Onderdeel                                                     | Blootstelling                                                                                                                                                                                                                                                                                                                                                       | Beperkingen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Webservice** (standaard `:8888`)                            | Alle interfaces (`::`, IPv4 en IPv6), zonder authenticatie, via onversleutelde HTTP                                                                                                                                                                                                                                                                                 | Zie [browsercontroles](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **WebView op afstand debuggen** (DevTools-relay, CDP) `:9222` | Staat uit totdat je de functie vanaf de paneelpagina's start. Daarna op `0.0.0.0`, zonder authenticatie                                                                                                                                                                                                                                                             | Volledige toegang tot de dashboardsessie zolang de functie actief is.                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Camera-RTSP** `:8554`                                       | Op alle interfaces, zonder authenticatie. Open zolang de camera aanstaat. De camera staat standaard uit. Vanaf 1.1.0-rc2 opent een paneel met een luidspreker deze poort ook voor oproepen zodra het verbinding heeft gemaakt met Panel Assistant, ongeacht de camera-instelling. De poort blijft hiervoor open totdat je het paneel uit Panel Assistant verwijdert | H.264-video met optioneel geluid uit de ruimte als toegang tot de microfoon is toegestaan. Voor opnamen moet zichtbaar zijn dat de camera in gebruik is. Als je de camera-entiteit in Home Assistant inschakelt, vraagt het paneel om goedkeuring. Via **Configureren** kun je de camera ook afzonderlijk inschakelen. Als de camera uitstaat, is er geen beeld. Bij oproepen speelt het paneel de ontvangen spraak af en stuurt het pas geluid uit de ruimte door nadat iemand op het paneel op **Beantwoorden** heeft gedrukt. |
| **Netwerk-ADB** `5555`                                        | De instelling staat standaard uit, maar bij een nieuwe installatie via USB probeert de app ADB te openen. Als ADB aanstaat, is het toegankelijk vanaf het lokale netwerk                                                                                                                                                                                            | Android kan ook gekoppelde draadloze foutopsporing openen op een dynamische TLS-poort.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Roothelper** (abstracte UNIX-socket `@hapaneld-helper`)     | Alleen de app ha-paneld en root                                                                                                                                                                                                                                                                                                                                     | Zie [roothelper](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Toegankelijkheidsservice**                                  | De app schakelt de service bij elke start in                                                                                                                                                                                                                                                                                                                        | Leest vensterinhoud, vangt toetsaanslagen op en voert tikken uit. Maakt schermafbeeldingen op Android 11 of nieuwer. Ondersteunt beperkte HOME-selectie en handelt de bevestiging van updates van de app zelf af.                                                                                                                                                                                                                                                                                                                |
| **`su`-aanroepen**                                            | Binnen de app                                                                                                                                                                                                                                                                                                                                                       | De CPU-governor wordt getoetst aan een patroon en de Zigbee-rol aan een lijst met toegestane rollen.                                                                                                                                                                                                                                                                                                                                                                                                                             |

<a id="what-the-web-service-can-do"></a>

## Wat de webservice kan doen

Zolang **REST API** uitstaat, kun je de webpagina's vanaf een ander apparaat alleen lezen.

- **Het Home Assistant-adres wijzigen**: hiermee wis je de opgeslagen aanmeldgegevens, tenzij je bij het opslaan meteen nieuwe opgeeft. De wijziging kan de verbinding onderbreken.
- **Media afspelen**: via elke HTTP- of HTTPS-URL. HTTPS gebruikt het vertrouwensarchief van het platform en de gebruikelijke hostnaamcontroles. Met Panel Assistant 1.1 en versie 1.1 van de paneel-app vertrouwt het paneel ook het certificaat van je eigen Home Assistant.
- **Het profiel wijzigen**: als je een profiel opslaat, activeert of terugdraait, kunnen de hardwaredrivers en beschikbare functies na een herstart van de service veranderen.
- **Diagnostische gegevens opvragen**: `GET /diag` geeft informatie over het apparaat en de beschikbare functies.
- **Het scherm bekijken en bedienen**: via root, de helper of de toegankelijkheidsservice. Voor schermafbeeldingen via de toegankelijkheidsservice is Android 11 of nieuwer vereist.
- **Componenten installeren**: builds van ha-paneld of van de minimale mobiele app van Home Assistant met een vooraf vastgelegde ondertekenaar.
- **Een APK installeren**: andere apps installeren vanuit een geüpload bestand of via een `https`-link. Hiervoor is root of de helper nodig. Voor deze apps ligt de ondertekenaar niet vooraf vast. Controleer daarom vóór de installatie de getoonde ondertekenaar.
- **Een back-up maken en herstellen**: een volledige back-up kan geheime configuratiegegevens bevatten. Met root of de helper kun je ook de aanmeldgegevens van de mobiele app van Home Assistant opnemen als je die optie selecteert. Gebruik het versleutelde `.hpb`-formaat.

<a id="browser-checks"></a>

## Browsercontroles

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) beschermt tegen verzoeken vanaf andere websites (CSRF) en DNS-rebinding.

- **Wijzigingen** (`POST`, `PUT`, `PATCH`, `DELETE`): een niet-lege `Origin` of, bij gebrek daaraan, `Referer` moet overeenkomen met de `Host` van het verzoek. Als een van beide headers is meegestuurd, wordt het verzoek geweigerd als `Host` ontbreekt of de oorsprong onleesbaar is. Verzoeken die geen van beide headers bevatten, komen door deze controle, zoals die van curl en `rest_command` van Home Assistant.
- **Host-controle**: geldt voor alle HTTP-methoden. Verzoeken zonder `Host`-header komen door deze controle, net als verzoeken met de volgende namen. Andere namen worden geweigerd. Gebruik in dat geval het IP-adres van het paneel.
  - IP-adressen, `localhost` en `*.local` (mDNS).
  - De eigen hostnaam en apparaatnaam van het paneel, met of zonder het zoekdomein van je netwerk.
  - Namen die in `http_allowed_hosts` staan.
- **Actieve `GET`-verzoeken** (een opname, een subproces, bemonstering of het vernieuwen van netwerkgegevens): een `Sec-Fetch-Site` met de waarde `cross-site` of `same-site` wordt geweigerd.
  - In andere gevallen moet een meegestuurde `Origin` of `Referer` overeenkomen met de host.
  - Verzoeken die op browserverzoeken lijken maar geen van deze headers hebben, worden geweigerd. Automatiseringen zonder headers komen door deze controle.
- **Gewone `GET`-verzoeken**: alleen de Host-controle geldt.

<a id="root-helper"></a>

## Roothelper

- **Aanroepers**: beide kanten controleren de gebruikers-ID's (`SO_PEERCRED`). De server moet root zijn en de client ha-paneld of root. Een gewone ADB-shell wordt geweigerd.
- **Opdrachten**: gewone opdrachten moeten op de lijst met toegestane opdrachten staan. Ongeoorloofde tekens worden verwijderd. Eén beheeropdracht is alleen beschikbaar voor de genoemde aanroepers en kan elk programma als root uitvoeren, met limieten voor de uitvoeringstijd en de hoeveelheid uitvoer.
- **Aanmeldgegevens van de mobiele app van Home Assistant**: back-up en herstel zijn beperkt tot één pakket op de lijst met toegestane pakketten en een vaste reeks bestanden.

## Downloads

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) downloadt APK's uitsluitend via HTTPS, ook bij elke omleiding. Een controle van de ondertekenaar en het pakket blokkeert vervolgens een vervangende APK, behalve bij **Een APK installeren**.

Voor WebView-updates zijn de HTTPS-URL, versie, controlesom en hash van de ondertekenaar in de app gecompileerd. Een update die je start, wordt alleen uitgevoerd als de geïnstalleerde provider, ondertekenaar, Android-versie, ABI en installatieroute compatibel zijn.

<a id="profiles"></a>

## Profielen

Profielbestanden worden als niet-vertrouwde gegevens behandeld. Ze kunnen alleen drivers selecteren die in ha-paneld zijn gecompileerd. Ze kunnen geen bevoegdheden verlenen of shellopdrachten, helperopdrachten, native code of scripts bevatten.

- **Panel Assistant 1.1**: **Controleren** valideert het bestand, maar waarschuwt niet voor riskante instellingen. [Controleer zelf of die er zijn](/nl/reference/profiles/architecture/#before-you-save-or-activate) voordat je het profiel opslaat, want bij het opslaan kunnen alle panelen die het profiel volgen worden bijgewerkt.
- **Profielpagina in 1.0**: het voorbeeld markeert riskante declaraties. Je kunt alleen exact de YAML opslaan die je in het voorbeeld hebt bekeken. Die wordt als onveranderlijke revisie opgeslagen. Vervolgens activeer je precies die revisie en hash.
- **Opstarten**: de app valt terug op de laatste revisie waarvan bekend is dat die goed werkt.
- **Hardware**: elke driver valideert zijn eigen beveiligingsgevoelige parameters. Declaraties vervangen nooit de actuele controles op root, de helper of de hardware.

Zie [profielarchitectuur](/nl/reference/profiles/architecture/).
