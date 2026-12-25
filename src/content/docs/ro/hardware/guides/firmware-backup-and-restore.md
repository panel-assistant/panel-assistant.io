---
title: Copierea de siguranță și restaurarea firmware-ului
description: Salvează prin rețea toate partițiile unui Tuya TPA10 sau Electron WF1589T cu acces root, cu excepția partiției userdata, și restaurează o partiție cu rkdeveloptool.
sidebar:
  label: Copierea de siguranță și restaurarea firmware-ului
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Fă prin rețea o copie de siguranță a unui **Tuya TPA10** sau **Electron WF1589T** cu acces root, fără cablu USB. Nu folosi aceste comenzi pe niciun alt panou.

Această pagină nu oferă instrucțiuni pentru copierea de siguranță completă a altor panouri. În [notele pentru fiecare panou](#per-panel-notes) găsești ce se știe despre NSPanel Pro, Smatek S9E și Shelly. Dacă panoul este blocat, încearcă mai întâi pașii din [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/).

<a id="back-up-now"></a>

## Fă acum o copie de siguranță

Copia de siguranță nu include partiția `userdata`, care conține aplicațiile, setările și fișierele tale.

1. [Instalează adb și conectează-te la panou](/ro/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) prin rețea, pe portul TCP 5555. Firmware-ul sau setarea **Menține ADB oprit** a panoului poate bloca această conexiune.
2. Rulează `adb shell su 0 id`. Comanda trebuie să afișeze `uid=0`, ceea ce înseamnă că ai acces root. În caz contrar, consultă pagina [TPA10](/ro/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) sau [WF1589T](/ro/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access).
3. Verifică dacă panoul are suficient spațiu liber pentru cea mai mare partiție în afară de `userdata`.
4. Introdu adresa panoului pe prima linie. Apoi rulează scriptul în `bash` pe Linux sau macOS (pe Mac, tastează mai întâi `bash`). Scriptul nu a fost testat pe Windows.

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

5. Așteaptă ultima linie, care începe cu `all`. Dacă nu apare, copia de siguranță nu este completă.
6. Păstrează dosarul într-un loc sigur.

Dacă scriptul se oprește, citește ultimul mesaj afișat. Dacă operațiunea de copiere eșuează, pe panou poate rămâne un fișier `.img` în `/sdcard`. Șterge-l după ce ai rezolvat problema.

<a id="stop-unwanted-updates"></a>

## Oprirea actualizărilor nedorite

Dacă întrerupi actualizările, nu mai primești nici remedierile de securitate pe care le includ. [Pune în balanță aceste remedieri și accesul pe care l-ai putea pierde](/ro/hardware/firmware/#firmware-updates-and-capabilities). O copie de siguranță nu dovedește că poți reveni la o versiune anterioară sau că poți redobândi accesul.

Pentru a întrerupe actualizările pe un **WF1589T**, [instalează mai întâi adb și conectează-te la panou](/ro/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Apoi dezactivează programul de actualizare.

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

Pentru a-l reactiva, setează din nou `IP` dacă ai deschis o fereastră nouă de terminal, apoi rulează comanda de mai jos.

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

Pe **TPA10**, actualizările vin prin `com.smartos.xinch.hardware` și `com.smartos.xinch.setting`, care gestionează și alte funcții ale panoului, inclusiv butoanele fizice. Lasă-le pe ambele activate, cu excepția cazului în care conexiunea adb este stabilă și ai [o alternativă la butoane](/ro/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Altfel, riști să pierzi accesul la panou.

Pe un **NSPanel Pro 86P sau 120P** cu versiunea `4.0.12`, folosește opțiunea **Setări → Despre → Blochează actualizările de firmware** de pe panou.

Acest site nu oferă instrucțiuni pentru întreruperea actualizărilor pe NSPanel Pro Gen2 86, Smatek S9E sau Shelly Wall Display.

<a id="if-you-ever-need-to-restore"></a>

## Dacă ai nevoie să restaurezi o partiție

Acești pași se aplică numai modelelor TPA10 și WF1589T. Ai nevoie de un laptop și de un cablu USB.

:::danger
Restaurarea este experimentală. Nimeni nu a confirmat încă o recuperare completă pe un panou de rezervă. Dacă poți, încearcă mai întâi pe un panou de rezervă. Nu scrie niciodată `uboot`, `trust`, un program de încărcare sau o tabelă de partiții, nici măcar din propria copie de siguranță.
:::

1. Verifică dacă ai o copie de siguranță completă de pe același panou. Dacă nu ai o copie, [fă una](#back-up-now) dacă Android încă pornește. Dacă nu ai o copie și Android nu mai pornește, oprește-te.
2. [Configurează rkdeveloptool](#setting-up-rkdeveloptool) pe laptop.
3. Treci panoul în modul Loader.
   - **Android pornește și ADB prin rețea funcționează:** rulează comanda de mai jos. Dacă ai deschis o fereastră nouă de terminal, setează mai întâi `IP` la adresa panoului.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **Un TPA10 nu pornește sau ADB prin rețea nu funcționează:** desprinde panoul de placa de perete. Ține apăsat **butonul fizic din dreapta jos** în timp ce conectezi **doar alimentarea USB-C** și nu apăsa butonul ascuns în orificiul mic. Un port USB cu alimentare insuficientă poate porni panoul în modul Maskrom, cu ecranul negru.
   - **Un WF1589T nu pornește sau ADB prin rețea nu funcționează:** oprește-te aici. Acest ghid nu oferă o metodă de trecere în modul Loader în aceste condiții.

4. Cu panoul conectat la laptop prin USB, verifică modul.

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Continuă numai dacă apare un singur panou, cel conectat, în modul `Loader`. Dacă apare `Maskrom`, nu rula `db`, `wl`, `wlx`, `gpt`, `ul` sau `ef`. Scrierea în acest mod necesită un fișier de încărcare care nu a fost încă găsit și testat pentru aceste panouri.

5. Citește [notele](#per-panel-notes) pentru panoul tău. Verifică numele partiției și asigură-te că imaginea este copia de siguranță a acelei partiții de pe același panou.

   Exemplul de mai jos, rulat din dosarul copiei de siguranță, restaurează partiția `boot`.

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Dacă scrierea eșuează, nu reporni panoul. Scrie întotdeauna partiția după nume, cu `wlx`. Nu folosi `wl` pentru a scrie întregul disc, deoarece poate scrie datele în locul greșit.

<a id="reference"></a>

## Informații de referință

<a id="setting-up-rkdeveloptool"></a>

### Configurarea rkdeveloptool

1. Pregătește calculatorul.
   - **macOS:** rulează `brew install automake autoconf pkgconf libusb`.
   - **Linux (Debian sau Ubuntu):** rulează `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`.
   - **Windows:** instalează [WSL2](https://learn.microsoft.com/windows/wsl/about) și [`usbipd-win`](https://github.com/dorssel/usbipd-win). Pune conexiunea USB a panoului la dispoziția mediului Linux cu `usbipd bind`, apoi cu `usbipd attach --wsl`. În WSL2, rulează comanda pentru Linux de mai sus.
2. Compilează programul.

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Note pentru fiecare panou

**Tuya TPA10** (rk3566, Android 11, eMMC de 7,28 GB, `mmcblk2`)

- Pentru a intra în Android Recovery, ține apăsat **butonul fizic din dreapta jos** în timp ce pornești panoul alimentat de la **placa de perete**.
- Nu șterge niciodată `vendor_storage`. Conține `tuya.uuid`, `tuya.key`, `tuya.fwkey` și `tuya.cmiit`.
- Nu combina niciodată imagini `boot`, `dtbo` și `vbmeta` de la revizii hardware diferite, cum ar fi M2E și M3.

**Electron WF1589T** (rk3576, Android 14, eMMC de 58,24 GB, `mmcblk1`)

- Punctul de testare pentru Maskrom nu a fost încă localizat.

**Smatek S9E** (rk3566, Android 11)

- Încearcă `adb connect <ip>:5555` înainte de a folosi USB. ADB prin rețea este activ la pornire atât în `S9_Android_1.0.2`, cât și în `S9_Android_1.1.0`.
- În `1.0.2`, cinci porniri întrerupte deschid modul de recuperare. Versiunea `1.1.0` elimină această funcție.
- În `1.1.0`, păstrează peste 100 MB liberi pe `/data`. Sub acest prag, panoul șterge `/data` dacă nu termină pornirea în 180 de secunde.
- Deconectează alimentarea de la rețeaua electrică înainte de a conecta cablul USB.
- Nu șterge niciodată `vendor_storage`, `security`, `trust` sau `baseparameter`. `vendor_storage` conține starea salvată a releelor.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 și D1, Android 11)

- Shelly nu publică imagini complete de recuperare, iar cinci cicluri de alimentare nu deschid modul de recuperare pe X2i.
- Nu te baza pe o copie de siguranță citită de pe un X2i prin USB în modul Loader. După primii 32 MiB, toate datele returnate sunt octeți de umplutură, fără să se semnaleze vreo eroare.
- Nu scrie niciodată `security` sau `trust` de pe alt panou.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) și **Gen2 86** (RK3326-S, Android 11)

Nu folosi `rkdeveloptool`. Pe un 86P sau 120P pe care Android încă pornește, [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) de la seaky instalează actualizările oficiale Sonoff. Utilizarea acestui instrument pentru restaurarea unei copii de siguranță sau pe Gen2 86 nu este documentată.

- **Actualizare prin rețea:** pe un panou cu acces root, urmează instrucțiunile din [Scrierea firmware-ului pe un panou](/ro/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440), testate pe un 120P până la versiunea `4.4.0` inclusiv. Testează mai întâi orice versiune mai nouă pe un singur panou pe care îl poți recupera.
- **Folosește firmware pentru modelul exact.** Un proprietar a raportat că o actualizare pentru 120P a trecut de verificare pe un panou care pare să fi fost un 86P, apoi [s-a revenit la versiunea anterioară](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky avertizează că o actualizare Sonoff poate eșua la instalare sau poate împiedica pornirea unei [alte variante T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643).
- **Nu trece de la 3.5.0 sau de la o versiune mai nouă la o versiune anterioară celei de 3.0.0.** Seaky [avertizează să nu faci niciodată acest lucru](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Nu te baza pe faptul că panoul va refuza un pachet mai vechi.
- **Nu șterge niciodată** `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` sau `vendor_storage`. Acestea conțin date de identificare și calibrare. Ștergerea `vendor_storage` lasă panoul [pe ecranul din fabrică cu cod QR și text în chineză](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Nu scrie niciodată un fișier `.gbl` pentru EFR32MG21 Gen 1** pe un modul radio EFR32MG24 Gen 2.
- **Copierea unei partiții:** scrie cu `dd` într-un fișier pe panou, apoi folosește `adb pull`. Trimiterea directă a rezultatului comenzii `dd` prin `adb shell` corupe imaginea.
- **Modul pentru dezvoltatori și accesul root sunt permanente**, chiar și după revenirea la setările din fabrică. Panourile cu acces root înregistrate în eWeLink [pierd definitiv și unele funcții din cloud](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Panoul este blocat la ecranul cu cod QR:** instalează un lansator prin adb și conectează panoul la Wi-Fi. Redeschide aplicația eWeLink de pe panou și [apasă de câteva ori pe **Activează**](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Dacă întrerupi alimentarea de cinci ori când apare sigla Sonoff, panoul revine la setările din fabrică.** Revine la firmware-ul de recuperare, adesea versiunea cu care a fost livrat. (Rapoartele [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) și [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) din roottool)
- **Buclă de recuperare pe un 86 PW:** un proprietar a rulat prin USB `adb reboot sideload`, apoi `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Acesta [a raportat că panoul a ieșit din buclă](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). Nu se știe dacă mediul de recuperare a instalat aplicația.
- **O actualizare nu trece de verificare:** verifică spațiul liber și asigură-te că fișierul corect a fost copiat integral. Dacă fișierul este corect, dar verificarea tot eșuează, cauza poate fi [un certificat de sistem șters sau o defecțiune a memoriei de stocare](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12).
- **Panoul repornește în buclă, iluminarea de fundal se aprinde și se stinge, iar modul de recuperare nu răspunde:** probabil că memoria de stocare s-a defectat. În acest caz, [de obicei panoul nu mai poate fi recuperat](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Rescrierea brută a firmware-ului:** se folosesc RKDumper și Rockchip AndroidTool prin USB, în modul Maskrom. PX30 necesită schimbarea driverului USB. ([Raportul 2 din roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [raportul 87 din tools](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
