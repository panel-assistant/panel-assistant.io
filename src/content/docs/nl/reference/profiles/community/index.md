---
title: Paneelprofielen van de gemeenschap
description: Profielen van de gemeenschap voor panelen die de paneel-app niet meelevert, hoe je ze veilig importeert en hoe je een camera inschakelt die een profiel niet vermeldt.
sidebar:
  label: Overzicht
  order: 0
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

Dit is een catalogus van profielen van de gemeenschap die niet met ha-paneld worden meegeleverd. Een vermelding hier betekent niet dat ha-paneld draait op de genoemde winkelhardware zoals die wordt verkocht. Elk profiel kan betrekking hebben op een specifieke herinstallatie van firmware, firmwarewijziging of één gemelde installatie in plaats van de standaardsoftware van de fabrikant.

Profielen van de gemeenschap doen niet mee aan de automatische selectie van meegeleverde profielen door de paneel-app. Download het afzonderlijke YAML-bestand en bekijk de bron, de geteste firmware en de beperkingen. Volg hieronder de stappen voor jouw versie.

Controleer vóór het opslaan dat de controle of voorvertoning meldt dat elke voorwaarde in één volledige matchgroep overeenkomt met de onveranderlijke apparaatgegevens van het paneel. Alleen een overeenkomende naam is onvoldoende. Bij activering controleert de paneel-app die identiteit strikt en weigert hij onveilige exclusieve toegang tot het aanraakscherm. Hij test vooraf niet elke route waarvoor bevoegdheden nodig zijn. Na de gecontroleerde herstart controleren de drivers van de afzonderlijke functies hun interfaces en bevoegdheden wanneer ze worden geïnitialiseerd of gebruikt. Niet-beschikbare functies blijven onbeschikbaar. Of het kandidaatprofiel actief blijft of wordt teruggedraaid, hangt af van het opstartresultaat. Een geslaagde controle, import of activering bewijst nooit dat elke gedeclareerde functie werkt.

## Een profiel van de gemeenschap veilig uitproberen

**Uitgebrachte paneel-app 1.0**

1. Open de apparaatpagina van het paneel in Home Assistant, selecteer **Bezoeken** en open **Profiel**. Exporteer de actieve revisie en maak een actuele volledige paneelback-up. Gebruik bij een rechtstreekse verbinding de gemelde HTTP-poort van het paneel (`http://<panel-ip>:8888/profiles` bij de standaardpoort).
2. Download en bekijk de YAML. Controleer dat de precieze aannames over firmware en wijzigingen van toepassing zijn op het paneel voor je.
3. Gebruik **Importeren** en **YAML valideren** op de pagina **Profiel**. Ga niet verder als de identiteit niet volledig overeenkomt, een vereiste gecompileerde driver ontbreekt of een onveilige invoertoewijzing wordt gemeld. Validatie bewijst niet dat tijdens gebruik de benodigde hardwarebevoegdheden beschikbaar zijn.
4. Gebruik **Revisie opslaan** om een inactieve lokale revisie op te slaan. Opslaan verandert het draaiende profiel niet.
5. Test het profiel en kies **Activeren** alleen als iemand het paneel kan zien en aanraken. Volg de [controlelijst voor profieltests](/nl/reference/profiles/testing/). Activering geldt voor de exacte profiel-ID, revisie en inhoudshash.
6. Bekijk na de herstart de actuele resultaten per functie en controleer de actieve revisie, de verwachte bediening en de Home Assistant-entiteiten. Behandel een niet-beschikbare route nooit als geslaagd. Test **Terugdraaien** voordat je zonder toezicht op het profiel vertrouwt. Als het opstarten mislukt, kan het paneel automatisch terugkeren naar de laatst bekende werkende revisie.

In de zelfstandige 1.0-procedure keert het paneel via **Automatische selectie gebruiken** terug naar een passend meegeleverd profiel of Generic.

**Panel Assistant 1.1-ontwikkelversies met een compatibele paneel-app**

1. Maak een actuele volledige paneelback-up en bewaar de exacte YAML van het actieve profiel en van de kandidaat. Open **Alle panelen** → **Profielen** in Home Assistant. Kies het doelpaneel onder **Controleren op**, plak de beoordeelde YAML in de editor en selecteer **Controleren**. Controleer vóór het opslaan opnieuw identiteit, compatibiliteit en invoer.
2. Kies **Profiel opslaan** om een onafhankelijk profiel in de bibliotheek op te slaan. Als je een gedeeld profiel bewerkt, kunnen de toegewezen panelen bij het opslaan worden bijgewerkt.
3. Zorg dat iemand bij het paneel is. Kies **Uitproberen op …**, met de naam van het testpaneel op de knop. Controleer de draaiende revisie, functies en entiteiten nadat de app weer bereikbaar is.
4. Kies het paneel onder **Paneelhulpmiddelen** en open **Herstel**. Een centrale toewijzing of standaardinstelling kan herstel overschrijven of verhinderen. Controleer terwijl iemand nog bij het paneel is dat een herstelroute beschikbaar is en test die voordat je zonder toezicht op het profiel vertrouwt.

## De camera inschakelen op een paneel waarvan het profiel er geen vermeldt

De camera wordt aangeboden op elk paneel dat er een heeft: een camera die het profiel met `hardware.camera` vermeldt, of een camera die Android opsomt op een paneel waarvan het profiel niets vermeldt. Een bord met werkende camerahardware heeft daarom meestal helemaal geen profielvermelding nodig en de groep Camera verschijnt in **Configureren** zonder dat iemand YAML bewerkt.

Drie dingen kunnen deze toch laten ontbreken. De kaart Camera in **Configureren** vermeldt welke van toepassing is, in plaats van te verdwijnen:

- **Het profiel onderdrukt de camera.** `hardware.camera: false` is een bewuste derde toestand, anders dan het weglaten van de sleutel: dit zegt dat het opgesomde apparaat geen bruikbare kamercamera is, bijvoorbeeld een HDMI-capture-ingang. Verwijder de regel of stel deze in op `true` om de camera aan te bieden.
- **Android heeft geen camera opgesomd.** Als het paneel er wel een heeft, vermeld dan `hardware.camera: true` in het profiel. Een vermelding heeft voorrang op een lege opsomming, dus dit lost ook het geval op waarin de cameraservice aanwezig is maar de opsomming onbetrouwbaar is.
- **De opsomming heeft nog niet geantwoord.** Dit zegt niets over de hardware. Wacht enkele seconden en laad Configureren opnieuw; je hoeft niets te bewerken.

Een camera vermelden die het bord niet beschikbaar stelt is veilig. Een lichte runtimecontrole leest de lijst met Android-camera-ID's voor de rapportage van mogelijkheden; een vermelde camera wordt nog steeds aangeboden en een bord zonder camera weigert het openen met een geclassificeerde fout `no_camera_id` waarvan de actie aangeeft dat het profiel onjuist is. Dit maakt het paneel niet instabiel.

Eén vereiste hoort bij de vlag. Cameragebruik wordt geweigerd tenzij het paneel in de kamer kan tonen dat de camera open is, en bij een uitgeschakeld scherm vereist dat een route buiten het scherm. Zorg voor een werkende ledindicatie voor opnamen terwijl het scherm uit is. Bij een ingeschakeld scherm kan de schermindicator zonder led aan de vereiste voldoen. Stel `hardware.camera_lens_offset_px` zo in dat die indicator onder de lens staat in plaats van ernaast.

De vlag verandert niets anders aan de camera: deze blijft uit totdat je haar inschakelt, de schakelaar is nooit een voorgestelde standaardinstelling en inschakelen via de Home Assistant-camera-entiteit vraagt om goedkeuring op het eigen scherm van het paneel. De Camera-instelling in Configureren is een afzonderlijke configuratieroute voor de eigenaar.

## Catalogus

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (en `community-amazon-echo-show-lineageos18.yaml` op 1.1.0+ voor `checkers`, `cronos`, `crown` en `rook`): concepten voor door de eigenaar geïnstalleerde LineageOS 18.1 op MT8163 Echo Show 5 / 8- en Echo Spot-apparaten. Standaard-Fire OS wordt niet ondersteund. Het gekoppelde `cronos`-concept voor 1.0 gebruikt `brightness-zero` voor schermuitschakeling en dateert van vóór de LineageOS-voorwaarden van 1.1.0. Op 1.1.0+ vereisen beide concepten `ro.product.system.device` plus een LineageOS-buildidentiteit (zodat standaard-Fire OS nooit overeenkomt), gebruiken ze `KEYCODE_SLEEP` voor schermuitschakeling omdat de MediaTek LED-achtergrondverlichting geen `bl_power` heeft en blijft de camera-afdekkingsschakelaar alleen-lezen. Ontgrendelen, flashen en ROM-onderhoud vallen buiten de reikwijdte van het project. Zie de [profielspecifieke bewijsnotities](/nl/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): een concept voor door de eigenaar geïnstalleerde LineageOS 15.1 (Android 8.1) op de Lenovo ThinkSmart View. Het gekoppelde concept `0.3.0` vergelijkt `lenovo starview` / `starfire` en kiest Android-slaapstand via `KEYCODE_SLEEP`, omdat helderheid nul zichtbaar verlicht blijft. Profielrevisie `0.4.0` (voor paneelapp 1.1.0+) voegt de voorwaarde `ro.lineage.device=starfire` toe, zodat Lenovo-standaardfirmware nooit overeenkomt. Het legt vast dat aanraken het paneel niet wekt maar een volumeknop wel, en vermeldt de bevestiging van de bijdrager dat Home Assistant het kan dimmen, volledig uitschakelen en weer wekken. Zie de [profielspecifieke bewijsnotities](/nl/reference/profiles/community/lenovo-thinksmart-view/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml): een concept voor de 5,5-inch Sunworld YC-SM55P van één bijdrager op het Portworld P76S01-bord. Het profiel legt de door firmware ondersteunde RK3576S-identiteit en behoudende Android-bedieningsroutes vast, maar laat optionele sensoren en camerahardware uitgeschakeld totdat fysieke tests zijn uitgevoerd. De generieke Rockchip-buildidentiteit is niet veilig voor automatische selectie. Zie de [profielspecifieke bewijsnotities](/nl/reference/profiles/community/sunworld-yc-sm55p/).

Zie voor het profielformaat, de vertrouwensgrens en vereisten voor bijdragen de [gids voor runtimeprofielen](/nl/reference/profiles/), [formaatreferentie](/nl/reference/profiles/format/), [testcontrolelijst](/nl/reference/profiles/testing/) en [gids voor delen](/nl/reference/profiles/sharing/).
