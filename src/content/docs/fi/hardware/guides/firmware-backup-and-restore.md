---
title: Laiteohjelmiston varmuuskopiointi ja palautus
description: Varmuuskopioi rootatun Tuya TPA10 - tai Electron WF1589T -paneelin kaikki osiot userdata-osiota lukuun ottamatta verkon kautta ja palauta osio rkdeveloptoolilla.
sidebar:
  label: Laiteohjelmiston varmuuskopiointi ja palautus
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Varmuuskopioi rootattu **Tuya TPA10** tai **Electron WF1589T** verkon kautta ilman USB-kaapelia. Älä käytä näitä komentoja millään muulla paneelilla.

Tällä sivulla ei ole ohjeita muiden paneelien täydelliseen varmuuskopiointiin. [Paneelikohtaisissa tiedoissa](#per-panel-notes) kerrotaan, mitä NSPanel Prosta, Smatek S9E:stä ja Shellystä tiedetään. Jos paneeli on jumissa, kokeile ensin oppaan [Jumittuneen paneelin palauttaminen](/fi/hardware/guides/rescue-a-stuck-panel/) ohjeita.

<a id="back-up-now"></a>

## Varmuuskopioi nyt

Varmuuskopioon ei tallenneta `userdata`-osiota, joka sisältää sovelluksesi, asetuksesi ja tiedostosi.

1. [Asenna adb ja yhdistä paneeliin](/fi/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) verkon kautta TCP-portissa 5555. Laiteohjelmisto tai paneelin **Pidä ADB poissa käytöstä** -asetus voi estää yhteyden.
2. Suorita `adb shell su 0 id`. Tulosteessa on oltava `uid=0`, joka tarkoittaa, että sinulla on root-oikeudet. Jos sitä ei näy, katso [TPA10](/fi/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)- tai [WF1589T](/fi/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)-paneelin sivu.
3. Varmista, että paneelissa on vapaata tilaa vähintään suurimman osion verran, kun `userdata` jätetään laskuista.
4. Kirjoita paneelin osoite ensimmäiselle riville. Suorita sitten skripti `bash`-komentotulkissa Linuxissa tai macOS:ssä (kirjoita Macissa ensin `bash`). Skriptiä ei ole testattu Windowsissa.

   ```bash
   IP=192.168.1.50         # replace with your panel's IP address
   DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
   mkdir "$DIR" && cd "$DIR" || exit 1
   adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
     || { echo "could not list partitions; stop"; exit 1; }
   # userdata holds /sdcard itself, so it cannot be copied this way
   tr -d '\r' < partitions.txt | grep -v '^userdata ' > inventory.txt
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
   echo "all $(wc -l < inventory.txt | tr -d ' ') partitions except userdata backed up and size-checked in $DIR"
   ```

5. Odota viimeistä riviä, joka alkaa sanalla `all`. Ilman sitä varmuuskopio ei ole valmis.
6. Säilytä kansio turvallisessa paikassa.

Jos skripti pysähtyy, lue sen viimeinen viesti. Jos kopiointi epäonnistuu, paneelin `/sdcard`-hakemistoon voi jäädä `.img`-tiedosto. Poista se, kun olet korjannut ongelman.

<a id="stop-unwanted-updates"></a>

## Estä ei-toivotut päivitykset

Jos keskeytät päivitykset, myös niiden tietoturvakorjaukset jäävät saamatta. [Punnitse korjausten hyötyä suhteessa käyttöoikeuksiin, jotka saatat menettää](/fi/hardware/firmware/#firmware-updates-and-capabilities). Pelkkä varmuuskopio ei takaa, että voit palata vanhempaan versioon tai saada käyttöoikeudet takaisin.

Jos haluat keskeyttää **WF1589T**-paneelin päivitykset, [asenna ensin adb ja yhdistä paneeliin](/fi/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Poista sitten päivityssovellus käytöstä seuraavilla komennoilla.

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

Ota päivityssovellus takaisin käyttöön seuraavalla komennolla. Jos avasit uuden pääteikkunan, aseta ensin `IP` uudelleen.

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

**TPA10** saa päivitykset pakettien `com.smartos.xinch.hardware` ja `com.smartos.xinch.setting` kautta. Ne ohjaavat myös paneelin muita toimintoja, kuten fyysisiä painikkeita. Poista ne käytöstä vain, jos adb toimii luotettavasti ja sinulla on [korvaava ratkaisu painikkeille](/fi/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Muuten voit menettää pääsyn paneeliin.

Jos **NSPanel Pro 86P- tai 120P**-paneelissa on versio `4.0.12`, valitse paneelissa **Asetukset → Tietoja → Estä laiteohjelmistopäivitykset**.

Tällä sivustolla ei ole ohjeita päivitysten keskeyttämiseen NSPanel Pro Gen2 86 -, Smatek S9E - tai Shelly Wall Display -paneeleissa.

<a id="if-you-ever-need-to-restore"></a>

## Jos paneeli täytyy palauttaa

Nämä ohjeet koskevat vain TPA10- ja WF1589T-paneeleita. Tarvitset kannettavan tietokoneen ja USB-kaapelin.

:::danger
Palautus on kokeellinen. Kukaan ei ole vielä varmistanut täydellisen palautuksen onnistumista varapaneelilla. Jos voit, kokeile palautusta ensin varapaneelilla. Älä koskaan kirjoita `uboot`- tai `trust`-osiota, käynnistyslataajaa tai osiotaulukkoa edes omasta varmuuskopiostasi.
:::

1. Varmista, että sinulla on täydellinen varmuuskopio juuri tästä paneelista. Jos varmuuskopiota ei ole, [ota se](#back-up-now), jos Android vielä käynnistyy. Jos Android ei enää käynnisty eikä varmuuskopiota ole, pysähdy.
2. [Asenna rkdeveloptool](#setting-up-rkdeveloptool) kannettavaan tietokoneeseen.
3. Siirrä paneeli Loader-tilaan.
   - **Android käynnistyy ja verkko-ADB toimii:** suorita seuraava komento. Jos avasit uuden pääteikkunan, aseta ensin `IP`-muuttujan arvoksi paneelin osoite.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **TPA10 ei käynnisty tai verkko-ADB ei toimi:** irrota paneeli seinäalustasta. Pidä **oikean alakulman fyysistä painiketta** pohjassa, kun kytket **vain USB-C-virran**. Älä paina neulanreiän sisällä olevaa painiketta. Liian vähän virtaa antava USB-portti voi siirtää paneelin Maskrom-tilaan, jossa näyttö pysyy pimeänä.
   - **WF1589T ei käynnisty tai verkko-ADB ei toimi:** pysähdy tähän. Näillä ohjeilla paneelia ei voi siirtää Loader-tilaan.

4. Kun paneeli on kytketty kannettavaan tietokoneeseen USB-kaapelilla, tarkista tila seuraavalla komennolla.

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Pysähdy, ellei tulosteessa näy ainoastaan tämä paneeli `Loader`-tilassa. Jos tilana on `Maskrom`, älä suorita komentoja `db`, `wl`, `wlx`, `gpt`, `ul` tai `ef`. Tässä tilassa kirjoittamiseen tarvitaan käynnistyslataajan tiedosto, jota ei ole vielä löydetty ja testattu näille paneeleille.

5. Lue oman paneelisi [paneelikohtaiset tiedot](#per-panel-notes). Tarkista osion nimi ja varmista, että levykuva on juuri tämän paneelin kyseisen osion varmuuskopio.

   Seuraava esimerkki palauttaa `boot`-osion, kun suoritat sen varmuuskopiokansiossa.

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Jos kirjoitus epäonnistuu, älä käynnistä paneelia uudelleen. Käytä aina komentoa `wlx` ja määritä osio nimeltä. Älä kirjoita koko levyä komennolla `wl`, sillä tiedot voivat päätyä väärään paikkaan.

<a id="reference"></a>

## Viitetiedot

<a id="setting-up-rkdeveloptool"></a>

### rkdeveloptoolin asennus

1. Valmistele tietokone.
   - **macOS:** suorita `brew install automake autoconf pkgconf libusb`.
   - **Linux (Debian tai Ubuntu):** suorita `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`.
   - **Windows:** asenna [WSL2](https://learn.microsoft.com/windows/wsl/about) ja [`usbipd-win`](https://github.com/dorssel/usbipd-win). Välitä paneelin USB-yhteys Linuxille suorittamalla ensin `usbipd bind` ja sitten `usbipd attach --wsl`. Suorita yllä oleva Linux-komento WSL2-ympäristössä.
2. Käännä ohjelma seuraavilla komennoilla.

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Paneelikohtaiset tiedot

**Tuya TPA10** (rk3566, Android 11, 7,28 Gt eMMC `mmcblk2`)

- Siirry Androidin palautustilaan pitämällä **oikean alakulman fyysistä painiketta** pohjassa, kun kytket virran **seinäalustan kautta**.
- Älä koskaan tyhjennä `vendor_storage`-aluetta. Se sisältää arvot `tuya.uuid`, `tuya.key`, `tuya.fwkey` ja `tuya.cmiit`.
- Älä koskaan yhdistele eri laiteversioiden, kuten M2E:n ja M3:n, `boot`-, `dtbo`- ja `vbmeta`-levykuvia.

**Electron WF1589T** (rk3576, Android 14, 58,24 Gt eMMC `mmcblk1`)

- Maskrom-testipistettä ei ole löydetty.

**Smatek S9E** (rk3566, Android 11)

- Kokeile komentoa `adb connect <ip>:5555` ennen USB-yhteyttä. Verkko-ADB otetaan käynnistyksessä käyttöön sekä versiossa `S9_Android_1.0.2` että versiossa `S9_Android_1.1.0`.
- Versiossa `1.0.2` viisi keskeytettyä käynnistystä avaa palautustilan. Versiosta `1.1.0` tämä toiminto on poistettu.
- Pidä versiossa `1.1.0` yli 100 Mt vapaata tilaa `/data`-osiolla. Jos vapaata tilaa on tätä vähemmän eikä käynnistys valmistu 180 sekunnissa, paneeli tyhjentää `/data`-osion.
- Irrota verkkovirta ennen USB:n kytkemistä.
- Älä koskaan tyhjennä alueita `vendor_storage`, `security`, `trust` tai `baseparameter`. `vendor_storage` sisältää releen tallennetun tilan.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 ja D1, Android 11)

- Shelly ei julkaise täydellisiä palautuslevykuvia. X2i:ssä viisi virrankatkaisu- ja käynnistysjaksoa ei avaa palautustilaa.
- Älä luota X2i:n varmuuskopioon, joka on luettu USB:n kautta Loader-tilassa. Ensimmäisten 32 MiB:n jälkeen kaikki luettu data on pelkkää täytettä, eikä virheilmoitusta tule.
- Älä koskaan kirjoita `security`- tai `trust`-osiota toisesta paneelista.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) ja **Gen2 86** (RK3326-S, Android 11)

Älä käytä `rkdeveloptool`-ohjelmaa. Jos Android käynnistyy edelleen 86P- tai 120P-paneelissa, seakyn [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) asentaa Sonoffin viralliset päivitykset. Sen käyttöä varmuuskopion palautukseen tai Gen2 86 -paneelissa ei ole dokumentoitu.

- **Päivitys verkon kautta:** noudata rootatussa paneelissa ohjetta [Paneelin laiteohjelmiston kirjoittaminen](/fi/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440). Ohje on testattu 120P-paneelissa versioon `4.4.0` asti. Kokeile uudempaa koontiversiota ensin yhdellä paneelilla, jonka pystyt palauttamaan.
- **Käytä juuri kyseisen mallin laiteohjelmistoa.** Erään omistajan 120P-päivitys läpäisi tarkistuksen paneelissa, joka vaikutti olevan 86P. Sen jälkeen [päivitys peruuntui](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky varoittaa, että Sonoff-päivityksen asennus voi epäonnistua tai [toinen T6E-malliversio](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643) voi jäädä päivityksen jälkeen käynnistymättä.
- **Älä palaa versiosta 3.5.0 tai uudemmasta versiota 3.0.0 vanhempaan versioon.** Seaky [varoittaa tekemästä näin missään tilanteessa](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Älä luota siihen, että paneeli hylkää vanhemman paketin.
- **Älä koskaan tyhjennä** alueita `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` tai `vendor_storage`. Ne sisältävät tunniste- ja kalibrointitietoja. Jos tyhjennät `vendor_storage`-alueen, paneeli jää [kiinankieliseen tehtaan QR-näkymään](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Älä koskaan kirjoita Gen 1:n EFR32MG21-radion `.gbl`-tiedostoa** Gen 2:n EFR32MG24-radioon.
- **Osion kopiointi:** kirjoita osio komennolla `dd` paneelissa olevaan tiedostoon ja nouda se sitten komennolla `adb pull`. Jos ohjaat `dd`-komennon tulosteen suoraan `adb shell` -komennon kautta, levykuva vioittuu.
- **Kehittäjätila ja root-oikeudet ovat pysyviä** ja säilyvät myös tehdasasetusten palautuksessa. eWeLinkiin rekisteröidyt rootatut paneelit [menettävät pysyvästi myös joitakin pilvitoimintoja](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Paneeli jää QR-näkymään:** asenna käynnistyssovellus adb:n kautta ja yhdistä Wi-Fi-verkkoon. Avaa eWeLink-paneelisovellus uudelleen ja [napauta **Aktivoi** muutaman kerran](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Virran katkaiseminen viisi kertaa Sonoff-logon näkyessä palauttaa paneelin tehdasasetukset.** Paneeli palaa palautuslaiteohjelmistoon, joka on usein sama versio kuin toimitushetkellä. (roottoolin vikailmoitukset [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) ja [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **86 PW jää palautussilmukkaan:** eräs omistaja suoritti USB-yhteyden kautta ensin komennon `adb reboot sideload` ja sitten komennon `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Hän [kertoi saaneensa paneelin näin pois silmukasta](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). Ei ole selvää, asensiko palautustila sovelluksen.
- **Päivitys ei läpäise tarkistusta:** tarkista vapaa tila ja varmista, että oikea tiedosto kopioitui kokonaan. Jos oikeakaan tiedosto ei läpäise tarkistusta, syynä voi olla [poistettu järjestelmävarmenne tai vioittuva tallennusmuisti](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12).
- **Paneeli jää käynnistyssilmukkaan, jossa taustavalo syttyy ja sammuu eikä palautustila vastaa:** tallennusmuisti on todennäköisesti vioittunut. Paneelia [ei yleensä voi palauttaa](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Raakakuvan uudelleenkirjoitus:** käytä RKDumperia ja Rockchip AndroidToolia USB:n kautta Maskrom-tilassa. PX30 vaatii USB-ajurin vaihtamisen. ([roottoolin vikailmoitus 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [toolsin vikailmoitus 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
