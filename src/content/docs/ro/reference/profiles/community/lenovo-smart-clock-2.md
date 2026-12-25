---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Cum să încercați profilul comunitar pentru Lenovo Smart Clock 2 (CD-24502F, Helios) cu Android 10 Go din fabrică.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Folosiți acest profil comunitar pe un Lenovo Smart Clock 2 (`LenovoCD-24502F`, placa `Helios`) pe care l-ați pregătit deja dvs.. Profilul se bazează pe firmware-ul `1.2.2` din fabrică. Echipa proiectului nu l-a testat pe un ceas real.

Panel Assistant nu oferă instrumente pentru deblocarea ceasului sau scrierea firmware-ului. Datele USB se transmit prin contactele dockului magnetic. Ceasul nu are port USB. Nu are nici acces root, cameră frontală, relee sau radio Zigbee ori Thread.

<a id="first-activation"></a>

## Prima activare

1. Cu ceasul la îndemână, urmați [procedura din catalogul comunitar](/ro/reference/profiles/community/#trying-a-community-profile-safely) ca să importați, să verificați și să activați `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`. Profilul necesită Panel Assistant 1.1. În [catalog](/ro/reference/profiles/community/#catalogue) găsiți un link către dosarul care conține fișierul.
2. După repornire, verificați dacă pagina Profiluri afișează ca activ `Unofficial Lenovo Smart Clock 2 (CD-24502F)`, nu Generic.
3. Verificați reducerea luminozității, stingerea și trezirea ecranului atât din interfața panoului, cât și din Home Assistant.
4. Verificați dacă valorile pentru lumina ambientală și proximitate se schimbă, apoi testați tastele de volum și comutatorul glisant din spate pentru dezactivarea microfonului.
5. Înainte de a lăsa ceasul nesupravegheat, exersați revenirea la setarea anterioară. Pe pagina Profiluri, în secțiunea **Panourile dvs.**, alegeți **Automat**, verificați dacă profilul se schimbă, apoi alegeți din nou acest profil.

Opțiunea **Reveniți la ultimul profil funcțional** din secțiunea **Recuperare** nu este disponibilă cât timp este selectat un profil pentru ceas. Alegeți **Automat** în schimb.

<a id="webview-and-memory"></a>

## WebView și memorie

Actualizați componenta WebView a sistemului, `com.android.webview`, cu o versiune `armeabi-v7a` pe 32 de biți. Versiunea din fabrică este învechită. Evitați versiunile mai vechi de Bromite, deoarece prezintă regresii la utilizarea proxy-urilor inverse.

Motorul de randare integrat folosește aceeași componentă WebView, așa că și el necesită această actualizare. Echipa proiectului nu a confirmat nicio versiune și nicio metodă de instalare pe acest ceas.

Folosiți tablouri de bord ușoare, de exemplu un ceas de noptieră sau carduri compacte de tip dală, dimensionate pentru ecranul de 480×800. Cu 1 GB RAM, un tablou de bord complex sau unul afișat în paralel cu un flux video de la o cameră poate determina Android să închidă aplicații.

<a id="vendor-packages"></a>

## Pachetele producătorului

Dacă folosiți Panel Assistant ca lansator, puteți dezactiva în siguranță următoarele pachete din fabrică:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (receptor Cast)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) și `com.tonly.helios.ota` (`AsseccoryOTA`, actualizarea OTA a dockului)

Păstrați `com.google.oem` activat, cu excepția cazului în care ați verificat că ceasul nu îl folosește.

<a id="hardware-and-software"></a>

## Hardware și software

|                               |                                                                                                                                                                        |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Amprenta profilului           | model `lenovocd-24502f`                                                                                                                                                |
| SoC                           | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                       |
| Android                       | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                               |
| ABI în spațiul utilizatorului | Exclusiv `armeabi-v7a` pe 32 de biți (`ro.product.cpu.abilist64` este gol). Aplicațiile `arm64-v8a` nu pot rula                                                        |
| Ecran                         | 480×800 WVGA, 4,0 inchi, `ro.sf.lcd_density=240`                                                                                                                       |
| RAM                           | 1 GB (`low_ram`)                                                                                                                                                       |
| Root                          | Fără root (`su_form: none`, `app_can_su: false`)                                                                                                                       |
| Senzori                       | Senzori Android de lumină ambientală și proximitate din două surse (`stk3x1x` / `ltr559`), plus accelerometru pentru atingere și amânarea alarmei (`mc3416` / `da213`) |
| Comenzi fizice                | Mărirea și reducerea volumului și comutator glisant din spate pentru dezactivarea microfonului, activ la nivel logic scăzut (`KEY_MICMUTE`, cod de tastă 248)          |
| Cameră / relee / radiouri     | Fără cameră frontală (`camera: false`), relee integrate sau radio Zigbee ori Thread                                                                                    |
| Stingerea ecranului           | `brightness-zero` în mod implicit (Android 10 Go din fabrică acceptă și modul de repaus standard)                                                                      |

Depozitul de certificate al sistemului include `ISRG Root X1` (`6187b673.0`), dar nu și `ISRG Root X2` (`8794b4e3.0`).
