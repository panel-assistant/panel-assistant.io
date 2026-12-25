---
title: Lenovo ThinkSmart View
description: Ce funcționează, potrivit unui proprietar, pe un Lenovo ThinkSmart View cu LineageOS 15.1 (Android 8.1) și ce componente hardware are panoul.
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 inchi 1280×800
android: '8.1'
support: Testat de comunitate
root: Fără root pe firmware-ul Lenovo din fabrică (ediția Teams sau Zoom). LineageOS 15.1 userdebug instalat de proprietar oferă root și ADB prin rețea
webview_ships_with: 'AOSP System WebView învechit pe LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Cel mult Chromium 138 pe Android 8.1 (com.android.webview, numai armeabi-v7a pe 32 de biți)'
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
requires_custom_os: true
ownerReports:
  - schemaVersion: 1
    id: android-130-generic
    source: https://github.com/panel-assistant/android/issues/130
    observed: '2026-08-29'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Proprietarul a raportat că totul funcționa, cu excepția stingerii ecranului. Comenzile tactile nu au fost verificate separat.
      - behavior: brightness
        outcome: works
        notes: Reducerea luminozității a funcționat după acordarea permisiunii de modificare a setărilor de sistem.
      - behavior: sleep-wake
        outcome: fails
        notes: Cu profilul Generic, tabloul de bord rămânea vizibil iluminat chiar și la luminozitate zero. Acest firmware nu oferă un control al iluminării de fundal care să stingă ecranul.
    limitations:
      - Panoul rulează o imagine LineageOS 15.1 (Android 8.1) din comunitate, cu acces root, în locul firmware-ului Lenovo. Panel Assistant nu oferă instrucțiuni pentru deblocarea panoului sau rescrierea firmware-ului.
  - schemaVersion: 1
    id: android-130-community-profile
    source: https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655
    observed: '2026-09-09'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: unknown
      appBuild: unknown
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.lenovo-thinksmart-view-lineageos
      revision: unknown
    results:
      - behavior: sleep-wake
        outcome: works
        notes: Cu profilul comunității, Home Assistant a putut reduce luminozitatea panoului, stinge complet ecranul și trezi panoul din nou. Atingerea ecranului nu îl trezește. Oricare dintre cele două butoane de volum îl trezește.
      - behavior: light
        outcome: untested
        notes: Android raportează un senzor de lumină ambientală. Proprietarul nu a raportat dacă senzorul răspunde la schimbări reale ale luminii.
      - behavior: proximity
        outcome: untested
        notes: Android raportează un senzor de proximitate. Proprietarul nu a raportat dacă senzorul răspunde.
      - behavior: microphone
        outcome: untested
        notes: Funcționarea nu a fost confirmată pe acest firmware. Profilul nu declară niciun microfon, așa că, începând cu versiunea 1.0, aplicația panoului oferă asistentul vocal numai dacă Android raportează un microfon încorporat. Înainte de a începe să asculte, aplicația verifică dacă microfonul captează sunet.
    limitations:
      - Rezultatele provin de la panoul unui singur proprietar, cu un singur build de firmware. Profilul trebuie importat și nu este selectat automat.
      - Nu seta un cod PIN, un model de deblocare sau o parolă pe panou. Pe un panou securizat, comanda de stingere reduce luminozitatea fără să treacă panoul în repaus.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Înainte de a putea folosi Panel Assistant, trebuie să înlocuiești software-ul Lenovo cu LineageOS 15.1 (Android 8.1). Firmware-ul din fabrică nu este acceptat în niciuna dintre ediții, Teams sau Zoom. Panel Assistant nu oferă instrucțiuni pentru deblocarea panoului sau rescrierea firmware-ului.

[Un proprietar raportează](https://github.com/panel-assistant/android/issues/130) că funcțiile de bază ale tabloului de bord funcționează pe LineageOS 15.1.

1. Nu seta un cod PIN, un model de deblocare sau o parolă. Dacă setezi oricare dintre acestea, panoul doar reduce luminozitatea când ar trebui să stingă ecranul.
2. Acordă aplicației panoului [permisiunea **Modificarea setărilor de sistem**](/ro/home-assistant/repairs/#panel-permissions) ca să poată reduce luminozitatea ecranului.
3. [Importă și activează profilul comunității](/ro/reference/profiles/community/lenovo-thinksmart-view/#first-activation) ca să poți stinge complet ecranul. Dacă doar reduci luminozitatea la zero, ecranul rămâne aprins.
4. Dezactivează sau activează **Ecran** din Home Assistant. Atingerea ecranului nu trezește panoul, dar oricare dintre cele două butoane de volum îl trezește.

<a id="community-profile-version"></a>

## Versiunea profilului comunității

Profilul comunității este la revizia `0.4.1`. Necesită versiunea 1.1.0-rc1 sau mai nouă a aplicației panoului. Se potrivește numai cu buildurile LineageOS care raportează `ro.lineage.device=starfire`.

Pentru a-ți verifica buildul, rulează `adb shell getprop ro.lineage.device`.

Revizia anterioară `0.3.0` nu verifică dacă panoul rulează LineageOS. Dacă ai importat-o, rămâne activă după actualizarea aplicației până când imporți și activezi fișierul mai nou.

<a id="stock-firmware-limits"></a>

## Limitele firmware-ului din fabrică

Firmware-ul din fabrică permite doar utilizarea aplicației de conferințe dedicate (Microsoft Teams în ediția Teams sau Zoom în ediția Zoom). Nu oferă nicio metodă obișnuită de instalare a aplicațiilor Android.

<a id="hardware-details"></a>

## Detalii hardware

Aceste detalii provin din rapoartele de mai sus ale proprietarului și din analiza imaginii LineageOS `lenovo-thinksmart-view-lineage-15.1-20240531`. Tot ce nu este indicat ca funcțional în aceste rapoarte rămâne neverificat.

- **Model:** `CD-18781Y`. Edițiile Teams și Zoom au același hardware.
- **Procesor:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Rulează numai aplicații `armeabi-v7a` pe 32 de biți.
- **WebView:** Android 8.1 (API 27) acceptă numai `com.android.webview`, până la Chromium 138 inclusiv.
- **Ecran:** Ecran tactil capacitiv de 8,0 inchi, 1280×800. Profilul îl stinge cu `KEYCODE_SLEEP`.
- **Senzori:** Lumină ambientală, proximitate și mișcarea panoului în sine. Niciun raport al proprietarilor nu confirmă citirile în timp real.
- **Cameră:** Cameră frontală de 5 MP cu obturator glisant.
- **Audio:** Două microfoane cu un comutator fizic pentru dezactivarea lor și un difuzor de 10 W. Niciun raport al proprietarilor nu confirmă funcționarea camerei sau a microfoanelor.
- **Indisponibile:** Relee integrate, module radio Zigbee sau Thread.
