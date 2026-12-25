---
title: Käynnistykseen kuluva aika
description: Kuinka paljon Panel Assistant pidentää Home Assistantin käynnistystä ja miten näet ajan omassa järjestelmässäsi.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Testeissä, joissa kaikki paneelit vastasivat, Panel Assistant 1.1:n alustus vei Home Assistantin käynnistyksestä 0,3–0,4 s. Jumiutunut paneeli voi viivästyttää alustusta noin 2,6 s tai versiossa 1.0 noin 11,7 s. Paneelien lisääminen pidentää aikaa tuskin lainkaan.

<a id="see-your-own-setup-time"></a>

## Tarkista alustusaika omassa järjestelmässäsi

Tähän tarvitaan Panel Assistant 1.1. Lisää seuraavat asetukset tiedostoon `configuration.yaml`:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Käynnistä Home Assistant uudelleen. Avaa **Asetukset → Järjestelmä → Lokit** ja valitse valikosta **Näytä raakalokit**. Riviltä, jolla lukee `Panel Assistant set up in`, näet seuraavat tiedot:

- Panel Assistantin oma alustusaika
- paneelien määrä
- hitaimman paneelin alustusaika
- kuinka moni paneeli ei vastannut ajoissa

<a id="what-it-costs"></a>

## Kuinka kauan alustus kestää

| Paneeleja | Kaikki paneelit vastaavat | Paneelit ovat päällä, mutta sovellus ei ole käynnissä | Paneelit ovat jumiutuneet |
| --------- | ------------------------- | ----------------------------------------------------- | ------------------------- |
| 1         | 0,3 s                     | 0,1 s                                                 | 2,6 s                     |
| 10        | 0,3 s                     | 0,1 s                                                 | 2,6 s                     |
| 30        | 0,4 s                     | 0,2 s                                                 | 2,6 s                     |

Luvut mitattiin Panel Assistant 1.1:llä ja simuloiduilla paneeleilla. Kukin luku on uuden Home Assistant -asennuksen kolmen käynnistyskerran mediaani.

Sammutettuja paneeleja ei mitattu. Varaudu enintään 2,5 s:n odotukseen, kuten jumiutuneen paneelin kohdalla.

Yhdessä suuressa Home Assistant -asennuksessa, jossa oli noin 200 integraatiota ja kymmenen paneelia, Home Assistant ilmoitti ajaksi 8,3 s, kun yksi paneeleista oli käynnistymässä uudelleen. Käytössä oli Panel Assistant 1.1:n kehitysversio ajalta ennen alustusajan lyhentämistä.

<a id="when-a-panel-does-not-answer"></a>

## Kun paneeli ei vastaa

Panel Assistant 1.1 odottaa paneelin ensimmäistä vastausta enintään 2,5 s ja jatkaa sitten ilman paneelia. Paneelin entiteetit päivittyvät heti, kun paneeli vastaa.
