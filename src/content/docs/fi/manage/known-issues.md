---
title: Tunnetut ongelmat
description: Panel Assistantin ja siihen kuuluvan paneelisovelluksen tunnetut rajoitukset ja toimintaohjeet.
---

Tällä sivulla luetellaan tunnetut rajoitukset ja kerrotaan, miten niiden kanssa voi toimia. Ilmoita muista ongelmista [ongelmaseurannassa](https://github.com/panel-assistant/ha-integration/issues). Kerro paneelin malli ja mitä havaitsit.

<a id="voice-starts-on-where-the-device-profile-declares-a-microphone"></a>

## Puhetoiminnot ovat aluksi käytössä, jos laiteprofiili määrittää mikrofonin

Puhetoiminnot ovat oletusarvoisesti käytössä, kun paneelin laiteprofiili määrittää mikrofonin, ellet ole jo poistanut toimintoja käytöstä. Jos et halua paneelin kuuntelevan herätesanaa, poista **Puheavustaja** käytöstä paneelin **Määritä**-sivun **Puhe**-kohdassa.

<a id="a-screen-lock-pin-may-be-needed-after-a-full-screen-off"></a>

## Näyttölukon PIN-koodia saatetaan tarvita, kun näyttö on ollut kokonaan sammuksissa

Jos paneeli sammuttaa näytön Androidin näytön aikakatkaisun tai laitteen ylläpitäjän oikeuksien avulla, näyttölukolle määritettyä PIN-koodia saatetaan pyytää, kun näyttö herää. Poista PIN-koodi, jos haluat paneelin näyttävän kojelaudan heti näytön herätessä.

<a id="restoring-a-backup-onto-a-panel-without-root-can-skip-settings"></a>

## Palautus paneeliin ilman root-oikeuksia voi ohittaa asetuksia

Rootatulla paneelilla tehty asetusten varmuuskopio voi sisältää asetuksia, joita paneeli ilman root-oikeuksia ei voi ottaa käyttöön. Palautus luettelee ohittamansa asetukset, jotka eivät ole käytettävissä, ja ottaa käyttöön tuetut asetukset. Tarkista palautuksen tuloksesta, ohitettiinko asetuksia tai epäonnistuiko jokin vaihe.
