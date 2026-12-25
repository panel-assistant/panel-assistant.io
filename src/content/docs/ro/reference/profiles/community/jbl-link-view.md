---
title: JBL Link View (opal)
description: Importați și verificați profilul comunitar pentru unități JBL Link View (opal) pregătite de proprietar, care rulează Android Things 8.1.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Folosiți acest profil comunitar pe un JBL Link View (`opal`) pe care l-ați pregătit deja personal. Includerea în catalog nu înseamnă că aplicația de panou funcționează pe dispozitiv în configurația din fabrică. Panel Assistant nu include instrumente de deblocare sau de scriere a firmware-ului.

Profilul provine din analiza statică a firmware-ului `OIMK.211005.001`, iar echipa proiectului nu l-a testat pe hardware.

<a id="try-the-profile"></a>

## Încercați profilul

Urmați acești pași când cineva poate vedea și atinge ecranul.

1. Urmați [procedura din catalogul comunitar](/ro/reference/profiles/community/#trying-a-community-profile-safely) pentru a importa, valida și activa `community-jbl-link-view.yaml`. Descărcați fișierul din [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Necesită Panel Assistant 1.1.
2. Aplicația de panou repornește. Confirmați că pagina Profiluri afișează ca activ `Unofficial JBL Link View (opal)` și că aplicația nu a revenit la Generic.
3. Verificați reducerea luminozității, stingerea ecranului și trezirea la atingere, atât din interfața panoului, cât și din Home Assistant.
4. Confirmați că valorile măsurate se schimbă odată cu lumina ambientală. Nu dezactivați niciodată `com.google.android.things.sparrow.oem`: acesta controlează senzorul de lumină și butoanele fizice.
5. Înainte de a lăsa panoul nesupravegheat, testați revenirea la configurația anterioară. Pe pagina Profiluri, în secțiunea **Panourile dvs.**, alegeți **Automat**, confirmați că profilul se schimbă, apoi selectați din nou acest profil.

<a id="update-webview"></a>

## Actualizați WebView

Actualizați versiunea învechită de WebView din fabrică, pe care o folosește și motorul de randare integrat. Folosiți o versiune `armeabi-v7a` a pachetului `com.android.webview` pentru API 27. Acest firmware nu acceptă niciun alt pachet. Chromium 138 este cea mai recentă versiune permisă de acest profil.

Certificatele de sistem includ `ISRG Root X1` (`6187b673.0`), dar nu și `ISRG Root X2` (`8794b4e3.0`).

<a id="known-problems"></a>

## Probleme cunoscute

- **Volum scăzut al microfoanelor:** în configurația din fabrică, volumul este prea scăzut pentru recunoașterea cuvântului de activare sau pentru controlul vocal prin Assist. Pe un sistem `userdebug`, adăugați `DEC1 Volume=108` și `DEC2 Volume=108` la `speaker-dmic-endfire-TERT_MI2S_TX` în `/system/etc/mixer_paths.xml`.
- **Oră incorectă:** fișierul `/system/usr/share/zoneinfo/tzdata` datează din 2021. Actualizați-l dacă regulile locale privind ora de vară s-au schimbat de atunci. În caz contrar, ora afișată poate fi decalată cu o oră.

<a id="hardware-and-profile-facts"></a>

## Date despre hardware și profil

|                            |                                                                                                                                                                                                    |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificatorii profilului | model `iot_msm8x53_som`, dispozitiv `msm8x53_som` și `ro.oem.product.brand` cu valoarea `jbl`                                                                                                      |
| Profilul nu se aplică      | Lenovo Smart Display 8 și 10 (`amber` / `blueberry`) sau unei plăci `iot_msm8x53_som` fără marcă                                                                                                   |
| SoC                        | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), opt nuclee Cortex-A53                                                                                                                             |
| Android                    | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                                   |
| ABI în spațiul utilizator  | Exclusiv `armeabi-v7a` pe 32 de biți (`ro.product.cpu.abilist64` este gol)                                                                                                                         |
| Ecran                      | MIPI-DSI 800×1280 în orientare peisaj, 8,0 inchi, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                       |
| Root                       | Nu este necesar (`su_form: none`, `app_can_su: false`)                                                                                                                                             |
| Senzori                    | Senzor de lumină ambientală Android (`TYPE_LIGHT`) prin `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                        |
| Cameră / sunet             | Cameră frontală de 5 MP cu obturator pentru confidențialitate, două microfoane, două difuzoare stereo de 10 W (captura prin cameră și microfoane nu este declarată până la testarea pe dispozitiv) |
| Relee / radiouri           | Fără relee, Zigbee sau Thread                                                                                                                                                                      |
| Stingerea ecranului        | `brightness-zero`: luminozitatea de fundal la `0` și un strat pentru trezirea la atingere, deoarece firmware-ul nu permite intrarea în modul de repaus Android                                     |
