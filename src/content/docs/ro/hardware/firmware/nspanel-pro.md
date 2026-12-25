---
title: Alegerea și instalarea firmware-ului pentru Sonoff NSPanel Pro
description: Ce firmware să alegi pentru un panou Sonoff NSPanel Pro cu Home Assistant și cum să îl instalezi.
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Folosește doar [fișierele de firmware](/ro/hardware/firmware/builds/) pentru modelul tău. **86P** are un ecran pătrat de 480×480, iar **120P** are un ecran înalt de 750×1334.

[Gen2 86](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/), cu ecran pătrat și două relee, este un model diferit, pe care nu îl prezentăm aici. [Verifică diferențele dintre modele](/ro/hardware/panels/sonoff/#variants-86p-and-120p) înainte de a descărca firmware-ul.

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## Alegerea versiunii pentru un panou cu Home Assistant

- **Ultimele versiuni 3.x** păstrează funcția Web Shortcut și sunt potrivite dacă folosești panoul doar pentru a afișa un tablou de bord. Un tablou de bord modern poate necesita o [actualizare a WebView](/ro/hardware/panels/sonoff/#webview-update-this-first).
- **4.0.12** este alegerea prudentă pentru aplicațiile instalate direct. Pentru a rămâne la această versiune, selectează **Setări → Despre → Blochează actualizările de firmware** pe panou.
- **Versiunile mai noi** adaugă funcții de la producător. Verifică [problemele raportate](#what-changes-by-version), apoi testează mai întâi pe un singur panou pe care îl poți recupera. Aici nu s-a instalat nicio versiune ulterioară versiunii 4.4.0.

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## Instalarea firmware-ului pe panou (verificată pe dispozitiv până la 4.4.0 inclusiv)

Procedura funcționează prin rețea și păstrează aplicațiile, setările, ADB și versiunea actualizată a WebView. A fost folosită pentru a actualiza un 120P de la 3.7.1 la 4.0.12, apoi la 4.4.0.

Ai nevoie de un computer cu `adb` și de un [panou cu acces root](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access). Înainte de a rula comenzile, setează `DEV=<panel-ip>:5555` folosind adresa panoului tău.

<a id="pick-your-files"></a>

### Alege fișierele

Un ROM complet conține întregul firmware. Un pachet diferențial actualizează firmware-ul de la o versiune precisă la alta.

- **De la 3.x sau una dintre primele versiuni 4.0.x:** instalează mai întâi ROM-ul complet 4.0.12. Pentru o versiune mai nouă, instalează apoi pachetul diferențial de la 4.0.12 la versiunea dorită.
- **La o altă versiune 3.x:** folosește pachete diferențiale. Nu s-a găsit niciun ROM complet pentru versiunile 3.x ulterioare versiunii 3.0.0.
- **De la 4.0.12 sau o versiune ulterioară:** caută în [indexul versiunilor](/ro/hardware/firmware/builds/) un pachet diferențial de la versiunea instalată la cea dorită.
- **Versiunile care actualizează doar aplicațiile** nu au pachet diferențial pentru ROM. Printre acestea se numără 4.5.3 pe 86P și 4.6.2 pe ambele modele.

<a id="flash"></a>

### Instalează firmware-ul

:::danger
Nu folosi niciodată firmware pentru celălalt model. Nu reveni niciodată de la 3.5.0 sau o versiune ulterioară la o versiune anterioară versiunii 3.0.0 ([avertisment de la seaky, unul dintre dezvoltatorii care întrețin proiectul în comunitate](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Fă o copie de siguranță înainte de instalare.
:::

1. **Verifică panoul.** Rulează următoarele comenzi cu `adb -s $DEV shell`:

   - Rezultatul comenzii `getprop ro.product.version` începe cu `NSPanel120P` pe un 120P. Pe un 86P începe cu `NSPanel86P` sau `s6_android`. Numărul care urmează nu este versiunea firmware-ului.
   - `getprop ro.build.display.id` afișează versiunea firmware-ului.
   - `getprop ro.crypto.state` trebuie să returneze `unsupported`.
   - `su` trebuie să funcționeze.

2. **Fă o copie de siguranță a fiecărei partiții, cu excepția `userdata`.** Include `STSN`, `keypart` și `smatek`, care conțin datele de identificare ale panoului.

   - Pe panou, ca root, rulează `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img`, înlocuind `<p>` cu numele partiției. Apoi copiază fișierul cu `adb pull`.
   - Verifică dacă dimensiunea fișierului corespunde valorii returnate de `blockdev --getsize64`.
   - Nu transfera o partiție în flux prin `adb exec-out` sau `adb shell ... dd`. Această metodă corupe copia de siguranță fără niciun avertisment.

3. **Copiază arhiva ZIP cu firmware-ul pe panou.** Oprește-te dacă suma de control diferă de cea a copiei de pe computer.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Aplică actualizarea:** înainte de a continua, compară rezultatul comenzii `head` cu valorile din comentariul de pe aceeași linie.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   Panoul repornește și afișează progresul instalării. Instalarea unui ROM complet durează aproximativ 5 minute, iar cea a unui pachet diferențial aproximativ 13 minute. Panoul repornește apoi automat.

5. **Reconectează-te și verifică versiunea** cu `getprop ro.build.display.id`.

6. **Instalează pachetul diferențial, dacă ai nevoie de el,** repetând pașii de la 3 la 5. Pachetele diferențiale pentru versiunile ulterioare versiunii 4.4.0 sunt experimentale.

<a id="what-changes-by-version"></a>

## Ce se schimbă de la o versiune la alta

„Raportat” înseamnă că proprietarii au semnalat comportamentul respectiv. Multe dintre situațiile raportate nu au fost reproduse aici. O liniuță indică faptul că modelul nu a fost precizat. Folosește versiunea afișată în eWeLink.

[Jurnalul de modificări Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) prezintă funcțiile oferite de producător.

| Firmware                                                                                                                    | Model     | Ce poți observa                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 și versiunile 1.x ulterioare                                                                                          | 86P       | Raportat: shell-ul preinstalat are [mai puține comenzi](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Verifică ce comenzi ai la dispoziție înainte de a te baza pe scripturi sau pe instrucțiunile de creare a copiilor de siguranță. ([Note despre BusyBox](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))                       |
| 1.10.0 și versiunile ulterioare                                                                                             | 86P       | Raportat: [o singură atingere aprinde ecranul](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Aplicațiile [nu primesc gesturi tactile](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470) cât timp ecranul este stins.                                                                                                                    |
| Aproximativ de la 3.0.0 la 3.4 (raportările diferă)                                                                         | 86P       | Raportat: senzorul de proximitate trece de la mai multe niveluri de distanță, observate la 1.11.0, la [doar aproape/departe](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352).                                                                                                                                                                                                                  |
| De la 3.5 la 3.7                                                                                                            | –         | Raportat: după o [actualizare eșuată](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11), panoul a afișat un meniu de recuperare care cerea folosirea butoanelor de volum și de pornire.                                                                                                                                                                                                                                |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Permite instalarea directă a aplicațiilor, acceptă F-Droid și include Termux. Funcția Web Shortcut este eliminată treptat, așa că ai nevoie de o aplicație instalată pentru a afișa un tablou de bord.                                                                                                                                                                                                                            |
| Primele versiuni 4.x                                                                                                        | –         | Raportat: când s-a folosit altă aplicație pentru ecranul de pornire, [gateway-ul Zigbee a rămas offline](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958) până la pornirea aplicației preinstalate sau la rularea [scriptului de pornire al producătorului](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164) ca root. Panel Assistant folosește acest script. |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Raportat: reporniri aleatorii, probleme la pornire, nefuncționarea economizorului de ecran cât timp rulează aplicația Home Assistant Companion, un [buton flotant](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924) care nu poate fi ascuns și un [strat suprapus pentru testarea atingerilor](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16) care dispare după teste.            |
| 4.0.12                                                                                                                      | 86P, 120P | Pe 86P revine [detectarea proximității pe mai multe niveluri](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984). Raportat: 120P indică în continuare [doar aproape/departe](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182).                                                                                                                                  |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Adaugă Matter Bridge și partajează dispozitivele Zigbee cu Home Assistant prin MQTT. Raportat: după repornirea brokerului, entitățile nu mai afișează valori până la următoarea modificare a fiecăreia.                                                                                                                                                                                                                           |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Adaugă comutarea între aplicații, opțiunea de a alege aplicația pentru ecranul de pornire și pornirea automată. Raportat: blocări, reporniri și refacerea mai lentă a rețelei Zigbee.                                                                                                                                                                                                                                             |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | Adaugă prin MQTT entități pentru ecran, difuzor și nivelul de lumină. Raportat: dificultăți la atingerea comenzilor și resetarea programelor de încălzire la modificarea configurației.                                                                                                                                                                                                                                           |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | Adaugă aprinderea ecranului la apropiere și permite, prin MQTT, înregistrarea cu microfonul și redarea la difuzor. 120P indică în continuare doar aproape/departe. Raportat: încălzirea nu se oprește la temperatura setată, iar senzorul de proximitate produce un ticăit. Dezactivarea sunetelor la atingere sau a senzorului de proximitate poate opri ticăitul.                                                               |
| 4.5.1 și 4.5.2                                                                                                              | 86P, 120P | Raportat: reporniri în buclă la intervale de aproximativ 10 până la 60 de minute.                                                                                                                                                                                                                                                                                                                                                 |
| 4.6.0                                                                                                                       | –         | Adaugă un portal web local.                                                                                                                                                                                                                                                                                                                                                                                                       |
| 4.7.0                                                                                                                       | –         | Raportat: [dispozitivele secundare pierd conexiunea](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) după actualizare. O repornire a rezolvat problema pentru unele dispozitive, dar nu pentru toate.                                                                                                                                                                                                               |
| 4.8.0                                                                                                                       | –         | Nu s-au găsit opinii de la utilizatori. Stabilitatea este necunoscută.                                                                                                                                                                                                                                                                                                                                                            |

Dacă senzorul de proximitate se comportă diferit după o actualizare, pornește configurarea ghidată a acestuia în Panel Assistant.

Pentru Ethernet prin USB, [un proprietar](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) a reușit să folosească două adaptoare pe un 120P, fără să precizeze versiunea firmware-ului. Un adaptor Ugreen nu a funcționat pe panoul său 86P cu versiunile 2.2 și 3.5.

<a id="cdn-url-scheme"></a>

## Structura adreselor URL ale CDN-ului

Ai nevoie de aceste informații doar dacă vrei să verifici personal o adresă de descărcare.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Model    | SoC      | `<channel>`          | Numele fișierului diferențial   |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

`<INDEX>` este un număr de serie atribuit fiecărei versiuni și nu poate fi dedus din numărul versiunii. Toate pachetele diferențiale care duc la aceeași versiune au același index.

Verifică o adresă:

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

Dacă primești eroarea **403**, versiunea poate exista în continuare la o altă adresă.
