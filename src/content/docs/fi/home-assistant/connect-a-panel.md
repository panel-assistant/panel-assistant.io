---
title: Yhdistä paneeli
description: Näin saat kojelaudan paneeliin ja näet, miten paneelin oma laitteisto näkyy Home Assistantissa.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## Valitse kojelauta

Voit vaihtaa käyttöönotossa valitsemasi kojelaudan näin:

1. Avaa Home Assistantissa **Asetukset → Laitteet ja palvelut → Panel Assistant** ja valitse paneelin laite.
2. Valitse **Avaa**.
3. Avaa **Määritä**-välilehti.
4. Valitse toinen kojelauta kohdasta **Aloituskojelauta**.

Jos kojelauta ei lataudu, katso [Käynnistys ja palautuminen](/fi/manage/built-in-renderer/#startup-and-recovery). Jos se on hidas, katso [Suorituskyky](/fi/manage/performance/). Jos haluat vaihtaa paneelin käyttämää Home Assistant -tiliä, katso [Paneelin tili](/fi/manage/panel-security/).

<a id="use-the-panels-hardware"></a>

## Käytä paneelin laitteistoa

Mallisi näyttö, LED-valot, painikkeet, anturit ja releet näkyvät entiteetteinä paneelin laitesivulla. Voit käyttää niitä automaatioissa. [Laitesivuilla](/fi/hardware/) kerrotaan, mitä laitteistoa kussakin paneelissa on.

<a id="open-the-status-page"></a>

## Avaa tilasivu

Valitsemalla **Avaa** saat tilasivun näkyviin Panel Assistantin sivupalkissa. Sivulla näet, mitä paneeli tekee, sekä paneelin vianmääritysraportin ja **Määritä**-välilehden.

Kukin paneeli tarjoaa tämän sivun myös lähiverkossasi oletuksena osoitteessa `http://<panel>:8888/`. Korvaa `<panel>` paneelin osoitteella, jonka löydät reitittimesi laiteluettelosta. Kun Home Assistant ei saa yhteyttä paneeliin, **Avaa** vie sinut sen sijaan tälle paikalliselle sivulle.

Sivu on tarkoitettu [luotettuun kotiverkkoon](/fi/reference/security/). Suhtaudu pääsyyn sivulle samoin kuin pääsyyn itse paneeliin.
