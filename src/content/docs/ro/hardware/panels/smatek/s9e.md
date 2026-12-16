---
title: Smatek S9E
description: Date hardware pentru Smatek S9E, un panou încastrat în perete de 10,1 inchi cu Rockchip RK3566, două relee pentru tensiunea de rețea, patru butoane iluminate cu LED, proximitate radar, Zigbee, Ethernet și RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 inchi, 1920 × 1200
support: Testat de comunitate
root: Relee, LED-urile butoanelor, proximitate (su din aplicație raportat ca funcțional)
webview_ships_with: 'Chromium 83 pe firmware-ul din 2024-07; 131 pe firmware-ul din 2025-12'
webview_can_reach: 'Nestabilit — root și userdebug singure nu verifică posibilitatea înlocuirii'
released: 'nu înainte de 2021 (estimare, SoC RK3566)'
sold_as_note: 'Versiune Zigbee (Tuya) cu două relee pentru tensiunea de rețea, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Versiune Android fără gateway Zigbee: RS485, patru butoane, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Ca S9E-NZ, dar alimentat prin Ethernet (PoE) sau DC 9-24 V în locul rețelei electrice'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
---

Nu au fost găsite note de lansare ale producătorului pentru cele două versiuni de firmware documentate aici. Comparația lor se bazează pe imaginile respective.

:::note
Specificațiile provin din prezentarea Smatek. Căile de control provin din [sesizarea 98 din seaky/nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), discuția comunității Home Assistant și rapoartele proprietarilor. Un proprietar a comutat releele și LED-urile butoanelor din Home Assistant pe firmware 1.1.0 ([sesizarea 93](https://github.com/panel-assistant/android/issues/93)). Profilul S9E inclus este experimental. Imaginile de firmware și rapoartele proprietarilor confirmă căi individuale pe firmware-ul indicat mai jos; ele nu stabilesc compatibilitatea completă pentru toate unitățile S9E.
:::

Un panou încastrat în perete de 10,1 inchi, **1920×1200**, cu RK3566, aceeași familie SoC ca TPA10, cu **două relee integrate pentru tensiunea de rețea**, patru butoane iluminate cu LED, un senzor radar de proximitate și **Zigbee, Ethernet și RS485**.

<span id="initial-debugging-access"></span>

## Accesul inițial pentru depanare

Ambele versiuni de firmware din fabrică examinate (`S9_Android_1.0.2` / `20240712` și `S9_Android_1.1.0` / `20251202`) includ Android 11 standard (`Launcher3QuickStep` și aplicația Setări standard, fără blocarea în modul chioșc de către producător) și **activează automat ADB prin rețea pe portul TCP 5555 la fiecare pornire**. Conectează panoul la Wi-Fi sau Ethernet, află adresa IP din Setările Android și indică adresa `<ip>:5555` în Panel Assistant.

Dacă preferi USB, folosește calea standard din Android 11 **Setări → Despre tabletă → Numărul versiunii** (apasă de șapte ori) → **Sistem → Opțiuni pentru dezvoltatori → Depanare USB**, cu un cablu care poate transfera date și cu [programul de instalare USB](/ro/install/install-over-usb/). Accesul root și accesul inițial pentru depanare sunt aspecte distincte. Dacă panoul se blochează, vezi [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/).

<span id="also-sold-as"></span>

## Vândut și sub denumirile

Smatek S9E, Smatek S9, S9E-NZ (fără gateway Zigbee), S9PE, S9PE-NZ (variantă PoE), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 și S9_Android_1.1.0.

:::tip
**Releele comută sarcini la tensiunea rețelei** (sysfs cu root, raportat ca funcțional de un proprietar pe firmware 1.1.0). [Profilul S9E](#buttons-f1-to-f4-keyevents-app-direct) inclus captează cele patru butoane **F1 până la F4** prin serviciul auxiliar root. Verificați mai întâi WebView: firmware-ul din 2024-07 include **Chromium 83**.
:::

|                |                                                                                                                                                                                                                                                                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **RK3566** (patru nuclee Cortex-A55), aceeași familie SoC ca TPA10                                                                                                                                                                                                                                                                 |
| RAM și stocare | **2 GB** RAM, **16 GB** eMMC                                                                                                                                                                                                                                                                                                                |
| Afișaj         | **10,1 inchi**, **1920×1200**, multitactil                                                                                                                                                                                                                                                                                                  |
| Android        | 11                                                                                                                                                                                                                                                                                                                                          |
| Conectivitate  | Wi-Fi, Bluetooth, **Zigbee**, **Ethernet RJ45**, **RS485** (există și o variantă PoE, **S9PE**)                                                                                                                                                                                                                                             |
| Senzori        | proximitate **radar**, **lumină** ambientală, **temperatură și umiditate**                                                                                                                                                                                                                                                                  |
| Intrări        | **4 butoane fizice** cu LED-uri individuale                                                                                                                                                                                                                                                                                                 |
| Relee          | **2 relee integrate pentru tensiunea de rețea**                                                                                                                                                                                                                                                                                             |
| Root           | aplicația producătorului conține o cale pentru comenzi root (`execRootCmd`). Un proprietar raportează că `su` a funcționat din mediul izolat al aplicației pe firmware 1.1.0. Accesul root din aplicație și calea serviciului auxiliar nu sunt verificate pe alte versiuni de firmware.                                                     |
| Lansare        | Data nu este stabilită cu certitudine; familia SoC RK3566 a ajuns pe piață abia în jurul anului 2021, cea mai bună limită inferioară găsită pentru acest panou ([prezentarea fișelor tehnice RK3566, CNX Software, decembrie 2020](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)) |

:::danger
Interfețele de control de mai jos folosesc scrieri **sysfs cu root**, iar releele comută **sarcini la tensiunea rețelei**. Un proprietar raportează că releele și LED-urile butoanelor funcționează pe 1.1.0. Analiza imaginilor din fabrică confirmă că atât 1.0.2, cât și 1.1.0 includ același driver Linux 4.19.232 `st_relay`/`st-relay-timer` în `boot.img` și că `uboot.img` restaurează la pornire starea releelor din `ralaysave`, în `vendor_storage` din U-Boot, în ambele versiuni. Funcționarea versiunii 1.0.2 pe hardware real rămâne neverificată, așa că validați-o pe propriul S9E înainte de a vă baza pe ea.
:::

:::tip
Firmware-ul mai vechi include **Chromium 83**. Firmware-ul din 2025-12 include Chromium 131. Pe acest model nu a fost verificată nicio înlocuire WebView. Root și o versiune userdebug singure nu dovedesc compatibilitatea unei înlocuiri. Consultați [Actualizarea WebView de sistem](/ro/hardware/guides/update-the-webview/).
:::

:::tip
S9E are patru butoane de funcții frontale, fără o combinație documentată de alimentare și volum pentru recuperare. Ambele versiuni, 1.0.2 și 1.1.0, activează ADB prin rețea pe portul TCP 5555 la pornire. **U-Boot din 1.1.0 elimină recuperarea `smatekrepair`/`user_reboot_count` după cinci porniri întrerupte**, disponibilă încă în U-Boot din 1.0.2. Versiunea 1.1.0 adaugă `storage_detection.sh`, care declanșează ștergerea `/data` din modul de recuperare dacă spațiul liber din `/data` scade sub 100 MB și pornirea nu se termină în 180 de secunde. Vezi [ghidul de copiere de rezervă și restaurare a firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/#per-panel-notes) înainte de a modifica partițiile.
:::

<span id="firmware-versions"></span>

## Versiuni de firmware

Au fost analizate două imagini din fabrică. Sunt fișiere OTA `.zip` bazate pe blocuri, în formatul AOSP cu partiții dinamice: decomprimați `.new.dat.br` cu `brotli -d`, extrageți imaginea super cu `lpunpack`, apoi căutați în `build.prop` și în fișierele init `.rc` cu `strings`. Ambele raportează `Build.MODEL` **`S9`** și `Build.DEVICE` **`rk3566_r`**, Android 11; codul versiunii producătorului se află în **`ro.product.version`**:

| Imagine                            | `ro.product.version` | Versiune                     | Clasă relee           |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**Clasa sysfs a releelor s-a schimbat între cele două imagini de firmware documentate.** Imaginea 1.0.2 folosește `/sys/class/st_relay`, iar imaginea 1.1.0 folosește `/sys/class/strelay`. Cea din urmă apare și într-un [raport al unui proprietar](https://github.com/panel-assistant/android/issues/3). Aplicația panoului verifică ambele nume de clasă și folosește clasa pe care o expune panoul. Consultați [Relee](#relays-strelay-or-st_relay-class-root).
:::

Ambele imagini au fost partajate de autorul raportului de la Smatek: `S9_1920x1200_20240712_Android_US` (**1.0.2**) și `S9_1920x1200_20251202_Android_US` (**1.1.0**). Linkurile de descărcare Smatek originale de la `docs.smatek.store:10001` nu mai sunt accesibile; contactați asistența Smatek sau autorul raportului pentru o copie.

Ambele imagini au o versiune de produs cu prefixul S9. Profilul inclus folosește acel prefix ca una dintre regulile de potrivire. Potrivirea unui profil nu verifică interfețele hardware pe un alt firmware.

<span id="relays-strelay-or-st_relay-class-root"></span>

## Relee: clasa `strelay` sau `st_relay` (root)

Aplicația panoului expune cele două relee pentru tensiunea de rețea ca `switch.<panel>_relay1` și `switch.<panel>_relay2`, numai pe un panou care are clasa sysfs a releelor.

:::note
**Numele clasei depinde de firmware** (consultați [Versiuni de firmware](#firmware-versions)): `st_relay` în imaginea 1.0.2 documentată și `strelay` în imaginea 1.1.0 documentată. Conform analizei imaginilor din fabrică, ambele includ același driver Linux 4.19.232 `st_relay`/`st-relay-timer` în `boot.img`, iar `uboot.img` restaurează în ambele versiuni starea releelor la pornire din `ralaysave`, în `vendor_storage` din U-Boot. Aplicația panoului verifică **ambele** nume. Funcționarea versiunii 1.0.2 pe hardware real rămâne neverificată.
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>
<span id="buttons-f1-to-f4-through-the-root-helper"></span>

## Butoane: `F1` până la `F4` prin serviciul auxiliar root

Cu profilul experimental S9E inclus în aplicația panoului 1.0.8 și în aplicația de dezvoltare 1.1, serviciul auxiliar root citește cele patru taste prin evdev. Home Assistant primește `KEYCODE_F1` până la `KEYCODE_F4` pe `event.<panel>_button`, cu un eveniment `_RELEASED` corespunzător când fiecare tastă este eliberată. Profilul preia exclusiv tastele pentru a evita raportarea dublă a fiecărei apăsări prin accesibilitatea Android.

<span id="led-per-button-gpio-backlight"></span>

## LED: iluminarea fiecărui buton prin GPIO

Fiecare buton are un LED la `/sys/class/gpio/gpio<16+keycode>/value`, adică GPIO **147 până la 150** pentru butoanele F1 până la F4. Fiecare este aprins sau stins, monocrom. Aplicația panoului le expune ca `light.<panel>_button_led1` până la `light.<panel>_button_led4` (comutate prin `su`), numărate de la `hardware.button_led_gpio_base` din profil. LED-urile **nu** se află în `/sys/class/leds`, care conține doar LED-ul cardului SD `mmc2::` pe S9E; sunt GPIO-uri directe.

:::note
**Analiza firmware-ului:** scripturile init exportă **numai `gpio113`**. Pinii LED-urilor butoanelor **gpio147 până la gpio150 nu sunt exportați la pornire**, așadar nodurile lor `/sys/class/gpio/gpioNNN/value` nu există până când nu sunt exportați. Aplicația panoului exportă fiecare pin la nevoie și îl configurează ca ieșire înainte de prima scriere; de aceea LED-urile funcționează chiar dacă nu sunt exportate la pornire.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
Firmware-ul conține și un **LED de stare RGB** (`led_r`, `led_g`, `led_b`), un **motor de vibrații** și **LED-uri de activitate Ethernet**. Aplicația panoului nu expune niciunul dintre acestea.
:::

<span id="sensors-proximity-comes-from-gpio-18-not-sensormanager"></span>

## Senzori: proximitatea provine din GPIO 18, nu din `SensorManager`

:::caution
Un senzor de proximitate este înregistrat în `SensorManager` cu `Proximity=yes · Binary · 0/1 cm`. Pe S9E al autorului raportului, acesta nu a furnizat evenimente, în timp ce senzorul de lumină a funcționat (aproximativ 46 lx). Autorul raportului a confirmat proximitatea prin `gpio18`. [Raport ulterior](https://github.com/panel-assistant/android/issues/5).
:::

Profilul S9E al aplicației citește proximitatea din GPIO 18 prin serviciul auxiliar root.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

Profilul S9E declară `sensors.proximity_gpio: 18`. Serviciul auxiliar root păstrează deschis descriptorul valorii și transmite imediat modificările acolo unde nucleul permite detecția fronturilor GPIO. În caz contrar, verifică din nou același descriptor de două ori pe secundă. Pierderea descriptorului este raportată explicit, astfel încât Home Assistant afișează senzorul ca indisponibil până când fluxul serviciului auxiliar restabilit furnizează valoarea sa curentă. Semnalul folosește aceeași configurare ghidată și calibrare salvată ca senzorii Android. Prezența calibrată și ieșirea pentru gesturi devin disponibile după finalizarea cu succes a configurării. Un autor de raport a confirmat că GPIO 18 indică **0 la distanță, 1 în apropiere**, iar configurarea ghidată măsoară valorile de la capetele intervalului. Lumina ambientală folosește `SensorManager`. În profilul inclus, temperatura și umiditatea camerei folosesc calea directă I²C a serviciului auxiliar root către senzor.

<span id="access-model-summary"></span>

## Rezumatul modelului de acces

- **Relee:** `switch.<panel>_relay1` și `switch.<panel>_relay2` prin clasa sysfs a releelor (root); sunt verificate atât `strelay`, cât și `st_relay`.
- **Butoane:** `event.<panel>_button` cu `KEYCODE_F1` până la `KEYCODE_F4` și evenimente `_RELEASED` corespunzătoare prin serviciul auxiliar root.
- **LED-urile butoanelor:** `light.<panel>_button_led1` până la `light.<panel>_button_led4` prin `su` (GPIO 147 până la 150, exportate la nevoie).
- **Proximitate:** `binary_sensor.<panel>_proximity` calibrat și `sensor.<panel>_proximity_level` normalizat, din fluxul de evenimente `gpio18` păstrat deschis de serviciul auxiliar root.
- **Lumină:** `sensor.<panel>_illuminance` prin `SensorManager`, raportat ca funcțional.
- **Temperatura și umiditatea camerei:** citite de serviciul auxiliar root prin calea directă I²C din profil.
- **Ecran oprit:** profilul inclus selectează `su-blpower` pentru a opri iluminarea de fundal, menținând Android interactiv. Aplicația încearcă mai întâi serviciul auxiliar root și poate folosi `su` din aplicație dacă serviciul auxiliar nu răspunde.

<span id="sources"></span>

## Surse

- [Raportul Smatek S9E pe GitHub](https://github.com/panel-assistant/android/issues/3): `/diag` al autorului raportului (șiruri de detectare, proximitate `SensorManager`), redenumirea clasei releelor din `st_relay` în `strelay` și cele două imagini de firmware.
- Firmware Smatek S9E din fabrică, partajat de autorul raportului: 1.0.2 (20240712) și 1.1.0 (20251202), cele două imagini analizate. Linkurile de descărcare Smatek originale (`docs.smatek.store:10001`) nu mai sunt accesibile.
- [Sesizarea 98 din seaky/nspanel_pro_tools_apk, <span lang="en">"Add Smatek S9E Support"</span>](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): căile de control pentru relee (`st_relay`), butoane (codurile tastelor 131 până la 134), LED-urile butoanelor (GPIO 147 până la 150) și proximitate (GPIO 18).
- [Comunitatea Home Assistant: <span lang="en">"Smatek S9E Touch Panel"</span>](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244): actualizare WebView, scripturi de proximitate GPIO 18, note despre integrare.
- [Pagina produsului Smatek S9E](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Varianta Smatek S9E-NZ alimentată de la rețea](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Varianta Smatek S9PE-NZ PoE](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Fișa de specificații Smatek S9E (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf): un document scanat numai ca imagini, din care nu se poate extrage text, dar care reprezintă fișa tehnică sursă.
