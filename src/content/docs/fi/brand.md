---
title: Brändiaineisto
description: Panel Assistantin sanamerkki ja kuvake kaikissa yleisissä tiedostomuodoissa ja ko'oissa.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Mikä tahansa palvelu, sivu tai sovellus voi käyttää näitä tiedostoja. Voit linkittää niihin tai ladata ne osoitteesta `https://panel-assistant.io/brand/`. Tiedostopolut ovat pysyviä.

![Panel Assistantin sanamerkki valkoisella taustalla](/brand/wordmark-on-light-96.jpg)

![Panel Assistantin sanamerkki tummalla taustalla](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Tiedostot

Lisää tiedostonimi polun `/brand/` loppuun, esimerkiksi `/brand/icon-square-256.png`.

Sanamerkki koostuu kuvakkeesta ja sen vieressä olevasta nimestä. `N` on kuvakkeen leveys tai sanamerkin laitekehyksen korkeus. Käytä arvoa 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 tai 1024.

JPEG-tiedostojen tumman taustan väri on `#0F1113`.

| Aineisto                                | Läpinäkyvä tausta                                                              | Valkoisella tai tummalla taustalla                        |
| --------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Tiiviisti rajattu kuvake, 4:3           | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Neliökuvake, pieni marginaali           | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Profiilikuvake, tilaa ympyrärajaukselle | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Sanamerkki tummalle taustalle           | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (tummalla taustalla)             |
| Sanamerkki vaalealle taustalle          | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (valkoisella taustalla)         |

Sanamerkin leveys on noin `6.67 N`.

<a id="the-icon"></a>

## Kuvake

Älä vaihda kuvakkeen värejä, piirrä sen ympärille ääriviivaa tai aseta sitä erillisen värillä täytetyn muodon päälle.

Laitekehyksen väri on `#607D8B` ja sen ohuen ääriviivan väri `#CFD8DC`. Näytön väri on `#10284A`, ja näytöllä on talo.

<a id="setting-the-name-yourself"></a>

## Nimen asettelu itse

Valmiit sanamerkkitiedostot noudattavat jo näitä ohjeita. Jos asettelet nimen itse, käytä [Sora](https://fonts.google.com/specimen/Sora)-kirjasinta lihavuudella 500. Aseta kirjainväliksi -1.5 px, kun kirjasinkoko on 40 px. Sijoita nimi tunnuksen (laitekehyksen) oikealle puolelle niin, että nimen peruslinja on talon alareunan kohdalla.

Kun tunnuksen korkeus on `H`, säilytä seuraavat mittasuhteet:

- **Kirjasinkoko:** `0.71 H`. Isojen kirjainten korkeus on tällöin noin `0.53 H`.
- **Tunnuksen ja nimen väli:** `0.18 H`.
- **Tunnuksen peruslinjan alapuolelle ulottuva osa:** `0.233 H`. CSS:ssä `vertical-align: -0.233 × H`.

<a id="pinning-a-version"></a>

## Version kiinnittäminen

Tiedostot luodaan uudelleen jokaisella sivuston koontikerralla. Jos haluat kiinnittää kopion tiettyyn versioon, ota lataushetkellä talteen tiedostossa [/build.json](https://panel-assistant.io/build.json) ilmoitettu commit. Voit luoda samat tiedostot kyseisestä [repositorion](https://github.com/panel-assistant/panel-assistant.io) commitista.

Alkuperäistiedostot ovat `src/brand/icon.svg` ja `src/brand/name.svg`.

<a id="licences"></a>

## Lisenssit

Kuvakkeessa on Home Assistantin tunnus, joka on edelleen Home Assistant -projektin omaisuutta. Tämän projektin [Apache 2.0 -lisenssi](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) ei kata kyseistä tunnusta.

Sora on julkaistu SIL Open Font Licence 1.1 -lisenssillä. Sanamerkkitiedostot sisältävät nimen ääriviivoiksi muunnettuna, eivät itse kirjasinta.
