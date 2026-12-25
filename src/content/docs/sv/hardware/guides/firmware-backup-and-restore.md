---
title: Säkerhetskopiera och återställ fast programvara
description: Säkerhetskopiera alla partitioner utom userdata på en rootad Tuya TPA10 eller Electron WF1589T över nätverket och återställ en partition med rkdeveloptool.
sidebar:
  label: Säkerhetskopiera och återställ fast programvara
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Säkerhetskopiera en rootad **Tuya TPA10** eller **Electron WF1589T** över nätverket utan USB-kabel. Använd inte de här kommandona på någon annan panel.

Den här sidan innehåller inga fullständiga anvisningar för säkerhetskopiering av andra paneler. Under [Information per panel](#per-panel-notes) hittar du det vi vet om NSPanel Pro, Smatek S9E och Shelly. Om panelen har fastnat, prova först [Få igång en panel som har fastnat](/sv/hardware/guides/rescue-a-stuck-panel/).

<a id="back-up-now"></a>

## Säkerhetskopiera nu

Säkerhetskopian innehåller inte `userdata`, där dina appar, inställningar och filer finns.

1. [Installera adb och anslut till panelen](/sv/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) över nätverket på TCP-port 5555. Den fasta programvaran eller panelens inställning **Håll ADB avstängt** kan blockera anslutningen.
2. Kör `adb shell su 0 id`. Resultatet måste visa `uid=0`, vilket betyder att du har root-åtkomst. Se annars sidan för [TPA10](/sv/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) eller [WF1589T](/sv/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access).
3. Kontrollera att panelen har tillräckligt med ledigt utrymme för den största partitionen utöver `userdata`.
4. Ange panelens adress på första raden. Kör sedan skriptet i `bash` på Linux eller macOS (skriv `bash` först på en Mac). Skriptet har inte testats på Windows.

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

5. Vänta på den sista raden, som börjar med `all`. Utan den är säkerhetskopian inte fullständig.
6. Förvara mappen på en säker plats.

Om skriptet stannar, läs det sista meddelandet. Om kopieringen misslyckas kan en `.img`-fil bli kvar i `/sdcard` på panelen. Ta bort den när du har åtgärdat felet.

<a id="stop-unwanted-updates"></a>

## Stoppa oönskade uppdateringar

Om du pausar uppdateringarna går du också miste om säkerhetsfixarna i dem. [Väg dem mot den åtkomst du riskerar att förlora](/sv/hardware/firmware/#firmware-updates-and-capabilities). En säkerhetskopia räcker inte för att visa att du kan gå tillbaka till en äldre version eller återfå åtkomst.

För att pausa uppdateringar på en **WF1589T**, börja med att [installera adb och ansluta till panelen](/sv/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Inaktivera sedan uppdateringsappen.

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

För att aktivera den igen, ange `IP` på nytt om du har öppnat ett nytt terminalfönster och kör sedan följande kommando.

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

**TPA10** får uppdateringar via `com.smartos.xinch.hardware` och `com.smartos.xinch.setting`, som också styr andra panelfunktioner, bland annat de fysiska knapparna. Låt båda vara aktiverade om du inte har både en tillförlitlig adb-anslutning och [en ersättning för knapparna](/sv/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Annars kan du låsa dig ute.

På en **NSPanel Pro 86P eller 120P** med `4.0.12` väljer du **Inställningar → Om → Blockera uppdateringar av fast programvara** på panelen.

Den här webbplatsen har inga anvisningar för att pausa uppdateringar på NSPanel Pro Gen2 86, Smatek S9E eller Shelly Wall Display.

<a id="if-you-ever-need-to-restore"></a>

## Om du behöver återställa

De här stegen gäller bara TPA10 och WF1589T. Du behöver en bärbar dator och en USB-kabel.

:::danger
Återställningen är experimentell. Ingen har ännu visat att det går att återställa en reservpanel helt. Prova först på en reservpanel om du kan. Skriv aldrig `uboot`, `trust`, en loader eller en partitionstabell, inte ens från din egen säkerhetskopia.
:::

1. Kontrollera att du har en fullständig säkerhetskopia från just den här panelen. Om du saknar en, [ta en säkerhetskopia](#back-up-now) om Android fortfarande startar. Avbryt annars.
2. [Installera rkdeveloptool](#setting-up-rkdeveloptool) på den bärbara datorn.
3. Sätt panelen i Loader-läge.
   - **Android startar och ADB fungerar över nätverket.** Kör följande kommando. Om du har öppnat ett nytt terminalfönster, ange först panelens adress i `IP`.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **En TPA10 startar inte eller ADB fungerar inte över nätverket.** Lossa panelen från väggplattan. Håll in **den fysiska knappen längst ned till höger** medan du ansluter **enbart ström via USB-C**. Tryck inte i det försänkta hålet. En USB-port som ger för lite ström kan i stället starta panelen i Maskrom-läge med svart skärm.
   - **En WF1589T startar inte eller ADB fungerar inte över nätverket.** Avbryt här. Den här guiden kan inte hjälpa dig att sätta panelen i Loader-läge.

4. Anslut panelen till den bärbara datorn via USB och kontrollera läget.

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Fortsätt bara om kommandot listar enbart den här panelen och den är i `Loader`-läge. Om det står `Maskrom`, kör inte `db`, `wl`, `wlx`, `gpt`, `ul` eller `ef`. För att skriva i det läget behövs en loader-fil. Ingen sådan fil har hittats och testats för de här panelerna.

5. Läs [informationen om din panel](#per-panel-notes). Kontrollera partitionsnamnet och att avbildningen är panelens egen säkerhetskopia av just den partitionen.

   Följande exempel återställer `boot` när du kör det i mappen med säkerhetskopian.

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Starta inte om panelen om skrivningen misslyckas. Använd alltid `wlx` och ange partitionens namn när du skriver. Använd inte `wl` för att skriva hela disken eftersom data då kan hamna på fel plats.

<a id="reference"></a>

## Referens

<a id="setting-up-rkdeveloptool"></a>

### Installera rkdeveloptool

1. Förbered datorn.
   - **macOS:** Kör `brew install automake autoconf pkgconf libusb`.
   - **Linux (Debian eller Ubuntu):** Kör `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`.
   - **Windows:** Installera [WSL2](https://learn.microsoft.com/windows/wsl/about) och [`usbipd-win`](https://github.com/dorssel/usbipd-win). Lämna över panelens USB-anslutning till Linux med `usbipd bind` och sedan `usbipd attach --wsl`. Kör Linux-kommandot ovan i WSL2.
2. Bygg verktyget.

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Information per panel

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC `mmcblk2`)

- Öppna Android Recovery genom att hålla in **den fysiska knappen längst ned till höger** när du slår på strömmen via **väggplattan**.
- Radera aldrig `vendor_storage`. Där lagras `tuya.uuid`, `tuya.key`, `tuya.fwkey` och `tuya.cmiit`.
- Blanda aldrig avbildningar av `boot`, `dtbo` och `vbmeta` från olika hårdvarurevisioner, till exempel M2E och M3.

**Electron WF1589T** (rk3576, Android 14, 58,24 GB eMMC `mmcblk1`)

- Testpunkten för Maskrom har ännu inte hittats.

**Smatek S9E** (rk3566, Android 11)

- Prova `adb connect <ip>:5555` innan du använder USB. ADB över nätverket är aktiverat vid uppstart i både `S9_Android_1.0.2` och `S9_Android_1.1.0`.
- I `1.0.2` öppnas återställningsläget efter fem avbrutna uppstarter. Funktionen har tagits bort i `1.1.0`.
- I `1.1.0` ska du ha mer än 100 MB ledigt på `/data`. Om du har mindre utrymme raderar panelen `/data` om uppstarten inte slutförs inom 180 sekunder.
- Koppla från nätspänningen innan du ansluter USB.
- Radera aldrig `vendor_storage`, `security`, `trust` eller `baseparameter`. I `vendor_storage` finns reläets sparade tillstånd.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 och D1, Android 11)

- Shelly publicerar inga fullständiga avbildningar för återställning. På X2i öppnas inte återställningsläget om du slår av och på strömmen fem gånger.
- Lita inte på en säkerhetskopia av en X2i som lästs via USB i Loader-läge. Allt efter de första 32 MiB returneras som utfyllnadsdata utan felmeddelande.
- Skriv aldrig `security` eller `trust` från en annan panel.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) och **Gen2 86** (RK3326-S, Android 11)

Använd inte `rkdeveloptool`. På en 86P eller 120P där Android fortfarande startar kan du installera officiella Sonoff-uppdateringar med seakys [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk). Det finns ingen dokumentation om hur verktyget används för att återställa en säkerhetskopia eller för Gen2 86.

- **Uppdatera över nätverket:** Om panelen är rootad, följ [Skriv fast programvara till en panel](/sv/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440). Metoden har testats på en 120P till och med `4.4.0`. Prova först en senare version på en enda panel som du kan återställa.
- **Använd fast programvara för exakt rätt modell.** En ägares 120P-uppdatering klarade verifieringen på vad som verkar ha varit en 86P, men sedan [återställdes den tidigare versionen](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky varnar för att en Sonoff-uppdatering kan misslyckas vid installationen eller göra att en [annan T6E-variant](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643) inte längre startar.
- **Nedgradera inte från 3.5.0 eller senare till en version före 3.0.0.** Seaky [varnar uttryckligen för att någonsin göra det](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Räkna inte med att panelen avvisar ett äldre paket.
- **Radera aldrig** `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` eller `vendor_storage`. De innehåller identitets- och kalibreringsdata. Om du raderar `vendor_storage` fastnar panelen på [en fabriksskärm på kinesiska med en QR-kod](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Installera aldrig en `.gbl`-fil för EFR32MG21 från Gen 1** på en EFR32MG24-radio från Gen 2.
- **Kopiera en partition:** Skriv med `dd` till en fil på panelen och hämta den sedan med `adb pull`. Om du skickar utdata från `dd` direkt genom `adb shell` förstörs avbildningen.
- **Utvecklarläge och root är permanenta**, även efter en fabriksåterställning. Rootade paneler som registreras med eWeLink [förlorar dessutom vissa molnfunktioner permanent](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Panelen har fastnat på QR-skärmen:** Installera en startapp via adb och anslut till Wi-Fi. Öppna panelappen eWeLink igen och [tryck på **Aktivera** några gånger](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Om du stänger av strömmen fem gånger när Sonoff-logotypen visas fabriksåterställs panelen.** Den återgår till den fasta programvaran för återställning, ofta den version som följde med vid leverans. (Ärende [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) och [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) för roottool)
- **Återställningsslinga på en 86 PW:** En ägare körde `adb reboot sideload` via USB och sedan `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Ägaren [rapporterade att det bröt slingan](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). Det är oklart om återställningsläget installerade appen.
- **En uppdatering klarar inte verifieringen:** Kontrollera det lediga utrymmet och att rätt fil har kopierats i sin helhet. Om en korrekt fil ändå inte klarar verifieringen kan orsaken vara [ett raderat systemcertifikat eller ett fel på lagringsminnet](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12).
- **Panelen startar om i en slinga där bakgrundsbelysningen tänds och sedan släcks och återställningsläget inte svarar:** Lagringsminnet har troligen gått sönder. Det går [oftast inte att återställa panelen](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Omskrivning med en råavbildning:** För detta används RKDumper och Rockchip AndroidTool via USB i Maskrom-läge. PX30 kräver ett byte av USB-drivrutin. ([Ärende 2 för roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [ärende 87 för tools](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
