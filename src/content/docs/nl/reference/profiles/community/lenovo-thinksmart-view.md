---
title: Lenovo ThinkSmart View (LineageOS)
description: Notities over het bewijsmateriaal voor het communityprofiel van de Lenovo ThinkSmart View van één bijdrager, opnieuw geflasht met LineageOS 15.1 (Android 8.1).
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

:::caution
Dit is een communityprofiel dat alleen via import beschikbaar is, gebaseerd op het diagnoserapport van één bijdrager en schermtests waarbij iemand aanwezig was, in GitHub [#130](https://github.com/panel-assistant/android/issues/130). Het beschrijft een Lenovo ThinkSmart View die opnieuw is geflasht met LineageOS 15.1 (Android 8.1), niet de Lenovo-firmware waarmee het apparaat wordt verkocht. Het wordt niet meegeleverd, automatisch geselecteerd of door het project gevalideerd.
:::

Het gemelde paneel is een Lenovo ThinkSmart View met Android-identiteit `lenovo starview` / `starfire`, waarop een LineageOS 15.1 (Android 8.1)-image van de community met root draait. Het profiel Generic kan het dimmen nadat **Systeeminstellingen wijzigen** is toegestaan, maar bij Android-helderheid nul blijft het scherm zichtbaar verlicht omdat deze firmware geen Linux-apparaat in de backlight-klasse beschikbaar stelt. Een test waarbij iemand aanwezig was, bevestigde dat `KEYCODE_SLEEP` Android volledig in de slaapstand zet.

|                     |                                                                                                                                                                                                                             |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profielvingerafdruk | model `lenovo starview` en apparaat `starfire` in het gekoppelde concept `0.3.0`; profielrevisie `0.4.0` (voor paneelapp 1.1.0+) vereist ook `ro.lineage.device=starfire`, zodat Lenovo-standaardfirmware nooit overeenkomt |
| SoC                 | Qualcomm Snapdragon 624 / MSM8953, acht Cortex-A53-kernen (uitsluitend 32-bits `armeabi-v7a`-gebruikersomgeving)                                                                                                            |
| Android             | LineageOS 15.1 (Android 8.1, API 27), userdebug, permissieve SELinux-modus                                                                                                                                                  |
| Gemelde firmware    | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                                     |
| Scherm              | 1280×800, 8,0 inch (`ro.sf.lcd_density=260`), ongeveer 189 ppi                                                                                                                                                              |
| RAM / opslag        | 1,8 GB / 7,8 GB op het gemelde paneel                                                                                                                                                                                       |
| Root                | Voor apps toegankelijke `su` in Android-stijl en de roothelper van ha-paneld waren volgens het rapport actief                                                                                                               |
| Sensoren            | Android-sensoren voor omgevingslicht en nabijheid staan in het geëxporteerde conceptprofiel; Lenovo vermeldt beide voor dit product                                                                                         |
| LED                 | Geen ondersteunde RGB-led op het paneel. De Linux-ledvermeldingen in het diagnoserapport worden niet als een voor de gebruiker beschikbare lamp gedeclareerd                                                                |
| Scherm uit          | `keyevent`; er is aangetoond dat `KEYCODE_SLEEP` Android daadwerkelijk in de slaapstand zet                                                                                                                                 |

## Schermgedrag en ontwaken

Het profiel [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) verandert de methode voor het uitschakelen van het scherm van `brightness-zero` naar `keyevent`. Hierdoor vraagt de bediening **Scherm** in Home Assistant om Android in de slaapstand te zetten, in plaats van de helderheid naar het nog zichtbare minimum van de firmware te verlagen. Het gekoppelde concept `0.3.0` vergelijkt `lenovo starview` / `starfire` zonder een LineageOS-eigenschapsvoorwaarde; profielrevisie `0.4.0` (voor paneelapp 1.1.0+) voegt `ro.lineage.device=starfire` toe, zodat Lenovo-standaardfirmware nooit overeenkomt.

De hardwaretest stelde het lokale gedrag vast: aanraken haalt het slapende paneel niet uit de slaapstand, maar elk van de twee fysieke volumeknoppen doet dat wel. Met het profiel in gebruik bevestigde de bijdrager vervolgens dat Home Assistant het paneel kan dimmen, volledig kan uitschakelen en weer uit de slaapstand kan halen ([#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)). Een rechtstreeks `KEYCODE_WAKEUP`-commando haalde deze firmware niet uit de slaapstand, maar de keyevent-route van ha-paneld voor het ontwaken is niet alleen van dat commando afhankelijk; deze gebruikt ook een wakelock-puls zonder verhoogde rechten.

Er mag geen pincode, patroon of wachtwoord zijn ingesteld. De keyevent-route weigert een beveiligd paneel in de slaapstand te zetten en dimt het in plaats daarvan, omdat ontwaken met een scherm dat om inloggegevens vraagt een aan de muur gemonteerd apparaat onbedienbaar kan maken.

## Sensoren en andere hardware

Het geëxporteerde apparaatconcept bevatte Android-waarnemingen van zowel omgevingslicht als nabijheid, en de productspecificatie van Lenovo vermeldt dezelfde sensoren. Het profiel declareert daarom het gewone Android-sensorstuurprogramma, zonder apparaatspecifieke drempelwaarden of kalibratie. Controleer na activering of beide waarden op daadwerkelijke veranderingen reageren.

Lenovo vermeldt camera- en microfoonhardware voor ThinkSmart View-configuraties, maar geen van beide opnameroutes is op deze communityfirmware aangetoond. Ze blijven in deze revisie uitgeschakeld. Ook de GPIO- en Linux-lednamen in het diagnoserapport blijven ongemoeid, omdat er geen ondersteunde route is vastgesteld voor een led die voor de gebruiker beschikbaar is.

## Eerste activering

Volg de [procedure voor de communitycatalogus](/nl/reference/profiles/community/) om [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (het gekoppelde concept `0.3.0` mist de voorwaarde `ro.lineage.device=starfire`, toegevoegd in profielrevisie `0.4.0` voor paneelapp 1.1.0+) te importeren, te valideren en te activeren terwijl er iemand voor het paneel staat. Na het opnieuw opstarten:

1. Controleer of het actieve profiel `Unofficial Lenovo ThinkSmart View (LineageOS)` is en of het paneel niet is teruggevallen op Generic.
2. Schakel **Scherm** uit vanuit Home Assistant en controleer of Android volledig in de slaapstand gaat.
3. Schakel **Scherm** in vanuit Home Assistant en controleer of het dashboard zonder vergrendelscherm terugkomt. Als dit mislukt, gebruik dan een fysieke volumeknop om het paneel weer uit de slaapstand te halen.
4. Controleer of alleen aanraken het paneel niet uit de slaapstand haalt, overeenkomstig de oorspronkelijke hardwaretest.
5. Controleer of de waarden voor omgevingslicht en nabijheid op fysieke veranderingen reageren.
6. Test de herstelroute uit de communityprocedure terwijl er nog iemand bij het paneel is, voordat je zonder toezicht op het profiel vertrouwt.

Het rapport van de bijdrager behandelt stappen 2 en 3 op de gemelde firmware; dat is wat `tested_firmware` vastlegt.
