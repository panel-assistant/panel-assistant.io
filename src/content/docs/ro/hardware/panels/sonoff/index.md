---
title: Sonoff NSPanel Pro
description: Date hardware despre modelele originale Sonoff NSPanel Pro 86P și 120P, panouri cu Rockchip PX30 și modul radio Zigbee integrat.
vendor: Sonoff
panelIndex: true
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
sidebar:
  label: Prezentare generală
  order: 0
---

Gama originală NSPanel Pro cuprinde două panouri diferite fizic, **[86P](/ro/hardware/panels/sonoff/nspanel-pro-86p/)** și **[120P](/ro/hardware/panels/sonoff/nspanel-pro-120p/)**, denumite după dozele de perete UE de 86 mm și 120 mm. Ambele au **coordonator Zigbee 3.0 integrat**, fără NFC sau IR, și procesorul cu cel mai mic consum dintre panourile pe deplin compatibile. Aproape toate informațiile de pe această pagină sunt comune ambelor modele, de la obținerea accesului root la WebView, LED, senzori și gateway-ul Zigbee. Pagina fiecărei variante cuprinde propriile specificații și puținele caracteristici care diferă. Informațiile provin în principal din analiza unui **86P** în funcțiune (Android 8.1, acces root, `su` din toolbox). Am verificat separat un 120P în funcțiune acolo unde precizăm.

**[NSPanel Pro Gen2 86](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/)** este modelul cu două relee de pe aceeași platformă și aceeași ramură de firmware (RK3326-**S**, două relee, EFR32**MG24**). Rulează Android 11, față de 8.1 pe generația anterioară, iar din versiunea 1.0.5 aplicația panoului îi atribuie profilul propriu NSPanel Pro Gen2, care comandă cele două relee. Un proprietar, fxsml, a transmis datele hardware de pe două exemplare. Mulțumim, fxsml.

<a id="also-sold-as"></a>

## Alte denumiri comerciale

Sonoff NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro 86P, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, px30_evb, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro, nspanel-pro-ver120. [NSPanel Pro Gen2 86](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/) are o pagină proprie. Plăcile Tuya S6E și T6E sunt modele hardware distincte.

:::tip
Panoul vine cu o versiune **`userdebug` fără parolă pentru adb**, așa că `adb root` funcționează direct. **LED-ul nu a fost caracterizat** (nu am găsit niciun nod RGB controlabil). Aplicația citește **direct** datele de lumină și proximitate. Modulul radio **EFR32 Zigbee** integrat se gestionează printr-un broker local, fără rescrierea firmware-ului. Instalarea și actualizările aplicației panoului, pornite din Home Assistant, pot instala versiunea verificată a WebView. Vezi [Actualizează mai întâi WebView](#webview-update-this-first).
:::

|                   |                                                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC               | Rockchip **PX30 / rk3326**                                                                                                                              |
| CPU               | 4× **Cortex-A35** la cel mult **1,512 GHz** (408 MHz în repaus)                                                                                         |
| GPU               | **Mali-G31** (confirmat pe dispozitiv)                                                                                                                  |
| Ecran             | **Pătrat, 480×480** (1:1), circa 4 inchi, 160 dpi (mdpi, apropiat de densitatea fizică de circa 170 ppi), 60 Hz, suprafață de afișare de **480×480 dp** |
| RAM               | **2 GB** (circa 1960 MB utilizabili)                                                                                                                    |
| Stocare           | eMMC, circa 3,5 GB pentru `/data`                                                                                                                       |
| Android           | 8.1 (API 27)                                                                                                                                            |
| ABI               | arm64-v8a                                                                                                                                               |
| Comunicații radio | **Zigbee 3.0** (coordonator Silicon Labs EFR32 pe UART `ttyS5`, vezi mai jos), Wi-Fi și Bluetooth. Fără NFC, IR, Ethernet sau rețea mobilă.             |

:::note
Cortex-A35 este un nucleu optimizat pentru eficiență, cu performanță pe ciclu de ceas semnificativ mai mică decât A55 (TPA10) sau A72 (WF1589T). Cu 2 GB de RAM, NSPanel Pro se află la **baza clasamentului de performanță** pentru panourile pe deplin compatibile. Vezi [comparația de performanță](/ro/hardware/#performance-comparison).
:::

:::tip
Vrei să schimbi firmware-ul unui panou fără butoane? Citește mai întâi [Copierea de rezervă și restaurarea firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/). NSPanel Pro folosește [instrumentele lui seaky pentru acest model](/ro/hardware/guides/firmware-backup-and-restore/#per-panel-notes) în locul utilitarului `rkdeveloptool`.
:::

<a id="variants-86p-and-120p"></a>

## Variantele 86P și 120P

Specificațiile de mai sus și majoritatea informațiilor de pe pagină provin de pe un **86P**. Modelul **120P** are o placă diferită. Consultă paginile [86P](/ro/hardware/panels/sonoff/nspanel-pro-86p/) și [120P](/ro/hardware/panels/sonoff/nspanel-pro-120p/) pentru specificațiile și fotografia fiecărei variante.

|                             | NSPanel Pro **86P**                                                                                                                                                                                                              | NSPanel Pro **120P**                                                                                                                        |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                         | Rockchip **PX30**                                                                                                                                                                                                                | Rockchip **RK3326-S** (aceeași familie PX30/RK3326, `ro.board.platform=rk3326`, arbore de dispozitive `rockchip,px30`)                      |
| Ecran                       | **480×480**, pătrat, circa 160 dpi, doar orientare portret                                                                                                                                                                       | **750×1334** în portret, **240 dpi** (setare suprascrisă la 250), permite orientarea peisaj, cu circa 1 cm mai îngust și mai lung decât 86P |
| Identificatori de compilare | Ambele raportează `ro.product.model/device/name = px30_evb`, denumirea comună a plăcii Rockchip, insuficientă pentru a distinge variantele                                                                                       | Ca la 86P                                                                                                                                   |
| `ro.product.version`        | De forma `NSPanel86P_x.y.z` sau `s6_android_x.y.z`                                                                                                                                                                               | `NSPanel120P_x.y.z` (canal OTA `nspanel-pro-ver120`, ROM completă `SN_3326S_750X1334_…`)                                                    |
| Tipul pachetului OTA        | ROM completă până la **4.0.12** inclusiv. Versiunile ulterioare din index se distribuie ca actualizări incrementale de ROM sau actualizări doar pentru aplicație (vezi [pagina de firmware](/ro/hardware/firmware/nspanel-pro/)) | Ca la 86P                                                                                                                                   |
| Firmware și proximitate     | **4.0.12 a restabilit citirile pe o plajă de valori**                                                                                                                                                                            | Citirile au rămas **binare** pe 4.x (nucleul diferă în funcție de model, vezi [Senzori](#sensors-light-and-proximity-are-app-direct))       |

Ambele au modulul radio EFR32 Zigbee, Android 8.1 (AOSP), arm64-v8a și aceleași caracteristici de acces root și recuperare descrise mai jos. Confirmat pe un 120P în funcțiune (firmware `NSPanel120P_3.7.1`): `wm size` 750×1334, densitate 240, `ro.board.platform=rk3326`.

:::note
<span lang="en">This page does not recommend a firmware version in prose;</span> consultă [indexul de firmware](/ro/hardware/firmware/) generat automat ca sursă de referință. Procedura de rescriere a fost verificată pe hardware până la **4.4.0** inclusiv. Versiunile ulterioare din index au fost verificate doar pe CDN, fără instalare pe un dispozitiv. La 2026-08-14, [istoricul public al modificărilor Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) documenta versiunile până la **4.6.0**. Versiunile 4.6.2 și 4.8.0 au fost găsite doar căutând pe CDN, iar versiunea 4.7.0 este discutată doar într-un [fir de opinii ale utilizatorilor eWeLink](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789), fără anunț de lansare. Versiunea **4.5.3** actualizează incremental ROM-ul pe 120P și doar aplicația pe 86P. Versiunea **4.6.2** actualizează doar aplicația și nu are nicio actualizare incrementală de ROM pe vreunul dintre canale. O actualizare poate necesita, așadar, mai multe etape. Dacă o versiune lipsește din index, căutările nu au găsit-o. CDN-ul nu permite listarea conținutului, deci absența din index nu dovedește inexistența acelei versiuni.

**Comunitatea a raportat reporniri repetate pe 4.5.1 și 4.5.2**, la intervale de circa 10–60 de minute pe ambele modele. Pentru 4.7.0, în firul de discuție apar relatări despre probleme de conectivitate ale dispozitivelor secundare după actualizare. Unele s-au rezolvat după repornire, altele ar fi persistat. Aceste probleme nu au fost reproduse sau cuantificate și rămân relatări neverificate ale utilizatorilor. Verifică orice versiune mai nouă pe un singur panou înainte de a o instala pe mai multe. **4.0.12** rămâne versiunea conservatoare cu ROM completă la care poți rămâne.
:::

<a id="firmware-quirks-by-version"></a>

### Particularități după versiunea de firmware

Mai jos sunt comportamentele care diferă între versiunile firmware eWeLink, în ordine cronologică. `ro.product.version` este identificatorul **intern** (`NSPanel86P_x.y.z` sau `s6_android_x.y.z` pe 86P, `NSPanel120P_x.y.z` pe 120P). Aplicația eWeLink afișează numărul comercial sau OTA (4.0.12, 4.5.x). Pentru detectare și pentru orice logică bazată pe versiune, citește `ro.product.version`.

| Firmware                                       | Particularitate sau comportament                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ce trebuie să faci                                                                                                                                                                                                                                                                                                                                         |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mai vechi (înainte de 1.3.2)**               | Aplicația nu are comutator adb, iar opțiunile pentru dezvoltatori sunt inaccesibile din interfață                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Activează adb prin **portul OTG** intern (deschide carcasa). Vezi [Obținerea accesului adb și root](#gaining-adb-and-root-access).                                                                                                                                                                                                                         |
| **1.3.2 <span lang="en">and later</span>**     | Activarea adb s-a mutat în aplicația eWeLink                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | În eWeLink, deschide _Device Settings_, apasă de opt ori pe **Device ID**, apoi activează adb în modul dezvoltator.                                                                                                                                                                                                                                        |
| **1.4 și versiunile ulterioare**               | Modul dezvoltator a fost **eliminat** din interfață                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Activează adb prin **cinci întreruperi și restabiliri ale alimentării** în timpul animației de pornire Sonoff. Vezi [Obținerea accesului adb și root](#gaining-adb-and-root-access).                                                                                                                                                                       |
| **3.5.1 (86P, verificat)**                     | WebView de sistem din fabrică este **Chromium 107.0.5304.105**, prea vechi pentru un tablou de bord Home Assistant actual. Alte versiuni de firmware pot avea alt WebView                                                                                                                                                                                                                                                                                                                                                                                                           | Folosește actualizarea gestionată a WebView sau metoda manuală prin adb. Vezi [Actualizează mai întâi WebView](#webview-update-this-first). Avertismentul de stare al aplicației semnalează și versiunile WebView mai vechi decât Chromium 110.                                                                                                            |
| **3.7.1 (120P, verificat pe dispozitiv)**      | Versiune de referință                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `wm size` 750×1334, densitate 240, `ro.board.platform=rk3326`.                                                                                                                                                                                                                                                                                             |
| **4.0.0** (distribuită începând cu 2025-09-19) | Firmware-ul din fabrică include magazinul F-Droid. Interfața este vizibil mai rapidă                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Confirmă că atât **APP**, cât și **OS** afișează versiunea 4.0.0 sau una ulterioară.                                                                                                                                                                                                                                                                       |
| **4.0.12**                                     | Pe **86P** revin citirile de proximitate pe o plajă de valori. Pe **120P** rămân **binare** (nucleul diferă între modele)                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Alegerea conservatoare pentru o versiune stabilă. Forma datelor brute depinde de model și de firmware. Configurarea asistată a proximității calibrează și normalizează ambele tipuri de semnal. Vezi [Senzori](#sensors-light-and-proximity-are-app-direct).                                                                                               |
| **4.5.1 și 4.5.2**                             | **Numeroase relatări ale comunității despre reporniri repetate** (la circa 10–60 de minute, pe ambele modele). 4.5.2 actualizează doar aplicația peste 4.5.1                                                                                                                                                                                                                                                                                                                                                                                                                        | Înlocuite de versiuni ulterioare. Rămâi la **4.0.12** <span lang="en">for maximum stability</span> sau testează mai întâi o versiune mai nouă pe un singur panou.                                                                                                                                                                                          |
| **4.5.3**                                      | Descoperire automată Matter și optimizări ale gestionării ecranului. Actualizare incrementală de ROM pe 120P și doar a aplicației pe 86P                                                                                                                                                                                                                                                                                                                                                                                                                                            | Nu există dovezi de reporniri repetate specifice versiunii 4.5.3. A fost înlocuită de versiuni ulterioare.                                                                                                                                                                                                                                                 |
| **4.6.0** (iunie 2026)                         | **Local Web Portal** (`nspanelpro.local`, configurare LAN, export către Home Assistant prin MQTT Discovery, Matter Bridge). Au fost găsite pe CDN actualizări incrementale de la 4.0.12, 4.4.0 și 4.5.1                                                                                                                                                                                                                                                                                                                                                                             | Documentată în istoricul public Sonoff. **4.6.2** figurează ca actualizare doar a aplicației, fără pachet incremental de ROM pe niciun canal. Nu s-a găsit versiunea 4.6.1.                                                                                                                                                                                |
| **4.7.0** (iulie 2026)                         | Discutată într-un fir cu opiniile utilizatorilor eWeLink, dar **absentă din istoricul public al modificărilor Sonoff**. Se aplică panourilor Gen1 și Gen2. Utilizatorii semnalează adăugarea compatibilității cu releul Basic gen-5 (BASIC-1GS). Pe CDN au fost găsite actualizări incrementale de la 4.0.12, 4.4.0, 4.5.1 și 4.6.0 pentru ambele modele, plus de la 4.5.3 doar pentru 120P                                                                                                                                                                                         | În comunitate s-au raportat probleme de conectivitate ale dispozitivelor secundare. Unele s-au rezolvat după repornire, altele ar fi persistat. Relatările sunt neverificate. Testează pe un singur panou înainte de a instala pe mai multe.                                                                                                               |
| **4.8.0** (august 2026)                        | **Nu s-a găsit niciun anunț de lansare sau istoric de modificări.** Versiunea a fost găsită căutând pe CDN. În [firul despre planurile de dezvoltare](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240), un membru al echipei eWeLink a indicat la 2026-07-16 că versiunea era planificată pentru august și a confirmat o funcție, opțiunea de actualizare automată a panoului prin aplicația eWeLink. Pe CDN au fost găsite actualizări incrementale de la 4.0.12, 4.4.0, 4.5.1, 4.6.0 și 4.7.0 pentru ambele modele, plus de la 4.5.3 doar pentru 120P | Restul conținutului este necunoscut și nu s-a găsit niciun fir de discuție cu relatări despre stabilitate. Consideră stabilitatea neevaluată. **Dacă opțiunea de actualizare automată este activată din fabrică, panoul poate instala firmware fără intervenție**, așa că verifică această setare înainte de a te baza pe păstrarea unei anumite versiuni. |
| **4.9.x** (`4.9.0` / `4.9.5` / `4.9.6`)        | `com.eWeLinkControlPanel` adaugă un **gateway BTHome BLE** nativ (`BTHomeService` / `BTHomeBleHandler` prin `BluetoothLeScanner` din Android, cu retransmitere prin `127.0.0.1:1884`), pe lângă controlerul Matter (`ChipDeviceController`) și versiunea actualizată de Zigbee2MQTT în Termux (adaptor `ember`, EmberZNet `8.0.2.0` / EZSP v14).                                                                                                                                                                                                                                    | **Coexistență BLE:** dacă rulezi Bluetooth Proxy sau alt scaner BLE pe panou, dezactivează `com.eWeLinkControlPanel`, astfel încât scanerul BTHome BLE, controlerul Matter și monitorul Zigbee din Termux, cu interval de 60 s, să nu concureze pentru sloturile de scanare BLE.                                                                           |

:::note
Aceste particularități se referă la modelele originale 86P și 120P. [NSPanel Pro Gen2 86](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/) (RK3326-**S**, două relee, EFR32**MG24**) are o pagină proprie. Sonoff folosește aceeași ramură de firmware pentru Gen1 și Gen2 (4.7.0 acoperă ambele generații). Nu deduce existența unei ramuri separate și nu presupune că toate observațiile despre modelul original se aplică și aici.
:::

Un proprietar care bănuia că panoul său are o placă **S6E** a raportat promptul de shell `px30_evb` și versiunea de produs `s6_android_1.0.2` după ce a rescris firmware-ul cu o imagine. Aceste valori descriu imaginea instalată. Comparând un **T6E** cu 3.3.5 cu un NSPanel Pro 86P cu 3.7.0, seaky a găsit cod SystemUI, cod de servicii și setări SELinux echivalente. ([Relatare S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852), [versiunea produsului](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [comparația T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918))

Un proprietar care și-a identificat panoul ca **S6** a raportat că a instalat pachetul OTA 3.0 pentru NSPanel Pro și că firmware-ul modulului radio Zigbee a rămas același. Compatibilitatea cu S6E și T6E rămâne neverificată. Seaky avertizează că o actualizare Sonoff poate să nu se instaleze sau să împiedice pornirea unei alte variante T6E. Folosește firmware destinat exact modelului tău. ([Relatare despre instalarea pe S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944), [discuție despre firmware-ul T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

[**Smatek S9E**](/ro/hardware/panels/smatek/s9e/) și [**Tuya TPA10**](/ro/hardware/panels/tuya/tpa10/) (RK3566, Cortex-A55, Android 11) sunt modele hardware distincte.

:::danger
Detectarea nu se poate baza pe `ro.product.model`, deoarece ambele variante raportează `px30_evb`. Folosește `ro.product.version`, caracteristicile de afișare <span lang="en">or `ro.board.platform`</span> pentru a distinge 86P de 120P. Comportamentul proximității diferă și el în funcție de model și firmware, așa că configurarea asistată calibrează citirile curente și salvează rezultatul, fără a selecta un clasificator specific versiunii de firmware.
:::

<a id="gaining-adb-and-root-access"></a>

## Obținerea accesului adb și root

Spre deosebire de TPA10, NSPanel Pro **nu are parolă pentru adb**. Vine cu o versiune `userdebug` semnată cu chei de test (`ro.debuggable=1`), deci `adb root` funcționează, iar `/system` poate fi remontat. Partea dificilă este să _ajungi_ la opțiunile pentru dezvoltatori, pe care firmware-ul eWeLink le ascunde diferit în funcție de versiune. Informațiile provin din ghidurile lui blakadder ([instalare manuală](https://blakadder.com/nspanel-pro-sideload/), [opțiuni ascunse](https://blakadder.com/nspanel-pro-secrets/)).

**Acces inițial (86P și 120P).** Posibilitatea de a activa ADB prin rețea pe portul TCP 5555 fără computer depinde de firmware. Nu se cunoaște nicio opțiune disponibilă direct pe panou pentru toate versiunile. Metoda de mai jos prin modul dezvoltator eWeLink este documentată pentru firmware-ul indicat, fără să confirme disponibilitatea portului TCP5555 pe toate versiunile ulterioare. Dacă ADB prin rețea nu este disponibil, folosește metoda USB documentată pentru versiunea ta de firmware. Comenzile root nu activează accesul inițial.

**1. Activează adb.** Metoda depinde de firmware.

- **Firmware mai vechi:** deschide carcasa (scoate șuruburile din spate și deconectează conectorul panoului tactil) pentru a ajunge la portul USB OTG. Conectează-l la un computer. adb funcționează direct prin USB.
- **Firmware 1.3.2 <span lang="en">and later</span>:** în **aplicația eWeLink**, deschide _Device Settings_ pentru panou și apasă de opt ori pe **Device ID** pentru a activa modul dezvoltator, care restabilește accesul adb.
- **Firmware 1.4 și versiunile ulterioare** (modul dezvoltator a fost eliminat): întrerupe și restabilește alimentarea panoului **de cinci ori** în timpul animației de pornire Sonoff pentru a forța pornirea în modul de recuperare. În acel interval rulează `adb install ultra-small-launcher.apk`. După repornire, alege acel lansator ca implicit, apoi mergi la _Settings, System, About tablet, Build number_ și apasă de șapte ori pe _Build number_ pentru a reactiva opțiunile pentru dezvoltatori. Activează apoi depanarea prin USB.

**2. Treci la adb prin rețea**, ca să poți lăsa carcasa închisă.

<div lang="en">

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # survive reboot (service prop resets)
```

</div>

**3. Obține acces root.** Versiunea este `userdebug`, deci `adb root` oferă imediat un shell adbd cu drepturi root. Aplicația panoului apelează `su` din mediul său izolat, așa că instalează o copie persistentă a `su` în `/system`. Versiunea testată este **SuperSU `su` 2.76**, la `/system/xbin/su`.

<div lang="en">

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

</div>

:::danger
Dezactivează aplicațiile eWeLink (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) numai **după** ce adb și `su` funcționează fiabil și ai altă cale de a ajunge la ecranul de pornire și de a reveni. Acțiunile de navigare ale aplicației panoului acoperă acest lucru. Stiva **gateway-ului Zigbee** eWeLink este independentă de aceste aplicații și continuă să ruleze. Gestioneaz-o prin [comutatorul routerului Zigbee](#zigbee-gateway), fără să o elimini.
:::

<a id="webview-update-this-first"></a>

## Actualizează mai întâi WebView

Pe un 86P cu firmware `3.5.1` instalat de curând (compilarea `164637`), am verificat că `com.android.webview` are versiunea **107.0.5304.105** (Chromium 107), prea veche pentru a afișa un tablou de bord actual Home Assistant. Alte versiuni de firmware și alte modele pot avea un alt furnizor. Verifică furnizorul instalat înainte să decizi dacă actualizezi. Pachetele OTA incrementale arhivate nu includ un APK WebView, așa că am citit versiunea de pe dispozitivul în funcțiune cu `dumpsys webviewupdate`. După actualizarea prin adb, acel exemplar rulează Chromium **138**. Instalarea și actualizările aplicației panoului, pornite din Home Assistant, pot instala un WebView compatibil și verificat. Dacă încercarea nu se încheie, alege **Încearcă din nou** (Try again) în remedierea de actualizare a panoului pentru a continua. Metoda manuală presupune actualizarea prin adb. Vezi [Actualizarea WebView de sistem](/ro/hardware/guides/update-the-webview/#manual-fallback).

## LED

Pe acest exemplar nu am găsit niciun nod RGB în `/sys/class/leds` și nici `/dev/ledjni`. Nu a fost deci caracterizat niciun **LED RGB controlabil de aplicație sau prin sysfs** pe NSPanel Pro (compară nodul `avsux` al TPA10 și `/dev/ledjni` al WF1589T). Luminozitatea ecranului și iluminarea de fundal folosesc mecanismele standard Android.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Senzorii de lumină și proximitate sunt accesibili direct din aplicație

Pe TPA10, temperatura și umiditatea sunt accesibile doar cu root. NSPanel Pro își expune senzorul combinat Sensortek prin interfața standard `SensorManager`, cu `android.sensor.light`, `android.sensor.proximity` și `android.sensor.accelerometer`. O aplicație obișnuită poate citi toate aceste date fără root. Aplicația panoului citește direct lumina și proximitatea. Panoul nu are senzor de temperatură sau umiditate.

:::note
**Citirile de proximitate depind atât de firmware, cât și de model.** Senzorul este un Sensortek STK3A5x, montat într-un decupaj al plăcii cu circuite de sus, în spatele sticlei. Valoarea de referință în repaus diferă mult între exemplare (circa 1000 pe unul și circa 4000 pe altul). Contează doar variația _relativă_, așa că o valoare mare în repaus este normală. Până aproximativ la firmware **3.3**, senzorul raporta, la aproximativ 50 ms, o valoare dintr-un interval de măsurare. Aproximativ între **3.3 și 3.4**, driverul din nucleu a trecut la valori binare, 0 sau 1. **4.0.12 a restabilit citirile pe o plajă de valori doar pe 86P**, iar **120P a rămas la semnal binar**. Configurarea asistată a proximității calibrează ambele tipuri de semnal și salvează rezultatul. Panoul normalizează apoi intervalul util între panouri, astfel că profilurile nu includ praguri specifice versiunii de firmware și nici clasificatori separați pentru semnale binare și semnale pe o plajă de valori. (Surse: problemele [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) și [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262) din proiectul de instrumente al lui seaky.)
:::

<a id="bound-ic-devices"></a>

### Dispozitive I²C asociate driverelor

| Adresă I²C          | Driver sau nume              | Componentă                                                                    |
| ------------------- | ---------------------------- | ----------------------------------------------------------------------------- |
| `0-0020`            | `rk809`                      | PMIC                                                                          |
| `1-001a` / `1-005a` | `CST226` / `CST226SE`        | Controler tactil capacitiv Hynitron                                           |
| `2-003c`            | `tp`                         | Panou tactil                                                                  |
| `2-0046`            | `ls_stk3a5x` și `ps_stk3a5x` | Senzor combinat Sensortek **STK3A5x** pentru lumină ambientală și proximitate |
| `2-0047`            | `ls_stk3x3x` și `ps_stk3x3x` | Sensortek **STK3x3x** pentru lumină și proximitate (componentă alternativă)   |

[NSPanel Pro Gen2 86](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/) diferă, conform datelor raportate de un proprietar de pe două exemplare. Lumina și proximitatea folosesc `ls_stk3acx` și `ps_stk3acx` la `2-0048`, iar panoul tactil folosește `chsc_cap_touch` la `1-002e`.

<a id="zigbee-gateway"></a>

## Gateway Zigbee

NSPanel Pro are un **modul radio Silicon Labs EFR32 Zigbee 3.0** integrat pe UART `/dev/ttyS5`. Stiva gazdă a producătorului (`/vendor/bin/siliconlabs_host/zgateway`) îl gestionează printr-un broker MQTT local. Aplicațiile eWeLink folosesc aceeași stivă, de aceea panoul este livrat ca hub Zigbee eWeLink.

Aplicația panoului îl gestionează direct. `switch.<panel>_zigbee_router` transformă panoul într-un **router** Zigbee care extinde rețeaua mesh existentă (pornește gateway-ul și asigură rolul Repeater). Dezactivarea comutatorului oprește gateway-ul și eliberează modulul radio. <span lang="en">It works over the local broker, with no credentials and no direct `ttyS5` handling.</span> Panoul apare apoi ca router obișnuit în coordonatorul ZHA sau Zigbee2MQTT.

:::note
Schimbarea rolului **nu rescrie firmware-ul**. Nu presupune niciun fișier `.gbl` sau pas în încărcătorul de pornire. <span lang="en">it only sets the EZSP node type.</span> Pentru operațiuni de firmware la nivel de partiții, vezi [Copierea de rezervă și restaurarea firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/).
:::

:::note
**Nu este documentat sau caracterizat niciun Thread Border Router.** Stiva instalată de producător folosește EFR32 ca procesor de rețea (NCP) Zigbee. Circuitul EFR32MG21 poate folosi mai multe protocoale, dar acest lucru nu confirmă existența firmware-ului Thread sau a unui router de frontieră Thread pe panou. Sonoff documentează un Matter Bridge.

**Firmware-ul 4.x a modificat stiva Zigbee.** Analiza comunității a găsit o variantă derivată din Zigbee2MQTT, o parolă MQTT diferită pe dispozitiv și o altă secvență de pornire. [Sonoff documentează comutarea între coordonator și router](https://sonoff.tech/blogs/news/nspanel-pro-v4-3-0-central-heating-redefining-whole-home-temperature-automation) în firmware-ul actual. Mecanismul de control prin broker local al aplicației panoului a fost însă construit pentru 3.x și versiunile anterioare și **poate necesita adaptări pentru 4.x**. (Surse din comunitate: problemele [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) și [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) din proiectul de instrumente al lui seaky și [problema 3 din roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3).)
:::

:::caution
**Persoana care a raportat un defect al vechiului watchdog Zigbee al producătorului l-a confirmat pe un NSPanel Pro 120 cu firmware 3.8.0 din fabrică.** Pe firmware-ul care conține atribuirea recursivă pentru `LD_LIBRARY_PATH`, descrisă în [problema raportată](https://github.com/panel-assistant/android/issues/34), toate comenzile externe lansate de watchdog pot ajunge să eșueze cu `E2BIG`. Watchdog-ul poate ocupa un nucleu CPU și poate înceta să repornească un proces `zgateway` oprit. Repornirea elimină problema doar temporar. Vezi [Reglarea performanței](/ro/manage/performance/) pentru dovezi și condițiile unei remedieri sigure. Soluția persoanei care a raportat problema nu a fost validată independent. Analiza comunității a versiunilor 4.0.12 și 4.6.0 nu a găsit atribuirea vulnerabilă.
:::

<a id="requirements-firmware-220-or-later"></a>

### Cerințe pentru firmware 2.2.0 sau mai recent

Stiva gazdă este gateway-ul eWeLink și Sonoff **al producătorului**, cu versiuni corespunzătoare firmware-ului panoului (de exemplu `sonoff-v3.5.4`). Modul **router** Zigbee a apărut în **firmware-ul NSPanel Pro 2.2.0** (în 2023, din aplicația eWeLink, _Device Settings, Pilot Features, Zigbee Mode_), iar stiva gazdă locală a primit funcția de repetor în versiunea 1.1.9 a pachetului gateway-ului.

- **Gateway prezent** (firmware 2.2.0 sau mai recent ori instalare manuală): aplicația panoului îl detectează și publică `switch.<panel>_zigbee_router`. <span lang="en">Turn it on and the panel joins your coordinator as a router.</span>
- **Fără gateway** (firmware foarte vechi, fără instalare ulterioară): comutatorul **nu apare**, deoarece depinde de prezența scriptului de pornire a gateway-ului. Actualizează firmware-ul la 2.2.0 sau la o versiune ulterioară.

Aplicația panoului **controlează** gateway-ul. Nu îl distribuie și nu îl instalează, deoarece fișierul executabil îi aparține eWeLink. Firmware-ul 4.x adaugă o punte Matter și poate exporta dispozitive Zigbee către Home Assistant prin MQTT Discovery, ca alternative la rolul de router.

<a id="gateway-health-and-automatic-containment"></a>

### Starea gateway-ului și limitarea automată a efectelor

Pe un panou cu Zigbee, `sensor.<panel>_zigbee_gateway_health` raportează starea stivei producătorului independent de comutatorul routerului. Astfel, un gateway din fabrică neconfigurat este vizibil fără ca aplicația panoului să primească permisiunea de a-l opri.

După ce ai activat explicit comutatorul routerului, aplicația panoului acordă 15 minute pentru pornire și asociere. Apoi verifică o dată pe minut dacă apare vreunul dintre cele două semne de funcționare scăpată de sub control. Primul este o rețea raportată explicit ca nevalidă sau la care panoul nu s-a alăturat, împreună cu utilizarea a peste 50% dintr-un nucleu CPU la cinci măsurători consecutive. Al doilea este schimbarea identificatorului procesului gateway de cel puțin trei ori în zece minute. Un router alăturat rețelei, cu utilizare mare și susținută a procesorului, afișează doar un avertisment și continuă să ruleze. Pentru configurații 4.x necunoscute sau când lipsesc dovezile de alăturare specifice firmware-ului, starea rămâne, din precauție, `unknown`.

Activarea explicită a comutatorului routerului Zigbee solicită modul Repeater chiar dacă gateway-ul producătorului rulează deja, <span lang="en">so turning it on while your ZHA or Zigbee2MQTT coordinator permits joining acts as a fresh join attempt without starting a second gateway supervisor.</span>

Fila Configurare afișează acțiunea **Solicită alăturarea** (Request join) imediat sub comutatorul routerului Zigbee. Comutatorul rămâne singura comandă de pornire și oprire. Permite alăturarea în ZHA sau Zigbee2MQTT, apoi solicită alăturarea și confirmă că este permisă. Acțiunea cere din nou modul Repeater, pornește o nouă perioadă de 15 minute și interoghează starea gateway-ului. Nu repornește panoul. Pe firmware 4.x, în Panel Assistant 1.1, acțiunea îi cere și gateway-ului să caute rețeaua ta. Comutatorul routerului nu declanșează căutarea, deci folosește **Solicită alăturarea** pentru a alătura un panou cu 4.x. Butonul este indisponibil dacă routerul este dezactivat, este deja alăturat rețelei sau se află în perioada de așteptare după o solicitare recentă.

După perioada de grație, un gateway activat care tot nu s-a alăturat rețelei generează un avertisment persistent pe tabloul de bord și în fila Instalare, cu un link către acțiunea respectivă din Configurare. Nu îl lăsa în această stare, deoarece încercările repetate de alăturare pot consuma mult timp de procesor. Alătură panoul ca router sau dezactivează comutatorul routerului Zigbee.

Dacă un gateway vechi deja configurat prezintă unul dintre cele două semne de funcționare necontrolată, aplicația panoului dezactivează persistent comutatorul routerului și încearcă o singură intervenție limitată. Pe stiva nativă a producătorului, intervenția poate viza doar procesul Sonoff de supraveghere, `zgateway` și brokerul local aferent. Dacă un proces nu poate fi oprit, mecanismul care îl relansează este eliminat pe cât posibil, iar procesele gateway-ului care continuă să ruleze primesc valoarea nice 19 și sunt mutate în grupul cpuset de fundal al Android. Dacă reactivezi ulterior comutatorul, începe o nouă perioadă de grație, urmată de o singură încercare.

Atributele de stare includ versiunea firmware-ului și a produsului, organizarea gateway-ului și versiunea pachetului, starea alăturării și rolul, utilizarea rotunjită a procesorului de către gateway și procesul de supraveghere, numărul repornirilor recente și rezultatul intervenției. Nu includ niciodată cheia rețelei Zigbee, datele brute de autentificare la brokerul local, adresa MAC a modulului radio sau valorile brute `netinfo` de la gateway.

<a id="migrating-from-nspaneltools"></a>

### Migrarea de la NSPanelTools

Dacă NSPanelTools a instalat gateway-ul Sonoff pe un panou mai vechi, stiva gazdă din `/vendor` se păstrează după eliminarea NSPanelTools. Elimină NSPanelTools înainte de a activa comenzile ecranului și ale senzorilor din Panel Assistant pentru a evita acțiunile dublate. Panel Assistant poate controla gateway-ul existent. Dacă lași activat comutatorul routerului Zigbee, aplicația pornește gateway-ul la pornirea panoului chiar dacă mecanismul anterior de pornire automată a fost eliminat.

<a id="ezsp-host-stack-internals"></a>

### Detalii despre stiva gazdă EZSP

În stiva nativă veche a producătorului (3.x și versiunile anterioare), modulul radio rulează **firmware NCP EZSP** (EFR32MG21, EZSP v8). `zgateway` este executabilul _gazdă_ EZSP din `/vendor/bin/siliconlabs_host/`. Propriul său supraveghetor `guard_process.sh` îl menține în funcțiune (buclă la fiecare 5 secunde, pornită odată cu panoul). Este controlat printr-un **broker mosquitto local** la `127.0.0.1:1883`. Brokerul permite accesul anonim. Linia `password_file` este comentată în `mosquitto.conf`. Stiva 4.x diferă în modurile descrise mai sus.

- Rol curent: `zigbee/system/network-role/information` returnează `{"role":"Repeater"|"Coordinator"}`
- Comutare de rol: publică `{"role":"Repeater"}` în `zigbee/system/network-role/switch`

„Repeater” este modul router, care extinde rețeaua mesh existentă. Rolul rămâne salvat în memoria nevolatilă a NCP. `zgateway` al producătorului continuă să existe după eliminarea _aplicațiilor_ eWeLink, deoarece se află în `/vendor`, independent de APK.

Pentru un coordonator Zigbee2MQTT sau ZHA complet și autonom, rulat _pe panou_, vezi [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Acesta înlocuiește stiva gazdă și folosește mai multe resurse decât modul de lucru al aplicației panoului.

<a id="access-model-summary"></a>

## Rezumatul metodelor de acces

- **Lumină, proximitate, accelerometru:** direct din aplicație (`SensorManager`).
- **Luminozitatea ecranului, repaus, navigare, sinteză vocală:** mecanismele standard Android (`su` pentru stingerea efectivă a iluminării de fundal).
- **LED:** niciunul caracterizat.
- **Zigbee:** modul radio EFR32 gestionat prin brokerul local al gateway-ului de pe dispozitiv (`switch.<panel>_zigbee_router`).
- **Comunicații radio:** Zigbee 3.0, Wi-Fi și Bluetooth.

<a id="performance-expectations"></a>

## La ce performanță să te aștepți

Pentru tablourile de bord complexe, NSPanel Pro are **resurse limitate de procesor și memorie RAM**.

- În repaus, procesorul rulează la 408 MHz și se folosesc circa 500 MB de RAM. Un tablou de bord solicitant pune presiune pe ambele resurse.
- **Cei 2 GB de RAM sunt principala limitare.** WebView pentru tabloul de bord, Android și aplicațiile din fundal împart memoria. Tablourile de bord mari, cu multe carduri, imagini mari, grafice cu istoric lung sau carduri personalizate care consumă multe resurse, provoacă reîncărcări ale WebView și sacadări.
- Nucleele A35 fac trecerile între pagini și animațiile vizibil mai lente decât pe panourile cu A55 sau A72.

Cu rendererul integrat, începe cu filtrarea automată a entităților tabloului de bord, descrisă în [Reglarea performanței](/ro/manage/performance/), ca panoul să nu proceseze stări pe care tabloul de bord nu le afișează. Folosește apoi cardurile de performanță din fila Tablou de bord pentru a găsi paginile care încă solicită multe resurse și pentru a identifica presiunea asupra memoriei sau limitarea termică înainte de a simplifica tabloul de bord.
