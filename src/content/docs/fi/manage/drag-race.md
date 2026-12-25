---
title: Paneelien nopeuskilpailu
description: Kaksi samanlaista seinäpaneelia, sama kojelauta ja samat kosketukset samalla hetkellä. Toisessa Home Assistant Companion -sovellus käyttää paneelin laiteohjelmiston selainmoottoria, toisessa on Panel Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant käsitteli seitsemän kosketusta noin puolessa siitä ajasta, joka Home Assistant Companion -sovellukselta kului. Testissä käytettiin kahta Sonoff NSPanel Pro 86 -paneelia. Kun olet ottanut Panel Assistantin käyttöön omassa paneelissasi, voit mitata sen suorituskykyä [Suorituskyky-sivun](/fi/manage/performance/) ohjeilla.

<a id="rendering"></a>

## Renderöinti

![Video A: ensimmäinen paneeli käyttää Companion-sovellusta ja toinen Panel Assistantia. Molemmat saavat samat kosketukset samaan aikaan.](/screenshots/drag-race-film-a.gif)

Seitsemän kosketusta ovat kolme sivunvaihtoa, paluu aloitusnäkymään ja kolme valokortin napautusta. Kummassakin videossa näkyy tulokseltaan keskimmäinen kolmesta ajosta.

|                                                    | Companion-sovellus, laiteohjelmiston selainmoottori | Panel Assistant, oma selainmoottori |
| -------------------------------------------------- | --------------------------------------------------- | ----------------------------------- |
| Seitsemän kosketusta, kolmen ajon mediaani         | 11,7 s                                              | 6,4 s                               |
| Seitsemän kosketusta, paneelit vaihtaneet rooleja  | 14,3 s                                              | 6,1 s                               |
| Piirtämisestä vastaavien prosessien suoritinkäyttö | 1,3–1,5 ydintä                                      | 0,4–0,6 ydintä                      |
| Kojelaudan kuvataajuus lepotilassa                 | 5 kuvaa sekunnissa                                  | 59 kuvaa sekunnissa                 |
| Sivun seuraamia entiteettejä                       | 4 118                                               | 54                                  |

Panel Assistantin [entiteettisuodatin](/fi/manage/performance/) oli käytössä, joten sivu seurasi vain näyttämiään entiteettejä. Myös selainmoottori ja kojelaudan renderöintimoottori olivat erilaiset, joten ajat vertaavat kokonaisia kokoonpanoja, eivät pelkkiä sovelluksia.

Toista videota varten paneelit vaihtoivat rooleja.

![Video B: paneelit ovat vaihtaneet rooleja. Toinen käyttää Companion-sovellusta, ensimmäinen Panel Assistantia.](/screenshots/drag-race-film-b.gif)

<a id="the-first-tap"></a>

## Ensimmäinen napautus

Kun paneeli reagoi hitaasti, luulet napauttaneesi ohi ja napautat uudelleen. Sitten molemmat napautukset menevät läpi, joten valo syttyy ja sammuu saman tien. Panel Assistantissa valo näkyi syttyneenä 0,3 sekuntia yhden napautuksen jälkeen kaikissa kolmessa otoksessa.

![Kaksoisnapautus: samaa valoa napautetaan samalla tavalla molemmissa paneeleissa. Kuten käyttäjäkin tekisi, valoa napautetaan uudelleen, jos paneeli ei reagoi sekunnissa.](/screenshots/drag-race-double-press.gif)

Samaa valoa napautetaan molemmissa paneeleissa. Jos sekunnissa ei näy muutosta, valoa napautetaan uudelleen, yhteensä enintään kolme kertaa.

| Aika siihen, että valo näkyi syttyneenä | Companion-sovellus                                                       | Panel Assistant                 |
| --------------------------------------- | ------------------------------------------------------------------------ | ------------------------------- |
| Videolla näkyvä otos                    | 15,2 s kolmen napautuksen jälkeen                                        | 0,3 s yhden napautuksen jälkeen |
| Toinen otos                             | 7 s yhden napautuksen jälkeen                                            | 0,3 s yhden napautuksen jälkeen |
| Kolmas otos                             | Valo ei näkynyt syttyneenä kolmen napautuksen jälkeen, sivu latautui yhä | 0,3 s yhden napautuksen jälkeen |

<a id="how-it-was-measured"></a>

## Mittaustapa

- **Päivämäärä:** 25. lokakuuta 2026.
- **Paneelit:** kaksi Sonoff NSPanel Pro 86 -paneelia, joissa on neliytiminen Rockchip PX30 ja 480 × 480 pikselin näyttö.
- **Home Assistant:** yksi tuotantokäytössä oleva järjestelmä, jossa oli noin 4 100 entiteettiä ja noin 20 tilanmuutosta sekunnissa.
- **Kojelauta:** kaksi samanlaista kopiota, joissa vain yhden kortin ohjaama valo oli eri.
- **Companion-sovellus:** versio 2026.6.5, joka käytti laiteohjelmiston Chromium 107 -selainmoottoria.
- **Panel Assistant:** yhteensopiva Chromium 138 -selainmoottori.
- **Ajanotto:** molempien paneelien samanaikaisesta kosketuksesta siihen, kunnes näyttö lakkasi muuttumasta.
- **Pois jätettiin:** internetistä laulunsanoja hakeva musiikkikortti ja suoraa kamerakuvaa näyttävä sivu.
