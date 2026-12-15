---
title: Lenovo ThinkSmart View (LineageOS)
description: Dovezi pentru profilul comunității destinat unui Lenovo ThinkSmart View pe care un contributor a instalat LineageOS 15.1 (Android 8.1).
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Acest profil al comunității este disponibil doar prin import. Se bazează pe raportul de diagnostic și pe testele ecranului pe care un contributor le-a făcut la fața locului, descrise pe GitHub în [#130](https://github.com/panel-assistant/android/issues/130). Se referă la un Lenovo ThinkSmart View pe care a fost instalat LineageOS 15.1 (Android 8.1), nu la firmware-ul Lenovo de fabrică. Proiectul nu include profilul în aplicație, nu îl selectează automat și nu l-a validat.
:::

Panoul din raport este un Lenovo ThinkSmart View cu identificatorii Android `lenovo starview` / `starfire`, care rulează o imagine LineageOS 15.1 (Android 8.1) din comunitate, cu acces root. Profilul Generic poate reduce luminozitatea după acordarea permisiunii **Modificarea setărilor de sistem** (**Modify system settings**), dar ecranul rămâne vizibil iluminat chiar și la luminozitate zero în Android, deoarece firmware-ul nu expune un dispozitiv din clasa Linux pentru iluminarea de fundal. Un test în prezența panoului a confirmat că `KEYCODE_SLEEP` trece Android complet în repaus.

| Caracteristică               | Detalii                                                                                                                                                                                                                                                            |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Identificatori ai profilului | model `lenovo starview` și dispozitiv `starfire` în profilul `0.3.0` indicat prin link; revizia de profil `0.4.0` (pentru aplicația panoului 1.1.0+) necesită și `ro.lineage.device=starfire`, astfel că firmware-ul Lenovo din fabrică nu se potrivește niciodată |
| SoC                          | Qualcomm Snapdragon 624 / MSM8953, opt nuclee Cortex-A53 (numai spațiu utilizator `armeabi-v7a` pe 32 de biți)                                                                                                                                                     |
| Android                      | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux permisiv                                                                                                                                                                                                  |
| Firmware raportat            | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                                                                            |
| Ecran                        | 1280×800, 8,0 inchi (`ro.sf.lcd_density=260`), aproximativ 189 ppi                                                                                                                                                                                                 |
| RAM / stocare                | 1,8 GB / 7,8 GB pe panoul din raport                                                                                                                                                                                                                               |
| Root                         | Accesul `su` în stil Android, disponibil aplicației, și utilitarul auxiliar pentru acces root al ha-paneld erau active pe panoul din raport                                                                                                                        |
| Senzori                      | Senzorii Android de lumină ambientală și de proximitate apar în profilul provizoriu exportat. Lenovo îi menționează pe ambii în specificațiile produsului                                                                                                          |
| LED                          | Aplicația nu acceptă niciun LED RGB pe acest panou. Intrările LED din Linux, prezente în raportul de diagnostic, nu sunt declarate drept surse de lumină controlabile de utilizator                                                                                |
| Stingerea ecranului          | `keyevent`. Testul a confirmat că `KEYCODE_SLEEP` trece efectiv Android în repaus                                                                                                                                                                                  |

<a id="screen-and-wake-behaviour"></a>

## Comportamentul ecranului și trezirea

Profilul [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) schimbă metoda de stingere a ecranului din `brightness-zero` în `keyevent`. Astfel, comanda **Ecran** (**Screen**) din Home Assistant solicită trecerea Android în repaus, în loc să coboare luminozitatea la nivelul minim al firmware-ului, care rămâne vizibil. Profilul `0.3.0` indicat prin link verifică `lenovo starview` / `starfire` fără o condiție de proprietate LineageOS; revizia de profil `0.4.0` (pentru aplicația panoului 1.1.0+) adaugă `ro.lineage.device=starfire`, astfel că firmware-ul Lenovo din fabrică nu se potrivește niciodată.

Testul pe dispozitiv a confirmat comportamentul local. Atingerea nu trezește panoul din repaus, dar oricare dintre butoanele fizice de volum îl trezește. Cu profilul activ, contributorul a confirmat apoi că Home Assistant poate reduce luminozitatea panoului, îi poate stinge complet ecranul și îl poate trezi din nou ([#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)). O comandă directă `KEYCODE_WAKEUP` nu a trezit panoul pe acest firmware. Metoda de trezire keyevent din ha-paneld nu depinde doar de această comandă, ci folosește și un wakelock de scurtă durată, fără privilegii.

Nu trebuie configurat niciun PIN, model de deblocare sau parolă. Metoda keyevent refuză să treacă în repaus un panou protejat și îi reduce luminozitatea, deoarece un panou montat pe perete poate rămâne inaccesibil dacă la trezire cere autentificarea.

<a id="sensors-and-other-hardware"></a>

## Senzori și alte componente

Profilul provizoriu exportat de pe dispozitiv a inclus observații despre senzorii Android de lumină ambientală și de proximitate. Specificația Lenovo menționează aceiași senzori. De aceea, profilul declară driverul Android standard pentru senzori, fără praguri sau calibrare specifice dispozitivului. După activare, verificați dacă ambele valori răspund la schimbările reale.

Lenovo menționează cameră și microfon pentru configurațiile ThinkSmart View, dar nicio metodă de captură nu a fost demonstrată pe acest firmware al comunității. Ambele rămân dezactivate în această versiune. Intrările GPIO și LED din Linux, menționate în raportul de diagnostic, rămân și ele neatinse, deoarece nu se cunoaște nicio metodă compatibilă prin care utilizatorul să controleze LED-ul.

<a id="first-activation"></a>

## Prima activare

Urmați [procedura din catalogul comunității](/ro/reference/profiles/community/) pentru a importa profilul [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (profilul `0.3.0` indicat prin link nu are condiția `ro.lineage.device=starfire` adăugată în revizia de profil `0.4.0` pentru aplicația panoului 1.1.0+). Validați-l și activați-l când cineva se află în fața panoului. După repornire:

1. Verificați dacă profilul activ este `Unofficial Lenovo ThinkSmart View (LineageOS)` și dacă panoul nu a revenit la profilul Generic.
2. Opriți **Ecran** din Home Assistant și verificați dacă Android trece complet în repaus.
3. Porniți **Ecran** din Home Assistant și verificați dacă reapare tabloul de bord fără ecran de blocare. Dacă nu reapare, folosiți un buton fizic de volum pentru a recupera accesul.
4. Verificați dacă panoul nu se trezește doar prin atingere, așa cum s-a observat în testul inițial.
5. Verificați dacă valorile pentru lumină ambientală și proximitate răspund la schimbări fizice.
6. Cât timp mai este cineva lângă panou, testați metoda de recuperare descrisă în procedura comunității înainte de a vă baza pe profil fără supraveghere.

Raportul contributorului acoperă pașii 2 și 3 pe firmware-ul menționat în raport. Câmpul `tested_firmware` consemnează această verificare.
