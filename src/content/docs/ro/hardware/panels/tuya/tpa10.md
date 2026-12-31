---
title: Tuya TPA10
description: Activează ADB și înlocuiește versiunea veche de WebView pe Tuya TPA10, un panou de perete de 10,1 inchi cu procesor Rockchip rk3566, și verifică ce funcționează pe fiecare versiune de firmware.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 inchi, 1920 × 1200
support: Complet
root: 'Depinde de firmware. Controlul complet al hardware-ului a fost verificat cu utilitarul root pe 2.6.8-beta.33. Proprietarii spun că pe 3.6.023 nu există acces root, iar aplicația funcționează fără el.'
webview_ships_with: 'Chromium 83 pe versiunea testată 2.6.8-beta.33, 141.0.7390.111 pe 3.6.023 (potrivit unui proprietar)'
webview_can_reach: 'Chromium 156.0.8078.47 verificat pe 2.6.8-beta.33 după înlocuirea WebView cu acces root și o actualizare cu aceeași semnătură. Nu s-a stabilit o limită maximă definitivă.'
released: '2023-08 (estimare)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Denumirea din catalogul Tuya'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Denumirea din magazine și din registrul FCC'
  - brand: Tuya
    name: 'T2E'
    note: 'Denumirea modelului în ofertele comerciale și pe platformele de vânzări'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'Denumirea din oferta MOES, SKU CCP-TY10. Un proprietar spune că dispozitivul din cutie este un TPA10-M2E'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Verifică versiunea de firmware a panoului înainte de a începe. Acești pași au fost testați pe un dispozitiv cu Android 11 și [acces root](/ro/hardware/guides/root-access/), cu versiunea `2.6.8-beta.33`.

1. Pe această versiune, [activează ADB prin USB](#gaining-adb-and-root-access).
2. [Înlocuiește WebView](#webview-update-this-first), motorul de browser care afișează tabloul de bord. Versiunea preinstalată este prea veche pentru un tablou de bord Home Assistant actual.
3. [Instalează aplicația pentru panou](/ro/install/installing-ha-paneld/).

Pe firmware-ul `3.6.023`, WebView este suficient de nou și nu ai nevoie de acces root, dar panoul refuză instalarea aplicațiilor prin ADB. Începând cu 1.1.0-rc2, Panel Assistant [instalează aplicația prin aplicația Fișiere a panoului](#install-on-firmware-36023) și îți spune ce să apeși.

Pentru orice altă versiune, citește mai întâi [Firmware și acces root](#firmware-and-root-access). Este posibil să nu ai acces root, iar pașii pentru WebView îl necesită.

Nu intenționezi să obții acces root? Verifică [ce funcționează fără acces root](#using-panel-assistant-without-root) înainte de a cumpăra panoul sau de a instala aplicația.

TPA10 se vinde și sub denumirile TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX și SmartOS Xinch. ID-ul FCC este [2A789-TPA10](https://fccid.io/2A789-TPA10), înregistrat sub denumirea „Control Panel MAX”. Numele pachetelor aplicațiilor producătorului încep cu `com.smartos.xinch`.

<a id="gaining-adb-and-root-access"></a>

## Obținerea accesului adb și root

Acești pași au fost verificați pe `2.6.8-beta.33`. Ai nevoie de un computer cu [`adb`](/ro/hardware/tools/) și de un cablu USB. Portul USB-C poate alimenta panoul când acesta este desprins de placa de montare de pe perete.

**1. Activează Opțiuni pentru dezvoltatori.** Deschide Setări, apoi _Despre_ și atinge de șapte ori numărul versiunii sau al compilării.

**2. Deschide aplicația de diagnosticare Tuya** din Opțiuni pentru dezvoltatori (textul aplicației este doar în chineză). Cât timp aplicația este deschisă, ADB prin USB funcționează fără parola ADB a panoului.

**3. Conectează cablul USB și verifică accesul root.** Nu apăsa butonul ascuns în orificiul de lângă portul USB-C.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Oprește-te aici dacă a doua comandă nu afișează `uid=0`.

**4. Menține ADB activ după repornire.** Salvează scriptul de mai jos ca `persist-adb.sh`.

Înlocuiește linia `PASTE` cu conținutul fișierului `~/.android/adbkey.pub` de pe fiecare computer pe care îl vei folosi, câte o cheie pe linie.

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

Lasă aplicația de diagnosticare deschisă și rulează scriptul:

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Conectează-te prin Wi-Fi.** Cu panoul conectat la Wi-Fi, rulează `adb connect <panel-ip>:5555` de pe unul dintre computerele respective.

Resetarea la setările din fabrică șterge această configurație, așa că rulează din nou scriptul după resetare.

Metoda propusă de comunitate pentru obținerea parolei „Enable ADB” [nu a funcționat](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) pe dispozitivul testat.

:::danger
Dacă dezactivezi prea devreme pachetele `com.smartos.xinch.*` ale producătorului, poți pierde accesul la panou. Lasă acest pas la final, după ce conexiunea ADB este stabilă și ai o soluție pentru a înlocui butoanele fizice. Aplicația pentru panou oferă acțiunile **Înapoi** și **Tablou de bord**, precum și entități pentru iluminarea butoanelor și pentru LED.
:::

Dacă ADB încă funcționează, poți [reactiva un pachet dezactivat](/ro/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) cu `pm enable`.

<a id="webview-update-this-first"></a>

## WebView: actualizează-l mai întâi

Versiunea WebView preinstalată pe `2.6.8-beta.33` este **Chrome 83**. Acești pași o înlocuiesc cu **LineageOS System WebView 150** și necesită acces root. Nu s-a verificat nicio metodă de înlocuire fără acces root, iar Panel Assistant nu poate face această primă înlocuire pentru tine. Pe firmware-ul `3.6.023`, acești pași nu sunt necesari. Proprietarii spun că vine cu WebView 141.

La prima încercare, o simplă comandă `adb install -r` eșuează cu eroarea `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. O versiune `com.google.android.webview` se instalează, dar nu este selectată niciodată.

Înainte de a începe, [fă o copie de siguranță a firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/).

**1. Descarcă WebView** pe computer:

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Conectează-te și verifică accesul root.** Lasă acest terminal deschis pe tot parcursul procedurii.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Dezactivează verity** o singură dată, dacă sistemul panoului nu a fost modificat niciodată.

Conectează mai întâi cablul USB. `adb root` funcționează mai fiabil prin USB decât prin rețea. Comanda de mai jos repornește panoul, așa că repetă apoi pasul 2.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Copiază noua versiune WebView pe panou și fă copii de siguranță ale fișierelor vechi.** Continuă doar dacă ambele copii de siguranță au fost create cu succes.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Înlocuiește fișierul WebView.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Șterge din `packages.xml` intrarea versiunii vechi de WebView.** Nu edita manual fișierul și oprește-te dacă scriptul semnalează o eroare.

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. Copiază fișierul înapoi și repornește panoul.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Verifică motorul de browser.** Deschide pe panou orice pagină care afișează identificatorul browserului (user agent) și caută `Chrome/150.0.7871.63`.

Setările WebView din Android pot afișa în continuare `83.0.4103.120` chiar dacă înlocuirea a reușit.

**Dacă apar probleme**, copiază fișierele de rezervă de la pasul 4 în locațiile inițiale, apoi repornește panoul:

- `/data/local/tmp/webview.bak` în `/product/app/webview/webview.apk`
- `/data/local/tmp/packages.xml.bak` în `/data/system/packages.xml`

Folosește aceleași comenzi `mount`, `chown`, `chmod` și `restorecon` ca la pașii 5 și 7. Dacă panoul nu răspunde, consultă [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/).

Versiunile mai noi de LineageOS System WebView se instalează cu `adb install -r`. Actualizarea la **156.0.8078.47** a funcționat pe versiunea de firmware testată. [Cromite 147](/ro/hardware/tools/) este o soluție de rezervă, dar în acest caz trebuie să atingi ecranul pentru a porni fluxurile video ale camerelor.

Dacă afișezi mai multe carduri cu imagini în direct de la camere la 720p, se pot pierde cadre. Folosește fluxuri cu rezoluție mai mică sau mai puține carduri cu redare automată.

<a id="firmware-and-root-access"></a>

## Firmware și acces root

Nu s-au găsit note de lansare ale producătorului pentru versiunile de firmware ale acestui panou. Cu excepția versiunii `2.6.8-beta.33`, informațiile din tabel provin de la proprietari.

| Firmware            | Acces root și WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `2.6.8-beta.33`     | Testată. Versiune `userdebug` cu `su` în shell.                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `2.8.0beta9`        | [Un proprietar](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) folosește această versiune pe un panou cu acces root. [Un altul](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) descrie un firmware `userdebug` pentru TPA10 care include `su`, dar împiedică aplicațiile să îl folosească.                                                                                                         |
| `2.9.604`           | [Actualizarea producătorului](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) a eliminat `su`, a dezactivat `adb root` și a restaurat versiunea mai veche de WebView preinstalată. Rezultatele cu Magisk diferă: [acces root restabilit](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346), [acces root pierdut la a doua pornire](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`           | [Un proprietar de TPA10-M3](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) semnalează că `su` lipsește, comanda `adb disable-verity` este respinsă și semnătura WebView nu corespunde.                                                                                                                                                                                                                                                                 |
| Alte versiuni `3.x` | [Un proprietar de TPA10-M2A](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) spune că parola ADB a funcționat, dar nu i-a oferit acces root.                                                                                                                                                                                                                                                                                                            |
| `3.6.023`           | [Doi proprietari de TPA10-M2E](https://github.com/panel-assistant/android/issues/249) spun că nu au acces root, că versiunea WebView este 141.0.7390.111 și că instalările prin ADB eșuează cu eroarea `SHELL Not Allowed`. Aplicația [se instalează din aplicația Fișiere](#install-on-firmware-36023).                                                                                                                                                                                   |

Dacă depinzi de accesul root sau de o versiune WebView instalată în locul celei originale, [evită actualizarea producătorului](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540) dacă nu poți confirma că le păstrează.

Înainte de a schimba firmware-ul, citește [notele despre copiile de siguranță și recuperarea panoului TPA10](/ro/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Nu șterge niciodată `vendor_storage` și nu combina niciodată fișiere `boot`, `dtbo` și `vbmeta` de la revizii hardware diferite, precum M2E și M3.

Un furnizor indică modelele TPA10-M2E și TPA10-M2U drept [compatibile cu interfoanele de bloc](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). Un proprietar spune că videointerfonul livrat împreună cu panoul [nu mai funcționează după schimbarea firmware-ului sau după resetare](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="install-on-firmware-36023"></a>

### Instalare pe firmware-ul 3.6.023

Acest firmware refuză instalarea oricărei aplicații prin ADB și afișează eroarea `SHELL Not Allowed`. Aplicația Fișiere a panoului poate totuși instala aplicații fără acces root. spsneo a descoperit metoda, iar Jonnyboyraver a folosit-o pentru a instala Panel Assistant 1.0.11, fiecare pe propriul TPA10-M2E ([android #249](https://github.com/panel-assistant/android/issues/249)). Noi nu am testat metoda.

[Ghidul lui spsneo](https://diy.spsneo.com/tpa10-home-assistant/) arată cum să activezi ADB pe acest firmware și include parola necesară. Începând cu 1.1.0-rc2, după ce activezi ADB, [instalează ca de obicei](/ro/install/installing-ha-paneld/) și urmează instrucțiunile din mesajul despre aplicația Fișiere.

Dacă folosești o versiune anterioară sau dacă Panel Assistant nu poate deschide aplicația Fișiere, instalează manual. Ai nevoie de un computer cu [`adb`](/ro/hardware/tools/) și de un cablu USB.

1. Descarcă fișierul `.apk` al aplicației pentru panou din [cea mai recentă versiune](https://github.com/panel-assistant/android/releases/latest) și redenumește-l `panel-assistant.apk`.
2. Activează ecranul panoului, apoi copiază fișierul pe panou, permite aplicației Fișiere să instaleze aplicații și deschide-o:

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. Pe panou, atinge **☰**, **TPA10**, **Download**, apoi fișierul, apoi **Instalează** și **Deschide**. Nu folosi comanda rapidă **Downloads**. Dacă atingi fișierul acolo, nu se întâmplă nimic. Dacă **TPA10** nu apare, atinge **⋮**, apoi **Afișează stocarea internă**.
4. Acordă aplicației permisiunile necesare, inclusiv cea de a-și instala propriile actualizări:

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. În setările Android ale panoului, acordă aplicației permisiunea **Afișare peste alte aplicații**, pentru ca ecranul să poată deveni complet negru. Activează serviciul de accesibilitate al aplicației pentru butoanele laterale.
6. La final, șterge copia și retrage permisiunea acordată aplicației Fișiere. Acest pas este recomandarea noastră și nu apare în relatările proprietarilor:

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Adaugă panoul](/ro/install/installing-ha-paneld/#over-the-network) în Home Assistant.

Pentru actualizări ar trebui apoi să fie suficientă o singură atingere pe panou. Nimeni nu a raportat încă o actualizare pe acest firmware, așa că te rugăm să [ne spui cum a decurs a ta](https://github.com/panel-assistant/android/issues/249).

Jonnyboyraver spune că funcționează pornirea și oprirea ecranului, reglarea luminozității, cele patru butoane laterale, detectarea proximității, măsurarea luminii ambientale și capturile foto de la cameră. Pe acest firmware, aplicația nu poate controla LED-ul sau iluminarea butoanelor. Firmware-ul Tuya continuă să modifice luminozitatea și volumul când apeși un buton lateral. Tabloul de bord a reapărut automat după întreruperea completă a alimentării.

<a id="using-panel-assistant-without-root"></a>

### Utilizarea Panel Assistant fără acces root

Firmware-ul trebuie să permită instalarea aplicațiilor sau să permită aplicației Fișiere să le instaleze, ca pe [`3.6.023`](#install-on-firmware-36023).

**Tabloul de bord:** versiunea WebView preinstalată pe `2.6.8-beta.33` este [prea veche pentru un tablou de bord actual](/ro/hardware/guides/home-assistant-frontend-floor/) și nu s-a verificat nicio metodă de înlocuire fără acces root. Proprietarii spun că versiunea de pe `3.6.023` este suficient de nouă. Tabelul acoperă celelalte funcții. Este posibil ca versiunile mai noi să nu ofere toți senzorii sau toate permisiunile de mai jos.

| Funcție                                                                 | Fără acces root                                                                                                                                 |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Proximitate și lumină ambientală                                        | Funcționează                                                                                                                                    |
| Temperatura și umiditatea din cameră                                    | Funcționează începând cu versiunea 1.1 a aplicației pentru panou                                                                                |
| Luminozitatea ecranului                                                 | Necesită permisiunea **Modificarea setărilor sistemului**                                                                                       |
| Cele patru butoane laterale și Înapoi                                   | Necesită activarea funcției Accesibilitate                                                                                                      |
| Camera și microfoanele                                                  | Necesită permisiuni Android                                                                                                                     |
| Oprirea completă a ecranului                                            | Necesită permisiunea **Afișare peste alte aplicații** (potrivit unui proprietar care folosește `3.6.023`). Altfel, doar se reduce luminozitatea |
| LED-ul RGB și iluminarea butoanelor                                     | Necesită serviciul auxiliar root                                                                                                                |
| Evenimentul comutatorului portocaliu (`KEYCODE_MUTE`) în Home Assistant | Necesită serviciul auxiliar root                                                                                                                |

Serviciul auxiliar root este [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), un mic serviciu care rulează cu drepturi root.

## Hardware

| Componentă               | Detalii                                                                                                                                                                                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Procesor                 | Rockchip **rk3566**, aplicații pe 32 de biți (`armeabi-v7a`)                                                                                                                                                                                                  |
| Ecran                    | 10,1 inchi, **1920×1200** în orientare orizontală, 56 Hz. Densitatea în Android este de **240 dpi**. Se recomandă 212                                                                                                                                         |
| Audio                    | **Microfoane** și **difuzor**. Funcționează cu [asistentul vocal](/ro/manage/voice-assistant/) de la mică distanță. Nu s-au verificat captarea vocii de la distanță și ascultarea în timpul redării muzicii                                                   |
| Conexiuni radio          | Wi-Fi, Bluetooth și BLE. **Fără NFC, IR sau conectivitate celulară.** Un proprietar semnalează [prezența Zigbee pe un MOES TPA10-M2E](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695). Panel Assistant nu folosește Zigbee |
| Rețea prin cablu         | Ethernet cu PoE, prin pachetul `com.smartos.xinch.platform.ethernet` al producătorului                                                                                                                                                                        |
| Proximitate              | Evisionics **VI5300** cu măsurarea timpului de zbor                                                                                                                                                                                                           |
| Temperatură și umiditate | **CHT8305**                                                                                                                                                                                                                                                   |
| Lumină ambientală        | **CG5256**                                                                                                                                                                                                                                                    |
| Cameră                   | GalaxyCore **GC05A2 / GC5035**, 2592×1944, fără bliț sau focalizare automată. Codificator hardware H.264, fără codificator hardware HEVC                                                                                                                      |
| Lansare                  | În jurul lunii august 2023 (estimare), conform [autorizației FCC pentru ID-ul 2A789-TPA10](https://fccid.io/2A789-TPA10)                                                                                                                                      |

## LED

LED-ul RGB frontal se află la `/sys/class/leds/avs-pwm-led/`. Folosește `avsux_animation` pentru a scrie în el. Scrierea valorii `custom_animation` în `avsux_select` poate **reporni panoul**.

<a id="sensors"></a>

## Senzori

Pentru a compensa căldura degajată de panou, setează **Corecția temperaturii din cameră** în Configurare, Senzori, în vizualizarea avansată.

Pentru proximitate, urmează pașii de configurare ghidată de pe panou.

<a id="buttons"></a>

## Butoane

- **Cele patru butoane laterale:** trimit codurile de la `F1` la `F4`.
- **Butonul portocaliu:** un comutator care dezactivează fizic microfoanele.
- **Butonul din orificiu:** nu îl apăsa. Funcția lui nu este confirmată, așa că nu te baza pe el pentru a recupera panoul.

<a id="camera"></a>

## Cameră

Camera este **dezactivată în mod implicit**. Activează **Cameră** pe cardul Cameră din Configurare. Camera pornește la 720p, 15 fps și 2000 kbps.

Fluxul H.264 este disponibil la `rtsp://<panel>:8554/live` și include sunetul din cameră dacă microfonul este disponibil și aplicația are permisiunea de a-l folosi.

Când se activează camera, o lumină roșie clipește în partea de sus a ecranului. Lumina ajunge să clipească aproximativ o dată pe minut, așa că absența luminii nu înseamnă că s-a oprit camera.

Cât timp ecranul este oprit, LED-ul RGB se aprinde în roșu în locul acelei lumini, iar camera se oprește dacă LED-ul nu se poate aprinde.

Nu afișa imaginile de la camera acestui panou pe propriul său tablou de bord.
