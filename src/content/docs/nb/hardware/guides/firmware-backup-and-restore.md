---
title: Sikkerhetskopiering og gjenoppretting av fastvare
description: Sikkerhetskopier alle partisjoner unntatt userdata på en Tuya TPA10 eller Electron WF1589T med root-tilgang over nettverket, og gjenopprett en partisjon med rkdeveloptool.
sidebar:
  label: Sikkerhetskopiering og gjenoppretting av fastvare
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Sikkerhetskopier en **Tuya TPA10** eller **Electron WF1589T** med root-tilgang over nettverket uten USB-kabel. Ikke bruk disse kommandoene på andre paneler.

Denne siden beskriver ikke fullstendig sikkerhetskopiering av andre paneler. Under [Merknader for hvert panel](#per-panel-notes) finner du det vi vet om NSPanel Pro, Smatek S9E og Shelly. Hvis panelet har låst seg, prøv først [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/).

<a id="back-up-now"></a>

## Sikkerhetskopier nå

Sikkerhetskopien omfatter ikke `userdata`, der appene, innstillingene og filene dine ligger.

1. [Installer adb og koble til panelet](/nb/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) over nettverket på TCP-port 5555. Fastvaren eller panelinnstillingen **Hold ADB avslått** kan blokkere tilkoblingen.
2. Kjør `adb shell su 0 id`. Resultatet må vise `uid=0`, som betyr at du har root-tilgang. Hvis ikke, se siden for [TPA10](/nb/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) eller [WF1589T](/nb/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access).
3. Sjekk at panelet har nok ledig plass til den største partisjonen utenom `userdata`.
4. Skriv inn panelets adresse på første linje. Kjør deretter skriptet i `bash` på Linux eller macOS (skriv `bash` først på en Mac). Skriptet er ikke testet på Windows.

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

5. Vent på den siste linjen, som begynner med `all`. Uten den er sikkerhetskopien ufullstendig.
6. Oppbevar mappen på et trygt sted.

Hvis skriptet stopper, les den siste meldingen. Hvis kopieringen mislykkes, kan en `.img`-fil bli liggende i `/sdcard` på panelet. Slett den når problemet er løst.

<a id="stop-unwanted-updates"></a>

## Stans uønskede oppdateringer

Når du setter oppdateringer på pause, går du også glipp av sikkerhetsrettelsene de inneholder. [Vei dem opp mot tilgangen du kan miste](/nb/hardware/firmware/#firmware-updates-and-capabilities). En sikkerhetskopi beviser ikke at du kan nedgradere eller få tilbake tilgangen.

For å sette oppdateringer på pause på en **WF1589T** må du først [installere adb og koble til panelet](/nb/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Slå deretter av oppdateringsprogrammet.

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

For å slå det på igjen må du angi `IP` på nytt hvis du har åpnet et nytt terminalvindu. Kjør deretter denne kommandoen.

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

**TPA10** får oppdateringer via `com.smartos.xinch.hardware` og `com.smartos.xinch.setting`. Disse styrer også andre panelfunksjoner, blant annet de fysiske knappene. La begge være på med mindre adb fungerer stabilt og du har [en erstatning for knappene](/nb/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Ellers kan du miste tilgangen til panelet.

På en **NSPanel Pro 86P eller 120P** med `4.0.12` velger du **Innstillinger → Om → Blokker fastvareoppdateringer** på panelet.

Dette nettstedet beskriver ikke hvordan du setter oppdateringer på pause på NSPanel Pro Gen2 86, Smatek S9E eller Shelly Wall Display.

<a id="if-you-ever-need-to-restore"></a>

## Hvis du må gjenopprette

Disse trinnene gjelder bare TPA10 og WF1589T. Du trenger en bærbar PC og en USB-kabel.

:::danger
Gjenoppretting er eksperimentell. Ingen har ennå bekreftet at en fullstendig gjenoppretting fungerer på et reservepanel. Prøv om mulig på et reservepanel først. Skriv aldri `uboot`, `trust`, en oppstartslaster eller en partisjonstabell, selv fra din egen sikkerhetskopi.
:::

1. Sjekk at du har en fullstendig sikkerhetskopi fra akkurat dette panelet. Hvis du mangler en sikkerhetskopi, [ta en](#back-up-now) hvis Android fortsatt starter. Hvis du verken har en sikkerhetskopi eller kan starte Android, må du stoppe.
2. [Sett opp rkdeveloptool](#setting-up-rkdeveloptool) på den bærbare PC-en.
3. Sett panelet i Loader-modus.
   - **Android starter og nettverks-ADB fungerer:** Kjør kommandoen nedenfor. Hvis du har åpnet et nytt terminalvindu, må du først sette `IP` til panelets adresse.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **En TPA10 starter ikke, eller nettverks-ADB fungerer ikke:** Ta panelet av veggplaten. Hold inne **den fysiske knappen nederst til høyre** mens du kobler til **kun strøm via USB-C**. Ikke trykk på den innfelte knappen i det lille hullet. En USB-port med for lite strøm kan i stedet starte panelet i Maskrom-modus med svart skjerm.
   - **En WF1589T starter ikke, eller nettverks-ADB fungerer ikke:** Stopp her. Denne veiledningen kan ikke hjelpe deg med å sette panelet i Loader-modus.

4. Koble panelet til den bærbare PC-en med USB og sjekk modusen.

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Stopp med mindre listen viser bare dette panelet i `Loader`-modus. Hvis det står `Maskrom`, må du ikke kjøre `db`, `wl`, `wlx`, `gpt`, `ul` eller `ef`. Skriving i denne modusen krever en fil med en oppstartslaster som ennå ikke er funnet og testet for disse panelene.

5. Les [merknadene](#per-panel-notes) for panelet ditt. Sjekk partisjonsnavnet og at avbildningen er en sikkerhetskopi av denne partisjonen fra akkurat dette panelet.

   Dette eksemplet gjenoppretter `boot` når du kjører det i mappen med sikkerhetskopien.

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Hvis skrivingen mislykkes, må du ikke starte panelet på nytt. Skriv alltid etter partisjonsnavn med `wlx`. Ikke bruk `wl` til å skrive hele disken, siden data da kan havne på feil sted.

<a id="reference"></a>

## Oppslagsdel

<a id="setting-up-rkdeveloptool"></a>

### Sett opp rkdeveloptool

1. Klargjør datamaskinen.
   - **macOS:** Kjør `brew install automake autoconf pkgconf libusb`.
   - **Linux (Debian eller Ubuntu):** Kjør `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`.
   - **Windows:** Installer [WSL2](https://learn.microsoft.com/windows/wsl/about) og [`usbipd-win`](https://github.com/dorssel/usbipd-win). Gi Linux tilgang til panelets USB-tilkobling med `usbipd bind` og deretter `usbipd attach --wsl`. Kjør Linux-kommandoen ovenfor i WSL2.
2. Bygg verktøyet.

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Merknader for hvert panel

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC `mmcblk2`)

- Hold inne **den fysiske knappen nederst til høyre** mens du slår på strømmen fra **veggplaten** for å åpne Android Recovery.
- Slett aldri `vendor_storage`. Der ligger `tuya.uuid`, `tuya.key`, `tuya.fwkey` og `tuya.cmiit`.
- Bland aldri avbildninger av `boot`, `dtbo` og `vbmeta` fra ulike maskinvarerevisjoner, for eksempel M2E og M3.

**Electron WF1589T** (rk3576, Android 14, 58,24 GB eMMC `mmcblk1`)

- Testpunktet for Maskrom er ennå ikke funnet.

**Smatek S9E** (rk3566, Android 11)

- Prøv `adb connect <ip>:5555` før du prøver USB. Nettverks-ADB er aktivert ved oppstart i både `S9_Android_1.0.2` og `S9_Android_1.1.0`.
- I `1.0.2` åpner fem avbrutte oppstarter gjenopprettingsmodus. Denne funksjonen er fjernet i `1.1.0`.
- I `1.1.0` må du ha mer enn 100 MB ledig på `/data`. Med mindre ledig plass enn dette sletter panelet `/data` hvis oppstarten ikke fullføres innen 180 sekunder.
- Koble fra nettstrømmen før du kobler til USB.
- Slett aldri `vendor_storage`, `security`, `trust` eller `baseparameter`. `vendor_storage` inneholder den lagrede relétilstanden.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 og D1, Android 11)

- Shelly publiserer ingen fullstendige gjenopprettingsavbildninger. På X2i åpnes ikke gjenopprettingsmodus selv om du slår strømmen av og på fem ganger.
- Ikke stol på en sikkerhetskopi fra X2i som er lest over USB i Loader-modus. Alt etter de første 32 MiB erstattes med fyll data uten feilmelding.
- Skriv aldri `security` eller `trust` fra et annet panel.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) og **Gen2 86** (RK3326-S, Android 11)

Ikke bruk `rkdeveloptool`. På en 86P eller 120P som fortsatt starter Android, kan du installere offisielle Sonoff-oppdateringer med seakys [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk). Det er ikke dokumentert hvordan verktøyet brukes til å gjenopprette en sikkerhetskopi eller på Gen2 86.

- **Oppdater over nettverket:** På et panel med root-tilgang følger du [Skriv fastvare til et panel](/nb/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440). Fremgangsmåten er testet på en 120P til og med `4.4.0`. Prøv nyere versjoner først på ett panel du kan gjenopprette.
- **Bruk fastvare for nøyaktig riktig modell.** Hos en eier besto en 120P-oppdatering kontrollen på det som ser ut til å ha vært en 86P, før oppdateringen [ble rullet tilbake](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky advarer om at installasjonen av en Sonoff-oppdatering kan mislykkes eller føre til at en [annen T6E-variant](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643) ikke starter.
- **Ikke nedgrader fra 3.5.0 eller nyere til en versjon eldre enn 3.0.0.** Seaky [advarer mot å gjøre dette under noen omstendigheter](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Ikke regn med at panelet avviser en eldre pakke.
- **Slett aldri** `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` eller `vendor_storage`. De inneholder identitets- og kalibreringsdata. Hvis du sletter `vendor_storage`, blir panelet stående [på en kinesisk fabrikkskjerm med QR-kode](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Skriv aldri en `.gbl`-fil for Gen 1 EFR32MG21** til en Gen 2 EFR32MG24-radio.
- **Kopier en partisjon:** Bruk `dd` til å skrive til en fil på panelet, og hent den deretter med `adb pull`. Hvis du sender utdata fra `dd` direkte gjennom `adb shell`, blir avbildningen ødelagt.
- **Utviklermodus og root-tilgang er permanente**, selv etter en tilbakestilling til fabrikkinnstillingene. Paneler med root-tilgang som er registrert hos eWeLink, [mister også noen skyfunksjoner permanent](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Panelet står fast på QR-skjermen:** Installer en startapp via adb og koble til Wi-Fi. Åpne eWeLink-panelappen igjen og [trykk på **Aktiver** noen ganger](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Hvis du slår av strømmen ved Sonoff-logoen fem ganger, tilbakestilles panelet til fabrikkinnstillingene.** Panelet går tilbake til gjenopprettingsfastvaren, ofte versjonen det ble levert med. (Roottool-sak [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) og [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Løkke i gjenopprettingsmodus på en 86 PW:** En eier kjørte `adb reboot sideload` over USB og deretter `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Eieren [rapporterte at panelet kom ut av løkken](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). Det er uklart om gjenopprettingsmodusen installerte appen.
- **En oppdatering består ikke kontrollen:** Sjekk ledig plass og at riktig fil ble kopiert i sin helhet. Hvis en korrekt fil fortsatt ikke består kontrollen, kan årsaken være [et slettet systemsertifikat eller svikt i lagringsmediet](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12).
- **Panelet starter om igjen i en løkke der baklyset tennes og slukker, og gjenopprettingsmodusen ikke svarer:** Lagringsmediet har sannsynligvis sviktet. Da [kan panelet vanligvis ikke reddes](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Skriv fastvaren på nytt i råformat:** Her brukes RKDumper og Rockchip AndroidTool over USB i Maskrom-modus. På PX30 må du bytte USB-driver. ([Roottool-sak 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [Tools-sak 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
