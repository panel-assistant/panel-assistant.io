---
title: Amazon Echo Show 5 (generația a 2-a, doar un raport despre utilizarea cu LineageOS)
description: Raportul unui proprietar despre LineageOS 18.1 pe Echo Show 5 din 2021. Panel Assistant nu a verificat funcționarea pe un dispozitiv, iar Fire OS din fabrică nu este acceptat.
vendor: Amazon
model: Echo Show 5 (generația a 2-a)
soc: MediaTek MT8163
screen: 5,5 inchi 960×480
android: '11'
support: Doar raportul unui proprietar
root: Fără root pe Fire OS din fabrică; LineageOS 18.1 userdebug instalat de proprietar oferă depanare cu root
webview_ships_with: 'AOSP System WebView pe LineageOS 18.1 (Android 11)'
webview_can_reach: 'System WebView actual pentru Android 11 (com.android.webview sau com.google.android.webview, numai armeabi-v7a pe 32 de biți)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (generația a 2-a, cronos), 5,5 inchi 960×480, un raport al unui proprietar despre utilizarea cu LineageOS 18.1'
covers:
  - name: Echo Show 5 (1st generation)
    note: Nume de cod checkers, ecran de 5,5 inchi 960×480, MT8163, doar analiza firmware-ului LineageOS 18.1 (netestat pe hardware real)
  - name: Echo Show 8 (1st generation)
    note: Nume de cod crown, ecran de 8,0 inchi 1280×800, MT8163, doar analiza firmware-ului LineageOS 18.1 (netestat pe hardware real)
  - name: Echo Spot (1st generation)
    note: Nume de cod rook, ecran circular de 2,5 inchi 480×480, senzor TI OPT3001 doar pentru lumină ambientală (fără senzor de proximitate), fără serviciu pentru obturatorul camerei, MT8163, doar analiza firmware-ului LineageOS 18.1 (netestat pe hardware real)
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
      - Ambele rapoarte provin de la același proprietar și se referă la același dispozitiv din 2021 (generația a 2-a) și la aceeași imagine LineageOS.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Cumpărați un panou pentru Home Assistant? Alegeți altul din [ghidul panourilor](/ro/install/supported-panels/).

Dacă modelul dvs. Echo [apare în lista de mai jos](#models) și rulează deja LineageOS 18.1, consultați [ghidul profilului comunității](/ro/reference/profiles/community/echo-show-5-gen2/) pentru a găsi fișierul de setări. Pașii din ghid se aplică doar modelului Echo Show 5 (generația a 2-a).

Celelalte trei modele necesită Panel Assistant 1.1. Descărcați [fișierul pentru `checkers` și `crown`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) sau [fișierul pentru `rook`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml), apoi [importați-l](/ro/reference/profiles/community/).

Fire OS, sistemul de operare cu care vine un Echo, nu este acceptat. Nu oferă nici un mod utilizabil pentru dezvoltatori, nici o metodă obișnuită de instalare a aplicațiilor Android de la terți. Panel Assistant nu oferă instrucțiuni pentru deblocarea bootloaderului sau înlocuirea Fire OS cu LineageOS.

<a id="what-has-been-tested"></a>

## Ce s-a testat

[Un proprietar a raportat](https://github.com/panel-assistant/android/issues/28) că a rulat aplicația pentru panou (ha-paneld) pe un Echo Show 5 (generația a 2-a, `cronos`) cu LineageOS 18.1. Proiectul încă nu a confirmat funcționarea pe un dispozitiv.

Celelalte trei modele nu au fost testate pe hardware real. Edițiile Kids nu sunt acoperite. Nici generațiile mai noi, precum Echo Show 8 (generația a 2-a) sau Echo Show 5 (generația a 3-a), nu sunt acoperite.

<a id="models"></a>

## Modele

În Panel Assistant 1.1, profilurile comunității verifică `ro.product.system.device` și identificatorul versiunii compilate de LineageOS. Versiunea preliminară anterioară a profilului `cronos`, destinată versiunii 1.0 a aplicației pentru panou, nu verifică prezența LineageOS.

| Model                         | `ro.product.system.device` | Ecran                       | Imagine LineageOS analizată                  |
| ----------------------------- | -------------------------- | --------------------------- | -------------------------------------------- |
| Echo Show 5 (generația 1)     | `checkers`                 | 5,5 inchi 960×480           | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (generația a 2-a) | `cronos`                   | 5,5 inchi 960×480           | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (generația 1)     | `crown`                    | 8,0 inchi 1280×800          | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (generația 1)       | `rook`                     | Circular, 2,5 inchi 480×480 | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Detalii hardware

Aceste detalii provin din analiza celor patru imagini LineageOS. Nu au fost verificate pe un dispozitiv real.

- **Procesor:** MediaTek MT8163, Android 11. Rulează numai aplicații `armeabi-v7a` pe 32 de biți.
- **WebView:** `com.android.webview` sau `com.google.android.webview`.
- **Stingerea ecranului:** Profilurile 1.1 folosesc implicit `brightness-zero` pentru a păstra posibilitatea de a reaprinde ecranul prin atingere până la testarea pe hardware real. Nu s-a confirmat dacă ecranul se reaprinde la atingere sau dacă, în cazul `accessibility-lock`, este suficientă o atingere ori trebuie apăsat un buton de volum.
- **Comenzi tactile:** `goodix-ts.idc` nu declară `touch.wake = 1` pe `checkers`, `cronos` și `rook`. Controlerul tactil de pe `crown` nu a fost confirmat.
- **Root:** Profilurile 1.1 rulează fără root, deci aplicația nu are acces root. Activați serviciul Android `AccessibilityService` pentru atingeri de la distanță, capturi de ecran și controlul barei de navigare. `/system/bin/adb_root` este destinat exclusiv depanării ADB.
- **Dimensiunea tabloului de bord:** `community-cronos-lineageos18.yaml` setează `dashboard_zoom: 85`. Pe Echo Show 8, tablourile de bord standard încap la 100%. Echo Spot necesită un aranjament cu carduri de tip Privire de ansamblu sau Ceas.
- **Obturatorul camerei:** Pe `checkers`, `cronos` și `crown`, Panel Assistant poate doar să citească starea comutatorului fizic. Echo Spot nu are un serviciu pentru obturatorul camerei.
- **Cameră și microfon:** Funcționarea nu a fost confirmată pe niciunul dintre cele patru modele.
- **Senzorii Echo Show 5 și 8 (citiri neverificate pe dispozitive reale):** Imaginile oferă acces la senzorii de lumină ambientală și de proximitate (`JSA1214`). Raportul proprietarului nu menționează niciun senzor de proximitate pe Echo Show 5 (generația a 2-a).
- **Senzorii Echo Spot (citiri neverificate pe dispozitive reale):** Un senzor de lumină `OPT3001` și niciun senzor optic de proximitate.
- **Butoane și audio:** Taste de volum, buton de dezactivare a microfonului și sistemul audio standard Android.
- **Dotări absente:** Relee, Ethernet, PoE, Zigbee și Thread.
