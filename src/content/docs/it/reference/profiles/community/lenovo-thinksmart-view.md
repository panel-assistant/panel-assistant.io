---
title: Lenovo ThinkSmart View (LineageOS)
description: Configura il profilo della community per un Lenovo ThinkSmart View su cui è stato installato LineageOS 15.1 (Android 8.1) tramite flashing.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Importa questo profilo della community per consentire a Home Assistant di spegnere completamente lo schermo e riaccenderlo. Con la sola luminosità a zero, lo schermo resta visibilmente illuminato. Il profilo è destinato solo a un ThinkSmart View che esegue già LineageOS 15.1 (Android 8.1), non al firmware Lenovo di fabbrica.

Il progetto non ha convalidato questo profilo e l’app del pannello non lo seleziona mai automaticamente. Un collaboratore [lo ha segnalato](https://github.com/panel-assistant/android/issues/130) e ha [confermato](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655) che Home Assistant può ridurre la luminosità del pannello, spegnerlo completamente e risvegliarlo. La prova è stata eseguita con il firmware segnalato nei [dettagli hardware](#hardware-details).

<a id="first-activation"></a>

## Prima attivazione

Resta davanti al pannello per tutta la procedura.

1. Rimuovi eventuali PIN, sequenze o password e non impostarne in seguito. Se è impostata una di queste protezioni, disattivando **Schermo** si riduce solo la luminosità del pannello, perché al risveglio potrebbe restare bloccato sulla schermata di blocco.
2. Per l’app del pannello 1.1.0-rc1 o successiva, scarica [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml). Se usi l’app del pannello 1.0, scarica la [bozza precedente `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml), che non verifica la presenza di LineageOS.
3. Importa, verifica e attiva il file seguendo la [procedura per i profili della community](/it/reference/profiles/community/#trying-a-community-profile-safely).
4. Dopo il riavvio, conferma che il profilo attivo sia `Unofficial Lenovo ThinkSmart View (LineageOS)` e non Generic. La riduzione della luminosità funziona solo se l’app del pannello dispone dell’[autorizzazione **Modifica impostazioni di sistema**](/it/home-assistant/repairs/#panel-permissions).
5. Disattiva **Schermo** da Home Assistant e conferma che il pannello entri completamente in sospensione. Il tocco non dovrebbe risvegliarlo.
6. Attiva **Schermo** e conferma che la plancia ricompaia senza una schermata di blocco. Se lo schermo resta spento, premi uno dei due pulsanti del volume.
7. Verifica che i valori di luce ambientale e prossimità rispondano a cambiamenti reali.
8. Prima di lasciare il pannello incustodito, prova a ripristinare il profilo precedente. È l’ultimo passaggio della procedura per i profili della community.

<a id="which-firmware-matches"></a>

## Firmware compatibili

Il profilo collegato è destinato all’app del pannello 1.1 o successiva e riconosce `lenovo starview` / `starfire` solo se è impostata la proprietà `ro.lineage.device=starfire`. Il firmware Lenovo di fabbrica non soddisfa mai questo requisito. La bozza precedente `0.3.0` per l’app del pannello 1.0 non esegue questo controllo.

Per verificare la tua build, esegui `adb shell getprop ro.lineage.device`. Il comando deve restituire `starfire`.

<a id="hardware-details"></a>

## Dettagli hardware

|                           |                                                                                                                                                                         |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identità Android          | modello `lenovo starview`, dispositivo `starfire`                                                                                                                       |
| SoC                       | Qualcomm Snapdragon 624 / MSM8953, otto core Cortex-A53 (solo spazio utente `armeabi-v7a` a 32 bit)                                                                     |
| Android                   | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux permissivo                                                                                                     |
| Firmware segnalato        | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                 |
| Display                   | 1280×800, 8,0 pollici (`ro.sf.lcd_density=260`), circa 189 ppi                                                                                                          |
| RAM / archiviazione       | 1,8 GB / 7,8 GB sul pannello segnalato                                                                                                                                  |
| Root                      | Nella segnalazione risultavano attivi `su`, accessibile alle app, e l’helper root ha-paneld                                                                             |
| Sensori                   | Luce ambientale e prossimità, senza calibrazione o soglie specifiche per il dispositivo. Risposta a cambiamenti reali non confermata                                    |
| LED                       | Nessun LED supportato                                                                                                                                                   |
| Spegnimento dello schermo | `keyevent`: `KEYCODE_SLEEP` mette Android completamente in sospensione. `brightness-zero` (luminosità a zero) lascia lo schermo visibilmente illuminato                 |
| Risveglio                 | Tramite Home Assistant o uno dei due pulsanti del volume, non con il tocco o con il solo `KEYCODE_WAKEUP`                                                               |
| Fotocamera e microfono    | Elencati da Lenovo, non verificati qui e non inclusi nel profilo. Le impostazioni **Fotocamera** e **Assistente vocale**, se disponibili, sono inizialmente disattivate |
