---
title: Tukiraportin lukeminen
description: Lue Panel Assistantin asennus- tai päivitysvirheen tiedot ja jaa ne, kun pyydät apua.
---

Jos verkkoasennus tai paneelisovelluksen päivitys epäonnistuu, avaa sitä koskeva merkintä Home Assistantissa kohdasta **Asetukset → Järjestelmä → Korjaukset** (<span lang="en">**Settings → System → Repairs**</span>) ja valitse **Tukiraportti** (<span lang="en">**Support report**</span>). Raportti on kopioitavaa tekstiä, jossa kenttien nimet ja arvot näkyvät sellaisinaan. Alussa näkyvät `panel_assistant.version` ja `panel_assistant.build`, sitten `home_assistant.version` ja korjausmerkinnän tunniste `repair.issue_id`. Tallennetut tapahtumat ovat kohdissa `events[N]`, joissa `N` alkaa nollasta. Panel Assistant 1.0.7:ssä integraatio ja paneelisovellus näyttävät sulkeissa olevat englanninkieliset nimet. Suomenkieliset nimet näkyvät 1.1:n ennakkoversiossa, kun suomi on valittu kieleksi.

Panel Assistantin versiosta 1.0.7 lähtien raportti näkyy tekstikentässä. Napsauta kenttää ja käytä toimintoja Valitse kaikki ja Kopioi. Kopio sisältää uusimman tapahtuman yksityiskohdat ja yhteenvedon aiemmista tapahtumista. Yhteenvedossa näkyvät kunkin tapahtuman aika, tyyppi ja syy, jos ne ovat tiedossa. Siinä voi näkyä myös tavoiteversio sekä poikkeustulosteen viimeinen rivi, jos rivi eroaa uusimman tapahtuman vastaavasta rivistä. Yhteiset arvot saatetaan näyttää vain kerran kohdassa `events[*]`. `events.count` kertoo tapahtumien lukumäärän. Jos kopio on yhä liian pitkä yhteen GitHub-ongelmailmoitukseen, siitä voidaan jättää pois uusimman tapahtuman vanhimpia paneelin lokirivejä ja tarvittaessa lyhentää pinovedosta alusta. `note:`-rivi kertoo, kuinka paljon jätettiin pois.

<a id="send-it-to-the-developer"></a>

## Raportin lähettäminen kehittäjälle

Samassa korjausmerkinnässä on myös **Lähetä kehittäjälle** -toiminto. Se lähettää koko raportin kaikkine tapahtumineen ja kenttineen Panel Assistantin kehittäjälle yksityistä kanavaa pitkin. Vain kehittäjä voi lukea sen. Saat viitetunnuksen, esimerkiksi `PA-482913`. Lisää viitetunnus [uuteen ongelmailmoitukseen](https://panel-assistant.io/go/report-issue) tai Discord-viestiin ja kerro, mitä olit tekemässä ja mitä paneelissa tapahtui. Raporttia ei tarvitse liittää. Lähettäminen on vapaaehtoista. Kehittäjä voi käyttää viitetunnusta, kun kerrot sen hänelle.

Panel Assistant 1.0.7:stä alkaen joissakin muita kuin asennus- tai päivitysvirheitä koskevissa korjausmerkinnöissä on myös valinta **Lähetä kehittäjälle** (<span lang="en">**Send to the developer**</span>). Jos korjausmerkinnässä ei ole lähetysvalintaa tai mikään korjausmerkintä ei kuvaa ongelmaa, avaa Panel Assistant Home Assistantissa kohdasta **Asetukset → Laitteet & palvelut**. Valitse paneelin kohdalta **Määrittele** ja sitten **Lähetä raportti tästä paneelista** (<span lang="en">**Send a report about this panel**</span>). Kun vahvistat lähetyksen, Panel Assistant liittää raporttiin paneelin diagnostiikkatiedot ja viimeisimmät lokirivit, jos se saa kerättyä ne.

Panel Assistant 1.0.7 tarjoaa saman mahdollisuuden myös paneelin omalla tilasivulla. Valitse Home Assistantin paneelin laitesivulta **Vieraile** (<span lang="en">**Visit**</span>). Valitse **Toiminnot** (<span lang="en">**Capabilities**</span>)-kortista **Lähetä kehittäjälle** (<span lang="en">**Send to the developer**</span>) ja sitten **Lähetä** (<span lang="en">**Send**</span>). Jos paneeli pystyy välittämään raportin Panel Assistantille, integraatio lähettää sen eikä paneeli tarvitse omaa internetyhteyttä. Muussa tapauksessa paneeli yrittää lähettää raportin suoraan ja tarvitsee internetyhteyden. Jos lähetys epäonnistuu, lataa diagnostiikkatiedot samalta kortilta ja liitä ne ongelmailmoitukseen.

Jos valitset Panel Assistant 1.1:ssä korjausilmoituksessa **Lähetä** ja sivu jää auki virheilmoituksen kanssa, voit valita samalla sivulla **Yritä uudelleen**, **Lähetä kehittäjälle** tai **Tukiraportti**.

Jos [USB-asennus](/fi/install/install-over-usb/) epäonnistui, avaa tukitiedot USB-asennusohjelmasta.

Lue kopioitu raportti ennen kuin liität sen mihinkään julkiseen paikkaan. Raportissa voi olla paneelin osoite, laitetunnisteita, julkaisutietoja ja poikkeuksen pinovedos. Poista kaikki, mitä et halua julkaista ongelmailmoituksessa. Säilytä mahdollisuuksien mukaan virheen syy ja sitä koskevat tiedot, sillä ne auttavat selvittämään, mitä tapahtui.

Jos et halua lähettää raporttia kehittäjälle, [avaa Home Assistant -integraation ongelmailmoitus](https://panel-assistant.io/go/report-issue) ja liitä kopioitu raportti sen tekstikenttään. Kerro, mitä teit, mitä odotit tapahtuvan ja mitä paneelissa tapahtui. Jos paneeli on tavoitettavissa, sen [ladattavat diagnostiikkatiedot](/fi/manage/troubleshooting/) voivat antaa lisätietoja.

<a id="how-to-read-the-fields"></a>

## Kenttien selitykset

- `events[N]` luettelee tallennetut tapahtumat järjestyksessä kohdasta `events[0]` alkaen. Myöhempi tapahtuma voi kuvata tilannetta, jossa uutta yritystä ei sallittu. Alkuperäinen virhe voi näkyä aiemmassa tapahtumassa.
- `kind` kertoo, kuvaako tapahtuma asennusta (`install`), päivitystä (`update`) vai tilannetta, jossa uutta yritystä ei sallittu (`retry_hold`). Jos `at` näkyy, se kertoo tallennetun ajankohdan.
- `panel` on paneelin näyttönimi tai osoite. `address` on verkko-osoite, johon Home Assistant otti yhteyttä. `entry_id` yksilöi Home Assistantin integraatiomerkinnän ja `job_id` asennusyrityksen.
- `reason` on tallennettu tulos tai virheilmoitus. Asennuksen yleinen tulos näkyy kentässä `receipt.result_code`. `receipt.failure_stage` kertoo, missä vaiheessa virhe tapahtui. Jos `receipt.result_subcode` näkyy, se tarkentaa vianmääritystä. Sen arvo voi muuttua versiosta toiseen.
- `target_version` ja `artifact.*` kuvaavat päivitykseen valittua julkaisua. `receipt.*` sisältää asennuksen tulostiedot, kuten kohteen ja asennusvaiheiden tiedot. `exception` on tekninen pinovedos. Sen viimeiset rivit osoittavat usein virheen välittömän syyn.

Asennustulos `authorization_failed` tarkoittaa, ettei Home Assistant saanut lupaa käyttää paneelia. `preflight_rejected` tarkoittaa, ettei paneeli läpäissyt asennusta edeltäviä tarkistuksia. `artifact_rejected` kertoo, ettei valittua sovellustiedostoa hyväksytty, ja `transport_failed` kertoo, että tiedonsiirto paneelin kanssa epäonnistui. `install_failed` viittaa asennusvaiheeseen ja `launch_failed` sovelluksen käynnistysvaiheeseen. `health_check_failed` tarkoittaa, ettei sovellus läpäissyt asennuksen jälkeistä tarkistusta. Tulos `ambiguous_mutation` tai `verification_required` tarkoittaa, ettei Home Assistant pystynyt varmistamaan paneelin tilaa. Tarkista paneeli ennen uutta yritystä. Päivityksen tai uuden yrityksen kohdalla kentässä `reason` voi koodin sijaan olla virhettä kuvaava viesti.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Tukiraportin lukeminen tekoälyavustajan avulla

Kopioi alla oleva kehote ja liitä tarkistamasi raportti sen perään. Avustaja voi selittää raportin havaintoja ja ehdottaa tarkistuksia. Paneelin nykyistä tilaa ei voi päätellä pelkästään raportista.

```text
Tarvitsen apua Home Assistantin Korjaukset-osion Panel Assistant -tukiraportin ymmärtämiseen. Panel Assistant on Home Assistant -integraatio, joka asentaa tai päivittää sovelluksen Android-seinäpaneeliin. Raportti on tekstilohko, jossa on pisteillä erotetut kenttien nimet ja tarkat arvot. Se alkaa kentillä panel_assistant.version ja panel_assistant.build. Niitä seuraavat home_assistant.version ja korjausmerkinnän tunniste kentässä repair.issue_id. Tallennetut asennus- ja päivitystapahtumat sekä tapahtumat, joissa uutta yritystä ei sallittu, näkyvät kohdissa events[N] kohdasta events[0] alkaen. Tiivistetyssä kopiossa events.count kertoo tapahtumien määrän. Uusin tapahtuma näytetään yksityiskohtaisesti. Aiemmista tapahtumista on yhteenveto, jossa voi näkyä tavoiteversio ja poikkeustulosteen viimeinen rivi, jos se eroaa uusimman tapahtuman vastaavasta rivistä. Yhteiset arvot saattavat näkyä vain kerran kohdassa events[*]. Jos tiivistetty kopio oli liian pitkä, uusimman tapahtuman lokia tai pinovedosta on ehkä lyhennetty.

Selitä selkeästi ja aikajärjestyksessä, mitä tapahtui. Kerro virheen syy, asennusvaihe, jos kenttä receipt.failure_stage on mukana, ja mitä raportin tietoja pidät vahvimpana näyttönä. Käsittele kenttää receipt.result_subcode vianmääritystä tarkentavana tietona, sillä se ei ole välttämättä pysyvä julkinen virhekoodi. Erota havainnot oletuksista. Ehdota turvallisia tarkistuksia, joita voin tehdä Home Assistantissa tai paneelissa. Jos on epäselvää, mitä paneeliin on asennettu, älä ehdota uudelleenasennusta, tietojen tyhjentämistä tai uutta yritystä ennen kuin paneelin tila on tarkistettu. Kerro, mitä tietoja puuttuu ja mitä GitHub-ongelmailmoitukseen kannattaa sisällyttää. Älä toista vastauksessa yksityisiä osoitteita tai tunnisteita.

Tukiraportti:
```
