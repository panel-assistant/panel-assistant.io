---
title: Lenovo ThinkSmart View (LineageOS)
description: Note sulle evidenze relative al profilo della community per il Lenovo ThinkSmart View di un collaboratore, su cui è stato installato LineageOS 15.1 (Android 8.1) tramite flashing.
sourceCommit: cb91a53b7fe4ae129274b56dae846d3dcc4a9eff
---

:::caution
Questo è un profilo della community utilizzabile solo tramite importazione, basato sul rapporto diagnostico di un collaboratore e su test dello schermo eseguiti con una persona presente, documentati su GitHub [#130](https://github.com/panel-assistant/android/issues/130). Descrive un Lenovo ThinkSmart View su cui è stato installato LineageOS 15.1 (Android 8.1) tramite flashing, non il firmware Lenovo di fabbrica. Non è incluso, selezionato automaticamente o convalidato dal progetto.
:::

Il pannello segnalato è un Lenovo ThinkSmart View con identità Android `lenovo starview` / `starfire`, che esegue un'immagine LineageOS 15.1 (Android 8.1) della community con accesso root. Il profilo Generic può ridurne la luminosità dopo che è stata concessa l'autorizzazione **Modifica impostazioni di sistema**, ma con la luminosità Android a zero lo schermo resta visibilmente illuminato perché questo firmware non espone alcun dispositivo Linux della classe backlight. Un test eseguito con una persona presente ha confermato che `KEYCODE_SLEEP` mette Android completamente in sospensione.

|                           |                                                                                                                                                                                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Impronta del profilo      | modello `lenovo starview` e dispositivo `starfire` nella bozza `0.3.0` collegata; la revisione `0.4.0` del profilo (per l’app del pannello 1.1.0+) richiede anche `ro.lineage.device=starfire` in modo che il firmware Lenovo di fabbrica non corrisponda mai |
| SoC                       | Qualcomm Snapdragon 624 / MSM8953, otto core Cortex-A53 (solo spazio utente `armeabi-v7a` a 32 bit)                                                                                                                                                           |
| Android                   | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux permissivo                                                                                                                                                                                           |
| Firmware segnalato        | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                                                                       |
| Display                   | 1280×800, 8,0 pollici (`ro.sf.lcd_density=260`), circa 189 ppi                                                                                                                                                                                                |
| RAM / archiviazione       | 1.8 GB / 7.8 GB sul pannello segnalato                                                                                                                                                                                                                        |
| Root                      | Nel rapporto risultavano attivi `su` di tipo Android accessibile alle app e l'helper root di ha-paneld                                                                                                                                                        |
| Sensori                   | I sensori Android di luce ambientale e prossimità compaiono nella bozza del profilo esportata; Lenovo li elenca entrambi per questo prodotto                                                                                                                  |
| LED                       | Nessun LED RGB del pannello supportato. Le voci LED di Linux nel rapporto diagnostico non sono dichiarate come luce destinata all'utente                                                                                                                      |
| Spegnimento dello schermo | `keyevent`; è stato dimostrato che `KEYCODE_SLEEP` attiva una vera sospensione di Android                                                                                                                                                                     |

## Comportamento dello schermo e del risveglio

Il profilo [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) cambia il metodo di spegnimento dello schermo da `brightness-zero` a `keyevent`. In questo modo il controllo **Schermo** di Home Assistant richiede la sospensione di Android anziché portare la luminosità al minimo ancora visibile del firmware. La bozza `0.3.0` collegata confronta `lenovo starview` / `starfire` senza un controllo delle proprietà LineageOS; la revisione `0.4.0` del profilo (per l’app del pannello 1.1.0+) aggiunge `ro.lineage.device=starfire` in modo che il firmware Lenovo di fabbrica non corrisponda mai.

Il test hardware ha stabilito il comportamento locale: il tocco non risveglia il pannello in sospensione, mentre uno qualsiasi dei due pulsanti fisici del volume lo risveglia. Con il profilo in uso, il collaboratore ha poi confermato che Home Assistant può ridurre la luminosità del pannello, spegnerlo completamente e risvegliarlo di nuovo ([#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)). Un comando diretto `KEYCODE_WAKEUP` non ha risvegliato questo firmware, ma il percorso di risveglio keyevent di ha-paneld non si basa soltanto su quel comando; usa anche un impulso wakelock senza privilegi.

Non deve essere configurato alcun PIN, sequenza o password. Il percorso keyevent rifiuta di mettere in sospensione un pannello protetto e ne riduce invece la luminosità, perché risvegliarlo su una schermata di inserimento delle credenziali può lasciare bloccato un dispositivo montato a parete.

## Sensori e altro hardware

La bozza del dispositivo esportata conteneva sia rilevazioni Android della luce ambientale sia rilevazioni di prossimità, e le specifiche del prodotto Lenovo elencano gli stessi sensori. Il profilo dichiara quindi il normale driver dei sensori Android, senza soglie o calibrazioni specifiche per il dispositivo. Dopo l'attivazione, conferma che entrambi i valori rispondano a cambiamenti reali.

Lenovo elenca fotocamera e microfono tra i componenti hardware delle configurazioni ThinkSmart View, ma nessuno dei due percorsi di acquisizione è stato verificato su questo firmware della community. Restano disabilitati in questa revisione. Anche i nomi GPIO e LED di Linux presenti nel rapporto diagnostico vengono lasciati invariati, perché non è stato accertato alcun percorso supportato per un LED destinato all'utente.

## Prima attivazione

Segui la [procedura del catalogo della community](/it/reference/profiles/community/) per importare [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (la bozza `0.3.0` collegata non contiene il controllo `ro.lineage.device=starfire` aggiunto nella revisione `0.4.0` del profilo per l’app del pannello 1.1.0+), convalidarlo e attivarlo mentre qualcuno si trova davanti al pannello. Dopo il riavvio:

1. Conferma che il profilo attivo sia `Unofficial Lenovo ThinkSmart View (LineageOS)` e che il pannello non sia tornato a Generic.
2. Disattiva **Schermo** da Home Assistant e conferma che Android entri completamente in sospensione.
3. Attiva **Schermo** da Home Assistant e conferma che la plancia ricompaia senza una schermata di blocco. Se ciò non avviene, usa un pulsante fisico del volume per ripristinare il funzionamento.
4. Conferma che il solo tocco non risvegli il pannello, in accordo con il test hardware originale.
5. Verifica che i valori di luce ambientale e prossimità rispondano a cambiamenti fisici.
6. Mentre qualcuno è ancora davanti al pannello, prova la procedura di ripristino descritta nella guida della community prima di affidarti al profilo senza supervisione.

Il rapporto del collaboratore copre i passaggi 2 e 3 sul firmware segnalato, ed è questo che `tested_firmware` registra.
