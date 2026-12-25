---
title: Profiluri de panou ale comunității
description: Importă un profil al comunității, mai ales pentru panourile fără profil inclus, sau activează o cameră pe care profilul nu o declară.
sidebar:
  label: Prezentare generală
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Caută panoul în [catalog](#catalogue), descarcă fișierul YAML, apoi urmează pașii pentru versiunea ta. Dacă panoul nu apare în catalog, poți [scrie un profil](/ro/reference/profiles/).

Aplicația panoului nu selectează niciodată automat aceste profiluri. Un profil poate descrie un panou modificat sau o singură instalare raportată. Prezența în catalog nu înseamnă că aplicația panoului, ha-paneld, funcționează pe panou în starea în care este vândut.

<a id="trying-a-community-profile-safely"></a>

## Încercarea în siguranță a unui profil al comunității

Încearcă profilul numai când cineva poate vedea și atinge panoul. Urmează [lista de verificări pentru testarea profilurilor](/ro/reference/profiles/testing/).

Citește fișierul YAML înainte de a-l importa. Firmware-ul, modificările și fiecare regulă dintr-un [grup de potrivire](/ro/reference/profiles/format/#match) complet trebuie să corespundă panoului tău.

Pentru a vedea valorile panoului, deschide `http://<panel-ip>:8888/diag`. La sfârșitul câmpului `Device` apare modelul, urmat de dispozitiv între paranteze. `Firmware` indică valoarea `build_display`, iar `ha-paneld` indică versiunea aplicației. Pentru o valoare numită `ro.…` în catalog, rulează `adb shell getprop` urmat de numele respectiv.

<a id="released-panel-app-10"></a>

### Versiunea publicată 1.0 a aplicației panoului

1. În Home Assistant, deschide pagina dispozitivului corespunzător panoului, selectează **Vizitează**, apoi deschide **Profil**. Sau deschide `http://<panel-ip>:8888/profiles` (portul implicit).
2. Exportă revizia activă și [fă o copie de rezervă completă a panoului](/ro/manage/updates-and-recovery/#make-a-backup).
3. Selectează **Importă**, apoi **Validează YAML**. Oprește-te dacă identitatea nu corespunde în totalitate, lipsește un driver necesar sau este raportată o mapare nesigură a intrărilor.
4. Selectează **Salvează revizia**.
5. Selectează **Activează**. Aplicația panoului repornește.
6. Verifică revizia activă, apoi testează comenzile și entitățile Home Assistant. O activare reușită nu dovedește că toate funcționează.
7. Testează opțiunea **Revino la revizia anterioară** înainte de a lăsa panoul nesupravegheat. Dacă aplicația nu pornește corect, poate reveni automat la ultimul profil funcțional.

Opțiunea **Folosește selecția automată** readuce panoul la profilul inclus în aplicație sau la Generic dacă niciun profil nu se potrivește.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 cu versiunea 1.1 a aplicației panoului

1. [Fă o copie de rezervă completă a panoului](/ro/manage/updates-and-recovery/#make-a-backup).

   În Home Assistant, deschide **Toate panourile** → **Profiluri**, apoi profilul activ. Copiază tot textul profilului și păstrează-l împreună cu noul fișier YAML.

2. Selectează **Profil nou** și înlocuiește textul din editor cu conținutul noului fișier YAML.
3. Alege panoul la **Verifică pe** și selectează **Verifică**. Oprește-te dacă lipsește un driver necesar sau este raportată o mapare nesigură a intrărilor.

   Opțiunea **Verifică** nu te avertizează dacă profilul este destinat altui hardware, așa că trebuie să compari chiar tu regulile de potrivire cu datele panoului.

4. Selectează **Salvează profilul**. Dacă editezi în schimb un profil partajat, poți actualiza toate panourile cărora le este atribuit.
5. Folosește butonul **Încearcă pe** care afișează numele panoului tău. Aplicația panoului repornește.
6. Verifică revizia care rulează, apoi testează comenzile și entitățile Home Assistant. O activare reușită nu dovedește că toate funcționează.
7. Testează revenirea înainte de a lăsa panoul nesupravegheat. La **Panourile tale**, alege **Automat** sau profilul anterior al panoului.

În ambele versiuni, dacă ecranul se stinge sau nu mai răspunde, urmează [acești pași de recuperare](/ro/reference/profiles/testing/#the-panel-is-dark-or-unresponsive).

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Activarea camerei pe un panou al cărui profil nu o declară

La majoritatea panourilor cu o cameră funcțională, nu trebuie să modifici profilul. Dacă opțiunea pentru cameră nu apare, deschide pagina dispozitivului corespunzător panoului în Home Assistant, selectează **Vizitează**, apoi **Configurare**. Cardul Cameră indică unul dintre motivele următoare:

- **Profilul o exclude.** `hardware.camera: false` indică un dispozitiv care nu poate fi folosit pentru a filma încăperea, de exemplu o intrare de captură HDMI. Pentru a face opțiunea disponibilă, șterge linia sau setează valoarea la `true`.
- **Android nu a găsit nicio cameră.** Dacă panoul are una, setează `hardware.camera: true` în profilul său.
- **Android nu a răspuns încă.** Așteaptă câteva secunde și reîncarcă pagina **Configurare**.

Pentru a modifica profilul, creează o copie, editeaz-o și folosește-o pe panou. Urmează [pașii pentru 1.1](/ro/reference/profiles/#panel-assistant-11) sau [pașii pentru 1.0](/ro/reference/profiles/#panel-app-10). [Documentația formatului](/ro/reference/profiles/format/#platform-and-hardware) descrie `hardware.camera`.

Dacă declari o cameră pe care panoul nu o are, deschiderea ei eșuează cu eroarea `no_camera_id`. Când ecranul este stins, camera funcționează numai dacă panoul are un indicator LED funcțional.

Camera rămâne oprită până când o activezi. Dacă o activezi prin entitatea sa din Home Assistant, ți se cere aprobarea pe ecranul panoului.

<a id="catalogue"></a>

## Catalog

Toate aceste profiluri sunt provizorii. Fișierele fără link propriu se găsesc în [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) și necesită Panel Assistant 1.1 cu versiunea 1.1 a aplicației panoului.

Această pagină nu acoperă deblocarea, scrierea firmware-ului și întreținerea ROM-ului.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 și Echo Spot

Pentru unități MT8163 cu LineageOS 18.1 instalat de proprietar. Fire OS din fabrică nu este acceptat. Caută numele de cod în [tabelul modelelor](/ro/hardware/panels/amazon/echo-show-5-gen2/#models), apoi citește [datele care stau la baza profilului](/ro/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` și `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

Profilul provizoriu `cronos` din link necesită versiunea 1.1 a aplicației panoului. Pe 1.0, folosește [versiunea pentru 1.0 a profilului provizoriu `cronos`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), care stinge ecranul prin `brightness-zero`.

Versiunea pentru 1.0 nu verifică prezența LineageOS și presupune că aplicațiile au acces root. Se potrivește numai dacă numele modelului Android este exact `AMZN Echo Show 5 (2nd Generation)`.

În Panel Assistant 1.1, toate cele trei profiluri provizorii:

- necesită `ro.product.system.device` și un identificator de compilare LineageOS;
- rulează fără root, prin `AccessibilityService` din Android, fără `su` la nivelul aplicației;
- sting implicit ecranul prin `brightness-zero`;
- presupun că `rook` nu are senzor de proximitate, iar senzorul său `OPT3001` măsoară doar lumina ambientală;
- păstrează comutatorul obturatorului de confidențialitate al camerei de pe Show 5/8 numai pentru citire.

Profilul provizoriu `cronos` din link setează și `dashboard_zoom: 85`.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 și S1 Pro

Pentru unități pregătite de proprietar. Unitățile din fabrică nu oferă nicio setare ADB accesibilă proprietarului. Pregătirea necesită FEL (S1) sau MediaTek BROM/fastboot (S1 Pro).

|                       | MagicPad S1                                   | MagicPad S1 Pro                                          |
| --------------------- | --------------------------------------------- | -------------------------------------------------------- |
| Fișier                | `community-aqara-magicpad-s1.yaml`            | `community-aqara-magicpad-s1-pro.yaml`                   |
| Model                 | `lumi.controller.a4acn1`                      | `lumi.controller.acn002` / `AIP10A`                      |
| Procesor              | Allwinner R311                                | MediaTek MT8788                                          |
| Android               | 8.1                                           | 9                                                        |
| ABI                   | Doar `armeabi-v7a`                            | `arm64-v8a` + `armeabi-v7a`                              |
| Senzor de proximitate | `Si1151` `TYPE_PROXIMITY` cu logică inversată | `STK3x1x`/`EPL2219` `TYPE_PROXIMITY` cu logică inversată |
| Radio                 | `EFR32MG21` prin UART pe `/dev/ttyS2`         | Fără radio Zigbee                                        |
| Relee                 | Fără relee                                    | Fără relee                                               |

### JBL Link View

- `community-jbl-link-view.yaml`: unități `opal` pregătite de proprietar, cu Android Things 8.1 (`OIMK.211005.001`).
- Necesită ca `ro.oem.product.brand` să aibă valoarea `jbl`, indiferent de majuscule sau minuscule, așa că nu se potrivește niciodată cu Lenovo Smart Display 8/10.
- Stinge ecranul prin `brightness-zero`.
- Păstrează `com.google.android.things.sparrow.oem` activat. Vezi [datele care stau la baza profilului](/ro/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: unități `CD-24502F` (`Helios`) pregătite de proprietar, cu Android 10 Go din fabrică.
- Este destinat unei configurații fără root, cu lansator sau mod chioșc, pe 32 de biți (`armeabi-v7a`). Vezi [datele care stau la baza profilului](/ro/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 și 10

- `community-lenovo-smart-display-8-10.yaml`: unități 8 (`amber`) și 10 (`blueberry`) pregătite de proprietar, cu Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml`: numai unități 7 (`ivy`) pregătite de proprietar, cu `OIMC`. Nu se potrivește cu sistemul `ivy-aosp81` al comunității.
- Compară numărul modelului și firmware-ul panoului cu [datele care stau la baza profilurilor](/ro/reference/profiles/community/lenovo-smart-display/).
- Ambele profiluri folosesc exclusiv `armeabi-v7a` pe 32 de biți și sting ecranul prin `brightness-zero`.
- Păstrează `com.google.android.things.sparrow.oem` activat.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) este pentru unități cu LineageOS 15.1 (Android 8.1) instalat de proprietar. Se potrivește cu `lenovo starview` / `starfire`.

- Stinge ecranul prin `KEYCODE_SLEEP`.
- Atingerea nu trezește panoul, dar apăsarea unui buton de volum îl trezește.
- Contributorul a confirmat că poți reduce luminozitatea, stinge ecranul și trezi panoul din Home Assistant. Vezi [pașii de configurare](/ro/reference/profiles/community/lenovo-thinksmart-view/).

Profilul provizoriu din link (`0.4.1`) necesită versiunea 1.1 a aplicației panoului și impune condiția `ro.lineage.device=starfire`. Pe 1.0, folosește [profilul provizoriu `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) este pentru versiunea [Portworld YC-SM10P](/ro/hardware/panels/portworld/yc-sm10p/) cu RK3566 și Android 11. Necesită acces root pentru aplicații. Folosește același fișier pe 1.0 și 1.1.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) este pentru KonstaKANG LineageOS (Android 16) cu un ecran tactil cumpărat separat. Atingerea trezește ecranul numai după ce adaugi un fișier de configurare a intrărilor Android pentru acest ecran. Folosește același fișier pe 1.0 și 1.1.

### Sunworld YC-SM55P

Încearcă mai întâi profilul inclus `sunworld-p76s01`. Începând cu versiunea 1.0.10 a aplicației panoului, profilul se potrivește cu prefixul `P76S01-` din identificatorul afișat al compilării atât pe YC-SM55P, cât și pe YC-SM08P. În 1.1, citește și senzorul de mișcare, dacă există.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) se bazează pe panoul YC-SM55P de 5,5 inchi al unui contributor, cu RK3576S.

- Folosește placa Portworld P76S01, prezentă și în YC-SM08P de 8 inchi și în variantele sale comercializate sub mărcile Wiren Board, ALLNET și herry-24.
- Senzorii opționali și camera rămân dezactivați până la testarea pe un panou real. Vezi [datele care stau la baza profilului](/ro/reference/profiles/community/sunworld-yc-sm55p/).
- Profilul provizoriu din link necesită versiunea 1.1 a aplicației panoului. Pe 1.0, folosește [revizia `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
