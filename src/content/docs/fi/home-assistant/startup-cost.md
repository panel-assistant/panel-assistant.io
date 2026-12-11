---
title: Käynnistykseen kuluva aika
description: Kuinka paljon Panel Assistant pidentää Home Assistantin käynnistystä, miten aika pidetään lyhyenä ja miten se mitattiin.
---

Home Assistant odottaa, että kaikkien integraatioiden määritys on valmis, ennen kuin se ilmoittaa käynnistyneensä. Tällä sivulla kerrotaan, kuinka suuri osa odotuksesta johtuu Panel Assistantista ja miten aika pidetään lyhyenä. Mittaukset tehtiin versiolla Panel Assistant 1.1.

<a id="what-it-costs"></a>

## Kuinka kauan määritys kestää

| Paneeleja | Kaikki paneelit vastaavat | Paneelit ovat sammuksissa | Paneelit hyväksyvät yhteyden mutta eivät koskaan vastaa |
| --------- | ------------------------- | ------------------------- | ------------------------------------------------------- |
| 1         | 0,3 s                     | 0,1 s                     | 2,6 s (11,7 s versiossa 1.0)                            |
| 10        | 0,3 s                     | 0,1 s                     | 2,6 s (11,7 s versiossa 1.0)                            |
| 30        | 0,4 s                     | 0,2 s                     | 2,6 s (11,7 s versiossa 1.0)                            |

Kukin luku on mediaani Home Assistantin ilmoittamasta Panel Assistantin kokonaismääritysajasta uuden asennuksen kolmella käynnistyskerralla. Noin 0,14 s kuluu yhteiseen työhön, joka tehdään kerran paneelien määrästä riippumatta. Loppuajan määrää hitain paneeli, sillä paneelien määritys tapahtuu rinnakkain. Kun paneelit vastaavat, lähes koko loppuaika kuluu paneelin oman vastauksen odottamiseen. Uudet paneelit pidentävät aikaa siksi tuskin lainkaan. 30 paneelilla määritys kesti 0,06 s kauemmin kuin yhdellä.

Samoissa mittauksissa mikään Panel Assistantin oma työ ei pitänyt Home Assistantin tapahtumasilmukkaa varattuna kerrallaan yli 0,03 s määrityksen aikana. Samaan aikaan käynnistyvien muiden integraatioiden ei siksi tarvitse odottaa.

Suuressa tuotantokäytössä olevassa Home Assistantissa, jossa oli noin 200 integraatiota ja kymmenen paneelia, Home Assistant ilmoitti ajaksi 8,3 s. Käytössä oli Panel Assistant 1.1:n kehitysversio ajalta ennen tätä työtä. Yksi paneeleista oli samalla käynnistymässä uudelleen. Viikon aikana tehtiin 29 uudelleenkäynnistystä, ja Panel Assistant ylitti Home Assistantin 10 sekunnin varoitusrajan kerran.

<a id="how-it-is-kept-down"></a>

## Miten aika pidetään lyhyenä

- **Paneelien tiedot luetaan rinnakkain.** Kunkin paneelin toimintakunnon ja päivitystilan ensimmäiset lukupyynnöt tehdään samaan aikaan kuin muiden paneelien pyynnöt. Myös saman paneelin kaksi lukupyyntöä suoritetaan rinnakkain.
- **Vastaamaton paneeli ei voi pysäyttää käynnistystä.** Määrityksessä odotetaan paneelin ensimmäistä vastausta enintään 2,5 s. Se on noin kaksi kertaa niin pitkä kuin pisin mitattu vasteaika, kun Home Assistantin isäntäkone luki ensimmäistä kertaa tietoja fyysiseltä paneelilta. Versiossa 1.0 paneeli, joka hyväksyi yhteyden mutta ei koskaan vastannut, viivästytti Home Assistantin käynnistystä 11,7 s. Lukupyyntö jatkuu taustalla, ja paneelin entiteetit päivittyvät heti, kun paneeli vastaa.
- **Yhdistetty paneeli näkyy aina käytettävissä olevana.** Jos paneeli muodostaa yhteyden Home Assistantiin ensimmäisen lukupyynnön ollessa vielä kesken, se näkyy heti yhdistettynä.
- **Versiotarkistukset eivät viivästytä käynnistystä.** Uusia julkaisuja etsitään taustalla määritysvaiheen ulkopuolella.
- **Toimintatapa varmistetaan testillä.** Panel Assistantin testisarja määrittää 30 paneelia. Testi epäonnistuu, jos vastaamaton paneeli jumittaa määrityksen tai jos määritysaika saavuttaa Home Assistantin oman hitaan määrityksen 10 sekunnin varoitusrajan. Testissä käytetään sekä pyyntöihin vastaavia että vastaamattomia paneeleja.

Panel Assistant kirjaa jokaisella Home Assistantin käynnistyskerralla yhden info-tason lokirivin, joka kertoo sen oman määritysajan, paneelien määrän, hitaimman paneelin ja montako paneelia ei vastannut odotusajan kuluessa. Home Assistant piilottaa info-tason rivit oletuksena. Saat rivin näkyviin lisäämällä seuraavat asetukset tiedostoon `configuration.yaml`.

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

<a id="how-it-was-measured"></a>

## Miten mittaukset tehtiin

- **Tuotantoympäristö, vain luku.** Mittauksiin käytettiin Home Assistantin omia määritysaikoja, jotka luettiin sen WebSocket-rajapinnan kautta (`integration/setup_info`), ydinlokimerkintöjä 29 uudelleenkäynnistyksestä yhden viikon aikana ja kunkin paneelin paikallisen rajapinnan vasteaikaa, joka mitattiin kolmesti Home Assistantin isäntäkoneelta.
- **Kehitysympäristö.** Uudessa asennuksessa käytettiin samaa Home Assistantin versiota kuin testisarjassa. Asennus käynnistettiin kolmesti kullakin Panel Assistantin määritystietueiden määrällä (1, 10 ja 30) ja samalla koneella käytettiin simuloituja paneeleja. Simuloidut paneelit vastasivat tuotantoympäristön isäntäkoneelta mitatun vasteajan kuluttua, hylkäsivät yhteyden (sammunut paneeli) tai hyväksyivät sen vastaamatta koskaan (jumiutunut paneeli). Pieni apuintegraatio kirjasi Panel Assistantin määritysvaiheet, tapahtumasilmukan viiveet ja kaikki simuloitujen paneelien saamat pyynnöt. Virheenkorjausajossa kirjattiin kaikki tapahtumasilmukan takaisinkutsut, jotka kestivät yli 0,02 s.
- **Tuonnit.** Panel Assistantin koodin lataaminen kestää noin 0,45 s. Suurin osa ajasta kuluu puhetoimintojen käyttämän äänen suoratoistokirjaston lataamiseen. Home Assistant lataa kirjaston työsäikeessä tapahtumasilmukan ulkopuolella. Kirjasto ladataan silti määrityksen aikana. Home Assistant hyväksyy paneeliyhteyksiä ennen kuin se on käynnistynyt kokonaan. Jos paneeli muodostaa yhteyden ennen kuin puhepalvelin on käytettävissä, sille ei ole puheen suoratoistoa kyseisen yhteyden aikana.
