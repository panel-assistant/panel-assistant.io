---
title: 'Kysy kehittäjältä'
description: 'Kysy kehittäjältä ongelmasta tai ideasta ja tutustu raportin sisältöön.'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

Versiosta 1.1.0-rc2 alkaen voit lähettää **Kysy kehittäjältä** -toiminnolla ongelmakuvauksen, idean tai kiitoksen suoraan Panel Assistantin kehittäjälle. Toiminto löytyy Panel Assistantin sivupalkista, korjauksista, paneelin **Määritä**-valikosta ja paneelin omalta sivulta.

<a id="ask-from-the-sidebar"></a>

## Kysy sivupalkista

1. Avaa Home Assistantin sivupalkista **Panel Assistant** ja valitse paneeli, jota kysymyksesi koskee. Jos asia koskee jotain muuta, pysy **Kaikki paneelit** -näkymässä.
2. Valitse **Kysy kehittäjältä**. Puhelimessa toiminto on **⋮**-valikossa.
3. Kirjoita viestisi, jätä **Automaattinen** valituksi ja valitse **Lähetä**.
4. Ota viitetunnus, esimerkiksi `PA-482913`, talteen. Jos haluat vastauksen, mainitse tunnus [GitHubissa](https://panel-assistant.io/go/report-issue) tai [Discordissa](https://panel-assistant.io/go/discord). Viestit lähetetään nimettöminä, joten kehittäjä löytää viestisi viitetunnuksen avulla.

Viestikenttä on vain sivupalkissa. Sen käyttö edellyttää Home Assistantin järjestelmänvalvojan oikeuksia. Muut näkevät sen sijaan linkin GitHubiin.

<a id="what-is-in-the-report"></a>

## Raportin sisältö

| Mistä lähetit kysymyksen | Mitä raportti sisältää                                                                                                       |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Paneeli, joka avautuu    | Paneelin diagnostiikkatiedot: laitteisto, ohjelmistoversiot, nykyinen tila ja viimeisimmät lokirivit, jos ne ovat saatavilla |
| Paneeli, joka ei avaudu  | Home Assistantin viimeisimmät tiedot paneelin yhteydestä                                                                     |
| **Kaikki paneelit**      | Panel Assistantin ja Home Assistantin versiot                                                                                |
| Korjaus                  | Kaikki kyseisen virheen tiedot, mukaan lukien jokainen tallennettu tapahtuma                                                 |

<a id="ask-about-a-failed-installation-or-update"></a>

## Kysy epäonnistuneesta asennuksesta tai päivityksestä

1. Avaa Home Assistantissa **Asetukset → Järjestelmä → Korjaukset** ja valitse epäonnistunut asennus tai päivitys.
2. Valitse **Kysy kehittäjältä**, jätä **Automaattinen** valituksi ja valitse **Lähetä**. Jos käytössäsi on versiota 1.1.0-rc2 vanhempi versio, valitse sen sijaan **Lähetä kehittäjälle**. Jos versio on vanhempi kuin 1.0.7, [kopioi raportti](#copy-the-report-instead).
3. Mainitse viitetunnus [uudessa vikailmoituksessa](https://panel-assistant.io/go/report-issue) tai [Discordissa](https://panel-assistant.io/go/discord). Kerro, mitä olit tekemässä ja mitä paneelissa tapahtui.

Jos [USB-asennus](/fi/install/install-over-usb/) epäonnistui, avaa sen sijaan asennusohjelman tukitiedot.

<a id="ask-from-configure-or-the-panels-page"></a>

## Kysy Määritä-painikkeen kautta tai paneelin sivulta

Avaa Home Assistantissa **Asetukset → Laitteet ja palvelut**, valitse Panel Assistant, valitse paneelin kohdalla **Määritä** ja sitten **Kysy kehittäjältä**. Jos käytössäsi on versiota 1.1.0-rc2 vanhempi versio, valitse sen sijaan **Lähetä raportti tästä paneelista**.

Paneelin omalla sivulla **Kysy kehittäjältä** on **Ominaisuudet**-kortissa. Jos käytössäsi on versiota 1.1.0-rc2 vanhempi versio, paina **Lähetä kehittäjälle** ja sitten **Lähetä**. Jos lähetys epäonnistuu, valitse **Manuaalinen**, niin voit kopioida paneelin diagnostiikkatiedot vikailmoitukseen.

<a id="copy-the-report-instead"></a>

## Kopioi raportti lähettämisen sijaan

1. Valitse **Kysy kehittäjältä**, sitten **Manuaalinen** ja lopuksi **Lähetä**. Jos käytössäsi on versiota 1.1.0-rc2 vanhempi versio, avaa sen sijaan korjausilmoitus ja valitse **Tukiraportti**.
2. Kopioi teksti. Panel Assistantin versiosta 1.0.7 alkaen napsauta tekstikenttää, valitse Valitse kaikki ja sitten Kopioi.
3. [Tee vikailmoitus](https://panel-assistant.io/go/report-issue) ja liitä siihen raportti. Kerro myös, mitä olit tekemässä ja mitä tapahtui.

<a id="how-to-read-the-fields"></a>

## Kenttien tulkinta

| Kenttä                                                                       | Merkitys                                                                                                                               |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Ohjelmistoversiot                                                                                                                      |
| `repair.issue_id`                                                            | Korjausilmoituksen tunnus                                                                                                              |
| `events[N]`                                                                  | Tallennetut tapahtumat aikajärjestyksessä. Myöhempi tapahtuma voi kuvata uusintayrityksen lykkäämistä eikä ensimmäistä epäonnistumista |
| `events[*]`                                                                  | Tapahtumille yhteiset arvot                                                                                                            |
| `events.count`                                                               | Tapahtumien määrä                                                                                                                      |
| `kind`                                                                       | `install`, `update` tai `retry_hold`                                                                                                   |
| `at`                                                                         | Tallennettu ajankohta, jos saatavilla                                                                                                  |
| `panel`                                                                      | Paneelin nimi tai osoite                                                                                                               |
| `address`                                                                    | Osoite, jota Home Assistant käytti yhteyden muodostamiseen paneeliin                                                                   |
| `entry_id`                                                                   | Integraatiomerkintä                                                                                                                    |
| `job_id`                                                                     | Asennusyritys                                                                                                                          |
| `reason`                                                                     | Tallennettu tulos tai virheilmoitus                                                                                                    |
| `target_version`, `artifact.*`                                               | Päivitykseen valittu julkaisu                                                                                                          |
| `receipt.*`                                                                  | Asennuskohteen ja asennusvaiheen tiedot                                                                                                |
| `receipt.result_code`                                                        | Tuloksen yleisluokka                                                                                                                   |
| `receipt.failure_stage`                                                      | Virheen ilmetessä käynnissä ollut vaihe                                                                                                |
| `receipt.result_subcode`                                                     | Tarkempi diagnoosi. Arvot voivat muuttua julkaisusta toiseen                                                                           |
| `exception`                                                                  | Virheen tekniset tiedot. Viimeisiltä riveiltä selviää usein, mikä epäonnistui                                                          |
| `note:`                                                                      | Kuinka paljon sisältöä poistettiin, jotta raportti mahtuisi yhteen GitHub-vikailmoitukseen                                             |

<a id="installation-results"></a>

### Asennustulokset

Etsi `receipt.result_code`-kentän arvo alta. Päivityksen tai uusintayrityksen yhteydessä viesti voi näkyä sen sijaan `reason`-kentässä.

| Tulos                                         | Merkitys                                               |
| --------------------------------------------- | ------------------------------------------------------ |
| `authorization_failed`                        | Home Assistant ei saanut lupaa käyttää paneelia        |
| `preflight_rejected`                          | Asennusta edeltävät tarkistukset epäonnistuivat        |
| `artifact_rejected`                           | Sovellustiedostoa ei hyväksytty                        |
| `transport_failed`                            | Tiedonsiirto paneelin kanssa epäonnistui               |
| `install_failed`                              | Asennusvaihe epäonnistui                               |
| `launch_failed`                               | Sovelluksen käynnistysvaihe epäonnistui                |
| `health_check_failed`                         | Asennuksen jälkeinen tarkistus epäonnistui             |
| `ambiguous_mutation`, `verification_required` | Home Assistant ei pystynyt vahvistamaan paneelin tilaa |

Jos tulos on `ambiguous_mutation` tai `verification_required`, [tarkista paneeli](/fi/manage/troubleshooting/#the-install-may-have-changed-the-panel) ennen uutta yritystä. Muiden tulosten osalta [Korjaukset](/fi/home-assistant/repairs/#installer-failure)-osiosta näet, mitä pitää korjata ja milloin voit yrittää uudelleen.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Pyydä tekoälyavustajaa auttamaan raportin tulkinnassa

Kopioi tämä kehote ja liitä sen perään tarkistamasi raportti. Raportista ei käy ilmi paneelin nykyinen tila.

```text
Tarvitsen apua Home Assistantin Korjaukset-osiosta saadun Panel Assistantin tukiraportin tulkinnassa. Panel Assistant on Home Assistant -integraatio, joka asentaa sovelluksen Android-seinäpaneeliin tai päivittää sen. Raportti on tekstilohko, joka sisältää kenttien tarkat, pisteillä erotellut nimet ja arvot. Asennusta, päivitystä tai uusintayrityksen lykkäämistä koskevat tallennetut tapahtumat näkyvät kohdissa events[N] alkaen kohdasta events[0]. Tiivistetyssä kopiossa vain uusin tapahtuma näytetään yksityiskohtaisesti, aiemmista tapahtumista esitetään yhteenveto ja yhteiset arvot voivat näkyä vain kerran kohdassa events[*]. Uusimman tapahtuman lokia tai pinonjäljitystä on saatettu lyhentää.

Selitä yleiskielellä ja aikajärjestyksessä, mitä tapahtui. Kerro epäonnistumisen syy ja ilmoita asennusvaihe, jos raportissa on kenttä receipt.failure_stage. Nosta esiin raportin vahvin näyttö päätelmiesi tueksi. Käsittele kentän receipt.result_subcode arvoa diagnostiikan lisätietona. Älä oleta, että kyseessä on varmasti julkinen virhekoodi. Erota havaitut tosiasiat arvauksista. Ehdota turvallisia tarkistuksia, joita voin tehdä Home Assistantissa tai paneelissa. Jos paneelin asennustila on epävarma, älä ehdota uudelleenasennusta, tietojen tyhjentämistä tai uutta yritystä ennen kuin asennustila on tarkistettu. Kerro, mitä tietoja puuttuu ja mitä GitHub-vikailmoitukseen kannattaa sisällyttää. Älä toista vastauksessasi yksityisiä osoitteita tai tunnisteita.

Tukiraportti:
```
