---
title: Lisää paneeli
description: Paneelin lisääminen Home Assistantista verkon tai USB-kaapelin kautta.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Oletko vaihtamassa rikkoutunutta paneelia? Lue ensin [Vaihda rikkoutunut paneeli](/fi/manage/replace-a-panel/).

[Valmistele paneeli](/fi/install/prepare-a-panel/) ensin. Jos Sonoff NSPanel Pro on uusi, avaa myös paneelin sisäinen eWeLink-sovellus vähintään kerran.

Jos paneeli on vielä paketissa tai valmistajan ohjelmisto hankaloittaa verkkoyhteyttä, [asenna USB:n kautta](/fi/install/install-over-usb/).

<a id="over-the-network"></a>

## Verkon kautta

1. Avaa Home Assistantissa **Asetukset**, **Laitteet ja palvelut** ja lisää **Panel Assistant**.
2. Anna paneelin osoite. Löydät sen reitittimen yhdistettyjen laitteiden luettelosta.
3. Jos paneeli pyytää lupaa virheenkorjaukseen, valitse **Salli aina tästä tietokoneesta** ja napauta **Salli**.
4. Vahvista asennus Home Assistantissa.
5. Viimeistele ohjattu käyttöönotto paneelin näytöllä tai skannaa sen QR-koodi ja viimeistele käyttöönotto puhelimella. Anna paneelille nimi ja valitse sen kojelauta.

Home Assistant lisää sitten paneelin laitteeksi.

Jos Panel Assistant ilmoittaa, että paneelissa on yhä käytössä vanha sovellus, [vaihda se ensin](/fi/home-assistant/repairs/#old-app-needs-090). Jos asennus keskeytyy, katso [Vianmääritys](/fi/manage/troubleshooting/#a-network-install-stopped-partway).

Seuraavaksi [yhdistä paneeli](/fi/home-assistant/connect-a-panel/), jotta voit käyttää sen laitteistoa Home Assistantissa.

<a id="what-setup-changes"></a>

## Mitä käyttöönotto muuttaa

<a id="on-the-panel"></a>

### Paneelissa

Panel Assistant tekee muutoksia vain asennuksen tai päivityksen aikana tai kun vahvistat niiden viimeistelyyn tarvittavan korjauksen. Versiosta 1.1 lähtien päivitykset voivat olla [automaattisia](/fi/manage/updates-and-recovery/#automatic-updates).

Jos palautat asetuksen entiselleen, se pysyy valitsemassasi tilassa seuraavaan päivitykseen asti. Poikkeukset ovat esteettömyyspalvelu ja rootattujen paneelien verkkovirheenkorjaus, jotka kuvataan alla.

- **Aloitusnäyttö.** Jokainen asennus tai päivitys asettaa sovelluksen paneelin aloitusnäytöksi, ellet ole valinnut toista kojelautasovellusta.
- **Käyttöoikeudet.** Jos olet poistanut käyttöoikeuden, se pysyy pois käytöstä. Sovellus saa seuraavat oikeudet:
  - kameran ja mikrofonin käyttö, jos ne ovat paneelissa. [Kameran suoratoisto](/fi/reference/security/#what-the-panel-opens) on oletuksena pois käytöstä
  - ilmoitusten näyttäminen Android 13:ssa ja uudemmissa
  - järjestelmäasetusten muuttaminen, sovelluksen näyttäminen muiden sovellusten päällä, omien päivitysten asentaminen ja suojattujen asetusten muuttaminen
- **Puheavustaja.** Monissa mikrofonilla varustetuissa paneeleissa puheavustaja on aluksi käytössä ja kuuntelee herätesanaa. Voit poistaa sen käytöstä paneelin **Määritä**-sivun **Puhe**-kortin kohdasta [**Puheavustaja**](/fi/manage/voice-assistant/#turn-it-on).
- **Verkkovirheenkorjaus.** Panel Assistant päivittää sovelluksen ADB:n kautta portissa 5555. Uusi USB-asennus yrittää ottaa verkkovirheenkorjauksen käyttöön. Joissakin paneeleissa se ei pysy käytössä uudelleenkäynnistyksen jälkeen.
  - Paneelisovelluksen versiosta 1.0.5 lähtien verkkovirheenkorjaus säilyy rootatussa paneelissa laiteohjelmiston määrittämässä tilassa.
  - Tuetuissa rootatuissa paneeleissa voit ottaa paneelin omissa asetuksissa käyttöön asetuksen **Pidä ADB poissa käytöstä**. Se sulkee portin siksi aikaa, kun paneeli on yhteydessä Home Assistantiin. Panel Assistant käyttää silloin sovelluksen omaa yhteyttä.
- **Laitteen järjestelmänvalvoja.** Jos Androidin näytön lukitus voi sammuttaa näytön, sovellus voi saada luvan lukita sen.
- **Esteettömyyspalvelu.** Sovellus ottaa palvelun käyttöön jokaisella käynnistyskerralla ja yleensä muutamassa sekunnissa, jos poistat sen käytöstä. Sovellus käyttää sitä seuraaviin tarkoituksiin:
  - fyysisten painikkeiden painallusten välittämiseen Home Assistantiin
  - Takaisin- ja Viimeaikaiset sovellukset -toimintojen näyttämiseen paneeleissa, joissa ei ole navigointipainikkeita
  - kuvakaappausten ottamiseen (Android 11:ssä ja uudemmissa) ja napautusten tekemiseen paneelisivulta käsin paneeleissa, joissa ei ole root-oikeuksia
  - itsensä valitsemiseen, kun Android kysyy, mikä sovellus toimii aloitusnäyttönä
  - Asenna-painikkeen painamiseen, kun Android pyytää vahvistamaan sovelluksen oman päivityksen
  - Metan muiden sovellusten päällä näyttämistä koskevan lupapyynnön sulkemiseen käynnistyksessä ja laitteen nimen asettamiseen Meta Portalissa
- **Selainmoottori.** Tuetuissa paneeleissa voidaan tarvittaessa päivittää Androidin WebView, joka piirtää kojelaudan. Jos päivitys epäonnistuu, voit [silti viimeistellä käyttöönoton](/fi/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Näytön ja tekstin koko.** Koko määritetään kerran malleissa, joissa sitä tarvitaan.
- **Näytön aikakatkaisu.** Aikakatkaisu asetetaan pisimmäksi mahdolliseksi ensimmäisellä käynnistyskerralla. Voit estää tämän poistamalla **Estä näytön himmeneminen käyttämättömänä** -asetuksen käytöstä sovelluksen asetuksissa.
- **Käynnistysääni.** Rootatussa paneelissa sovellus mykistää soitto- ja ilmoitusäänet ensimmäisellä käynnistyskerralla. Voit estää tämän poistamalla käytöstä asetuksen **Mykistä käynnistysääni**.
- **Meta Portal.**
  - Metan näytönsäästäjä poistetaan käytöstä.
  - Metan ohjauskeskus lakkaa piirtämästä ylöspäin pyyhkäistävää palkkia muiden sovellusten päälle.
  - Panel Assistant yrittää poistaa Androidin pakettien tarkistuksen käytöstä, jotta sovellus voi päivittää itsensä. Jos tämä onnistuu, Portal ei enää tarkista ennen uusien sovellusten asentamista, onko Meta allekirjoittanut ne.
- **Shelly Wall Display.** Shellyn käynnistin lakkaa piirtämästä kulmaan tulevaa peittokuvaa muiden sovellusten päälle.

Home Assistant tekee myös seuraavat toimet itsenäisesti:

- Kun rootattu paneeli käynnistyy uudelleen, Home Assistant käynnistää sovelluksen root-apuohjelman uudelleen, jos se on pysähtynyt.
- Jos Shellyn laiteohjelmisto pysäyttää sovelluksen Wall Display X2i:ssä, Home Assistant avaa sen uudelleen painamalla Koti-painiketta verkkovirheenkorjauksen kautta.

Ennen kuin perut käyttöönoton, lue [Ennen kuin poistat ha-paneld:n](/fi/manage/removal-risks/). Poisto hävittää sovelluksen ja sen asetukset. Joissakin paneeleissa Androidin asetuksiin ei enää pääse poiston jälkeen.

Avaa sitten Home Assistantissa paneelin **Määritä**-valikko ja valitse **Poista tältä paneelilta**. Toiminto yrittää palauttaa aloitusnäytön, näytön ja tekstin koon sekä valmistajan asetukset, joita se muutti.

Verkkovirheenkorjaus ei kytkeydy pois käytöstä poiston yhteydessä. Versiosta 1.1.0-rc2 lähtien poisto kumoaa myös selainmoottorin päivityksen, jos se asennettiin paneelisovelluksen versiolla 1.1.0-rc2 tai uudemmalla. Muut päivitykset säilyvät.

<a id="on-your-network-and-online"></a>

### Lähiverkossa ja internetissä

- **Itsestään ilmoittavat laitteet.** Jokaista verkkovirheenkorjauksesta ilmoittavaa Android-laitetta ehdotetaan paneeliksi. Sama koskee jokaista itsestään ilmoittavaa Shelly Wall Display -laitetta.
- **Muiden sovellusten tuntemat paneelit.** Kun avaat Lisää paneeli -toiminnon, Panel Assistant etsii Fully Kioskin, Shellyn, ESPHomen tai Companion-sovelluksen tuntemia paneeleita. Se tarkistaa lyhyesti niiden verkkovirheenkorjaus- ja sovellusportit.
- **Taustatarkistus.** Versiosta 1.1 lähtien sama tarkistus tehdään myös aikaisintaan 15 minuutin kuluttua Home Assistantin käynnistymisestä, ellei Home Assistant ole edelleen kuormittunut. Löydetyt paneelit näkyvät kohdassa Löydetyt.
  - Jos haluat poistaa tarkistuksen käytöstä, avaa sivupalkista **Kaikki paneelit** ja sitten **Asetukset**. Poista kohdassa _Muiden sovellusten tuntemat paneelit_ käytöstä asetus _Etsi paneeleita Home Assistantin käynnistyttyä_.
- **Internetissä.**
  - USB-asennusohjelman sivu ladataan osoitteesta install.panel-assistant.io.
  - Home Assistant tarkistaa kuuden tunnin välein uudet sovellusjulkaisut osoitteesta panel-assistant.io tai GitHubista, jos tarkistus epäonnistuu.
  - WebView-päivitykset ladataan osoitteesta panel-assistant.io.
