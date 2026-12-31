---
title: Paneelaccount en netwerkbeveiliging
description: Kies het Home Assistant-account van je paneel en plan de netwerktoegang.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Wil je een paneel toegang geven tot dashboards zonder toegang tot de instellingen van Home Assistant, meld het dan aan als gebruiker zonder beheerdersrechten. [Maak die gebruiker eerst aan](https://www.home-assistant.io/docs/configuration/user-configuration/) als dat nodig is. Een zijbalkitem verbergen beperkt de toegang ertoe niet.

<a id="change-the-panels-sign-in"></a>

## De aanmelding van het paneel wijzigen

1. Open **Panel Assistant** in Home Assistant, selecteer het paneel en open het tabblad **Configureren**.
2. Kies onder **Home Assistant-verbinding** voor **Opnieuw verbinden** en **Link kopiëren**.
3. Open de link in een privévenster van je browser.
4. Meld je aan als de bestaande Home Assistant-gebruiker die het paneel moet gebruiken. Laat de browser terugkeren naar het paneel.
5. Zie je onder **Instellingen → Systeem → Reparaties** de melding **Bevestig de Home Assistant-gebruiker voor &lt;panel&gt;**, kies dan **Controleren en bevestigen**. Verstuur het formulier alleen als de genoemde gebruiker degene is die je hebt gekozen.

Kan je browser het paneel niet bereiken, maak dan verbinding met het netwerk van het paneel. Als het paneel niet met Home Assistant is verbonden, meld je dan aan op het scherm van het paneel zelf. Open **Configureren** en daarna **Home Assistant-verbinding**.

<a id="which-account-a-new-panel-uses"></a>

## Welk account een nieuw paneel gebruikt

Een nieuw paneel gebruikt doorgaans eerst het Home Assistant-account waarmee je op je computer bent aangemeld, met de rechten van dat account. Bij USB-installaties en op panelen die HTTP gebruiken, blijft het paneel aangemeld met het account dat je bij de configuratie hebt gebruikt. Bestaande panelen houden hun huidige account totdat je het wijzigt.

Als aan alle volgende voorwaarden is voldaan, kan een nieuw paneel overschakelen naar het gedeelde Panel Assistant-account. Dit account is alleen lokaal te gebruiken en heeft geen beheerdersrechten:

- je installeert via het netwerk met Panel Assistant 1.1 en een compatibele paneelapp;
- je bent Home Assistant-beheerder wanneer je het paneel instelt;
- het paneel maakt via een vertrouwde HTTPS-verbinding contact met Home Assistant.

<a id="give-the-panel-its-own-dashboard"></a>

## Geef het paneel een eigen dashboard

Home Assistant bewaart een standaarddashboard en thema per gebruiker. Heeft het paneel een eigen gebruiker, dan kun je beide wijzigen zonder dat dit gevolgen heeft voor je telefoon.

Met de [ingebouwde renderer](/nl/manage/built-in-renderer/) kun je ze ook voor dit paneel instellen op het tabblad **Configureren**:

- **Startdashboard**: kies een dashboard of kies **Auto** om het standaarddashboard van de paneelgebruiker te gebruiken.
- **Dashboardthema**: kies **Licht**, **Donker** of **Home Assistant volgen**. Een thema met slechts één modus [blijft die modus gebruiken](/nl/manage/built-in-renderer/#theming).

<a id="put-the-panel-on-a-separate-network"></a>

## Zet het paneel op een afzonderlijk netwerk

Een paneel kan een VLAN zonder internettoegang gebruiken als je firewall nog steeds toestaat dat:

- het paneel en Home Assistant elkaar bereiken;
- een browser op je netwerk het paneel bereikt voor de aanmelding;
- Home Assistant de updatebron bereikt.

In de beveiligingsreferentie staat [welke poorten het paneel kan openen](/nl/reference/security/#what-the-panel-opens).

Met deze toegang kan Panel Assistant updates voor de paneelapp versturen en op ondersteunde panelen ook updates voor WebView.

Het paneel heeft internettoegang nodig om WebView te downloaden bij een eerste netwerkinstallatie of wanneer Home Assistant [WebView niet kan leveren](/nl/hardware/guides/update-the-webview/).

Een afzonderlijk netwerk beperkt de rechten van het paneelaccount niet. De webinterface en gewone bediening van het paneel gaan uit van een [vertrouwd lokaal netwerk](/nl/reference/security/).
