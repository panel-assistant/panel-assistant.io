---
title: Veilig installeren
description: Hoe je een back-up van een paneel maakt, wat er vóór een update wordt bewaard en wat je kunt doen als een installatie halverwege stopt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Een back-up vóór app-updates

Maak altijd een volledige back-up voordat je de app verwijdert of de appgegevens wist. Doe dat ook vóór een app-update, want de automatische back-up kan mislukken.

1. Kies in Home Assistant het paneel in de zijbalk van Panel Assistant.
2. Open **Installeren**. Kies onder **Back-up en herstel** voor **Back-up downloaden**.
3. Stel een wachtwoordzin in om een versleuteld `.hpb`-bestand te krijgen. Als je de wachtwoordzin kwijtraakt, kun je die niet herstellen. Een onversleutelde back-up is een `.zip`-bestand.
4. Controleer of het gedownloade bestand niet leeg is en bewaar het op een veilige plek. Beide formaten kunnen inloggegevens bevatten.

Open **Installeren** en vervolgens **Herstellen** om de back-up terug te zetten. Het resultaat verschijnt in dezelfde kaart.

In Panel Assistant 1.1 kun je ook een automatische back-up terugzetten via **Alle panelen → Back-ups** in de zijbalk.

De back-up bevat de instellingen, de opgeslagen paneelstatus en de profielcatalogus. Als **Home Assistant Companion-login opnemen** beschikbaar en aangevinkt is, bevat de back-up ook die aanmelding. Na het terugzetten bouwt het paneel de entiteitencatalogus en de geschiedenis van nabijheid en omgevingslicht opnieuw op.

Panel Assistant probeert vóór elke app-update vanuit Home Assistant een back-up van de instellingen te maken. Als die back-up mislukt:

- **Panel Assistant 1.0** stopt de update. Het bewaart maximaal vijf back-ups per paneel.
- **Panel Assistant 1.1** stopt de update als het paneel bezet blijft. In de meeste andere gevallen voert het de update uit zonder nieuwe back-up en toont het de melding **Back-up vóór update mislukt**. Het bewaart back-ups op basis van hun ouderdom en houdt daarnaast per paneel maximaal vijf van de meest recente momentopnamen van vóór updates bij.

<a id="if-an-install-stops-part-way"></a>

## Als een installatie halverwege stopt

Je kunt de installatie opnieuw uitvoeren, maar kijk eerst of er een melding is.

- **Via het netwerk:** als Home Assistant een melding toont, [zoek die dan op bij Probleemoplossing](/nl/manage/troubleshooting/#a-network-install-stopped-partway) en volg de stappen. Voeg anders het paneel opnieuw toe met hetzelfde adres. Home Assistant controleert het paneel voordat het iets wijzigt.
- **Via USB:** volg de instructies die het installatieprogramma toont. Als je het hebt gesloten, open het dan opnieuw vanuit Home Assistant in dezelfde browser. Het installatieprogramma controleert de onderbroken stap en gaat dan verder.

<a id="if-the-panel-app-is-already-installed"></a>

## Als de paneelapp al is geïnstalleerd

- **Via het netwerk:** Home Assistant koppelt het paneel en installeert niets.
- **Via USB:** als op het paneel exact de geselecteerde versie staat, voltooit het installatieprogramma de configuratie. Bij elke andere versie koppelt het installatieprogramma het paneel opnieuw zonder [de app bij te werken](/nl/manage/updates-and-recovery/).

<a id="what-panel-assistant-leaves-alone"></a>

## Wat Panel Assistant ongemoeid laat

Bij de installatie wordt de app het startscherm van het paneel en worden enkele Android-instellingen gewijzigd. Lees voordat je begint [wat er bij de configuratie verandert](/nl/install/installing-ha-paneld/#on-the-panel).

Panel Assistant zal een paneel nooit rooten en de firmware nooit wijzigen. Op sommige geroote panelen kun je [zelf een back-up van de firmware maken](/nl/hardware/guides/firmware-backup-and-restore/).
