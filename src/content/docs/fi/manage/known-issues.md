---
title: Tunnetut ongelmat
description: Panel Assistantin ja siihen kuuluvan paneelisovelluksen tunnetut rajoitukset ja toimintaohjeet.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ilmoita muista ongelmista [ongelmaseurannassa](https://github.com/panel-assistant/ha-integration/issues). Kerro paneelin malli ja mitä havaitsit.

<a id="voice-can-start-switched-on"></a>

## Puhetoiminnot voivat olla aluksi käytössä

Jos et halua paneelin kuuntelevan herätesanaa, avaa paneelin [**Määritä**-sivu](/fi/manage/voice-assistant/#turn-it-on) ja poista **Puheavustaja** käytöstä kohdassa **Puhe**. Puhetoiminnot ovat aluksi käytössä, jos Panel Assistant tietää jo, että paneelissa on mikrofoni, ellet ole jo poistanut niitä käytöstä.

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## Paneeli saattaa pyytää PIN-koodia herätessään

Poista näyttölukon PIN-koodi, jos haluat paneelin näyttävän kojelaudan heti herätessään. Jotkin paneelit voivat lukittua, kun näyttö sammuu.

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## Paneeli ilman root-oikeuksia voi ohittaa asetuksia palautuksen aikana

Tarkista palautuksen tuloksesta, ohitettiinko asetuksia tai epäonnistuiko jokin vaihe. Rootatulla paneelilla tehty varmuuskopio voi sisältää asetuksia, joita [paneeli ilman root-oikeuksia](/fi/hardware/guides/root-access/#routes-by-panel) ei voi ottaa käyttöön. Palautus luettelee ohittamansa asetukset ja ottaa käyttöön tuetut asetukset.
