---
title: Sikkerhedskopiering og gendannelse af firmware
description: Sikkerhedskopiér alle partitioner undtagen userdata på en Tuya TPA10 eller Electron WF1589T med rootadgang via netværket, og gendan en partition med rkdeveloptool.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Sikkerhedskopiering og gendannelse af firmware
  order: 3
---

Sikkerhedskopiér en **Tuya TPA10** eller **Electron WF1589T** med rootadgang via dit netværk uden USB-kabel. Brug ikke disse kommandoer på andre paneler.

Denne side indeholder ingen vejledning i fuld sikkerhedskopiering af andre paneler. Under [Bemærkninger til de enkelte paneler](#per-panel-notes) kan du se, hvad vi ved om NSPanel Pro, Smatek S9E og Shelly. Hvis panelet sidder fast, så prøv først [Få et fastlåst panel i gang igen](/da/hardware/guides/rescue-a-stuck-panel/).

<a id="back-up-now"></a>

## Tag en sikkerhedskopi nu

Sikkerhedskopien omfatter ikke `userdata`, hvor dine apps, indstillinger og filer ligger.

1. [Installér adb, og opret forbindelse til panelet](/da/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) via netværket på TCP-port 5555. Firmwaren eller panelets indstilling **Hold ADB deaktiveret** kan blokere forbindelsen.
2. Kør `adb shell su 0 id`. Kommandoen skal vise `uid=0`, som betyder, at du har rootadgang. Ellers skal du se siden om [TPA10](/da/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) eller [WF1589T](/da/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access).
3. Kontrollér, at panelet har ledig plads til den største partition bortset fra `userdata`.
4. Indsæt panelets adresse på første linje. Kør derefter scriptet i `bash` på Linux eller macOS (skriv først `bash` på en Mac). Scriptet er ikke afprøvet på Windows:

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

5. Vent på den sidste linje, som begynder med `all`. Uden den er sikkerhedskopien ikke komplet.
6. Opbevar mappen et sikkert sted.

Hvis scriptet stopper, så læs den sidste meddelelse. En mislykket kopiering kan efterlade en `.img`-fil i `/sdcard` på panelet. Slet den, når problemet er løst.

<a id="stop-unwanted-updates"></a>

## Stop uønskede opdateringer

Når du sætter opdateringer på pause, går du også glip af sikkerhedsrettelserne. [Afvej dem mod den adgang, du risikerer at miste](/da/hardware/firmware/#firmware-updates-and-capabilities). En sikkerhedskopi beviser ikke, at du kan nedgradere eller få adgangen tilbage.

Hvis du vil sætte opdateringer på pause på en **WF1589T**, skal du først [installere adb og oprette forbindelse til panelet](/da/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Deaktivér derefter opdateringsappen:

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

Hvis du vil aktivere den igen, skal du angive `IP` på ny, hvis du har åbnet et nyt terminalvindue, og derefter køre:

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

**TPA10** modtager opdateringer via `com.smartos.xinch.hardware` og `com.smartos.xinch.setting`, som også styrer andre funktioner på panelet, herunder de fysiske knapper. Lad begge være aktiveret, medmindre adb virker pålideligt, og du har [en erstatning for knapperne](/da/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Ellers risikerer du at miste adgangen til panelet.

På en **NSPanel Pro 86P eller 120P** med `4.0.12` skal du vælge **Indstillinger → Om → Bloker firmwareopdateringer** på panelet.

Dette websted har ingen vejledning i at sætte opdateringer på pause på NSPanel Pro Gen2 86, Smatek S9E eller Shelly Wall Display.

<a id="if-you-ever-need-to-restore"></a>

## Hvis du får brug for at gendanne

Disse trin gælder kun TPA10 og WF1589T. Du skal bruge en bærbar computer og et USB-kabel.

:::danger
Gendannelse er eksperimentel. Ingen har endnu påvist, at en fuld gendannelse virker på et reservepanel. Hvis du har mulighed for det, så prøv først på et reservepanel. Skriv aldrig `uboot`, `trust`, en loader eller en partitionstabel, heller ikke fra din egen sikkerhedskopi.
:::

1. Kontrollér, at du har en komplet sikkerhedskopi fra netop dette panel. Hvis du mangler en sikkerhedskopi, og Android stadig starter, så [tag en sikkerhedskopi](#back-up-now). Hvis du mangler en sikkerhedskopi, og Android ikke starter, skal du stoppe.
2. [Konfigurér rkdeveloptool](#setting-up-rkdeveloptool) på den bærbare computer.
3. Sæt panelet i Loader-tilstand:
   - **Android starter, og ADB virker via netværket:** Kør denne kommando. Hvis du har åbnet et nyt terminalvindue, skal du først sætte `IP` til panelets adresse.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **En TPA10 starter ikke, eller ADB virker ikke via netværket:** Tag panelet af vægbasen. Hold den **nederste højre fysiske knap** nede, mens du **kun tilslutter strøm via USB-C**. Tryk ikke på den forsænkede knap i det lille hul. En USB-port, der leverer for lidt strøm, kan i stedet få panelet til at starte i Maskrom-tilstand med sort skærm.
   - **En WF1589T starter ikke, eller ADB virker ikke via netværket:** Stop her. Denne vejledning kan ikke hjælpe dig med at sætte panelet i Loader-tilstand.

4. Tilslut panelet til den bærbare computer via USB, og kontrollér tilstanden:

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Stop, medmindre listen kun viser dette panel i `Loader`-tilstand. Hvis der står `Maskrom`, må du ikke køre `db`, `wl`, `wlx`, `gpt`, `ul` eller `ef`. Skrivning i denne tilstand kræver en loaderfil, som endnu ikke er fundet og afprøvet på disse paneler.

5. Læs [bemærkningerne](#per-panel-notes) til dit panel. Kontrollér partitionsnavnet, og bekræft, at imaget er sikkerhedskopien af netop den partition fra dette panel.

   Dette eksempel gendanner `boot`, når du kører det i mappen med sikkerhedskopien:

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Hvis skrivningen mislykkes, må du ikke genstarte panelet. Skriv altid efter partitionsnavn med `wlx`. Brug ikke `wl` til at skrive hele disken, da det kan placere data det forkerte sted.

<a id="reference"></a>

## Opslag

<a id="setting-up-rkdeveloptool"></a>

### Opsætning af rkdeveloptool

1. Gør computeren klar:
   - **macOS:** Kør `brew install automake autoconf pkgconf libusb`.
   - **Linux (Debian eller Ubuntu):** Kør `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`.
   - **Windows:** Installér [WSL2](https://learn.microsoft.com/windows/wsl/about) og [`usbipd-win`](https://github.com/dorssel/usbipd-win). Overdrag panelets USB-forbindelse til Linux med `usbipd bind` og derefter `usbipd attach --wsl`. Kør Linux-kommandoen ovenfor i WSL2.
2. Kompilér værktøjet:

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Bemærkninger til de enkelte paneler

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC `mmcblk2`)

- Hold den **nederste højre fysiske knap** nede ved opstart med strøm **fra vægbasen** for at åbne Android Recovery.
- Slet aldrig `vendor_storage`. Her ligger `tuya.uuid`, `tuya.key`, `tuya.fwkey` og `tuya.cmiit`.
- Bland aldrig `boot`-, `dtbo`- og `vbmeta`-images fra forskellige hardwarerevisioner som M2E og M3.

**Electron WF1589T** (rk3576, Android 14, 58,24 GB eMMC `mmcblk1`)

- Testpunktet til Maskrom er endnu ikke fundet.

**Smatek S9E** (rk3566, Android 11)

- Prøv `adb connect <ip>:5555` før USB. ADB via netværket er aktiveret ved opstart på både `S9_Android_1.0.2` og `S9_Android_1.1.0`.
- På `1.0.2` åbner fem afbrudte opstarter gendannelsestilstanden. Denne funktion er fjernet i `1.1.0`.
- På `1.1.0` skal du sørge for, at der er mere end 100 MB ledig plads på `/data`. Er der mindre plads, sletter panelet `/data`, hvis opstarten ikke er færdig inden for 180 sekunder.
- Afbryd netspændingen, før du tilslutter USB.
- Slet aldrig `vendor_storage`, `security`, `trust` eller `baseparameter`. Den gemte relætilstand ligger i `vendor_storage`.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 og D1; Android 11)

- Shelly udgiver ingen fulde gendannelsesimages, og på X2i åbner gendannelsestilstanden ikke, selv om du slukker og tænder fem gange.
- Stol ikke på en sikkerhedskopi fra en X2i, der er udlæst via USB i Loader-tilstand. Efter de første 32 MiB returneres kun fylddata uden fejlmeddelelse.
- Skriv aldrig `security` eller `trust` fra et andet panel.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) og **Gen2 86** (RK3326-S, Android 11)

Brug ikke `rkdeveloptool`. På en 86P eller 120P, hvor Android stadig starter, kan seakys [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) installere officielle Sonoff-opdateringer. Der er ingen dokumentation for brug af værktøjet til at gendanne en sikkerhedskopi eller til Gen2 86.

- **Opdatering via netværket:** På et panel med rootadgang skal du følge [Skriv firmware til et panel](/da/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440). Fremgangsmåden er afprøvet på en 120P til og med `4.4.0`. Afprøv først en nyere version på ét panel, du kan gendanne.
- **Brug firmware til den nøjagtige model.** Hos en ejer bestod en 120P-opdatering kontrollen på det, der tilsyneladende var en 86P. Derefter blev opdateringen [rullet tilbage](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky advarer om, at installationen af en Sonoff-opdatering kan mislykkes eller gøre en [anden T6E-variant](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643) ude af stand til at starte.
- **Nedgradér ikke fra 3.5.0 eller nyere til en version før 3.0.0.** Seaky [advarer mod nogensinde at gøre det](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Regn ikke med, at panelet afviser en ældre pakke.
- **Slet aldrig** `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` eller `vendor_storage`. De indeholder identitets- og kalibreringsdata. Hvis du sletter `vendor_storage`, bliver panelet [stående på en kinesisk QR-skærm fra fabrikken](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Flash aldrig en Gen 1 EFR32MG21-`.gbl`-fil** på en Gen 2 EFR32MG24-radio.
- **Kopiering af en partition:** Skriv med `dd` til en fil på panelet, og hent den derefter med `adb pull`. Hvis du sender output fra `dd` direkte gennem `adb shell`, bliver imaget beskadiget.
- **Udviklertilstand og rootadgang er permanente**, selv efter en fabriksnulstilling. Paneler med rootadgang, der er registreret hos eWeLink, [mister desuden permanent nogle cloudfunktioner](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Panelet sidder fast på QR-skærmen:** Installér en launcher via adb, og opret forbindelse til Wi-Fi. Genåbn eWeLink-panelappen, og [tryk på **Aktivér** nogle gange](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Hvis du slukker fem gange, mens Sonoff-logoet vises, nulstilles panelet til fabriksindstillingerne.** Det vender tilbage til sin gendannelsesfirmware, ofte den version, det blev leveret med. (roottool-sager [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) og [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Løkke i gendannelsestilstand på en 86 PW:** En ejer kørte `adb reboot sideload` via USB og derefter `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Ejeren [rapporterede, at panelet kom ud af løkken](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). Det er uklart, om gendannelsestilstanden installerede appen.
- **En opdatering består ikke kontrollen:** Kontrollér, at der er ledig plads, og at den rigtige fil er kopieret i sin helhed. Hvis en korrekt fil stadig ikke består kontrollen, kan årsagen være [et slettet systemcertifikat eller en fejl i lageret](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12).
- **Panelet genstarter i en løkke, baggrundslyset tændes og slukkes, og gendannelsestilstanden reagerer ikke:** Lageret er sandsynligvis defekt. Det [kan som regel ikke afhjælpes](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Direkte genskrivning af flashlageret:** Her bruges RKDumper og Rockchip AndroidTool via USB i Maskrom-tilstand. På PX30 skal du skifte USB-driver. ([roottool-sag 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [tools-sag 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
