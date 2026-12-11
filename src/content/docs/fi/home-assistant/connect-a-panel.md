---
title: Yhdistä paneeli
description: Näin saat kojelaudan paneeliin ja löydät paneelin omat laitteisto-ominaisuudet Home Assistantista.
---

Home Assistantiin lisätty paneeli muodostaa siihen kahdenlaisia yhteyksiä. Toisella kojelauta näkyy näytöllä, toisella paneelin laitteisto näkyy entiteetteinä.

## Kojelauta näytöllä

Valitset kojelaudan paneelin ohjatussa käyttöönotossa, kun lisäät paneelin. Voit vaihtaa kojelautaa myöhemmin avaamalla paneelin tilasivun Home Assistantin laitesivulta valitsemalla **Avaa (Visit)** ja valitsemalla sitten toisen kojelaudan. Paneeli lataa kojelaudan itse. Kun [entiteettisuodatus on käytössä](/fi/manage/performance/), paneeli oppii, mitä entiteettejä kojelauta käyttää, ja pyytää Home Assistantilta vain ne. Sivulla [Sisäinen renderöintimoottori](/fi/manage/built-in-renderer/) kerrotaan, miten kojelauta ladataan ja mitä paneeli tekee, jos lataus epäonnistuu.

## Paneelin laitteisto Home Assistantissa

Mallisi näyttö, LED-valot, painikkeet, anturit ja releet näkyvät entiteetteinä paneelin laitesivulla Home Assistantissa. Fyysinen painike voi käynnistää automaation, ja LED-valo voi ilmaista minkä tahansa kohteen tilan. Entiteetit määräytyvät mallisi laitteistoprofiilin mukaan. [Laitesivuilla](/fi/hardware/) kerrotaan, mitkä ominaisuudet kukin paneeli tuo Home Assistantiin.

## Paneelin tilasivu

Avaa paneelin tilasivu valitsemalla **Avaa (Visit)** paneelin laitesivulla Home Assistantissa. Kukin paneeli tarjoaa sivun lähiverkossasi oletuksena portissa **8888** (esimerkiksi `http://<panel>:8888/`). Sivulla voit valita kojelaudan, nähdä, mitä paneeli tekee, ja lukea sen vianmääritysraportin. Sivu on tarkoitettu luotettuun kotiverkkoon. Suhtaudu pääsyyn sivulle samoin kuin pääsyyn itse paneeliin. [API-viite](/fi/reference/api/) ja [Tietoturvaviite](/fi/reference/security/) kuvaavat sivun toimintoja ja luottamusmallia.
