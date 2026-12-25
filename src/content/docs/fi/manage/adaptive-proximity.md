---
title: Mukautuva lähestymistunnistus ja herätys kättä heilauttamalla
description: Ota paneelin lähestymisanturi käyttöön, herätä näyttö kättä heilauttamalla ja valitse, milloin näyttö sammuu.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Jos haluat herättää näytön kättä heilauttamalla, avaa [paneelin verkkokäyttöliittymässä](/fi/home-assistant/custom-integration/) **Määritä**. Avaa **Toiminta** ja ota käyttöön **Herätä heilauttamalla kättä**. Toiminto on oletuksena pois käytöstä.

Toiminto edellyttää toimivaa lähestymisanturia, jonka lukemia paneeli on oppinut tulkitsemaan. Jos anturi ei näy verkkokäyttöliittymässä käyttövalmiina, suorita ohjattu käyttöönotto.

Jotkin paneelit heräävät jo yhden käden lähestyessä. Toiset vaativat kaksi käden heilautusta. Herätystavan määrää anturiprofiili tai ohjattu käyttöönotto.

<a id="guided-setup"></a>

## Ohjattu käyttöönotto

1. Avaa **Määritä** ja sitten **Läsnäolotunnistus ja herätys**.
2. Jos vaihtoehto on tarjolla, valitse **Ota lähestymistunnistus käyttöön paneelissa**.
3. Noudata paneelin oman näytön ohjeita.
4. Tarkista tulos ja tallenna se paneelissa.

![Lähestymistunnistuksen ohjattu käyttöönotto paneelissa, vaihe 3/7. Paneeli pyytää kävelemään sitä kohti tavalliseen tapaan, kun ajastin laskee jäljellä olevaa aikaa.](/screenshots/proximity-setup-screen-480.gif)

Ohjattu käyttöönotto on valinnainen, kun **Läsnäolo** on **Automaattinen** ja anturi ilmoittaa etäisyyden. Jos anturi ilmoittaa vain, onko kohde lähellä vai kaukana, ohjattu käyttöönotto on tarpeen, ellei anturiprofiilissa ole oletusarvoja.

**Palauta profiilin oletusarvot** korvaa tallentamasi kalibroinnin anturiprofiilin oletusarvoilla, jos niitä on.

<a id="screen-sleep"></a>

## Näytön lepotila

Etsi **Määritä**-sivulta **Automaattilepo**-kortti. Kun **Automaattilepo** on käytössä, paneeli sammuttaa näytön, kun lähellä ei ole ketään. **Läsnäolo** määrittää, miten paneeli havaitsee läsnäolon:

- **Automaattinen** oppii tulkitsemaan etäisyysanturin lukemia kosketustesi perusteella. Muiden anturien kanssa käytetään profiilin oletusarvoja tai ohjattua käyttöönottoa.
- **Home Assistant -laite** käyttää paneelin alueen läsnäololaitteita.
- **Manuaalinen** käyttää ohjatussa käyttöönotossa saatuja lukemia.
- **Hybridi** aloittaa samoista lukemista ja jatkaa oppimista.

Kun läsnäoloanturi on käytössä, paneeli odottaa vähintään 10 minuuttia viimeisestä läsnäolohavainnosta tai kosketuksesta. Se voi oppia odottamaan pidempään, enintään tunnin.

Jos Läsnäolo on **Pois** tai **Home Assistant -laite** ei löydä sopivaa laitetta, näyttö sammuu, kun viimeisestä kosketuksesta on kulunut **Kosketustauon viive**. Oletuksena viive on 30 sekuntia ilman kosketusta.

<a id="room-lights"></a>

### Huoneen valot

**Huoneen valot lasketaan läsnäoloksi** edellyttää Panel Assistantin versiota 1.1 ja paneelisovelluksen versiota 1.1. Asetus on oletuksena pois käytöstä. Se toimii kaikissa läsnäolotiloissa, mutta vain kun Automaattilepo on käytössä.

Mukaan lasketaan paneelin alueen valot tai itse valitsemasi valot. Kun jokin niistä syttyy, näyttö herää. Jos yksikin valo jää palamaan, paneeli tulkitsee sen läsnäoloksi.

Kun kaikki valot ovat sammuksissa eikä läsnäoloa havaita, näyttö sammuu edellä kuvatun odotusajan päätyttyä.

<a id="home-assistant-entities"></a>

## Home Assistant -entiteetit

Jos paneelissa on toimiva lähestymisanturi, jonka lukemia paneeli on oppinut tulkitsemaan, paneeli lisää seuraavat entiteetit:

- `binary_sensor.<panel>_proximity`: lähellä tai kaukana.
- `sensor.<panel>_proximity_level`: arvo välillä 0 (kaukana) – 100 (lähellä). Jos anturi ilmoittaa vain, onko kohde lähellä vai kaukana, arvo on aina joko 0 tai 100.

Kun paneeli on yhteydessä Home Assistantiin, molempien entiteettien tila on **Tuntematon**, jos havaintoja ei ole riittävästi tai anturi ei toimi kunnolla.

Panel Assistant 1.1 lisää myös Kosketustauon viive -numeroentiteetin, joka on luotaessa pois käytöstä.
