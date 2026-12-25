---
title: Pakketten van leveranciers
description: Voorkom dat een app van de fabrikant bij het opstarten opnieuw start en iets over je dashboard toont. Je kiest zelf de pakketten en kunt de wijzigingen ongedaan maken.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Start een app van de fabrikant bij het opstarten van het paneel of toont die een zwevende widget over je dashboard? Dan kun je de app temmen. Een voorbeeld is `com.eWeLinkControlPanel` op de Sonoff NSPanel Pro 120 na een firmware-update.

Het paneel heeft **root of de [root-helper](https://github.com/panel-assistant/android/blob/main/helper/README.md)** nodig. Zonder die toegang blijft de kaart **Pakketten van leveranciers** vergrendeld en zie je welke toegang ontbreekt.

<a id="tame-a-package"></a>

## Een pakket temmen

:::caution
Tem alleen leverancierssoftware die je herkent. Laat die bij twijfel met rust. Als je de launcher (app voor het startscherm) van de fabrikant gebruikt en die uitschakelt, kan het lastig worden om op het paneel te navigeren.

Gebeurt dat en kun je de kaart **Pakketten van leveranciers** nog openen, kies daar dan **Opnieuw inschakelen**.
:::

Zorg op een Tuya TPA10 [eerst dat adb werkt en vervang de hardwareknoppen](/nl/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access), anders kun je de toegang tot het paneel verliezen.

1. Open in Home Assistant **Panel Assistant** in de zijbalk en kies het paneel.
2. Open **Installeren** en zoek de kaart **Pakketten van leveranciers**.
3. Druk op **Zoek een pakket…** en kijk eerst onder **Aanbevolen voor dit paneel**. Bij elke app staat een korte toelichting waarom die in de lijst staat.
4. Staat de app er niet bij, kijk dan onder **Andere apps** of **Hoogste CPU-gebruik**, of typ de pakketnaam.
5. Druk naast de app op **Temmen**. Als **Alle aanbevolen temmen** verschijnt, tem je daarmee alleen apps met het label **aanbevolen** die daarvoor in aanmerking komen.

Je keuzes worden toegepast zodra de eerste installatie is voltooid. Elke keer dat de paneel-app start, past die je keuzes opnieuw toe op apps die daarvoor in aanmerking komen.

Temmen stopt de app, voorkomt dat die bij het opstarten van het paneel wordt gestart en blokkeert de weergave van vensters over het dashboard. De app en de bijbehorende gegevens blijven op het paneel staan.

Je kunt de systeeminterface, Instellingen, telefonie, het Android-framework en Panel Assistant zelf niet temmen.

<a id="undo-it"></a>

## Ongedaan maken

Druk in de kaart **Pakketten van leveranciers** naast de app op **Opnieuw inschakelen**. Had de app vóór het temmen toestemming om vensters over het dashboard te tonen, dan probeert de paneel-app ook die toestemming te herstellen.

<a id="open-the-panels-address-directly"></a>

## Het adres van het paneel rechtstreeks openen

Met versie 1.0 van de paneel-app kun je ook `http://<panel-ip>:8888/install` gebruiken (standaardpoort). Als de extra beveiligde modus is ingeschakeld en je een ander apparaat gebruikt, keur dan elke wijziging op het paneel goed.

Zodra Panel Assistant 1.1 een paneel met versie 1.1 van de paneel-app beheert, gebruik je de zijbalk. Vanaf een ander apparaat kun je via het adres geen pakketten bekijken, temmen of opnieuw inschakelen, tenzij de instelling **REST API** op het paneel is ingeschakeld.
