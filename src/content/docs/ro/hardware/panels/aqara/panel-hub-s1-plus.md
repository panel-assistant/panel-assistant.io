---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus este blocat și nu este acceptat cu firmware-ul din fabrică. Date hardware pentru proprietarii care rulează deja propria versiune de Android pe panou.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Cercetare
root: Fără root pe firmware-ul din fabrică; bootloader blocat și versiune de producție de tip user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Pe versiunea de Android pregătită de proprietar, WebView trebuie actualizat la o versiune modernă armeabi-v7a pe 32 de biți'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant nu acceptă acest panou cu firmware-ul Aqara din fabrică. [Alege un panou acceptat](/ro/install/supported-panels/) dacă încă nu ai cumpărat unul.

Aceste date sunt pentru proprietarii care rulează deja propria versiune de Android pe panou. Provin din analiza firmware-ului `4.5.80_0016.0017`. Nu am testat un panou real. Nu există un profil inclus, așa că aplicația panoului ar folosi profilul Generic, fără a putea controla releele sau modulul radio Zigbee.

<a id="stock-firmware"></a>

## Firmware-ul din fabrică

Panoul are un bootloader blocat și o versiune de producție blocată a sistemului Android 10. Aplicația de setări, `LumiSettings`, nu oferă utilizatorului acces la Opțiuni pentru dezvoltatori sau la un comutator ADB. Nu există nicio metodă de instalare prin ADB fără root. Nu oferim instrucțiuni pentru deblocare, rescrierea firmware-ului sau obținerea accesului cu privilegii sporite.

<a id="models"></a>

## Modele

| Detaliu                           | Valoare                                               |
| --------------------------------- | ----------------------------------------------------- |
| ID model, global (EU, US, AU, KR) | `lumi.switch.agl003`                                  |
| ID model, China                   | `lumi.switch.acn034`                                  |
| Cod produs, Wi-Fi                 | `JYMKP01LM`                                           |
| Cod produs, USB Ethernet (`eth0`) | `JYMKP02LM`                                           |
| Placă                             | `Allwinner/peony_evb2/peony-perf1`, platforma `peony` |

<a id="apps-webview-and-https"></a>

## Aplicații, WebView și HTTPS

- **Aplicații:** rulează numai versiunile `armeabi-v7a` pe 32 de biți, nu și cele `arm64-v8a`.
- **WebView:** versiunea Chromium `74.0.3729.186` din fabrică este prea veche pentru tablourile de bord Home Assistant actuale. Înlocuiește-o cu versiunea modernă `armeabi-v7a` din [rândul acestui panou](/ro/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements), pe care nu am verificat-o pe acest model. Și motorul de randare integrat în Panel Assistant are nevoie de ea.
- **HTTPS:** depozitul de certificate din fabrică include `ISRG Root X1`, dar nu și `ISRG Root X2`. Dacă folosești Let's Encrypt, lanțul de certificate trebuie să aibă ca rădăcină `ISRG Root X1`, direct sau printr-o semnătură încrucișată. [Remediază o eroare de certificat](/ro/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="replacing-the-aqara-apps"></a>

## Înlocuirea aplicațiilor Aqara

La fiecare pornire, `com.lumi.systemmanager` execută `setprop sys.gateway.config 3` pentru a porni senzorul de proximitate. Dezactivează aplicația numai dacă alt program execută această comandă la pornire. Altfel, senzorul nu va porni niciodată.

Păstrează `com.lumi.settings`, deoarece aplicația standard Setări din Android lipsește.

Analiza statică a firmware-ului indică următoarele aplicații pe care le-ai putea dezactiva. Nu am testat dezactivarea niciuneia pe un panou real. `com.lumi.ota` este aplicația de actualizare.

- **Aqara:** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi:** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Altele:** `com.goodix.rawdata`, `com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## Relee și măsurarea puterii

Oprește mai întâi serviciile `ha_*` ale producătorului (`sys.svc.gateway=100`), care concurează pentru accesul la portul serial. Baza de perete detașabilă controlează releele prin `/dev/ttyS3` la `115200 8N1`, fără acces direct prin GPIO sau noduri sysfs.

Comandă: `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| ID resursă                   | Funcție                                                                          |
| ---------------------------- | -------------------------------------------------------------------------------- |
| `4.1.85`, `4.2.85`, `4.3.85` | Releele de la 1 la 3                                                             |
| `0.12.85`                    | Puterea sarcinii (W)                                                             |
| `0.13.85`                    | Energia totală                                                                   |
| `8.0.2014`                   | Protecție: `0` normal, `1` supraîncălzire (`85 °C`), `2` suprasarcină (`2200 W`) |
| `8.0.2022`                   | Versiunea firmware-ului bazei de perete                                          |

<a id="zigbee-and-thread-radio"></a>

## Modul radio Zigbee și Thread

Oprește serviciile `zigbee_*` ale producătorului (`sys.zigbee.ota=21`) înainte de a folosi direct modulul radio. Acesta este un coprocesor radio (RCP) Silicon Labs EFR32MG Multi-PAN.

| Conexiune   | Valoare                                                          |
| ----------- | ---------------------------------------------------------------- |
| SPI         | `/dev/spidev2.0`, `4 MHz` în funcționare, `2 MHz` la actualizări |
| Întrerupere | `PH19` / `gpio243`                                               |
| Trezire     | `PB8` / `gpio40`                                                 |
| Resetare    | `PB7` / `gpio39`                                                 |

<a id="sensors-sound-and-screen"></a>

## Senzori, sunet și ecran

- **Proximitate:** `VI5300`, Android `TYPE_PROXIMITY`, **valori binare inversate** (`1.0` = aproape, `0.0` = departe). După repornire, senzorul rămâne inactiv până la executarea comenzii `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Distanță în milimetri:** `/dev/vi5300`. `ioctl` `0x8010700c` citește structura de 16 octeți pentru distanță, iar `0x4004700f` setează pragul de declanșare.
- **Lumină ambientală:** `MK6212`, `TYPE_LIGHT`.
- **Sunet:** difuzor și rețea de microfoane digitale cu 4 canale (`AudioRecord`, comenzile pentru microfon de la `0` la `3` pe placa ALSA `1`).
- **Ecran:** `720x1440` în modul portret sau `1440x720` în modul peisaj, densitate `240`.
- **Iluminare de fundal:** `Settings.System.screen_brightness`, de la `0` la `255`. Numai `system` are acces la `/sys/class/leds/lcd-backlight/brightness`.
- **Temperatura procesorului:** `/sys/class/thermal/thermal_zone0/temp`, în miimi de °C.
- **Componente absente:** cameră, accelerometru, giroscop, magnetometru, senzori de temperatură sau de umiditate.
