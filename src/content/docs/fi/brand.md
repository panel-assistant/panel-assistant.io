---
title: Brändiaineisto
description: Panel Assistantin sanamerkki ja kuvake pysyvissä osoitteissa, tavallisissa tiedostomuodoissa ja ko'oissa sekä ohje niiden yhdistämiseen.
---

Panel Assistantin sanamerkki ja kuvake ovat saatavilla osoitteessa `https://panel-assistant.io/brand/`. Tiedostovalikoima ja polut ovat pysyviä, joten mikä tahansa palvelu, sivu tai sovellus voi käyttää niitä piirtämättä omia versioita. Paneelisovelluksen ja Home Assistant -integraation kuvakkeet ja sanamerkit kopioidaan näistä tiedostoista.

![Panel Assistantin sanamerkki valkoisella taustalla](/brand/wordmark-on-light-96.jpg)

![Panel Assistantin sanamerkki tummalla taustalla](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Tiedostot

Jokaisen tiedoston polku alkaa osalla `/brand/`, jota seuraa jokin alla olevista nimistä. `N` on jokin seuraavista luvuista: 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 ja 1024. Se ilmaisee kuvakkeen leveyden tai sanamerkin kuvallisen tunnuksen korkeuden. PNG- ja WEBP-tiedostojen tausta on läpinäkyvä. JPEG ei tue läpinäkyvyyttä, joten sen tausta on valkoinen tai tumma (`#0F1113`).

| Aineisto                                                                                                | Läpinäkyvä tausta                                                              | Taustaväri                                                |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Tiivis kuvake, laitekehys suhteessa 4:3                                                                 | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Neliökuvake, laitekehys neliössä pienellä marginaalilla                                                 | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Profiilikuvake, laitekehys sisään piirretyn ympyrän sisällä ja tyhjä reunavyöhyke ympyrärajausta varten | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Sanamerkki tummalle taustalle, vaalea nimi                                                              | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (tummalla taustalla)             |
| Sanamerkki vaalealle taustalle, tumma nimi                                                              | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (valkoisella taustalla)         |

Kun tiiviin kuvakkeen leveys on `N`, sen mitat ovat `N` × `0.75 N`. Kun kuvallisen tunnuksen korkeus on `N`, koko sanamerkin leveys on noin `6.67 N`.

<a id="the-lock-up"></a>

## Nimen ja tunnuksen asettelu

Nimessä käytetään [Sora](https://fonts.google.com/specimen/Sora)-kirjasinta lihavuudella 500. Kirjainväli on tiivis (-1.5 px, kun koko on 40 px). Nimi on tunnuksen oikealla puolella, ja sen peruslinja on talon alareunan kohdalla. Kun tunnuksen korkeus on `H`, mitat ovat seuraavat:

- Nimen korkeus on `0.71 H` (40, kun tunnus on 56).
- Tunnuksen ja nimen väli on `0.18 H` (10, kun tunnus on 56).
- Tunnus ulottuu `0.233 H` peruslinjan alapuolelle, talon alla olevan laitekehyksen verran. Aseta siksi tunnukselle nimen vieressä CSS-arvo `vertical-align: -0.233 × H`.

Sanamerkkitiedostoissa nimi on valmiiksi aseteltu näin. Jos asettelet nimen itse, säilytä nämä suhteet ja kirjasin. Älä muuta osien keskinäistä tasapainoa silmämääräisesti.

<a id="the-icon"></a>

## Kuvake

Tunnuksessa on `#607D8B`-värinen laitekehys, ohut `#CFD8DC`-ääriviiva `#10284A`-värisen näytön ympärillä ja talo näytöllä. Käytä tunnusta sellaisenaan. Älä vaihda sen värejä, piirrä sen ympärille ääriviivaa tai aseta sitä erillisen yksivärisen muodon päälle. Käytä pyöreään profiilikuvaan tarkoitettuja tiedostoja, joissa on tilaa rajaukselle.

<a id="taking-a-copy"></a>

## Tiedostojen kopiointi

Jokaisella sivuston koontikerralla kaikki tiedostot luodaan sivuston repositoriossa olevista alkuperäistiedostoista `src/brand/icon.svg` ja `src/brand/name.svg`. Jos haluat kiinnittää kopion tiettyyn versioon, ota talteen sivuston koontitieto. [/build.json](https://panel-assistant.io/build.json) ilmoittaa commitin, ja samat tiedostot voi luoda kyseisestä [repositorion](https://github.com/panel-assistant/panel-assistant.io) commitista.

Kuvakkeessa on Home Assistantin tunnus, joka on edelleen Home Assistant -projektin omaisuutta ja jää tämän projektin lisenssin ulkopuolelle. Sora on julkaistu SIL Open Font Licence 1.1 -lisenssillä. Nimi toimitetaan ääriviivoiksi muunnettuna, joten näissä tiedostoissa ei levitetä itse kirjasinta.
