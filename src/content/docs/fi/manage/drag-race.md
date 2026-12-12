---
title: Paneelien suorituskykyvertailu
description: Kaksi samanlaista seinäpaneelia, sama kojelauta ja samanaikaiset kosketukset. Toisessa Home Assistant Companion käyttää paneelin laiteohjelmiston selainmoottoria, toisessa on Panel Assistant. Videot ja mittaukset näyttävät, miksi vasteaika on kokonaisaikaa tärkeämpi.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

25. lokakuuta 2026 kaksi Sonoff NSPanel Pro 86 -paneelia käytti rinnakkain samaa Home Assistantia. Kumpikin näytti saman kojelaudan identtistä kopiota. Komentosarja napautti molempia näyttöjä samalla hetkellä sivu sivulta. Kunkin paneelin alla näkyvä kello pysähtyi, kun näyttö oli vastannut. Vasemmassa paneelissa Home Assistant Companion käytti paneelin laiteohjelmiston mukana toimitettua selainmoottoria. Oikeassa paneelissa Panel Assistant käytti yhteensopivaa Chromium 138 -WebView’ta. Sen jälkeen paneelit vaihtoivat rooleja ja koe toistettiin, jotta yksittäisen paneelin suorituskyky ei vääristäisi tulosta.

<a id="rendering-about-twice-as-fast"></a>

## Renderöinti noin kaksi kertaa nopeammin

![Video A: ensimmäinen paneeli käyttää Companion-sovellusta ja toinen Panel Assistantia. Molemmat saavat samat kosketukset samaan aikaan.](/screenshots/drag-race-film-a.gif)

Seitsemän kosketusta: kolme sivunvaihtoa, paluu aloitusnäkymään ja kolme valokortin napautusta. Koe toistettiin kolme kertaa kummallakin roolijaolla, ja kummankin videon otos on oman sarjansa mediaani.

|                                                    | Companion, laiteohjelmiston selainmoottori | Panel Assistant, oma selainmoottori |
| -------------------------------------------------- | ------------------------------------------ | ----------------------------------- |
| Ensimmäinen roolijako, kolmen ajon mediaani        | 11,7 s                                     | 6,4 s                               |
| Toinen roolijako, paneelit vaihtaneet rooleja      | 14,3 s                                     | 6,1 s                               |
| Piirtämisestä vastaavien prosessien suoritinkäyttö | 1,3–1,5 ydintä                             | 0,4–0,6 ydintä                      |
| Kojelautasivun kuvataajuus käyttötauolla           | 5 kuvaa sekunnissa                         | 59 kuvaa sekunnissa                 |
| Sivun seuraamia entiteettejä                       | 4 118                                      | 54                                  |

Näissä ajoissa Panel Assistantin sivu seurasi vain näyttämiään entiteettejä. Companion-sovellus sai tuhansien entiteettien tilamuutoksia. Vertailussa vaihtuivat myös renderöintimoottori ja WebView-moottori, joten mittaukset kuvaavat kokoonpanojen kokonaiseroa.

![Video B: paneelit vaihtavat rooleja. Toinen käyttää Companion-sovellusta, ensimmäinen Panel Assistantia.](/screenshots/drag-race-film-b.gif)

<a id="latency-the-real-killer"></a>

## Vasteaika ratkaisee käytettävyyden

Sekuntikellolla kaksinkertainen nopeus on kohtalainen parannus. Seinäpaneelia käyttäessä huomaat ennen kaikkea hetken, jolloin painat painiketta eikä mitään tapahdu.

Painat painiketta ja odotat muutosta. Kun yli puoleen sekuntiin ei tapahdu mitään, luulet osuneesi ohi ja painat uudelleen. Sitten molemmat painallukset menevät läpi: valo syttyy ja sammuu saman tien, tai pyytämäsi sivu avautuu ja vaihtuu heti toisen painalluksen pyytämään sivuun. Teit kaiken oikein, mutta sait päinvastaisen tuloksen. Tällainen paneeli on käytännössä käyttökelvoton, ja viikon päästä kukaan kotona ei enää luota siihen.

![Uusi painallus: samaa valoa napautetaan molemmissa paneeleissa uudelleen, jos mitään ei tapahdu sekunnissa.](/screenshots/drag-race-double-press.gif)

Samat kaksi paneelia ja sama valokortti. Valo on aluksi pois päältä kummassakin. Napauta valoa. Jos sekunnissa ei näy muutosta, napauta uudelleen, yhteensä enintään kolme kertaa.

|                                                           | Companion, laiteohjelmiston selainmoottori                                                                    | Panel Assistant, oma selainmoottori    |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Valo näkyi syttyneenä ensimmäisestä napautuksesta laskien | 15,2 s, kolme napautusta                                                                                      | 0,3 s, yksi napautus                   |
| Kaksi muuta otosta                                        | 7 s yhdellä napautuksella. Toisessa otoksessa sivu latautui edelleen eikä kolme napautusta tuottanut tulosta. | Joka kerta 0,3 s yhdellä napautuksella |

Viidessätoista sekunnissa olet jo luovuttanut ja lähtenyt pois. Sitten valo syttyy selkäsi takana. Videoidussa otoksessa Companion-kokoonpano reagoi näkyvästi vasta uusien napautusten jälkeen. Panel Assistant -kokoonpanossa ensimmäinen napautus näkyi 0,3 sekunnissa.

<a id="how-it-was-measured"></a>

## Mittaustapa

- Kaksi Sonoff NSPanel Pro 86 -paneelia (neliytiminen Rockchip PX30, 480 × 480 pikselin näyttö) samassa tuotantokäytössä olevassa Home Assistantissa, jossa oli noin 4 100 entiteettiä ja noin 20 tilamuutosta sekunnissa.
- Kaksi muuten samanlaista kopiota yhdestä kojelaudasta. Yhden kortin taustalla oleva valo vaihdettiin, jotta paneelit eivät ohjaisi samaa entiteettiä kilpaa.
- Companion 2026.6.5 käytti testipaneelien laiteohjelmiston Chromium 107 -selainmoottoria. Panel Assistant käytti ajojen yhteensopivaa Chromium 138 -selainmoottoria.
- Kosketukset lähetettiin raakoina näyttötapahtumina molempiin paneeleihin samalla hetkellä. Paneelit tallensivat jokaisen vaiheen itse. Aika mitattiin kosketuksesta siihen, kunnes näyttö lakkasi muuttumasta. Jos vaihe näkyi vielä muuttuvan videoleikkeen päättyessä, ajo hylättiin.
- Kolme ajoa kummallakin roolijaolla. Mediaaniajo kuvattiin. Verkosta laulunsanoja hakeva musiikkikortti poistettiin, koska paneelisovellus ei voi nopeuttaa ulkoista palvelua. Suora kamerasivu jätettiin pois, koska siinä mitattaisiin kuvavirran avaamista eikä kojelaudan työtä.

Voit seurata oman paneelisi suoritinkäyttöä, kojelaudan vasteaikaa ja Home Assistantin tilapäivityksiä paneelin verkkokäyttöliittymän **Suorituskyky**-kortilla (<span lang="en">**Performance**</span> englanniksi). Katso mittausten tulkinta sivulta [Suorituskyky](/fi/manage/performance/).
