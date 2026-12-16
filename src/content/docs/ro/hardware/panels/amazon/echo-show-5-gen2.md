---
title: Amazon Echo Show 5 (generația a 2-a, doar un raport despre utilizarea cu LineageOS)
description: Raportul unui proprietar despre LineageOS 18.1 pe Echo Show 5 din 2021. Panel Assistant nu a verificat funcționarea pe un dispozitiv, iar Fire OS din fabrică nu este acceptat de proiect.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5,5 inchi 960×480
root: Fără root pe Fire OS din fabrică; LineageOS 18.1 userdebug instalat de proprietar oferă depanare cu root
webview_ships_with: 'AOSP System WebView pe LineageOS 18.1 (Android 11)'
webview_can_reach: 'System WebView actual pentru Android 11 (com.android.webview sau com.google.android.webview, numai armeabi-v7a pe 32 de biți)'
requires_custom_os: true
sold_as_note: 'Echo Show 5 (generația a 2-a, cronos), 5,5 inchi 960×480, un raport de proprietar pe LineageOS 18.1'
covers:
  - name: Echo Show 5 (generația 1)
    note: Nume de cod checkers, ecran de 5,5 inchi 960×480, MT8163, numai analiză firmware LineageOS 18.1 (netestat pe hardware real)
  - name: Echo Show 8 (generația 1)
    note: Nume de cod crown, ecran de 8,0 inchi 1280×800, MT8163, numai analiză firmware LineageOS 18.1 (netestat pe hardware real)
  - name: Echo Spot (generația 1)
    note: Nume de cod rook, ecran circular de 2,5 inchi 480×480, senzor TI OPT3001 doar pentru lumină ambientală (fără proximitate), fără serviciu pentru obturatorul camerei, MT8163, numai analiză firmware LineageOS 18.1 (netestat pe hardware real)
android: '11'
support: Doar raportul unui proprietar
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-28-generic
    source: https://github.com/panel-assistant/android/issues/28
    observed: '2026-07-10'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.0
      appBuild: '158'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: untested
        notes: Proprietarul a spus că aplicația a funcționat bine cu profilul Generic. Raportul nu descrie teste ale tabloului de bord, ale comenzilor tactile sau ale conexiunii la Home Assistant.
    limitations:
      - Raportul se referă la o singură imagine LineageOS 18.1 din comunitate. Panel Assistant nu oferă nicio metodă de instalare acceptată pe Fire OS din fabrică.
  - schemaVersion: 1
    id: android-28-profile
    source: https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989
    observed: '2026-07-15'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.2-rc1
      appBuild: '200'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: echo-show-5-gen2
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: Proprietarul a raportat un interval de la 10 la 255 pentru iluminarea de fundal în Android. Reducerea luminozității din Home Assistant nu a fost raportată separat.
      - behavior: light
        outcome: untested
        notes: Android raportează o intrare pentru lumina ambientală. Nu s-a stabilit dacă aceasta răspunde la schimbările reale de lumină.
      - behavior: proximity
        outcome: untested
        notes: Nu a fost raportat niciun senzor de proximitate.
      - behavior: leds
        outcome: untested
        notes: Nu a fost raportat niciun LED.
      - behavior: relays
        outcome: untested
        notes: Nu a fost raportat niciun releu.
    limitations:
      - Raportul de diagnostic al proprietarului din 12 iulie a arătat că profilul preliminar a identificat dispozitivul când încă era inclus în aplicație. Începând cu v0.9.5, profilul provizoriu este disponibil pentru import manual. Raportul este anterior acestui profil provizoriu.
      - Ambele rapoarte provin de la același proprietar, de pe același dispozitiv din generația a 2-a, din 2021, și cu aceeași imagine LineageOS.
---

Un proprietar a raportat că a rulat ha-paneld pe un Echo Show 5 (generația a 2-a, 2021, `cronos`) cu LineageOS 18.1. Proiectul încă nu a confirmat funcționarea pe un dispozitiv. Fire OS din fabrică nu este acceptat. Analiza statică a imaginilor comunitare LineageOS 18.1 documentează și modelele înrudite MediaTek MT8163 (`checkers`, `crown` și `rook`, enumerate mai sus), care rămân netestate pe hardware real; edițiile Kids și generațiile mai noi (precum Echo Show 8 Gen 2 sau Echo Show 5 Gen 3) nu sunt acoperite.

Pentru un tablou de bord Home Assistant, recomandăm să alegeți alt panou. Dacă dețineți deja unul dintre aceste modele Echo MT8163 cu LineageOS 18.1, consultați [profilul comunității și ghidul de cumpărare](/ro/reference/profiles/community/echo-show-5-gen2/) pentru raportul proprietarului, limitele profilurilor provizorii și opțiunile cu suport mai bine documentat.

<a id="stock-firmware-limits"></a>

## Limitele firmware-ului din fabrică

Amazon Fire OS din fabrică pe dispozitivele Echo Show și Echo Spot nu oferă un mod pentru dezvoltatori utilizabil sau o cale normală de instalare a aplicațiilor Android terțe, astfel că firmware-ul din fabrică nu este acceptat. Panel Assistant nu oferă instrucțiuni pentru deblocarea bootloaderului, rescrierea firmware-ului sau instalarea unui sistem de operare personalizat. În Panel Assistant 1.1, profilurile comunității disponibile numai prin import necesită versiuni LineageOS 18.1 instalate de proprietar (`ro.product.system.device` cu valoarea `checkers`, `cronos`, `crown` sau `rook`, împreună cu o identitate de compilare LineageOS), astfel că Fire OS din fabrică nu li se potrivește niciodată (profilul provizoriu `cronos` pentru 1.0 din `main` precedă aceste condiții LineageOS).

<a id="models-and-board-identity"></a>

## Modele și identitatea plăcii

- **Echo Show 5 (generația 1):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5,5 inchi, 960×480, peisaj (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (generația a 2-a):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5,5 inchi, 960×480, peisaj (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (generația 1):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8,0 inchi, 1280×800, peisaj (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (generația 1):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, ecran circular de 2,5 inchi, 480×480 (`amazon-rook-lineage-18.1-rook-v0.3`). Numele de cod `rook` desemnează Echo Spot din prima generație și nu acoperă Echo Show 8 (generația a 2-a).

<a id="owner-provisioned-tier-hardware-reference"></a>

## Referință hardware pentru dispozitive pregătite de proprietar

Detaliile hardware de mai jos provin din analiza statică a celor patru imagini comunitare LineageOS 18.1 și nu au fost verificate pe un dispozitiv real de test.

- **SoC și ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, SELinux permisiv), **numai spațiu utilizator `armeabi-v7a` pe 32 de biți** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` este gol). Binarele pe 64 de biți (`arm64-v8a`) nu pot rula. Configurația cadrului Android 11 permite atât `com.android.webview`, cât și `com.google.android.webview` (`armeabi-v7a`).
- **Iluminarea de fundal și stingerea ecranului:** Luminozitatea folosește `Settings.System.screen_brightness` standard (`0`–`255`) prin `mediatek,lcd-backlight`. `mediatek,lcd-backlight` folosește clasa LED MediaTek și nu are nodul Linux `bl_power`. În imaginile cu controler tactil Goodix confirmat (`checkers`, `cronos`, `rook`), `goodix-ts.idc` nu declară `touch.wake = 1`. Controlerul de pe `crown` rămâne neconfirmat prin analiza statică. În Panel Assistant 1.1, profilurile comunitare sting implicit ecranul prin `brightness-zero`, fără root, pentru a păstra trezirea la atingere până când testele pe hardware vor stabili dacă `accessibility-lock` (`GLOBAL_ACTION_LOCK_SCREEN`) pe Android 11 permite trezirea la atingere sau cere apăsarea unui buton fizic de volum.
- **Funcționare fără root:** LineageOS 18.1 standard oferă `/system/bin/adb_root` numai pentru depanare ADB și nu permite apelarea `su` din aplicație. În Panel Assistant 1.1, profilurile comunitare rulează fără root (`platform.su_form: none`, `platform.app_can_su: false`). După activarea pe panou, serviciul Android `AccessibilityService` permite atingeri de la distanță, capturi de ecran și controlul barei de navigare fără `su` la nivelul aplicației.
- **Setări implicite pentru zona de afișare:** `community-cronos-lineageos18.yaml` setează `setting_defaults.dashboard_zoom: 85` pentru zona de afișare lată și joasă de 5,5 inchi, 960×480. Pe Echo Show 8 (`1280×800`), tablourile de bord standard încap la 100%. Echo Spot (ecran circular `480×480`) are nevoie de un aranjament dedicat, cu carduri de tip Privire de ansamblu sau ceas.
- **Obturatorul de confidențialitate al camerei (numai citire):** Pe `checkers`, `cronos` și `crown`, `EchoParts` gestionează comutatorul hardware `9` (`SW_CAMERA_LENS_COVER`). Panel Assistant tratează comutatorul fizic al obturatorului strict ca sursă numai pentru citire și nu îl acaparează exclusiv și nu scrie în el niciodată. Echo Spot (`rook`) nu are serviciul `EchoParts` pentru obturatorul camerei.
- **Senzori:** Pe Echo Show 5/8 (`checkers`, `cronos`, `crown`), lumina ambientală și proximitatea sunt expuse prin Android `SensorManager` (Solteam `JSA1214`, I2C `0x44`). Pe Echo Spot (`rook`), placa are un TI `OPT3001` (I2C `0x44`) care măsoară doar lumina ambientală. Profilul dedicat nu caută un senzor optic de proximitate, deoarece acesta lipsește. Citirile pe hardware real nu au fost încă caracterizate.
- **Butoane, audio și temperatură:** Taste de volum și buton fizic de dezactivare a microfonului prin `gpio-keys` / `mute-gpio`; Android `AudioRecord` / `AudioTrack` standard (`amazon_wrapper`, cu amplificator TI TAS5805M pentru difuzor pe `cronos`); zone termice MediaTek standard la `/sys/class/thermal/thermal_zone*/temp` (miimi de grad C); depanare standard LineageOS 18.1 cu root (`/system/bin/adb_root`) când proprietarul o activează în Opțiuni pentru dezvoltatori.
- **Indisponibile:** Instalarea pe Fire OS din fabrică, `su` integrat și apelabil din aplicație pe LineageOS 18.1 standard, senzor optic de proximitate pe Echo Spot (`rook`), execuția pe 64 de biți (`arm64-v8a`), relee integrate, Ethernet/PoE sau radio Zigbee/Thread.
