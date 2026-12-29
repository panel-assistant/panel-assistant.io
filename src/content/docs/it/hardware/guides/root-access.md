---
title: Ottenere l'accesso adb e root
description: Come ottenere l'accesso adb e root su ciascun pannello a parete documentato e a cosa serve il root nell'app del pannello.
sidebar:
  label: Accesso adb e root
  order: 1
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

L'app del pannello si installa e funziona senza root, il controllo completo di Android di cui le app ordinarie non dispongono. Per le [funzioni aggiuntive che richiedono il root](#what-root-is-for), esegui i controlli qui sotto, poi segui le istruzioni nella [pagina del tuo pannello](#routes-by-panel).

<a id="before-you-change-anything"></a>

## Prima di modificare qualsiasi cosa

:::caution
Assicurati che adb funzioni in modo affidabile prima di disabilitare la schermata iniziale (launcher), le impostazioni o qualsiasi altra app del produttore. Altrimenti potresti perdere l'accesso al pannello.
:::

- **Autorizza la chiave adb del tuo computer**, idealmente usando adb in rete.
- **Assicurati di poter continuare a navigare.** Se il pannello non ha pulsanti, usa le azioni di navigazione Indietro e Recenti dell'app del pannello.
- **Crea un backup prima di modificare il firmware.** Una volta ottenuto il root su un Tuya TPA10 o un Electron WF1589T, [crea un backup del firmware](/it/hardware/guides/firmware-backup-and-restore/). Per un NSPanel Pro, uno Smatek S9E o uno Shelly, leggi invece le [note per ciascun pannello](/it/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
- **Informati su come tornare indietro.** Se il pannello si blocca, segui la guida [Ripristinare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/).
- **Se il pannello ha un PIN, resta davanti a esso.** Alcune procedure richiedono `adb disable-verity`, che riavvia il pannello. Le app non possono avviarsi finché qualcuno non inserisce il PIN.
- **Controlla gli [aggiornamenti del produttore](/it/hardware/firmware/#firmware-updates-and-capabilities) prima di installarli o [sospenderli](/it/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** Possono annullare le modifiche all'accesso, ma anche correggere vulnerabilità di sicurezza.

<a id="routes-by-panel"></a>

## Procedure per ciascun pannello

- **[Sonoff NSPanel Pro](/it/hardware/panels/sonoff/#gaining-adb-and-root-access)**: Nessuna password adb. La build `userdebug` consente `adb root`. L'accesso alla modalità sviluppatore varia in base al firmware eWeLink.
- **[Tuya TPA10](/it/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: adb è protetto da password. Sulla build `2.6.8-beta.33` testata, usa l'app di diagnostica del pannello tramite USB. L'accesso root (`su`) è già disponibile. I proprietari segnalano che `su` manca su `2.9.604`, `3.0.605` e `3.6.023`.
- **[Electron WF1589T](/it/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**: La build `userdebug` consente `adb root`. L'app controlla il LED senza root.
- **[Electron WF2489T (ZHICAI SMT1019)](/it/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**: La build di produzione venduta al pubblico non ha root. La build `userdebug` del fornitore ha root.
- **[SMT156](/it/hardware/panels/electron/smt156/)**: Nell'installazione segnalata, le app non hanno accesso a `su`. Non sono stati testati `adb root` tramite USB, la modalità ingegneria del produttore e lo sblocco persistente.
- **[Smatek S9E](/it/hardware/panels/smatek/s9e/)**: Alcune unità vengono fornite con la modalità sviluppatore sbloccata. È stata segnalata la disponibilità di `su` per le app sul firmware 1.1.0, ma l'accesso varia in base all'unità e al firmware.
- **[Shelly Wall Display X2i](/it/hardware/panels/shelly/wall-display-x2i/)**: Sul firmware di fabbrica 2.5.4 testato, il debug USB si sblocca dall'app Impostazioni. Il root non è disponibile. Lo spegnimento completo dello schermo e i relè non lo richiedono.
- **[Altri modelli Shelly Wall Display](/it/hardware/panels/shelly/)**: Non testati. Se riesci a connetterti con adb, `adb root` potrebbe funzionare sul firmware precedente, che è progettato per una build di base `userdebug`.

<a id="what-root-is-for"></a>

## A cosa serve il root

La plancia, i sensori standard, il controllo della luminosità e le funzioni di navigazione supportate funzionano senza root. A seconda del pannello, il root può aggiungere:

- **Accesso ai LED, alla retroilluminazione dei pulsanti e ai sensori climatici**, quando Android ne impedisce l'accesso alle app ordinarie.
- **Spegnimento completo della retroilluminazione.** Senza root, alcuni pannelli consentono solo di ridurre la luminosità a zero.
- **Riavvio del pannello dall'app e modifica del governor della CPU.** Nessuna delle due funzioni funziona senza root.
- **Blocca Android sulla plancia**, un'impostazione disponibile in Configura.
- **Accesso ai relè e alle linee GPIO**, quando il pannello li rende accessibili solo con il root.

Senza root, alcuni di questi controlli potrebbero comunque essere visibili ma non funzionare.

<a id="potential-routes-on-other-firmware"></a>

## Possibili procedure su altri firmware

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) è una vulnerabilità del kernel Linux ed è solo una possibile pista di ricerca. Panel Assistant non la usa.

La sola versione del kernel non dimostra che la vulnerabilità sia sfruttabile sul tuo firmware. La [ricerca su Meta Portal](/it/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) elenca le build segnalate e i limiti. Non è stato dimostrato che la vulnerabilità sia sfruttabile sui pannelli Shelly e sulle build del produttore con la patch.
