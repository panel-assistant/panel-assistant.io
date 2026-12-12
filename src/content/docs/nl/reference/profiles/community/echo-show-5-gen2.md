---
title: Echo Show 5 Gen 2 (eigenaarsrapport over LineageOS)
description: Wat één eigenaar meldde over een Echo Show 5 uit 2021 met LineageOS 18.1, wat nog niet is geverifieerd en welke panelen je voor Home Assistant kunt overwegen.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Eén bijdrager meldde dat ha-paneld goed draaide op een Echo Show 5 uit 2021 (tweede generatie, `cronos`) met een LineageOS 18.1-image uit de community. Panel Assistant heeft dat nog niet op een apparaat kunnen bevestigen. De originele Fire OS-firmware wordt niet ondersteund. Koop je een dashboard voor Home Assistant, dan raden we een ander paneel aan. [Rapport van de bijdrager](https://github.com/panel-assistant/android/issues/28).
:::

## Als je er al een hebt

Het rapport gaat over één exemplaar waarop LineageOS 18.1 (Android 11) al draaide. De meldingen uit juli 2026 laten zien dat ha-paneld draaide met het profiel Generic en dat een later, voorlopig ingebouwd profiel het apparaat herkende. De verbinding met Home Assistant, de werking van het dashboard en de aanraakbediening, dimmen, slaapstand en ontwaken, omgevingslichtmetingen en het huidige conceptprofiel zijn nog niet geverifieerd. De meldingen bevestigen ook de werking van andere Echo Show-modellen en de Kids-editie niet. [Eerste rapport](https://github.com/panel-assistant/android/issues/28), [aanvullende diagnostiek](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919), [ruwe waarnemingen](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

<a id="reikwijdte-van-het-profiel"></a>

Als LineageOS 18.1 al op je paneel draait, kun je de [concept-YAML](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) uitproberen via de [handmatige importprocedure](/nl/reference/profiles/community/). Het concept vereist zowel de apparaatcodenaam `cronos` als de modelaanduiding `Amzn Echo Show 5 (2nd Generation)`. Het declareert uitschakeling van het scherm via Android-helderheidsregeling, omgevingslichtmeting via Android en een route voor roottoegang via `su` in Android-stijl. Controleer na herstart het actieve profiel, de verbinding met Home Assistant en elke schermfunctie die je nodig hebt voordat je op het paneel vertrouwt zonder toezicht. De app controleert roottoegang op de draaiende firmware.

<a id="beperkingen"></a>

Het gemelde knooppunt en de gemelde waarden voor de achtergrondverlichting tonen niet aan dat er een ondersteunde helderheidsdriver is of waar de veilige hardwaregrenzen liggen.

Draait het apparaat op de originele Fire OS-firmware, gebruik het dan als Echo of kies een ander paneel voor Home Assistant. Het project biedt geen ondersteunde route van de originele Fire OS-firmware naar LineageOS. Onderhoud van community-ROM’s en herstel van het apparaat vallen buiten de ondersteuning van het project.

## Het platform van Amazon

### Geverifieerde feiten

Amazon vermeldt beveiligingsupdates voor de Echo Show 5 uit 2021 tot minstens 31 december 2029. Het vermeldt ook dat dit model smart-homeapparaten via Matter kan bedienen. Houd bij een dashboard met veel elementen rekening met het scherm van 5,5 inch en de 1 GB RAM op het gemelde exemplaar. [Lijst met beveiligingsupdates van Amazon](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ), [Matter-compatibiliteit bij Amazon](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support), [apparaatrapport](https://github.com/panel-assistant/android/issues/28).

Amazon verkoopt advertentieruimte op de startschermen van de Echo Show. Volgens de hulppagina kunnen eigenaars advertentiepersonalisatie uitschakelen en kunnen gesponsorde advertenties ook dan nog verschijnen. [Aankondiging van Amazon Ads](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen), [advertentie-instellingen van Amazon](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8).

### Opvattingen uit de community

Sommige Echo-eigenaars maken bezwaar tegen advertenties op apparaten die ze al hebben gekocht en zien die als een verdienmodel dat na aankoop doorloopt. Sommige hobbyisten zien beperkingen op het hergebruik van Echo-hardware als een manier om gebruikers aan het platform te binden. [Discussie onder Echo-eigenaars](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/), [discussie onder hobbyisten](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/).

### Het standpunt van Panel Assistant

We geven de voorkeur aan apparaten waarvoor is beschreven hoe eigenaars eigen software kunnen installeren en uitvoeren. We vinden dat eenzijdige wijzigingen aan de voorwaarden na aankoop en uitgebreide verzameling van huishoudelijke gegevens te ver gaan. Voor een Home Assistant-dashboard wegen we een gedocumenteerde installatieroute en bevestigde werking op de firmware die je daadwerkelijk kunt gebruiken zwaarder.

## Betere opties voor een Home Assistant-dashboard

Gebruik de [paneelgids](/nl/install/supported-panels/) om het bewijs per model te vergelijken. Controleer vóór aankoop het exacte model en de firmware. De Echo staat op een tafel of kast. Voor wandpanelen heb je mogelijk een geschikte inbouwdoos, netspanningsbedrading en een installateur nodig. Neem die kosten mee in de vergelijking.

Deze Britse aanbiedingen zijn op 22 november 2026 gecontroleerd. De gebruikte Echo Show 5 uit 2021 was in goede staat en kostte **£44.98 inclusief bezorging**. Een **nieuwe** Echo Show 5 Gen 3 kostte **£69.99**, met standaardbezorging afhankelijk van de postcode. De aanbieding voor de Gen 3 is een aparte prijsreferentie en zegt niets over de compatibiliteit van de Gen 2. Geen van de twee geprijsde nieuwe wandpanelen hieronder was goedkoper dan de gebruikte Echo. [Aanbieding voor de gebruikte Gen 2](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), [aanbieding voor de nieuwe Gen 3](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html).

| Paneel                                                                                                                               | Wanneer te overwegen                                                                                                                                                                                                             | Gecontroleerde prijs                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/nl/hardware/panels/sonoff/nspanel-pro-86p/)                                                                | Een compact wandpaneel voor enkele bedieningen. Controleer of de firmware toegang biedt voor foutopsporing en houd rekening met het kleinere scherm. Dit is de oorspronkelijke 86P.                                              | **£75 nieuw**, inclusief standaardbezorging volgens de aanbieding. [SONOFF-winkel](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)                                             |
| [Shelly Wall Display X2i](/nl/hardware/panels/shelly/wall-display-x2i/) (Engels)                                                     | Een groter wandpaneel met een geteste route zonder root op specifieke firmware. Controleer of de firmware die je krijgt toegang biedt voor de eerste foutopsporing. De X2i heeft eigen bewijsmateriaal binnen de Shelly-familie. | **£159.99 nieuw**, inclusief btw en in aanmerking komend voor gratis standaardbezorging in het VK volgens de voorwaarden van de verkoper. [Shelly Store](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/nl/hardware/panels/tuya/tpa10/)                                                                                        | Een 10,1-inch wandpaneel voor een groter dashboard. Controleer vóór je bestelt de vereisten voor firmware met roottoegang en WebView.                                                                                            | Geen Britse prijs inclusief bezorging voor een exemplaar op voorraad geverifieerd.                                                                                                                                         |
| [Sonoff NSPanel Pro 120P](/nl/hardware/panels/sonoff/nspanel-pro-120p/) en [Electron WF1589T](/nl/hardware/panels/electron/wf1589t/) | Twee andere modellen die het project heeft getest. Vergelijk hun formaat en de installatieroute voor de specifieke firmware op elke hardwarepagina.                                                                              | Geen prijs opgegeven.                                                                                                                                                                                                      |
