---
title: Copierea de siguranță și restaurarea firmware-ului
description: Salvează prin rețea toate partițiile unui panou de perete Rockchip cu acces root și restaurează o partiție în modul Loader cu rkdeveloptool.
sidebar:
  label: Copierea de siguranță și restaurarea firmware-ului
  order: 3
---

Tuya TPA10 și Electron WF1589T nu au combinația obișnuită de butoane Android pentru recuperare. Instrucțiunile care încep cu „ține apăsate butoanele de reducere a volumului și de pornire” nu se aplică. Aceste panouri folosesc protocolul Loader de la Rockchip. Dacă panoul a rămas cu ecranul negru, cu o aplicație blocată sau într-o buclă de pornire, încearcă pașii din [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/) înainte de a lucra la nivel de partiții.

Copierea de siguranță nu scrie în partiții, dar imaginile pot fi mari. Operațiunea se face prin rețea, fără schimbarea modului de pornire, necesită acces root și stochează temporar fiecare imagine în spațiul de stocare partajat al panoului. Vezi [Copierea de siguranță a partițiilor](#back-up-now). Înainte de a începe, verifică dacă panoul are suficient spațiu liber pentru cea mai mare partiție. Restaurarea este mai complicată, necesită un cablu USB și un laptop și rămâne experimentală până când recuperarea integrală este verificată pe un exemplar de rezervă.

Procedura obișnuită în modul Loader folosește `rkdeveloptool`, un program cu sursă deschisă care rulează pe mai multe platforme. Vechile programe ale producătorului, `RKDevTool` și `AndroidTool`, au interfață grafică și rulează doar pe Windows. `rkdeveloptool` rulează pe Linux, macOS sau pe Windows prin WSL2. Pentru Sonoff NSPanel Pro se folosesc alte instrumente, specifice modelului, descrise în [Note pentru fiecare panou](#per-panel-notes).

:::note
Comenzile de mai jos se aplică numai configurațiilor partițiilor de pe TPA10 și WF1589T cu acces root, consemnate în [Note pentru fiecare panou](#per-panel-notes). Nu le folosi pe un ZHICAI SMT1019 sau ZX-SMT156 fără acces root, pe un Shelly Wall Display ori pe un dispozitiv cu profil Generic ale cărui caracteristici nu au fost stabilite. Pașii de restaurare nu au fost testați pe un panou adus în stare de nefuncționare. Recuperarea din Maskrom nu este documentată, deoarece nu a fost identificat un fișier de încărcare verificat pentru modelul respectiv.
:::

<a id="back-up-now"></a>

## Copierea de siguranță a partițiilor

Citește toate partițiile direct de pe panoul pornit, prin rețea. Comenzile nu scriu în partiții și nu schimbă modul de pornire. Înainte de a începe, verifică accesul root prin metoda documentată, `su 0`, și confirmă că te poți conecta la adresa panoului prin [adb](https://developer.android.com/tools/adb), pe portul TCP 5555. Firmware-ul sau setarea <span lang="en">**Keep ADB off**</span> (Menține ADB oprit) poate lăsa ADB prin rețea dezactivat. Dacă aceste condiții sunt îndeplinite, copierea de siguranță nu necesită USB.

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

Păstrează dosarul într-un loc sigur. Salvează apoi primii 8 MiB ai memoriei eMMC pentru a păstra informații suplimentare despre structura datelor de pornire. Această copie brută a începutului memoriei flash **nu este** un fișier Rockchip MiniLoader și nu trebuie transmisă comenzii `rkdeveloptool db`.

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
**Ce ai salvat.** Ai salvat toate partițiile cu nume și ai verificat mărimea fiecăreia față de valoarea raportată de `blockdev --getsize64`. Copia include încărcătorul de pornire (`uboot`, `trust`, `security`), sistemul (`boot`, `recovery`, `super` și celelalte partiții) și datele tale (`userdata`, care poate fi foarte mare). La fiecare rulare, scriptul scrie într-un dosar nou, cu data în nume, fără să modifice copiile anterioare. Scriptul refuză o listă incompletă sau cu partiții a căror cale nu poate fi determinată. Se oprește la prima partiție pe care nu o poate citi, copia sau verifica după mărime. Imaginea primește numele final numai după ce mărimea ei a fost confirmată. Dacă o partiție nu a putut fi salvată, copia de pe panou se păstrează. Șterge-o din `/sdcard` după ce ai rezolvat problema. Copia de siguranță este completă numai când scriptul afișează ultimul mesaj. Comenzile necesită metoda `su 0`, verificată pe TPA10 și WF1589T. Familia cipului nu garantează accesul root. NSPanel Pro folosește [instrumente specifice modelului](#per-panel-notes).
:::

<a id="stop-unwanted-updates"></a>

## Oprirea actualizărilor nedorite

Consultă [recomandările privind securitatea și funcțiile firmware-ului](/ro/hardware/firmware/#firmware-updates-and-capabilities) (în engleză) înainte de a decide dacă amâni o actualizare a producătorului. O copie de siguranță nu dovedește că poți reveni la o versiune anterioară sau că poți redobândi accesul. Dacă alegi să întrerupi actualizările automate pe un **WF1589T**, comanda de mai jos dezactivează programul de actualizare. Comanda `pm enable` îl reactivează.

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
Aplicația de actualizare diferă în funcție de panou. **WF1589T** folosește `com.elclcd.otaupdater`. **TPA10** nu are o aplicație dedicată, așa că urmărește actualizările trimise de Tuya. Vezi [Note pentru fiecare panou](#per-panel-notes).
:::

<a id="if-you-ever-need-to-restore"></a>

## Dacă ai nevoie să restaurezi o partiție

Restaurarea scrie pe panou și necesită **un cablu USB conectat la un calculator** și programul `rkdeveloptool`. Adu un laptop lângă panou. Poate fi necesar să dai jos panoul de pe perete pentru a ajunge la portul USB. Vezi [Configurarea rkdeveloptool](#setting-up-rkdeveloptool) pentru pregătirea inițială. Verifică modelul panoului și copia de siguranță și stabilește dacă Android încă pornește și permite o conexiune funcțională prin ADB în rețea.

1. **Ce panou ai?** Pentru NSPanel Pro 86P sau 120P, folosește [instrumentele specifice modelului](#per-panel-notes). Nu folosi `rkdeveloptool` pentru aceste modele. Pentru TPA10 sau WF1589T, continuă.
2. **Ai o copie de siguranță verificată**, cu mărimea fiecărui fișier comparată cu valoarea returnată de `blockdev --getsize64`? Dacă nu, oprește-te și fă mai întâi o copie urmând pașii de mai sus, care doar citesc partițiile.
3. **Android încă pornește?** Dacă da și te poți conecta prin ADB în rețea, urmează procedura de mai jos în modul Loader. Rulează `adb reboot loader`, confirmă modul `Loader` cu `rkdeveloptool ld`, restaurează partiția după nume cu `wlx`, apoi repornește panoul cu `rd`.
4. **Dacă Android nu pornește**, oprește-te. Intrarea în Maskrom prin intervenție fizică nu a fost verificată pe TPA10 sau WF1589T, așa că ghidul nu oferă o procedură pentru intrarea în acest mod. Un dispozitiv deja aflat în Maskrom apare în rezultatul comenzii `rkdeveloptool ld`. Pentru a scrie din Maskrom trebuie însă un MiniLoader verificat, specific modelului și memoriei. Nu avem un astfel de fișier pentru niciunul dintre panourile documentate aici. În Maskrom, limitează-te la observare. Rulează `ld` pentru a confirma modul și nu rula `db`, `wl`, `wlx`, `gpt`, `ul` sau `ef`. Acest ghid nu documentează scrierea din Maskrom, nici măcar cu un MiniLoader verificat pe un exemplar de rezervă.

**Android pornește și te poți conecta prin ADB în rețea.** Treci în modul Loader prin această conexiune, apoi scrie imaginea partiției pe panou prin USB.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Oprește-te dacă `ld` nu afișează exact un dispozitiv, dacă acel dispozitiv nu este panoul tău sau dacă modul afișat nu este `Loader`. Confirmă și numele partiției, precum și faptul că imaginea este copia verificată a acelei partiții, realizată de pe același panou. Doar după aceste verificări scrie imaginea și repornește.

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**Panoul nu pornește.** Oprește-te aici. Nu a fost verificat cum se poate trece un TPA10 sau un WF1589T în Maskrom. Dacă panoul se află deja în Maskrom, `rkdeveloptool ld` îl va afișa. Pentru a putea scrie din Maskrom este necesar mai întâi un MiniLoader valid pentru modelul și memoria respectivă. Pentru aceste panouri nu a fost încă obținut și testat printr-o restaurare un asemenea fișier.

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
Imaginea brută `idb_head.img` salvată la copierea de siguranță nu înlocuiește un Rockchip MiniLoader. Nu o redenumi `loader.bin` și nu o transmite comenzii `rkdeveloptool db`. Până la extragerea sau obținerea unui fișier de încărcare, confirmarea autenticității sale și verificarea lui pe un exemplar de rezervă, singura procedură de restaurare documentată este cea de mai sus, cu intrare în modul Loader prin software.
:::

<a id="reference"></a>

## Informații de referință

Secțiunile de mai jos oferă explicații și informații de referință. Nu sunt necesare pentru realizarea copiei de siguranță.

<a id="setting-up-rkdeveloptool"></a>

### Configurarea rkdeveloptool

Este necesară doar pentru [restaurare](#if-you-ever-need-to-restore). `rkdeveloptool` este înlocuitorul cu sursă deschisă pentru vechile instrumente Rockchip, care funcționau doar pe Windows. Comunică cu panoul prin USB folosind [libusb](https://libusb.info), așa că îl poți rula pe laptopul pe care îl ai deja.

| Calculatorul tău | Funcționează?                                                  | Cum                                                                                                                                                                                                                                             |
| ---------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS            | Da                                                             | `brew install automake autoconf libusb`, apoi compilează conform instrucțiunilor de mai jos                                                                                                                                                     |
| Windows          | Da, prin [WSL2](https://learn.microsoft.com/windows/wsl/about) | Instalează [`usbipd-win`](https://github.com/dorssel/usbipd-win). Folosește `usbipd bind` și `usbipd attach --wsl` pentru a pune dispozitivul USB la dispoziția mediului Linux din WSL2, apoi compilează în WSL2 după instrucțiunile de mai jos |
| Linux            | Da, nativ                                                      | Compilează conform instrucțiunilor de mai jos. Regula udev `99-rk-rockusb.rules` permite accesul la USB                                                                                                                                         |
| Windows, nativ   | Doar soluția veche                                             | Interfața grafică veche `RKDevTool.exe` și un driver special. Evită această variantă și folosește WSL2                                                                                                                                          |

Compilează folosind aceleași comenzi pe toate platformele.

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<a id="docker-on-a-linux-host"></a>

#### Docker pe o gazdă Linux

Pe o gazdă Linux poți rula programul dintr-un container, fără a-l compila pe gazdă.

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

Docker Desktop pe macOS și Windows nu are acces la USB, deoarece rulează într-o mașină virtuală. Metoda cu container funcționează doar pe Linux.

:::note
Cu o conexiune ADB funcțională prin rețea, pe portul TCP 5555, poți face copia de siguranță a unui panou cu acces root și poți trece în modul Loader fără USB. Pașii cu `rkdeveloptool` necesită USB și un laptop lângă panou.
:::

<a id="rkdeveloptool-commands"></a>

### Comenzile rkdeveloptool

Comenzile de mai jos provin din ajutorul programului. Rulează `rkdeveloptool -h` pentru a confirma că apar în versiunea ta.

| Comandă                            | Rol                                                                                                                                                 |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ld`                               | Afișează dispozitivele conectate și modul fiecăruia, `Loader` sau `Maskrom`                                                                         |
| `rfi` / `rid` / `rcb`              | Citește informațiile despre memoria flash, identificatorul și capacitatea acesteia                                                                  |
| `ppt`                              | Afișează tabela de partiții cu numele, adresa [LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) de început și mărimea fiecărei partiții |
| `rl <BeginSec> <SectorLen> <File>` | **Citește** un interval LBA și îl salvează într-un fișier pentru o copie de siguranță pe calculator                                                 |
| `wl <BeginSec> <File>`             | Scrie un fișier la o adresă LBA brută, pentru utilizare avansată                                                                                    |
| `wlx <PartitionName> <File>`       | **Scrie** un fișier într-o partiție identificată prin nume. Este opțiunea mai sigură pentru restaurare                                              |
| `db <Loader>`                      | Încarcă un fișier de încărcare pe un dispozitiv aflat în **Maskrom**                                                                                |
| `ul <Loader>`                      | Actualizează încărcătorul din memoria flash                                                                                                         |
| `gpt <table>`                      | Scrie o tabelă de partiții [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)                                                                |
| `ef`                               | Șterge memoria flash                                                                                                                                |
| `rd [subcode]`                     | Resetează dispozitivul, adică îl repornește                                                                                                         |

<a id="why-these-panels-need-special-steps"></a>

### De ce aceste panouri au nevoie de pași speciali

TPA10 și WF1589T au cipuri [Rockchip](https://en.wikipedia.org/wiki/Rockchip) (rk3566 și rk3576) și pornesc din memoria [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Nu toate panourile compatibile au această configurație. Instrucțiunile obișnuite pentru Android nu funcționează pe aceste două modele din următoarele motive.

- **Nu au butoane.** Instrucțiunile de tipul „ține apăsate butoanele de reducere a volumului și de pornire pentru a intra în [fastboot](https://en.wikipedia.org/wiki/Fastboot) sau în modul de recuperare” nu se aplică.
- **Nu folosesc fastboot.** Rockchip folosește propriul protocol USB, _rockusb_, cu două [moduri de scriere a firmware-ului](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools).
  - **Loader**, accesibil prin software cu `adb reboot loader`, fără să apeși vreun buton. Restaurările obișnuite folosesc acest mod.
  - **Maskrom**, un mod de salvare în memoria ROM a cipului, care funcționează chiar dacă încărcătorul de pornire a fost șters. La pornire, memoria RAM nu este configurată, astfel că accesul la partiții necesită un MiniLoader valid, specific modelului. Copia brută a începutului memoriei eMMC nu este un astfel de încărcător. Acest ghid nu oferă o procedură de scriere din Maskrom.

Cum se trece între moduri

- **Android rulează.** Dacă ai acces root și o conexiune ADB funcțională prin rețea, poți face o copie a partițiilor doar prin citire, fără să schimbi modul. Prin aceeași conexiune, `adb reboot loader` trece panoul în modul Loader.
- **Modul Loader.** `rkdeveloptool ld` afișează `Loader`. `wlx` restaurează o partiție după nume, iar `rkdeveloptool rd` repornește panoul în Android.
- **Modul Maskrom.** Accesul se face doar prin intervenție fizică. Orificiul de pe TPA10 este doar un posibil punct de acces, iar punctul de testare de pe WF1589T nu a fost localizat. `ld` afișează modul, fără să scrie nimic. Orice operațiune de scriere (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) necesită un MiniLoader verificat, specific modelului. Un astfel de fișier încă nu a fost obținut, deci scrierea nu este documentată aici.

**Acest ghid descrie restaurarea doar din modul Loader.** Pentru intrarea prin software, Android trebuie să pornească și conexiunea ADB prin rețea trebuie să funcționeze. Fă o copie de siguranță cât timp panoul funcționează și încă ai acces. Pentru recuperarea din Maskrom lipsește în continuare un fișier de încărcare verificat.

<a id="per-panel-notes"></a>

### Note pentru fiecare panou

Tabelele de partiții au fost citite de pe exemplare funcționale.

**Tuya TPA10** (rk3566, Android 11, eMMC de 7,28 GB, `mmcblk2`). Acces root prin `su 0`. Port USB-C. Partiții: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Când ADB nu este disponibil, ține apăsat **butonul fizic din dreapta jos** în timp ce conectezi **doar alimentarea USB-C**, cu panoul desprins de placa de perete. Astfel intri în modul Loader Rockchip pentru `rkdeveloptool`. Un port USB cu alimentare insuficientă poate duce la modul Maskrom, cu ecranul negru. Nu te baza pe orificiul îngropat. Dacă ții apăsat **butonul fizic din dreapta jos** la pornirea alimentării de la **placa de perete**, intri în Android Recovery (de acolo, `adb reboot fastboot` intră în fastboot). Nu șterge niciodată `vendor_storage`, care conține `tuya.uuid`, `tuya.key`, `tuya.fwkey` și `tuya.cmiit`, și nu scrie seturi incompatibile de `boot`, `dtbo` și `vbmeta` între revizii hardware TPA10, cum ar fi M2E și M3.

**Smatek S9E** (rk3566, Android 11). ADB prin rețea pe portul TCP 5555 este activ la pornire în `S9_Android_1.0.2` și `S9_Android_1.1.0`. Încearcă `adb connect <ip>:5555` înainte de recuperarea prin USB. U-Boot din `1.0.2` păstrează declanșarea recuperării prin `smatekrepair`/`user_reboot_count` după cinci porniri întrerupte, iar **U-Boot din `1.1.0` elimină `smatekrepair`**. În `1.1.0`, `/system/bin/storage_detection.sh` scrie `--wipe_data` în `/cache/recovery/command` și repornește în modul de recuperare dacă spațiul liber din `/data` rămâne sub 100 MB și pornirea nu se termină în 180 s. Păstrează suficient spațiu liber. Deconectează alimentarea de la rețea înainte de a conecta USB-OTG și nu șterge niciodată `vendor_storage` (conține starea releelor `ralaysave`), `security`, `trust` sau `baseparameter`.

**Shelly Wall Display V2** (X2i `Jenna`, X1i `Cally`, XL `Blake`, `Maverick`, `Dayna`; Rockchip PX30/RK3326-S/RK3566, Android 11). Shelly nu publică imagini oficiale complete de recuperare Rockchip, iar U-Boot pentru X2i/V2 nu include recuperarea `smatekrepair` la cinci cicluri de alimentare. **Citire eronată în modul Loader de la 32 MiB:** prin USB, în modul Loader Rockchip, X2i (`Jenna`) returnează fără avertisment octeți de umplutură `0xCC` pentru fiecare sector începând de la LBA absolut `65536` (`32.0 MiB`), deși raportează codul de ieșire `0`. Citirea partiției `boot` (la LBA `51200`) se trunchiază după 7 MiB, iar copiile `recovery`, `super`, `stback` și `userdata` sunt corupte. Verifică întotdeauna octeții de identificare și structura imaginilor. Codul de ieșire `0` nu confirmă integritatea copiei. Nu scrie niciodată `security` sau `trust` de pe o unitate pe alta.

**Electron WF1589T** (rk3576, Android 14, eMMC de 58,24 GB, `mmcblk1`). Acces root prin `su 0`. Aplicația de actualizare este `com.elclcd.otaupdater`. Punctul de testare pentru Maskrom nu a fost încă localizat. Partiții: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) și **Gen2 86** (RK3326-S, Android 11). Folosește instrumentele consacrate ale lui seaky, [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) și [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk), în locul `rkdeveloptool`. Al doilea include restaurarea firmware-ului. Informațiile de mai jos provin din analiza firmware-ului și din discuțiile lui seaky:

- **Nu șterge niciodată partițiile de identitate sau de calibrare:** păstrează intacte `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` și spațiul Rockchip `vendor_storage` (`/dev/vendor_storage`). În `vendor_storage`, poziția **7** conține șirul licenței (elementele 4 și 5 sunt adresele MAC), poziția **8** conține ID-ul produsului (`SN-RKPX30-NSP-01`), poziția **11** păstrează starea releelor la pornire pe Gen 2, iar poziția **15** conține contorul `smatekrepair` pentru cinci porniri. Ștergerea acestui spațiu face ca panoul să pornească la un ecran de fabrică în chineză, cu cod QR. Nu copia niciodată partiții prin ieșirea standard a `adb shell dd`: conversia PTY din `\n` în `\r\n` corupe imaginile. Scrie întotdeauna cu `dd` într-un fișier și preia-l cu `adb pull`. Nu scrie fișiere `.gbl` pentru radioul EFR32MG21 Gen 1 pe un radio EFR32MG24 Gen 2. ([Problema 1 din roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Actualizări OTA cu `uncrypt` prin LAN, cu panoul montat:** partiția `/data` nu este criptată, astfel că panourile cu root pot aplica arhivele ZIP OTA din fabrică prin ADB de rețea, fără USB. Rulează `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`, scrie `--update_package=@/cache/recovery/block.map` în `/cache/recovery/command` și rulează `reboot recovery`. Trecerea de la `3.x` la `4.0.12` și apoi la `4.9.x` păstrează `/data`, ADB și Panel Assistant. Vezi [ghidul de firmware NSPanel Pro](/ro/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Recuperarea din ecranul cu cod QR fără rescrierea firmware-ului.** Instalează manual un lansator prin adb, conectează panoul la Wi-Fi, redeschide aplicația eWeLink de pe panou și apasă de câteva ori <span lang="en">**Activate**</span> (Activează). Licența se configurează din nou prin internet, iar panoul își revine. ([Raportul 9 din roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Cinci cicluri de alimentare**, cu întreruperea alimentării de cinci ori când apare sigla Sonoff, readuc panoul la setările din fabrică și la firmware-ul din _partiția de recuperare_. Deseori este versiunea cu care a fost livrat panoul. De exemplu, un exemplar cu 2.3 revine la 1.7, deoarece actualizările prin rețea nu se scriu și în partiția de recuperare. ([Rapoartele 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) și [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) din roottool)
- **Nu se poate reveni la o versiune anterioară prin actualizare**, din cauza unei restricții Android pentru actualizările OTA. **Modul pentru dezvoltatori și accesul root sunt permanente** și persistă după revenirea la setările din fabrică. Dispozitivele cu root înregistrate în eWeLink pierd permanent și unele funcții din cloud. ([Raportul 1 din roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Semne că memoria eMMC poate fi defectă.** Panoul repornește în buclă, iluminarea de fundal se aprinde și se stinge, iar modul de recuperare nu răspunde. Un alt semn este că verificarea eșuează la scrierea unui fișier cunoscut ca fiind valid. Oricare dintre aceste situații indică o posibilă defecțiune eMMC sau un certificat de sistem șters. De obicei, panoul nu mai poate fi recuperat. ([Rapoartele 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) și [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12) din roottool)
- Rescrierea brută a firmware-ului folosește **RKDumper și Rockchip AndroidTool** prin USB, în modul Maskrom. PX30 necesită o ajustare a driverului USB. În modul de recuperare, adb identifică panoul cu `product/model/device = px30_evb`, afișat ca `rockchipplatform … recovery`. ([Raportul 2 din roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [raportul 87 din tools](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Buclă de recuperare pe un NSPanel Pro 86 PW.** Un proprietar a raportat că panoul a intrat într-o buclă după ceea ce părea a fi o actualizare automată. Panoul era conectat prin USB și apărea ca `recovery` în `adb devices -l`. Proprietarul spune că a ieșit din buclă după ce a rulat `adb reboot sideload`, apoi `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Nu se știe dacă mediul de recuperare a instalat APK-ul. ([Raportul proprietarului despre recuperare](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Folosește firmware pentru modelul exact.** Un proprietar a raportat că o actualizare pentru 120P a trecut de verificare pe panoul lui NSPanel Pro, care pare să fi fost un 86P. Mediul de recuperare a revenit la starea anterioară în timpul instalării. Seaky avertizează și că o actualizare Sonoff poate eșua la instalare pe o altă variantă T6E sau poate împiedica acea variantă să mai pornească. ([Raportul despre anularea actualizării pentru 120P](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [discuția despre firmware-ul T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<a id="safety-notes"></a>

### Măsuri de siguranță

- Restaurează partiția după **nume** (`wlx`) pentru a evita erorile de calcul al decalajului la adresarea directă a sectoarelor. Confirmă numele exact al partiției, imaginea și modelul panoului înainte de scriere.
- Evită scrierea brută a întregului disc (`wl` la sectorul 0). Protocolul rockusb are o particularitate de adresare, cu un decalaj de `0x2000` sectoare. Folosește `wlx` și `rl` pentru fiecare partiție în parte.
- Nu scrie `uboot`, `trust`, un fișier de încărcare sau o tabelă de partiții fără o copie de siguranță verificată, un MiniLoader autentic pentru modelul respectiv și un plan de restaurare deja verificat pe un exemplar de rezervă.
- Dacă poți, încearcă restaurarea pe un exemplar de rezervă înainte de a o face pe un panou montat pe perete.

<a id="open-gaps"></a>

### Ce rămâne de verificat

Avem nevoie de ajutor pentru următoarele verificări și documentarea lor.

- Confirmarea **intrării în Maskrom** pe fiecare panou. Trebuie stabilit dacă orificiul de pe TPA10 este pentru resetare sau pentru Maskrom și unde se află punctul de testare de pe WF1589T.
- Documentarea modului de obținere sau extragere a **fișierului de încărcare** pentru fiecare panou, o condiție necesară pentru recuperarea din Maskrom.
- Un **test complet de aducere în stare de nefuncționare și restaurare** pe un exemplar de rezervă, pentru validarea pașilor de restaurare.
