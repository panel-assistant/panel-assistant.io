---
title: Lenovo Smart Display 7, 8 și 10
description: Profiluri comunitare pentru dispozitivele Lenovo Smart Display 7 (ivy), 8 (amber) și 10 (blueberry) pregătite de proprietar.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Aceste profiluri funcționează numai pe dispozitivele pe care proprietarul a instalat deja o versiune `userdebug` de Android Things 8.1. Software-ul blocat din fabrică nu este acceptat și niciunul dintre profiluri nu i se potrivește. Panel Assistant nu deblochează aceste dispozitive și nu scrie firmware pe ele.

Profilurile provin din analiza firmware-ului și nu au fost testate pe dispozitive fizice. Aplicația de pe panou nu le selectează niciodată automat.

<a id="import-the-profile"></a>

## Importați profilul

Ambele profiluri necesită Panel Assistant 1.1.

1. Comparați datele dispozitivului de pe panou cu cele din rândul **Toate trebuie să corespundă** de mai jos, fără a ține cont de diferența dintre majuscule și minuscule. Butonul **Verificați** de la pasul 3 nu face această comparație.

   [Pagina comunității](/ro/reference/profiles/community/#trying-a-community-profile-safely) arată unde găsiți datele principale. Pentru `oem_product_name`, rulați `adb shell getprop ro.oem.product.name`.

2. Descărcați fișierul pentru modelul dvs. din [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial).
3. Urmați [pașii pentru profilurile comunitare](/ro/reference/profiles/community/#trying-a-community-profile-safely) ca să îl importați.
4. Activați-l numai când puteți vedea și atinge panoul.

<a id="models-and-match-rules"></a>

## Modele și reguli de potrivire

|                             | Smart Display 8 (`amber`) și 10 (`blueberry`)                                                                                                                                                                   | Smart Display 7 (`ivy`)                                                                                                                               |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fișier de profil            | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                      | `community-lenovo-smart-display-7.yaml`                                                                                                               |
| Numere de model             | `SD-8501F` (8 inchi), `SD-X701B` / `SD-X701F` (10 inchi)                                                                                                                                                        | `CD-17302F` (7 inchi)                                                                                                                                 |
| Toate trebuie să corespundă | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` sau `sd-x701f` + `build_display` începe cu `oimk` + `build_type: userdebug` sau `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` începe cu `oimc` + `build_type: userdebug` sau `eng` |
| Cip                         | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                                  | MediaTek `MT8167S` (placă `mt8516`)                                                                                                                   |
| Android                     | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                             | Android Things 8.1 (`OIMC`, API 27)                                                                                                                   |
| Ecran                       | 800×1280 (8,0 inchi) sau 1200×1920 (10,1 inchi)                                                                                                                                                                 | 600×1024 (7,0 inchi)                                                                                                                                  |

Pe toate cele trei modele:

- **Aplicații:** doar `armeabi-v7a` pe 32 de biți.
- **Senzor de lumină:** `TYPE_LIGHT` prin `com.google.android.things.sparrow.oem` (VCNL4200 pe modelul 7).
- **Stingerea ecranului:** firmware-ul refuză intrarea în repaus normal, așa că profilul folosește `brightness-zero`. Iluminarea de fundal se stinge complet. Atingeți ecranul pentru a-l reactiva. Pe modelele 8 și 10, dacă opriți alimentarea ecranului, dezactivați și trezirea la atingere.
- **WebView:** doar `com.android.webview`, până la Chromium 138.

Un dispozitiv de 8 inchi se poate identifica drept `Lenovo Smart Display 10`. Același profil acoperă ambele dimensiuni.

Două versiuni nu corespund profilurilor:

- **M10 pentru Japonia (`SD-X501F`):** nu poate reda sunet prin difuzor.
- **Smart Display 7 cu `ivy-aosp81`:** aveți nevoie de propria copie a profilului. Adaptați regulile de potrivire, metoda de stingere a ecranului, recomandările privind pachetele și limita de versiune pentru WebView. Această versiune acceptă repausul Android standard.

<a id="packages-you-can-disable"></a>

## Pachete pe care le puteți dezactiva

Nu dezactivați niciodată `com.google.android.things.sparrow.oem`. Fără el, senzorul de lumină și butoanele de volum nu mai funcționează. Pe modelele 8 și 10, păstrați activ și `com.google.assistant.gallium.client.androidthingshost`.

Puteți dezactiva în siguranță pe toate cele trei modele:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Puteți dezactiva în siguranță doar pe anumite modele:

- **Smart Display 8 și 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` și `com.google.assistant.core`

<a id="known-problems"></a>

## Probleme cunoscute

- **WebView învechit:** [actualizați WebView](/ro/hardware/guides/update-the-webview/). Și motorul de randare integrat în aplicație îl folosește. Ghidul nu indică nicio versiune confirmată pentru aceste dispozitive.
- **Certificate Let's Encrypt:** din sistem lipsește `ISRG Root X2`. Un proxy invers ar trebui să furnizeze certificatul implicit cu lanțul de certificare ancorat în `ISRG Root X1`.
- **Volumul microfonului prea mic pentru controlul vocal pe modelele 8 și 10:** editați `/system/etc/mixer_paths.xml`. Adăugați `DEC1 Volume=108` și `DEC2 Volume=108` la `speaker-dmic-endfire-TERT_MI2S_TX`.
- **Tastatura nu apare pe ecran:** pe modelul `SD-X701B` de 10 inchi cu `OIMK`, este posibil ca tastatura Lenovo să nu apară. Folosiți altă aplicație de tastatură sau configurați Wi-Fi prin ADB.
- **Ceas decalat cu o oră:** ora de vară poate fi calculată greșit până când actualizați `/system/usr/share/zoneinfo/tzdata`.
