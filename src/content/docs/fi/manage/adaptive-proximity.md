---
title: Mukautuva lähestymistunnistus ja herätys kättä heilauttamalla
description: Miten paneeli oppii tulkitsemaan lähestymisanturia, mitä se ilmoittaa Home Assistantille ja miten käden heilautus herättää näytön.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Android-seinäpaneelien lähestymisanturien lukemat eivät noudata yhteistä asteikkoa. Osa antureista ilmoittaa etäisyyden, osa vain kaksi arvoa. Lukemien suunta voi vaihdella, ja lepoarvot voivat vaihdella laiteyksilöiden ja laiteohjelmistoversioiden välillä. Paneelisovellus käyttää aktiivisen anturiprofiilin kalibroitua mallia tai ohjatussa käyttöönotossa tallentamaasi mallia tulkitakseen perustason, lähellä olemisen viitearvon ja lukemien suunnan.

![Paneelin ohjatun lähestymistunnistuksen käyttöönoton vaihe 3/7. Paneeli pyytää lähestymään tavalliseen tapaan samalla, kun ajastin laskee aikaa.](/screenshots/proximity-setup-screen-480.gif)

<a id="guided-setup"></a>

## Ohjattu käyttöönotto

Avaa **Määritä** ja sitten **Läsnäolotunnistus ja herätys**. Näet sieltä, onko aktiivisella anturiprofiililla käyttökelpoinen malli. Jos ohjattu käyttöönotto on tarjolla, käynnistä se samasta kohdasta ja noudata paneelin näytön ohjeita. Toiminto mittaa anturin signaalin tyhjässä tilassa ja tarkoituksellisten kädenliikkeiden aikana. Tarkista tulos ja tallenna se paneelissa.

**Palauta profiilin oletusarvot** korvaa tallentamasi kalibroinnin anturiprofiilin oletusarvoilla, jos niitä on. Jos anturilla ei ole käyttökelpoista mallia, ohjattu käyttöönotto on tehtävä ennen kuin lähestymisherätys toimii. Kosketusherätys pysyy käytettävissä paneeleissa, joissa tämä herätystapa on varmennettu.

<a id="home-assistant-entities"></a>

## Home Assistant -entiteetit

Kun opittu malli on luotettava ja aktiivinen laiteprofiili tarjoaa käyttökelpoisen lähestymistiedon lähteen, paneelin laite saa Home Assistantissa seuraavat entiteetit:

- `binary_sensor.<panel>_proximity`, opittu lähellä- tai kaukana-tila.
- `sensor.<panel>_proximity_level`, normalisoitu arvo asteikolla 0 (kaukana) – 100 (lähellä), sama kaikille paneeleille.

Kumpikin entiteetti pysyy poissa käytöstä, kun havaintoja ei ole riittävästi tai anturi ei toimi kunnolla. Paneeli ei anna varmalta näyttävää lukemaa mallista, johon se ei luota. Vain kaksi arvoa ilmoittava anturi voi silti tunnistaa läsnäolon ja herätyseleet. Taso ilmoitetaan vain, jos anturin signaali todella mahdollistaa sen.

## Näytön lepo

Kun **Automaattilepo** on käytössä, paneeli sammuttaa näytön, kun lähellä ei ole ketään. **Läsnäolo** määrittää, miten paneeli havaitsee läsnäolon. **Automaattinen** oppii läheisyysanturin toiminnan kosketuksistasi, **Home Assistant -laite** käyttää paneelin alueen läsnäololaitteita, **Manuaalinen** käyttää ohjatussa käyttöönotossa saatuja lukemia ja **Hybridi** aloittaa samoista lukemista ja jatkaa oppimista. Näytön koskettaminen tulkitaan aina läsnäoloksi. Jos **Läsnäolo** on **Pois** tai **Home Assistant -laite** ei löydä sopivaa laitetta, näyttö sammuu, kun viimeisestä kosketuksesta on kulunut **Kosketustauon viive** (oletuksena 30 sekuntia).

Panel Assistant 1.1:ssä ja paneelisovelluksessa 1.1 **Huoneen valot lasketaan läsnäoloksi** (oletuksena pois käytöstä) tulkitsee mukaan lasketun valon palamisen läsnäoloksi kaikissa läsnäolotiloissa. Mukaan lasketaan paneelin alueen valot tai itse valitsemasi valot. Kun jokin niistä syttyy, näyttö herää. Näyttö sammuu, kun kaikki mukaan lasketut valot ovat pois päältä, muut lähteet eivät havaitse läsnäoloa ja viimeisestä kosketuksesta on kulunut asetettu viive. Asetus vaikuttaa vain, kun **Automaattilepo** on käytössä. Panel Assistant 1.1:ssä **Kosketustauon viive** on myös numeroentiteetti paneelin Home Assistant -laitesivulla. Entiteetti luodaan oletuksena pois käytöstä.

<a id="wake-on-wave"></a>

## Herätä heilauttamalla kättä

**Herätä heilauttamalla kättä** käyttää anturiprofiilissa tai ohjatussa käyttöönotossa varmennettua käden lähestymis- tai heilautusliikettä. Yhden käden liikkeellä näyttö herää käden lähestyessä. Kaksoisheilautuksessa toiminto tarkistaa molemmat liikkeet ennen herätystä. Ohjattu käyttöönotto ja lepoarvon lyhyt heilahtelu eivät aiheuta herätyspyyntöjä.

Toiminto edellyttää toimivaa lähestymistiedon lähdettä ja käyttövalmista opittua mallia. Lähde voi olla tavallinen Android-anturi tai laiteprofiilin valitsema yhteystapa. Paneelin verkkokäyttöliittymä ja diagnostiikka näyttävät, mikä yhteystapa on käytössä ja onko se valmis. Pelkkä profiilin anturimääritys ei tee anturia käytettäväksi.
