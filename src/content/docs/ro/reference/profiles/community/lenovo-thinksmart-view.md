---
title: Lenovo ThinkSmart View (LineageOS)
description: Configurați profilul comunității pentru un Lenovo ThinkSmart View pe care firmware-ul a fost înlocuit cu LineageOS 15.1 (Android 8.1).
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Importați acest profil al comunității pentru ca Home Assistant să poată stinge complet ecranul și să îl reaprindă. Chiar și la luminozitate zero, ecranul rămâne vizibil iluminat. Profilul este destinat exclusiv unui ThinkSmart View care rulează deja LineageOS 15.1 (Android 8.1), nu firmware-ul Lenovo din fabrică.

Proiectul nu a validat acest profil, iar aplicația panoului nu îl selectează niciodată automat. Un contributor [a raportat profilul](https://github.com/panel-assistant/android/issues/130) și [a confirmat](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655) că Home Assistant poate reduce luminozitatea panoului, îi poate stinge complet ecranul și îl poate trezi. Testul a fost făcut pe firmware-ul menționat în [Detalii hardware](#hardware-details).

<a id="first-activation"></a>

## Prima activare

Rămâneți în fața panoului pe tot parcursul procedurii.

1. Eliminați orice PIN, model de deblocare sau parolă și nu configurați niciunul ulterior. Dacă este configurată o astfel de metodă de deblocare, dezactivarea opțiunii **Ecran** doar reduce luminozitatea panoului, deoarece la trezire acesta ar putea rămâne pe ecranul de blocare.
2. Descărcați [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) pentru aplicația panoului 1.1.0-rc1 sau o versiune mai nouă. Dacă folosiți aplicația panoului 1.0, descărcați [versiunea provizorie mai veche `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml), care nu verifică prezența LineageOS.
3. Importați, verificați și activați fișierul urmând [pașii pentru profilurile comunității](/ro/reference/profiles/community/#trying-a-community-profile-safely).
4. După repornire, verificați dacă profilul activ este `Unofficial Lenovo ThinkSmart View (LineageOS)`, nu Generic. Reducerea luminozității funcționează numai dacă aplicația panoului are [permisiunea **Modificarea setărilor de sistem**](/ro/home-assistant/repairs/#panel-permissions).
5. Dezactivați opțiunea **Ecran** din Home Assistant și verificați dacă panoul trece complet în repaus. Atingerea nu ar trebui să îl trezească.
6. Activați opțiunea **Ecran** și verificați dacă reapare tabloul de bord fără ecran de blocare. Dacă ecranul rămâne stins, apăsați oricare dintre butoanele de volum.
7. Verificați dacă valorile pentru lumină ambientală și proximitate răspund la schimbări reale.
8. Înainte de a lăsa panoul nesupravegheat, testați revenirea la profilul anterior. Acesta este ultimul pas din procedura pentru profilurile comunității.

<a id="which-firmware-matches"></a>

## Ce firmware este compatibil

Profilul indicat prin link este destinat aplicației panoului 1.1 sau unei versiuni mai noi și se potrivește cu `lenovo starview` / `starfire` numai dacă este setată proprietatea `ro.lineage.device=starfire`. Firmware-ul Lenovo din fabrică nu se potrivește niciodată. Versiunea provizorie mai veche `0.3.0` pentru aplicația panoului 1.0 nu face această verificare.

Pentru a verifica versiunea instalată, rulați `adb shell getprop ro.lineage.device`. Comanda trebuie să afișeze `starfire`.

<a id="hardware-details"></a>

## Detalii hardware

|                        |                                                                                                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificatori Android | model `lenovo starview`, dispozitiv `starfire`                                                                                                                 |
| SoC                    | Qualcomm Snapdragon 624 / MSM8953, opt nuclee Cortex-A53 (doar spațiu de utilizator `armeabi-v7a` pe 32 de biți)                                               |
| Android                | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux permisiv                                                                                              |
| Firmware raportat      | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                        |
| Ecran                  | 1280×800, 8,0 inchi (`ro.sf.lcd_density=260`), aproximativ 189 ppi                                                                                             |
| RAM / stocare          | 1,8 GB / 7,8 GB pe panoul din raport                                                                                                                           |
| Root                   | Conform raportului, `su` era activ și accesibil aplicației, iar utilitarul ha-paneld pentru acces root era și el activ                                         |
| Senzori                | Lumină ambientală și proximitate, fără calibrare sau praguri specifice dispozitivului. Răspunsul la schimbări reale nu a fost confirmat                        |
| LED                    | Niciun LED acceptat                                                                                                                                            |
| Stingerea ecranului    | `keyevent`: `KEYCODE_SLEEP` pune sistemul Android în repaus real. `brightness-zero` (luminozitate zero) lasă ecranul vizibil iluminat                          |
| Trezire                | Prin Home Assistant sau oricare dintre butoanele de volum, nu prin atingere sau doar prin `KEYCODE_WAKEUP`                                                     |
| Cameră și microfon     | Menționate de Lenovo, dar neverificate aici și neincluse în profil. Setările **Cameră** și **Asistent vocal**, dacă sunt disponibile, sunt inițial dezactivate |
