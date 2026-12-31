---
title: 'Amazon Fire HD 10 (11. sukupolvi)'
description: 'Amazon Fire HD 10 -tabletin (11. sukupolvi, 2021, KFTRWI / trona) käyttöönotto seinäpaneelina Fire OS 7.3.3.1:ssä ja tabletin laitteistotiedot.'
vendor: Amazon
model: 'Fire HD 10 (11. sukupolvi), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1", 1200 × 1920'
support: Ei testattu
root: 'Ei root-oikeuksia vakio-Fire OS:ssä (lukittu käynnistyslatain, SELinux pakottavassa tilassa). USB ADB riittää käyttöönottoon'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 Fire OS 7.3.3.1:ssä'
webview_can_reach: 'Lukittu pakettiin com.amazon.webview.chromium. Päivitykset tulevat vain Amazonin OTA-päivitysten tai Amazon Appstoren kautta (Home Assistant 2026.12:n moderni käyttöliittymä vaatii vähintään Chromium 132:n)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11. sukupolvi)'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Tee nämä vaiheet ennen tabletin kiinnittämistä seinälle. **Ei testattu:** emme ole kokeilleet tätä tablettia. Tiedot perustuvat Fire OS 7.3.3.1:n vakiolaiteohjelmistoon ja julkaistuihin teknisiin tietoihin.

Panel Assistant 1.1 tunnistaa mallin `KFTRWI` automaattisesti ja käyttää sen `amazon-fire-hd-10-trona`-profiilia. Profiili ei sovi Fire HD 10 Plus -malliin (`KFTRPWI`) eikä muihin Fire-sukupolviin.

<a id="set-up-the-tablet"></a>

## Ota tabletti käyttöön

<a id="1-install-panel-assistant-over-usb"></a>

### 1. Asenna Panel Assistant USB:n kautta

1. Avaa **Asetukset › Laiteasetukset › Tietoja Fire-tabletista** ja napauta kohtaa **Sarjanumero** seitsemän kertaa.
2. Avaa **Asetukset › Laiteasetukset › Kehittäjäasetukset** ja valitse **Ota ADB käyttöön** (USB-virheenkorjaus).
3. Liitä tabletti tietokoneeseen USB-C-datakaapelilla ja hyväksy virheenkorjauspyyntö.
4. Asenna Panel Assistant [USB-asennusohjelmalla](/fi/install/install-over-usb/).

Uudelleenkäynnistys poistaa verkkovirheenkorjauksen käytöstä. Jos sovelluksen päivitys sen jälkeen epäonnistuu, [muodosta USB-yhteys uudelleen](/fi/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

<a id="2-turn-off-smart-suspend"></a>

### 2. Poista Smart Suspend käytöstä

Poista Smart Suspend käytöstä kohdassa **Asetukset › Akku › Smart Suspend**. Toiminto katkaisee Wi-Fi-yhteyden öisin ja silloin, kun tablettia ei käytetä.

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. Vapauta Panel Assistant akun optimoinnista

Muuten Fire OS voi siirtää tabletin nopeasti syvään lepotilaan. Muuta asetusta Fire OS:n asetuksissa tai suorita seuraava komento USB:n kautta. [Asenna ensin `adb` tietokoneeseen](/fi/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. Poista lukitusnäyttö ja sen mainokset

1. Poista Special Offers -mainokset Amazon-tilisi tai laitteen asetusten kautta.
2. Valitse **Näytön lukitus** -asetukseksi **Ei mitään**. Fire OS estää muita sovelluksia näkymästä lukitusnäytön päällä.

Jos et voi poistaa mainoksia, aseta kirkkaus pienimpään arvoon (`3` enimmäisarvosta `255`) ja pidä näyttö päällä. [Sisäänrakennettu renderöintimoottori](/fi/manage/built-in-renderer/#setting-it-up) pitää näytön päällä, kun **Estä himmennys käyttämättömänä** on käytössä ja **Automaattinen lepotila** on pois käytöstä. Nämä ovat oletusasetukset.

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. Poista Show Mode, Alexa ja näytönsäästäjä käytöstä

Poista **Alexa Hands-Free**, **Show Mode** ja **Näytönsäästäjä / Dreams** käytöstä Fire OS:n asetuksissa. Show Mode ja näytönsäästäjä voivat peittää hallintapaneelin, kun virta kytketään tai katkaistaan.

<a id="6-limit-charging-to-80"></a>

### 6. Rajoita lataus 80 prosenttiin

Akun pitäminen jatkuvasti 100 %:n varauksessa nopeuttaa sen turpoamista. Panel Assistant ei voi rajoittaa latausta vakio-Fire OS:ssä.

1. Kytke laturi Home Assistantin ohjaamaan älypistorasiaan.
2. Käytä Panel Assistant 1.1:n **Akun taso** -entiteettiä niin, että pistorasia katkaisee virran **80 %**:n varaustasolla ja kytkee sen takaisin **20 %**:n varaustasolla.
3. Jos tabletti on suljetussa kehyksessä, seuraa **Akun lämpötila** -entiteettiä.

<a id="7-check-the-mount"></a>

### 7. Tarkista kiinnitys

- Suojakannen anturin lähellä oleva magneetti sammuttaa näytön. Käytä magneetitonta kehystä tai testaa magneettien sijainti näytön ollessa päällä.
- Pidä USB-C-portti kuivana ja varmista, että ilma kiertää sen ympärillä. Portin kosteus voi keskeyttää latauksen.

<a id="return-to-the-dashboard-automatically"></a>

## Palaa hallintapaneeliin automaattisesti

Käytä [sisäänrakennettua renderöintimoottoria](/fi/manage/built-in-renderer/#setting-it-up), joka näyttää Home Assistant -hallintapaneelisi. Sen ohjesivulla kerrotaan, miten kirjaudut sisään, valitset hallintapaneelin ja avaat **Määritä**-sivun.

Ota **Määritä**-sivulla **Sovelluksen valvonta** käyttöön **Toiminta**-osion lisäasetuksissa. Se palauttaa hallintapaneelin näkyviin noin viiden minuutin kuluttua siitä, kun toinen sovellus on jäänyt auki.

**Lukitse Android hallintapaneeliin** vaatii root-oikeudet, joita vakio-Fire OS ei anna. Siksi toiminto ei toimi tällä tabletilla.

<a id="webview-and-https"></a>

## WebView ja HTTPS

Älä koskaan asenna paketteja `com.android.webview` tai `com.google.android.webview` sovelluskaupan ulkopuolelta. Android ohittaa ne ja Panel Assistant hylkää ne. Päivitykset tulevat vain Fire OS:n tai Amazon Appstoren kautta.

Fire OS 7.3.3.1 sisältää Chromium 120:n, joka näyttää tällä hetkellä Home Assistantin kojelaudat. Se jää alle Home Assistant 2026.12:n [Chromium 132 -vähimmäisvaatimuksen](/fi/hardware/guides/home-assistant-frontend-floor/), joten Home Assistant tarjoaa vanhemman ja hitaamman koontiversion.

Versiosta 1.1.0-rc2 alkaen Panel Assistant asentaa sen sijaan [oman selainmoottorinsa](/fi/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated), jos tilaa on riittävästi. Jos tabletissa on vielä sovelluksen versio 1.0, se saa selainmoottorin yhtä päivitystä myöhemmin.

Jos käytät HTTPS-yhteyttä ja Let's Encrypt -varmennetta, varmenneketjun on päätyttävä **ISRG Root X1** -juurivarmenteeseen. Fire OS 7.3.3.1 ei sisällä **ISRG Root X2** -juurivarmennetta.

<a id="disable-amazon-apps-optional"></a>

## Poista Amazonin sovelluksia käytöstä (valinnainen)

Nämä komennot toimivat USB:n kautta Fire OS 7.3.2.2:ssa ja uudemmissa versioissa. Voit kumota yksittäisen komennon suorittamalla komennon `adb shell pm enable <package>`.

Alla oleva koodilohko ei toimi Windows PowerShellissä. Suorita sen sijaan komento `.\adb.exe shell pm disable-user --user 0 <package>` kerran kullekin paketin nimelle.

```sh
# Disable the Show Mode, Alexa, demo and telemetry apps over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```

Jätä käyttöön seuraavat paketit:

- **Tabletin tarvitsemat paketit:** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **Appstoren kautta tuleviin WebView-päivityksiin tarvittava paketti:** `com.amazon.venezia`
- **Fire OS:n suojaamat paketit:** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Näiden poistaminen käytöstä epäonnistuu.

<a id="hardware"></a>

## Laitteisto

|               |                                                                                                                                                                                               |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Malli         | `KFTRWI`, koodinimi `trona`                                                                                                                                                                   |
| Suoritin      | MediaTek **MT8183**, 8 ydintä (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` ja `armeabi-v7a`                                                                                                    |
| Muisti        | **3 GB** RAM-muistia, **32 GB** eMMC-tallennustilaa (24 GiB sovelluksille ja tiedoille), microSD-korttipaikka                                                                                 |
| Näyttö        | 10,1" IPS LCD, **1200×1920** pystyasennossa, 240 dpi, 60 Hz. Asennus pysty- tai vaakasuoraan                                                                                                  |
| Kirkkaus      | Androidin asetus, `3`–`255`, oletus `77`                                                                                                                                                      |
| Android       | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                                                                          |
| Anturit       | Ympäristön valoisuusanturi, kiihtyvyysanturi, magneettisen suojakannen Hall-kytkin. **Ei läheisyysanturia, gyroskooppia tai kompassia**. Herätä tabletti koskettamalla tai Home Assistantista |
| Kamerat       | 2 MP:n etukamera (valinnainen videovirta, oletuksena pois käytöstä, ei liikkeentunnistusta). 5 MP:n takakamera peittyy uppoasennuksessa                                                       |
| Ääni          | Kaksi mikrofonia, kaiuttimet, 3,5 mm:n ääniliitäntä, USB-C- ja Bluetooth-ääni. 25 äänenvoimakkuusporrasta                                                                                     |
| Akku          | 6300 mAh:n litiumioniakku                                                                                                                                                                     |
| Verkko        | Kaksikaistainen Wi-Fi, Bluetooth / BLE. Langallinen Ethernet-yhteys on mahdollinen USB-C-liitännän Ethernet- ja virtajakajalla                                                                |
| Painikkeet    | Virta, äänenvoimakkuus ylös, äänenvoimakkuus alas. Ei värinämoottoria                                                                                                                         |
| Root-oikeudet | Ei root-oikeuksia vakio-Fire OS:ssä (lukittu käynnistyslatain, SELinux pakottavassa tilassa)                                                                                                  |
