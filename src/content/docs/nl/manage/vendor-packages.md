---
title: Pakketten van de fabrikant
description: Voorkomen dat een opdringerige fabrieksapp bij het opstarten terugkomt en over je dashboard tekent, omkeerbaar en alleen voor de gekozen pakketten.
sourceCommit: c767698ee466b6058bbede6cc7674de3040b2854
---

Een firmware-update kan een app van de fabrikant achterlaten die zichzelf bij het opstarten opnieuw start en een zwevende widget over je dashboard tekent. Op de Sonoff NSPanel Pro 120 liet een firmware-update bijvoorbeeld `com.eWeLinkControlPanel` bij het opstarten starten en een bedieningswidget over alles heen leggen wat het paneel toonde. De paneel-app kan zulke pakketten neutraliseren, maar alleen degene die je noemt.

## Wat het doet

De paneel-app voert drie bevoorrechte handelingen uit op de achtergrond. Ze wacht tot de eerste installatie is voltooid voordat ze je keuzes toepast. Bij het opstarten past de app opgeslagen keuzes opnieuw toe op pakketten die daarvoor in aanmerking komen, wanneer root of de root-helper beschikbaar is.

| Stap                                       | Mechanisme                                  | Effect                                                                                      |
| ------------------------------------------ | ------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Geforceerd stoppen                         | `am force-stop <pkg>`                       | Stopt de app en verwijdert een eventueel getoonde zwevende widget.                          |
| Opnieuw starten bij opstarten uitschakelen | `pm disable-user --user 0 <pkg>`            | Voorkomt dat de app bij de volgende start opnieuw begint. Omkeerbaar met `pm enable <pkg>`. |
| Overlays blokkeren                         | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Trekt de toestemming in om een zwevend venster over het dashboard te tekenen.               |

Alle drie de handelingen zijn bevoorrecht, dus de functie vereist **root of de [root-helper](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Op panelen zoals de [Tuya TPA10](/nl/hardware/panels/tuya/tpa10/), waar de app geen rechtstreekse roottoegang heeft, voert een werkende helper de opdrachten `STOP`, `DISABLE` en `OVERLAY` uit.

## Gebruik

Beheer pakketten van leveranciers op het tabblad **Installeren** in de webinterface van het paneel zelf. Dat kan nodig zijn bij het instellen van een paneel of na een firmware-update.

Open het adres van het paneel rechtstreeks, bijvoorbeeld `http://<panel-ip>:8888/install` met de standaardpoort. **Bezoeken** op de apparaatpagina in Home Assistant kan de webinterface van het paneel openen of de pagina in de Panel Assistant-zijbalk. Open in de webinterface van het paneel **Installeren** en zoek de kaart **Pakketten van leveranciers**.

Druk op **Zoek een pakket…** om een lijst met mogelijk te beheren apps op het paneel te openen, gegroepeerd om de keuze te vergemakkelijken:

- **Aanbevolen voor dit paneel**: firmware-apps die in het hardwareprofiel zijn gemarkeerd. Het NSPanel Pro-profiel bevat `com.eWeLinkControlPanel`. Dat pakket verschijnt als het is geïnstalleerd en mag worden getemd. Elke vermelding heeft **tags** (bijvoorbeeld `vendor` voor apps van de paneelfabrikant, `chipset` voor fabrieks- en testapps van de chipfabrikant, `overlay` of `boot`) en een korte **toelichting** uit het profiel over waarom het pakket hier staat.
- **Andere apps**: apps op het paneel die geen deel uitmaken van de kern van Android. Op een paneel zonder bekend profiel kun je hier zoeken naar toevoegingen van de fabrikant met een vermelding in de launcher of een machtiging voor overlays. Als een pakket niet in de lijst staat, kun je de naam ervan rechtstreeks invoeren.
- **Hoogste CPU-gebruik**: pakketten die op dit moment de meeste CPU gebruiken. Beschermde pakketten worden ter informatie getoond, zonder actieknop. Tem alleen een pakket dat je herkent.

Kies **Temmen** voor een geschikt pakket of typ de pakketnaam als je die kent. Als **Alle aanbevolen temmen** (of **Alle aanbevolen apps temmen** in 1.0.7) verschijnt, selecteert die knop aanbevolen pakketten die op je paneel zijn geïnstalleerd en mogen worden getemd. Je hoeft niet apart op te slaan. De kaart toont de geselecteerde pakketten elk met **Opnieuw inschakelen**. De pakketkiezer biedt **Opnieuw inschakelen** ook aan voor geschikte pakketten die al uitgeschakeld waren.

Bij een nieuwe installatie zijn geen pakketten geselecteerd. Zonder root of de root-helper blijft de kaart zichtbaar maar vergrendeld, met uitleg over de ontbrekende toegang. Als de modus **Hardened** actief is in versie 1.0.7 van de paneel-app en je het webadres van het paneel vanaf een ander apparaat opent, keur **Temmen**, **Alle aanbevolen apps temmen** of **Opnieuw inschakelen** dan goed op het paneel zelf.

## Veiligheid

- **Omkeerbaar.** Gebruik **Opnieuw inschakelen** om de wijziging ongedaan te maken. Het pakket blijft geïnstalleerd en de appgegevens blijven behouden. Door een app- of firmware-update kunnen er andere pakketten op het paneel staan. Als de paneel-app zijn instellingen behoudt, blijven je selecties ook behouden.
- **Kritieke pakketten worden geweigerd.** De app beschermt de systeeminterface, Instellingen, telefonie, het Android-framework en Panel Assistant zelf. Ook de root-helper weigert deze pakketten te stoppen of uit te schakelen.
- **Herstellen bewaart de opgeslagen machtigingen.** Schakel je een door de paneel-app getemd pakket opnieuw in, dan probeert de app de overlaytoestemming terug te zetten die vóór het temmen was vastgelegd. Mislukt dat, dan bewaart de app de vastgelegde toestemming om het later opnieuw te proberen. Is een pakket buiten de paneel-app uitgeschakeld en is er geen overlaytoestemming opgeslagen, dan probeert **Opnieuw inschakelen** het pakket alleen in te schakelen.

:::caution
Je kiest pakketten om uit te schakelen, dus houd het bij software van de fabrikant die je herkent. Schakel je een launcher van de fabrikant uit die je gebruikt, dan kan het paneel op zijn eigen scherm moeilijk te bedienen worden. Is de webinterface van het paneel nog bereikbaar, kies dan **Opnieuw inschakelen** op de kaart **Pakketten van leveranciers**. Laat het pakket bij twijfel met rust.
:::
