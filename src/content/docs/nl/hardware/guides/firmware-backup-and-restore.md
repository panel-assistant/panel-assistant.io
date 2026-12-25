---
title: Een back-up van de firmware maken en herstellen
description: Maak via het netwerk een back-up van alle partities behalve userdata op een Tuya TPA10 of Electron WF1589T met roottoegang en herstel een partitie met rkdeveloptool.
sidebar:
  label: Een back-up van de firmware maken en herstellen
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Maak via je netwerk een back-up van een **Tuya TPA10** of **Electron WF1589T** met roottoegang, zonder USB-kabel. Gebruik deze opdrachten niet op andere panelen.

Deze pagina bevat geen stappen voor een volledige back-up van andere panelen. Bij [Opmerkingen per paneel](#per-panel-notes) lees je wat er bekend is over de NSPanel Pro, Smatek S9E en Shelly. Is het paneel vastgelopen, probeer dan eerst [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/).

<a id="back-up-now"></a>

## Nu een back-up maken

De back-up bevat geen `userdata`. Op die partitie staan je apps, instellingen en bestanden.

1. [Installeer adb en maak verbinding met het paneel](/nl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) via het netwerk op TCP-poort 5555. De firmware of de paneelinstelling **ADB uitgeschakeld houden** kan dit blokkeren.
2. Voer `adb shell su 0 id` uit. De uitvoer moet `uid=0` tonen. Dat betekent dat je roottoegang hebt. Zo niet, zie dan de pagina voor de [TPA10](/nl/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) of [WF1589T](/nl/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access).
3. Controleer of er op het paneel genoeg vrije ruimte is voor de grootste partitie afgezien van `userdata`.
4. Vul op de eerste regel het adres van je paneel in. Voer het script vervolgens uit in `bash` op Linux of macOS (typ op een Mac eerst `bash`). Het script is niet getest op Windows.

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

5. Wacht op de laatste regel, die begint met `all`. Zonder die regel is de back-up niet volledig.
6. Bewaar de map op een veilige plek.

Als het script stopt, lees dan de laatste melding. Als het kopiëren mislukt, kan er een `.img`-bestand achterblijven in `/sdcard` op het paneel. Verwijder het zodra je het probleem hebt opgelost.

<a id="stop-unwanted-updates"></a>

## Ongewenste updates tegenhouden

Als je updates pauzeert, mis je ook de beveiligingscorrecties die ze bevatten. [Weeg die af tegen de toegang die je kunt verliezen](/nl/hardware/firmware/#firmware-updates-and-capabilities). Een back-up bewijst niet dat je naar een oudere versie kunt teruggaan of de toegang kunt herstellen.

Wil je updates op een **WF1589T** onderbreken, [installeer dan eerst adb en maak verbinding met het paneel](/nl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Schakel vervolgens de updater uit.

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

Wil je dit ongedaan maken, stel dan `IP` opnieuw in als je een nieuw terminalvenster gebruikt. Voer daarna de volgende opdracht uit.

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

De **TPA10** ontvangt updates via `com.smartos.xinch.hardware` en `com.smartos.xinch.setting`. Die verzorgen ook andere paneelfuncties, waaronder de fysieke knoppen. Laat beide ingeschakeld tenzij adb betrouwbaar werkt en je [een alternatief voor de knoppen](/nl/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) hebt. Anders kun je jezelf buitensluiten.

Gebruik op een **NSPanel Pro 86P of 120P** met versie `4.0.12` de optie **Instellingen → Info → Firmware-updates blokkeren** op het paneel.

Deze site bevat geen stappen om updates op de NSPanel Pro Gen2 86, Smatek S9E of Shelly Wall Display te onderbreken.

<a id="if-you-ever-need-to-restore"></a>

## Als je ooit moet herstellen

Deze stappen gelden alleen voor een TPA10 of WF1589T. Je hebt een laptop en een USB-kabel nodig.

:::danger
Herstellen is experimenteel. Nog niemand heeft aangetoond dat volledig herstel op een reservepaneel lukt. Probeer het zo mogelijk eerst op een reservepaneel. Schrijf nooit `uboot`, `trust`, een loader of een partitietabel terug, ook niet vanuit je eigen back-up.
:::

1. Controleer of je een volledige back-up van ditzelfde paneel hebt. Heb je geen volledige back-up? [Maak er dan een](#back-up-now) als Android nog opstart. Start Android niet meer op, stop dan hier.
2. [Installeer rkdeveloptool](#setting-up-rkdeveloptool) op de laptop.
3. Zet het paneel in de Loader-modus.
   - **Android start op en netwerk-ADB werkt:** voer de volgende opdracht uit. Stel in een nieuw terminalvenster eerst `IP` in op het adres van het paneel.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **Een TPA10 start niet op of netwerk-ADB werkt niet:** haal het paneel van de wandplaat. Houd de **fysieke knop rechtsonder** ingedrukt terwijl je **alleen USB-C-voeding** aansluit. Druk niet op de verzonken knop in het gaatje. Een USB-poort die te weinig stroom levert, kan het paneel in de Maskrom-modus laten opstarten met een leeg scherm.
   - **Een WF1589T start niet op of netwerk-ADB werkt niet:** stop hier. Met deze handleiding kun je het paneel dan niet in de Loader-modus zetten.

4. Verbind het paneel via USB met de laptop en controleer de modus.

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Ga alleen verder als uitsluitend dit paneel wordt vermeld en de modus `Loader` is. Staat er `Maskrom`, voer dan geen `db`, `wl`, `wlx`, `gpt`, `ul` of `ef` uit. Voor schrijven in die modus heb je een loaderbestand nodig dat voor deze panelen nog niet is gevonden en getest.

5. Lees de [opmerkingen voor je paneel](#per-panel-notes). Controleer de partitienaam en ga na of het image de back-up van die partitie van ditzelfde paneel is.

   Dit voorbeeld herstelt `boot` als je het in de back-upmap uitvoert.

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Als het schrijven mislukt, start het paneel dan niet opnieuw op. Schrijf altijd op partitienaam met `wlx`. Gebruik `wl` niet om de hele schijf te schrijven, want dan kunnen gegevens op de verkeerde plek terechtkomen.

<a id="reference"></a>

## Naslag

<a id="setting-up-rkdeveloptool"></a>

### rkdeveloptool installeren

1. Bereid je computer voor.
   - **macOS:** voer `brew install automake autoconf pkgconf libusb` uit.
   - **Linux (Debian of Ubuntu):** voer `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev` uit.
   - **Windows:** installeer [WSL2](https://learn.microsoft.com/windows/wsl/about) en [`usbipd-win`](https://github.com/dorssel/usbipd-win). Geef de USB-verbinding van het paneel door aan Linux met `usbipd bind` en vervolgens `usbipd attach --wsl`. Voer binnen WSL2 de bovenstaande Linux-opdracht uit.
2. Bouw het programma.

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Opmerkingen per paneel

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC `mmcblk2`)

- Houd voor Android Recovery de **fysieke knop rechtsonder** ingedrukt terwijl je het paneel via de **wandplaat** inschakelt.
- Wis nooit `vendor_storage`. Daarin staan `tuya.uuid`, `tuya.key`, `tuya.fwkey` en `tuya.cmiit`.
- Combineer nooit images van `boot`, `dtbo` en `vbmeta` van verschillende hardwarerevisies, zoals M2E en M3.

**Electron WF1589T** (rk3576, Android 14, 58,24 GB eMMC `mmcblk1`)

- Het testpunt voor Maskrom is nog niet gevonden.

**Smatek S9E** (rk3566, Android 11)

- Probeer `adb connect <ip>:5555` voordat je USB gebruikt. Netwerk-ADB is bij het opstarten ingeschakeld op zowel `S9_Android_1.0.2` als `S9_Android_1.1.0`.
- Op `1.0.2` opent de herstelmodus na vijf onderbroken starts. In `1.1.0` is deze functie verwijderd.
- Houd op `1.1.0` meer dan 100 MB vrij op `/data`. Bij minder vrije ruimte wist het paneel `/data` als het opstarten niet binnen 180 seconden is voltooid.
- Koppel de netvoeding los voordat je USB aansluit.
- Wis nooit `vendor_storage`, `security`, `trust` of `baseparameter`. De opgeslagen relaisstatus staat in `vendor_storage`.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 en D1; Android 11)

- Shelly publiceert geen volledige herstelimages en op de X2i opent de herstelmodus niet na vijf keer uit- en aanzetten.
- Vertrouw niet op een back-up van de X2i die via USB in de Loader-modus is uitgelezen. Na de eerste 32 MiB krijg je alleen opvulgegevens terug, zonder foutmelding.
- Schrijf nooit `security` of `trust` van een ander paneel terug.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) en **Gen2 86** (RK3326-S, Android 11)

Gebruik geen `rkdeveloptool`. Op een 86P of 120P waarop Android nog opstart, installeert [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) van seaky officiële Sonoff-updates. Het gebruik voor het herstellen van een back-up of voor de Gen2 86 is niet gedocumenteerd.

- **Bijwerken via het netwerk:** volg op een paneel met roottoegang de stappen in [Een paneel flashen](/nl/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440). Deze zijn op een 120P getest tot en met `4.4.0`. Probeer een nieuwere build eerst op één paneel dat je kunt herstellen.
- **Gebruik firmware voor het exacte model.** Een eigenaar meldde dat een update voor de 120P door de controle kwam op wat vermoedelijk een 86P was. Daarna werd de update [teruggedraaid](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky waarschuwt dat de installatie van een Sonoff-update kan mislukken of dat een [andere T6E-variant](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643) daarna niet meer opstart.
- **Ga van versie 3.5.0 of hoger niet terug naar een versie lager dan 3.0.0.** Seaky [waarschuwt dat je dit nooit moet doen](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Reken er niet op dat het paneel een ouder pakket weigert.
- **Wis nooit** `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` of `vendor_storage`. Daarin staan identiteits- en kalibratiegegevens. Als je `vendor_storage` wist, blijft het paneel [op een Chinees fabrieksscherm met een QR-code staan](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Flash nooit een `.gbl`-bestand voor een Gen 1 EFR32MG21** naar een Gen 2 EFR32MG24-radio.
- **Een partitie kopiëren:** schrijf met `dd` naar een bestand op het paneel en haal het vervolgens op met `adb pull`. Als je de uitvoer van `dd` rechtstreeks via `adb shell` verstuurt, raakt het image beschadigd.
- **Ontwikkelaarsmodus en roottoegang zijn permanent**, ook na een fabrieksreset. Panelen met roottoegang die bij eWeLink zijn geregistreerd, [verliezen ook blijvend enkele cloudfuncties](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Vastgelopen op het QR-scherm:** installeer via adb een launcher en maak verbinding met wifi. Open de eWeLink-paneelapp opnieuw en [tik een paar keer op **Activeren**](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Als je het paneel vijf keer uitschakelt bij het Sonoff-logo, wordt het teruggezet naar de fabrieksinstellingen.** Het paneel keert terug naar de herstelfirmware, vaak de versie waarmee het is geleverd. (roottool-issues [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) en [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Herstellus op een 86 PW:** een eigenaar voerde via USB `adb reboot sideload` uit, gevolgd door `adb sideload nspanel-pro-tools-2.1.0-release.apk`. De eigenaar [meldde dat het paneel hierdoor uit de lus kwam](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). Het is onduidelijk of de herstelmodus de app heeft geïnstalleerd.
- **Een update komt niet door de controle:** controleer de vrije ruimte en ga na of het juiste bestand volledig is gekopieerd. Komt een correct bestand nog steeds niet door de controle, dan is er mogelijk sprake van [een verwijderd systeemcertificaat of een defect aan de opslag](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12).
- **Het paneel blijft opnieuw opstarten, de achtergrondverlichting gaat aan en weer uit en de herstelmodus reageert niet:** de opslag is waarschijnlijk defect. Dit is [meestal niet te herstellen](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Rechtstreeks opnieuw flashen:** hiervoor gebruik je RKDumper en Rockchip AndroidTool via USB in de Maskrom-modus. Voor de PX30 moet je van USB-stuurprogramma wisselen. ([roottool-issue 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [tools-issue 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
