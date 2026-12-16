---
title: Laiteohjelmiston varmuuskopiointi ja palautus
description: Varmuuskopioi rootatun Rockchip-seinäpaneelin kaikki osiot verkon kautta ja palauta osio Loader-tilassa rkdeveloptoolilla.
sidebar:
  label: Laiteohjelmiston varmuuskopiointi ja palautus
  order: 3
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

Tuya TPA10- ja Electron WF1589T -paneeleissa ei ole Androidin palautukseen tavallisesti käytettävää äänenvoimakkuus- ja virtapainikkeiden yhdistelmää. Tavallinen ohje pitää äänenvoimakkuuden vähennys- ja virtapainikkeita painettuina ei siis päde. Nämä paneelit käyttävät Rockchipin Loader-protokollaa. Jos paneelin näyttö on musta, sovellus on jumissa tai paneeli jää käynnistyssilmukkaan, kokeile ensin oppaan [Jumittuneen paneelin palauttaminen](/fi/hardware/guides/rescue-a-stuck-panel/) ohjeita ennen osioiden käsittelyä.

Osioiden varmuuskopiointi vain lukee osioita, mutta kuvat voivat olla suuria. Varmuuskopiointi tehdään verkon kautta vaihtamatta paneelin tilaa. Se vaatii root-oikeudet ja tallentaa kunkin levykuvan tilapäisesti paneelin jaettuun tallennustilaan (katso [Varmuuskopioi nyt](#back-up-now)). Varmista ennen aloittamista, että paneelissa on vapaata tilaa vähintään suurimman osion verran. Palautus on työläämpi, vaatii USB-kaapelin ja kannettavan tietokoneen ja on kokeellinen, kunnes koko palautus on onnistunut varalaitteella.

Tavallisessa Loader-tilassa käytetään avointa, useilla alustoilla toimivaa `rkdeveloptool`-ohjelmaa. Valmistajan vanhat graafiset työkalut (`RKDevTool` ja `AndroidTool`) toimivat vain Windowsissa. `rkdeveloptool` toimii Linuxissa, macOS:ssä ja Windowsissa WSL2:n kautta. Sonoff NSPanel Pro käyttää omia mallikohtaisia työkalujaan. Katso [Paneelikohtaiset tiedot](#per-panel-notes).

:::note
Alla olevat komennot koskevat vain [paneelikohtaisissa tiedoissa](#per-panel-notes) kuvattuja rootattujen TPA10- ja WF1589T-paneelien osiorakenteita. Älä käytä niitä roottaamattomassa ZHICAI SMT1019- tai ZX-SMT156-paneelissa, Shelly Wall Displayssa tai paneelissa, joka käyttää Generic-profiilia ja jonka laitteistoa ei ole selvitetty. Palautusta ei ole testattu käynnistymättömäksi tehdyllä laitteella. Maskrom-palautusta ei ole dokumentoitu, koska toimivaksi varmennettua mallikohtaista lataustiedostoa ei ole.
:::

<a id="back-up-now"></a>

## Varmuuskopioi nyt

Lue kaikki osiot verkon kautta suoraan käynnissä olevasta paneelista. Nämä komennot eivät kirjoita osioihin eivätkä muuta käynnistystilaa. Varmista ennen aloittamista root-oikeudet dokumentoidulla `su 0` -komennolla ja tarkista, että voit yhdistää paneelin osoitteeseen [adb:llä](https://developer.android.com/tools/adb) TCP-portissa 5555. Laiteohjelmisto tai paneelin <strong lang="en">Keep ADB off</strong> -asetus (julkaistu versio 1.0.8, kehitysversiossa 1.1 **Pidä ADB poissa käytöstä**) voi pitää verkko-ADB:n poissa käytöstä. Kun edellytykset täyttyvät, varmuuskopiointi ei vaadi USB:tä.

```bash
IP=192.168.1.50         # replace with your panel's IP address
DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
mkdir "$DIR" && cd "$DIR" || exit 1
adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
  || { echo "could not list partitions; stop"; exit 1; }
tr -d '\r' < partitions.txt > inventory.txt
[ -s inventory.txt ] || { echo "the partition list is empty; stop"; exit 1; }
while read -r name dev extra; do
  case "$name" in ''|*[!A-Za-z0-9_.-]*) echo "bad partition name '$name'; stop"; exit 1 ;; esac
  case "$dev" in /dev/block/by-name/*|'') echo "$name did not resolve to a block device; stop"; exit 1 ;; esac
  case "$dev" in /dev/block/*) ;; *) echo "$name resolved to '$dev'; stop"; exit 1 ;; esac
  [ -z "$extra" ] || { echo "unexpected line for $name; stop"; exit 1; }
done < inventory.txt || exit 1
while read -r name dev; do
  echo "backing up $name ($dev)"
  size=$(adb -s "$IP:5555" shell "su 0 blockdev --getsize64 $dev" </dev/null) \
    || { echo "could not read the size of $name; stop"; exit 1; }
  size=$(printf '%s' "$size" | tr -d '\r\n')
  case "$size" in ''|*[!0-9]*) echo "could not read the size of $name; stop"; exit 1 ;; esac
  adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/$name.img && dd if=$dev of=/sdcard/$name.img bs=1M 2>/dev/null'" </dev/null \
    || { echo "reading $name failed; stop"; exit 1; }
  adb -s "$IP:5555" pull "/sdcard/$name.img" "./$name.img.part" </dev/null \
    || { rm -f "./$name.img.part"; echo "copying $name failed; the panel copy is kept; stop"; exit 1; }
  [ "$(wc -c < "./$name.img.part" | tr -d ' ')" = "$size" ] \
    || { rm -f "./$name.img.part"; echo "$name was not $size bytes; the panel copy is kept; stop"; exit 1; }
  mv "./$name.img.part" "./$name.img" || exit 1
  adb -s "$IP:5555" shell "rm /sdcard/$name.img" </dev/null \
    || echo "note: could not delete /sdcard/$name.img on the panel; $name.img here is complete"
done < inventory.txt || exit 1
echo "all $(wc -l < inventory.txt | tr -d ' ') partitions backed up and size-checked in $DIR"
```

Säilytä kansio turvallisessa paikassa. Tallenna sitten eMMC-muistin ensimmäiset 8 MiB, jotta saat lisätietoa käynnistysalueen rakenteesta. Tämä flash-muistin alun raakakuva **ei ole** Rockchip MiniLoader -tiedosto, eikä sitä saa antaa komennolle `rkdeveloptool db`:

```bash
DISK=/dev/block/mmcblk2   # mmcblk2 on TPA10; mmcblk1 on WF1589T
adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/idb_head.img && dd if=$DISK of=/sdcard/idb_head.img bs=1M count=8 2>/dev/null'" \
  && adb -s "$IP:5555" pull /sdcard/idb_head.img ./idb_head.img.part \
  && [ "$(wc -c < ./idb_head.img.part | tr -d ' ')" = 8388608 ] \
  && mv ./idb_head.img.part ./idb_head.img \
  || { rm -f ./idb_head.img.part; echo "eMMC head capture failed; the panel copy, if any, is kept"; false; } \
  && { adb -s "$IP:5555" shell "rm /sdcard/idb_head.img" \
       || echo "note: could not delete /sdcard/idb_head.img on the panel; idb_head.img here is complete"; }
```

:::note
**Mitä varmuuskopio sisältää.** Kaikki nimetyt osiot, joiden koko on tarkistettu komennon `blockdev --getsize64` ilmoittamaa kokoa vasten: käynnistyslataajan (`uboot`, `trust`, `security`), järjestelmän (`boot`, `recovery`, `super` ja muut) sekä omat tietosi (`userdata`, joka voi olla hyvin suuri). Jokainen ajokerta kirjoittaa uuteen päivättyyn kansioon ja jättää aiemmat varmuuskopiot ennalleen. Skripti hylkää puutteellisen osioluettelon ja luettelon, jossa osiolle ei löydy lohkolaitetta. Se pysähtyy ensimmäiseen osioon, jota ei voi lukea, kopioida tai tarkistaa koon perusteella. Kuva saa lopullisen nimensä vasta, kun koko täsmää. Epäonnistuneen osion kuva jää paneeliin. Poista se hakemistosta `/sdcard`, kun olet selvittänyt virheen. Varmuuskopio on valmis vasta, kun skripti tulostaa viimeisen rivinsä. Komennot vaativat TPA10- tai WF1589T-paneelissa varmennetun `su 0` -reitin. Pelkkä järjestelmäpiiriperhe ei takaa root-oikeuksia. NSPanel Pro käyttää [mallikohtaisia työkaluja](#per-panel-notes).
:::

<a id="stop-unwanted-updates"></a>

## Estä ei-toivotut päivitykset

Arvioi valmistajan päivityksen lykkäämistä [laiteohjelmiston tietoturvaa ja toimintoja koskevan ohjeen](/fi/hardware/firmware/#firmware-updates-and-capabilities) (englanniksi) avulla. Pelkkä varmuuskopio ei takaa, että voit palata vanhempaan versioon tai saada paneelin uudelleen käyttöön. Jos haluat keskeyttää **WF1589T**-paneelin automaattiset päivitykset, seuraava komento poistaa sen päivityssovelluksen käytöstä. `pm enable` ottaa sen takaisin käyttöön:

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
Päivityssovellus riippuu paneelista. **WF1589T** käyttää pakettia `com.elclcd.otaupdater`. **TPA10**:ssä ei ole erillistä päivityssovellusta, joten seuraa Tuyan jakelemia päivityksiä. Katso [Paneelikohtaiset tiedot](#per-panel-notes).
:::

<a id="if-you-ever-need-to-restore"></a>

## Jos paneeli täytyy palauttaa

Palautus kirjoittaa paneeliin. Se vaatii **USB-kaapelin tietokoneeseen** ja `rkdeveloptool`-ohjelman. Vie kannettava tietokone paneelin luo. Paneeli on ehkä irrotettava seinästä, jotta pääset USB-porttiin. Ohjelma asennetaan kerran. Katso [rkdeveloptoolin asennus](#setting-up-rkdeveloptool). Tarkista paneelin malli ja varmuuskopio sekä se, käynnistyykö Android edelleen ja toimiiko verkko-ADB-yhteys.

1. **Mikä paneeli?** Käytä NSPanel Pro 86P- tai 120P-paneelissa [mallikohtaisia työkaluja](#per-panel-notes). `rkdeveloptool` ei sovellu niihin. Jatka, jos paneeli on TPA10 tai WF1589T.
2. **Onko varmuuskopio varmennettu?** Kunkin tiedoston koon on vastattava komennon `blockdev --getsize64` ilmoittamaa kokoa. Jos näin ei ole, pysähdy ja ota ensin varmuuskopio yllä olevien vain luku -ohjeiden mukaan.
3. **Käynnistyykö Android edelleen?** Jos Android käynnistyy ja verkko-ADB-yhteys toimii, käytä alla kuvattua tuettua Loader-reittiä. Suorita `adb reboot loader`, varmista `Loader` komennolla `rkdeveloptool ld`, palauta osio nimensä perusteella komennolla `wlx` ja käynnistä sitten uudelleen komennolla `rd`.
4. **Jos Android ei käynnisty, pysähdy.** TPA10- tai WF1589T-paneelin siirtymistä Maskrom-tilaan laitteiston kautta ei ole varmennettu, joten siinä ei neuvota tässä ohjeessa. Jos laite on jo Maskrom-tilassa, `rkdeveloptool ld` näyttää sen. Kirjoittaminen Maskrom-tilasta vaatii varmennetun MiniLoader-tiedoston, joka vastaa mallia ja muistia. Tässä oppaassa kuvatuille paneeleille ei ole sellaista. Maskrom-tilassa voi vain tarkistaa tilan komennolla `ld`. Älä suorita komentoja `db`, `wl`, `wlx`, `gpt`, `ul` tai `ef`. Ohje ei käsittele kirjoittamista Maskrom-tilasta edes silloin, kun lataustiedosto on testattu varalaitteella.

**Android käynnistyy ja verkko-ADB toimii.** Siirry Loader-tilaan tämän yhteyden kautta ja kirjoita osio takaisin USB:n kautta.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Pysähdy, ellei `ld` näytä täsmälleen yhtä laitetta, joka vastaa tätä paneelia ja jonka tila on `Loader`. Varmista myös osion nimi ja tarkista, että levykuva on juuri tämän paneelin kyseisen osion varmennettu varmuuskopio. Kirjoita osio vasta näiden tarkistusten jälkeen ja käynnistä paneeli uudelleen vain, jos kirjoitus onnistuu:

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**Paneeli ei käynnisty.** Pysähdy tähän. TPA10- tai WF1589T-paneelin siirtämistä Maskrom-tilaan ei ole varmennettu. Jos paneeli on jo Maskrom-tilassa, `rkdeveloptool ld` näyttää sen. Kirjoittamiseen tarvitaan ensin mallille ja muistille sopiva MiniLoader. Näille paneeleille ei ole vielä hankittu tällaista tiedostoa eikä testattu palautusta sillä:

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
Varmuuskopioinnissa tallennettua raakakuvaa `idb_head.img` ei voi käyttää Rockchip MiniLoaderin tilalla. Älä nimeä sitä uudelleen tiedostoksi `loader.bin` äläkä anna sitä komennolle `rkdeveloptool db`. Ohje kattaa vain edellä kuvatun palautuksen ohjelmallisesti avatussa Loader-tilassa, kunnes lataustiedosto on purettu tai hankittu, sen aitous on tarkistettu ja sen toiminta on varmennettu varalaitteella.
:::

<a id="reference"></a>

## Viitetiedot

Alla on tausta- ja viitetietoja. Niitä ei tarvita varmuuskopiointiin.

<a id="setting-up-rkdeveloptool"></a>

### rkdeveloptoolin asennus

Tarvitaan vain [palautukseen](#if-you-ever-need-to-restore). `rkdeveloptool` on avoin korvaaja vanhoille, vain Windowsissa toimiville Rockchipin työkaluille. Se käyttää [libusb-kirjastoa](https://libusb.info) USB-yhteyteen paneelin kanssa, joten voit käyttää nykyistä kannettavaasi:

| Tietokoneen käyttöjärjestelmä | Toimiiko?                                                             | Miten                                                                                                                                                                                                                     |
| ----------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS                         | Kyllä                                                                 | Suorita `brew install automake autoconf libusb` ja käännä ohjelma alla olevilla komennoilla.                                                                                                                              |
| Windows                       | Kyllä, [WSL2:n](https://learn.microsoft.com/windows/wsl/about) kautta | Asenna [`usbipd-win`](https://github.com/dorssel/usbipd-win). Anna Linuxille pääsy USB-laitteeseen komennoilla `usbipd bind` ja `usbipd attach --wsl`. Käännä sitten ohjelma WSL2-ympäristössä alla olevilla komennoilla. |
| Linux                         | Kyllä, suoraan                                                        | Käännä ohjelma alla olevilla komennoilla. Udev-sääntö `99-rk-rockusb.rules` antaa USB-käyttöoikeudet.                                                                                                                     |
| Windows ilman WSL:ää          | Vain vanhat työkalut                                                  | Vaatii vanhan graafisen `RKDevTool.exe`-ohjelman ja erityisajurin. Käytä mieluummin WSL2:ta.                                                                                                                              |

Ohjelma käännetään kaikilla alustoilla samoilla komennoilla:

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<a id="docker-on-a-linux-host"></a>

#### Docker Linux-isäntäkoneella

Linuxissa voit kääntämisen sijaan ajaa työkalun kontissa:

```dockerfile
# Dockerfile
FROM debian:stable-slim
RUN apt-get update && apt-get install -y --no-install-recommends \
      build-essential autoconf automake pkg-config libusb-1.0-0-dev git ca-certificates \
 && git clone https://github.com/rockchip-linux/rkdeveloptool /src \
 && cd /src && autoreconf -i && ./configure && make && cp rkdeveloptool /usr/local/bin/ \
 && apt-get purge -y build-essential git && apt-get autoremove -y && rm -rf /var/lib/apt/lists/* /src
ENTRYPOINT ["rkdeveloptool"]
```

```bash
docker build -t rkdeveloptool .
docker run --rm -it --privileged -v /dev/bus/usb:/dev/bus/usb rkdeveloptool ld
```

macOS:n ja Windowsin Docker Desktop toimii virtuaalikoneessa, josta se ei pääse USB-laitteeseen. Konttia voi käyttää vain Linux-isäntäkoneessa.

:::note
Kun verkko-ADB toimii TCP-portissa 5555, voit varmuuskopioida rootatun paneelin ja siirtyä Loader-tilaan ilman USB:tä. `rkdeveloptool`-vaiheet vaativat USB-yhteyden ja kannettavan tietokoneen paneelin luona.
:::

<a id="rkdeveloptool-commands"></a>

### rkdeveloptoolin komennot

Alla olevat tiedot ovat työkalun omasta ohjeesta. Tarkista oman koontiversiosi komennolla `rkdeveloptool -h`:

| Komento                            | Tarkoitus                                                                                                          |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `ld`                               | Luettelee kytketyt laitteet ja kertoo, ovatko ne `Loader`- vai `Maskrom`-tilassa.                                  |
| `rfi` / `rid` / `rcb`              | Lukee flash-muistin tiedot, tunnisteen ja kapasiteetin.                                                            |
| `ppt`                              | Tulostaa osiotaulukon nimet, alun [LBA-osoitteen](https://en.wikipedia.org/wiki/Logical_block_addressing) ja koon. |
| `rl <BeginSec> <SectorLen> <File>` | **Lukee** LBA-alueen tiedostoksi isäntäkoneelle varmuuskopiointia varten.                                          |
| `wl <BeginSec> <File>`             | Kirjoittaa tiedoston suoraan annettuun LBA-osoitteeseen (vaativa toiminto).                                        |
| `wlx <PartitionName> <File>`       | **Kirjoittaa** tiedoston nimettyyn osioon (turvallisempi palautusvaihtoehto).                                      |
| `db <Loader>`                      | Lataa käynnistyslataajan **Maskrom**-tilassa olevaan laitteeseen.                                                  |
| `ul <Loader>`                      | Päivittää flash-muistissa olevan käynnistyslataajan.                                                               |
| `gpt <table>`                      | Kirjoittaa [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)-osiotaulukon.                                 |
| `ef`                               | Tyhjentää flash-muistin.                                                                                           |
| `rd [subcode]`                     | Käynnistää laitteen uudelleen.                                                                                     |

<a id="why-these-panels-need-special-steps"></a>

### Miksi nämä paneelit vaativat omat ohjeet

TPA10 ja WF1589T käyttävät [Rockchipin](https://en.wikipedia.org/wiki/Rockchip) järjestelmäpiirejä (rk3566 ja rk3576) ja käynnistyvät [eMMC-muistista](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Tämä kuvaus ei päde kaikkiin tuettuihin paneeleihin. Näissä kahdessa tavallinen Android-ohje ei toimi seuraavista syistä:

- **Paneeleissa ei ole painikkeita.** Ohje painaa äänenvoimakkuuden vähennys- ja virtapainikkeita [fastbootiin](https://en.wikipedia.org/wiki/Fastboot) tai palautustilaan siirtymiseksi ei päde.
- **Rockchip käyttää omaa USB-protokollaansa.** Fastbootin sijaan käytössä on _rockusb_, jossa on kaksi [laiteohjelmiston kirjoitustilaa](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools):
  - **Loader** avataan ohjelmallisesti komennolla `adb reboot loader`. Painikkeita ei tarvita. Tavalliset palautukset tehdään tässä tilassa.
  - **Maskrom** on piirin ROM-muistissa oleva palautustila, joka toimii myös, jos käynnistyslataaja on poistettu. RAM-muistia ei alusteta tilan alussa, joten osioiden käyttö vaatii kelvollisen mallikohtaisen MiniLoaderin. eMMC-muistin alun raakakuva ei ole kyseinen lataustiedosto. Ohje ei kerro, miten Maskrom-tilasta kirjoitetaan.

Tilojen yhteys toisiinsa:

- **Android käynnissä.** Kun root-oikeudet ja verkko-ADB-yhteys ovat käytettävissä, osiot voi varmuuskopioida vain lukemalla ja vaihtamatta tilaa. Komento `adb reboot loader` siirtää paneelin Loader-tilaan tämän yhteyden kautta.
- **Loader-tila.** `rkdeveloptool ld` ilmoittaa tilaksi `Loader`. `wlx` palauttaa yhden nimetyn osion, ja `rkdeveloptool rd` käynnistää Androidin uudelleen.
- **Maskrom-tila.** Tilaan päästään vain laitteiston kautta. TPA10:n neulanreikä on vasta mahdollinen reitti, eikä WF1589T:n testipistettä ole löydetty. `ld` näyttää tilan kirjoittamatta mitään. Kaikki kirjoitukset (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) edellyttävät varmennettua mallikohtaista MiniLoaderia. Sellaista ei ole saatu, joten kirjoittamista ei käsitellä tässä ohjeessa.

**Tämän ohjeen ainoa palautustila on Loader.** Dokumentoitu ohjelmallinen siirtyminen edellyttää, että Android käynnistyy ja verkko-ADB-yhteys toimii. Varmuuskopioi, kun paneeli toimii ja siihen pääsee vielä käsiksi. Maskrom-palautukseen ei edelleenkään ole varmennettua lataustiedostoa.

<a id="per-panel-notes"></a>

### Paneelikohtaiset tiedot

Osiotaulukot on luettu toimivista laitteista.

**Tuya TPA10** (rk3566, Android 11, 7,28 Gt eMMC `mmcblk2`). Root-oikeudet komennolla `su 0`. USB-C-portti. Osiot: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Jos ADB ei ole käytettävissä, siirry Rockchip Loader -tilaan `rkdeveloptool`-ohjelmaa varten pitämällä **oikeaa alakulman fyysistä painiketta** pohjassa, kun kytket **vain USB-C-virran** paneelin ollessa irti seinäalustasta. Liian vähän virtaa antava USB-portti voi siirtää paneelin Maskrom-tilaan, jossa näyttö pysyy pimeänä. Älä luota upotettuun neulanreikään tässä toimenpiteessä. Kun pidät **oikeaa alakulman fyysistä painiketta** pohjassa käynnistyksessä **seinäalustan syöttämällä virralla**, paneeli siirtyy Androidin palautustilaan. Siitä pääset fastboot-tilaan komennolla `adb reboot fastboot`. Älä koskaan tyhjennä `vendor_storage`-aluetta, joka sisältää arvot `tuya.uuid`, `tuya.key`, `tuya.fwkey` ja `tuya.cmiit`. Älä koskaan kirjoita yhteensopimatonta `boot`-, `dtbo`- ja `vbmeta`-osiokokonaisuutta eri TPA10-laiterevisioiden, kuten M2E:n ja M3:n, välillä.

**Smatek S9E** (rk3566, Android 11). Verkko-ADB otetaan käynnistyksessä käyttöön TCP-portissa 5555 sekä versiossa `S9_Android_1.0.2` että `S9_Android_1.1.0`. Kokeile siis komentoa `adb connect <ip>:5555` ennen USB-palautusta. Version `1.0.2` U-Boot sisältää `smatekrepair`/`user_reboot_count`-palautuksen viiden keskeytetyn käynnistyksen jälkeen. **Versio `1.1.0` poistaa `smatekrepair`-palautuksen U-Bootista.** Jos `/data`-osiolla on edelleen alle 100 MB vapaata eikä käynnistys valmistu 180 sekunnissa, version `1.1.0` `/system/bin/storage_detection.sh` kirjoittaa arvon `--wipe_data` tiedostoon `/cache/recovery/command` ja käynnistää laitteen palautustilaan. Pidä tallennustilaa vapaana. Irrota verkkovirta ennen USB-OTG:n kytkemistä. Älä koskaan tyhjennä `vendor_storage`-aluetta (releiden tila `ralaysave`) tai osioita `security`, `trust` tai `baseparameter`.

**Shelly Wall Display V2** (`Jenna` X2i, `Cally` X1i, `Blake` XL, `Maverick`, `Dayna`, Rockchip PX30/RK3326-S/RK3566, Android 11). Shelly ei julkaise virallisia kokonaisia Rockchip-palautuslevykuvia. X2i/V2:n U-Bootissa ei ole viiden virrankatkaisu- ja käynnistysjakson jälkeistä `smatekrepair`-palautusta. **Lukuvirhe Loader-tilassa 32 MiB:n kohdalla:** Rockchip Loader -tilassa USB:n yli lukiessa X2i (`Jenna`) palauttaa hiljaisesti `0xCC`-täytettä jokaisesta sektorista absoluuttisesta LBA-osoitteesta `65536` (`32.0 MiB`) alkaen, vaikka komento päättyy tilakoodiin 0. `boot` (alkaa LBA-osoitteesta `51200`) katkeaa 7 MiB:n jälkeen. Osioiden `recovery`, `super`, `stback` ja `userdata` lukudata on vioittunut. Tarkista aina datan tunnistetavut (magic bytes) ja rakenne. Älä koskaan kirjoita `security`- tai `trust`-osiota toisesta laitteesta.

**Electron WF1589T** (rk3576, Android 14, 58,24 Gt eMMC `mmcblk1`). Root-oikeudet komennolla `su 0`. Päivityssovellus `com.elclcd.otaupdater`. Maskrom-testipistettä ei ole vielä löydetty. Osiot: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) ja **Gen2 86** (RK3326-S, Android 11). Käytä `rkdeveloptool`-ohjelman sijaan seakyn vakiintuneita työkaluja [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) ja [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk), jotka tukevat laiteohjelmiston palautusta. Alla olevat tiedot perustuvat laiteohjelmiston analyysiin ja seakyn vikailmoituksiin.

- **Älä koskaan tyhjennä tunniste- tai kalibrointiosioita.** Jätä `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` ja Rockchipin `vendor_storage` (`/dev/vendor_storage`) ennalleen. `vendor_storage`-alueen paikassa **7** on lisenssimerkkijono (kohdat 4 ja 5 ovat kaksi MAC-osoitetta), paikassa **8** tuotetunnus (`SN-RKPX30-NSP-01`), paikassa **11** releiden tila, jonka Gen 2 palauttaa käynnistyessä, ja paikassa **15** `smatekrepair`-laskuri viiden käynnistyksen palautusta varten. Tallennusalueen tyhjentäminen johtaa käynnistyksessä kiinankieliseen tehtaan QR-näkymään. Älä koskaan lue osioita tavalliseen `adb shell dd` -vakiotulosteeseen, sillä PTY voi muuntaa `\n`:n muotoon `\r\n` ja vioittaa levykuvan. Kirjoita `dd`:llä aina tiedostoon ja nouda se komennolla `adb pull`. Älä koskaan kirjoita Gen 1:n EFR32MG21-tiedostoa (`.gbl`) Gen 2:n EFR32MG24-radioon. ([roottoolin vikailmoitus 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **OTA paikallisverkossa ja `uncrypt` paneelin ollessa seinällä.** Koska `/data` ei ole salattu, root-oikeuksin varustettu paneeli voi asentaa tehtaan OTA-ZIP-paketteja verkko-ADB:n kautta ilman USB:tä. Aja `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`, kirjoita `--update_package=@/cache/recovery/block.map` tiedostoon `/cache/recovery/command` ja aja `reboot recovery`. Näin `/data`, ADB ja Panel Assistant säilyvät päivityksissä versiosta `3.x` versioon `4.0.12` ja siitä versioon `4.9.x`. Katso [NSPanel Pron laiteohjelmisto-opas](/fi/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Palautuminen QR-näkymästä asentamatta laiteohjelmistoa uudelleen:** asenna käynnistyssovellus adb:n kautta, yhdistä Wi-Fi-verkkoon, avaa eWeLink-paneelisovellus uudelleen ja napauta <span lang="en">**Activate**</span> muutaman kerran. Lisenssi otetaan uudelleen käyttöön verkossa ja paneeli palautuu. ([roottoolin vikailmoitus 9](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Viisi virrankatkaisua** (virta pois Sonoff-käynnistyslogon kohdalla, viisi kertaa) palauttaa paneelin tehdasasetukset sen _palautusosiossa_ olevaan laiteohjelmistoon. Se on usein toimitusversio. Esimerkiksi version 2.3 laite palaa versioon 1.7, koska verkon kautta jaeltuja päivityksiä ei kirjoiteta palautusosioon. ([roottoolin vikailmoitukset 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) ja [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Vanhempaan versioon ei voi päivittää** (Androidin OTA-rajoitus). **Kehittäjätila ja root-oikeudet ovat pysyviä** ja säilyvät tehdasasetusten palautuksessa. eWeLinkiin rekisteröidyt rootatut laitteet menettävät pysyvästi myös joitakin pilvitoimintoja. ([roottoolin vikailmoitus 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **eMMC-muistivian merkkejä:** käynnistyssilmukka, jossa taustavalo syttyy ja sammuu ja palautustila ei vastaa, tai varmennuksen epäonnistuminen tunnetusti toimivaa tiedostoa kirjoitettaessa. Kumpikin viittaa eMMC-vikaan tai poistettuun järjestelmävarmenteeseen. Laitetta ei yleensä voi palauttaa. ([roottoolin vikailmoitukset 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) ja [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12))
- Raakakuvan uudelleenkirjoitus tehdään **RKDumperilla ja Rockchip AndroidToolilla** USB:n kautta Maskrom-tilassa. PX30 vaatii USB-ajurin muutoksen. Palautustilassa adb ilmoittaa paneelista tunnisteen `product/model/device = px30_evb` ja näyttää laitteen muodossa `rockchipplatform … recovery`. ([roottoolin vikailmoitus 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [toolsin vikailmoitus 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **NSPanel Pro 86 PW jäi palautussilmukkaan.** Omistaja raportoi silmukasta ilmeisen automaattipäivityksen jälkeen. Kun paneeli näkyi USB:n kautta komennon `adb devices -l` tulosteessa tilassa `recovery`, omistaja sai sen kertomansa mukaan pois silmukasta ajamalla ensin komennon `adb reboot sideload` ja sitten komennon `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Ei ole selvää, asensiko palautustila APK:n. ([omistajan palautusraportti](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Käytä juuri kyseisen mallin laiteohjelmistoa.** Erään omistajan mukaan 120P-päivitys läpäisi varmennuksen NSPanel Prossa, joka vaikutti olevan 86P. Palautustila perui päivityksen asennuksen aikana. Seaky varoittaa myös, ettei Sonoff-päivitys välttämättä asennu toiseen T6E-malliversioon tai että laite voi jäädä päivityksen jälkeen käynnistymättä. ([raportti perutusta 120P-päivityksestä](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [T6E-laiteohjelmiston keskustelu](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<a id="safety-notes"></a>

### Turvallisuusohjeet

- Palauta osio **nimellä** (`wlx`), jotta käsin annettava sektorin siirtymä ei voi mennä väärin. Tarkista osion täsmällinen nimi, levykuva ja paneelin malli ennen kirjoittamista.
- Vältä koko levyn raakakirjoitusta (`wl` sektorista 0). Siihen vaikuttaa rockusb:n `0x2000` sektorin siirtymä. Käytä osiokohtaisesti komentoja `wlx` ja `rl`.
- Älä kirjoita osioita `uboot` tai `trust`, lataajaa tai osiotaulukkoa ilman varmennettua varmuuskopiota, aitoudeltaan tarkistettua mallikohtaista MiniLoaderia ja varalaitteessa jo varmennettua palautussuunnitelmaa.
- Jos voit, harjoittele palautusta varalaitteella ennen kuin teet sen seinään asennetulle paneelille.

<a id="open-gaps"></a>

### Vielä selvittämättä

Apua tarvitaan seuraavissa asioissa:

- Kunkin paneelin **Maskrom-reitin** varmistaminen: onko TPA10:n neulanreikä nollaus vai Maskrom, ja missä WF1589T:n testipiste on.
- Sen dokumentointi, miten kunkin paneelin **lataustiedosto** hankitaan tai puretaan laitteesta. Tiedosto on Maskrom-palautuksen edellytys.
- Yksi kattava testi varalaitteella, jossa laite tehdään käynnistymättömäksi ja palautetaan. Näin voidaan varmentaa palautusvaiheet.
