---
title: Sunworld YC-SM55P
description: Come scegliere un profilo per il Sunworld YC-SM55P da 5,5 pollici con scheda Portworld P76S01 e cosa resta da confermare.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Sul pannello, apri **Impostazioni → Informazioni sul tablet** e leggi il **Numero build**. Se inizia con `P76S01-`, l’app del pannello dalla versione 1.0.10 in poi riconosce il pannello senza bisogno di importare alcun profilo. Il profilo incluso è `sunworld-p76s01` e copre sia lo YC-SM55P sia lo YC-SM08P da 8 pollici.

Il profilo della comunità riportato di seguito va importato manualmente e il progetto non lo ha validato. Si basa sulla segnalazione di un proprietario e su un’immagine del firmware del produttore disponibili su GitHub [#129](https://github.com/panel-assistant/android/issues/129).

<a id="try-the-community-profile"></a>

## Prova il profilo della comunità

Prova prima il profilo incluso. Prima di importare il profilo della comunità, verifica che il tuo pannello sia lo YC-SM55P da 5,5 pollici. Il profilo della comunità può corrispondere anche a un altro pannello P76S01.

1. Scarica il file per la tua versione:
   - App del pannello 1.1: [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - App del pannello 1.0: [revisione `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. Con qualcuno davanti al pannello che possa vederlo e toccarlo, segui la [procedura per provare un profilo della comunità](/it/reference/profiles/community/#trying-a-community-profile-safely).
3. Quando l’app del pannello si riapre, verifica che utilizzi `Unofficial Sunworld YC-SM55P (P76S01)` alla revisione che hai provato.
4. Verifica la luminosità, lo spegnimento dello schermo e la riattivazione al tocco sia dal pannello sia da Home Assistant.
5. Verifica i tasti del volume, l’audio e il microfono, se presente.
6. Prima di lasciare il pannello incustodito, prova a ripristinare il profilo precedente.
   - App del pannello 1.0: usa **Ripristina** nella scheda **Profilo**, se disponibile.
   - Panel Assistant 1.1 con l’app del pannello 1.1: cerca il pannello in **I tuoi pannelli**. Scegli **Automatico** o il profilo che il pannello usava prima.

<a id="motion-sensor"></a>

## Sensore di movimento

In Panel Assistant 1.1, il profilo incluso legge il segnale del sensore di movimento. Il profilo della comunità non lo legge. Le letture in tempo reale provengono da uno YC-SM08P.

Per scegliere quando mettere lo schermo in sospensione, consulta [Sospensione dello schermo](/it/manage/adaptive-proximity/#screen-sleep).

Anche l’app `com.portworld.humansensor` di Portworld può controllare lo schermo. Con `persist.sys.humansensor.switch=true`, mette lo schermo in sospensione 30 secondi dopo che non rileva più movimento. Quando Panel Assistant controlla lo schermo, mantieni questa proprietà su `false` oppure disattiva l’app.

<a id="hardware-not-confirmed"></a>

## Hardware ancora da confermare

Il proprietario afferma che il pannello non ha né fotocamera né sensore di prossimità. Il firmware del produttore elenca i seguenti componenti, la cui presenza non è confermata e che non sono inclusi nel profilo della comunità:

- Sensore di temperatura e umidità AHT20
- Sensore di luce e prossimità EM3071x
- Fotocamera GC2145

<a id="panel-facts"></a>

## Dati del pannello

|                                                      |                                                                                                                                                          |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Criteri di corrispondenza del profilo della comunità | Modello `rk3576s_u`, dispositivo `rk3576s_u` e versione del prodotto `1.0.0`                                                                             |
| Scheda                                               | Portworld YC-P76S01                                                                                                                                      |
| Varianti                                             | `YC-SM55P` da 5,5 pollici (`P76S01-…-55P-…`) e `YC-SM08P` da 8 pollici (`P76S01-…-SM08P-…`)                                                              |
| YC-SM08P venduto anche come                          | Wiren Board "Wall panel 8 inches Portworld", ALLNET "Touch Display Tablet 8 Zoll" e herry-24 "Android Panel 8 Zoll POR-Serie"                            |
| SoC                                                  | Rockchip RK3576S, quattro core Cortex-A72 più quattro core Cortex-A53                                                                                    |
| Android                                              | Android 14 (API 34), userdebug, solo `arm64-v8a`                                                                                                         |
| WebView                                              | Solo `com.google.android.webview`                                                                                                                        |
| Firmware segnalato                                   | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                        |
| Immagine del produttore esaminata                    | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                            |
| Display                                              | 720×1280, 5,5 pollici; densità logica di 240 dpi sul pannello segnalato                                                                                  |
| RAM / archiviazione                                  | 3,8 GB / 62,5 GB sul pannello segnalato                                                                                                                  |
| Root                                                 | Magisk installato dal proprietario; nel rapporto risultavano attivi sia `su`, accessibile alle app, sia l’helper root di ha-paneld                       |
| Touch / tasti                                        | Touch capacitivo CHSC e tasti del volume standard di Android                                                                                             |
| Ingresso di rilevamento del movimento                | `/sys/ex_ctl/human`: `"0"` = movimento rilevato, `"1"` = nessun movimento rilevato. Le letture grezze terminano con `\n\0`; rimuovi entrambi i caratteri |
| LED                                                  | Nessun LED RGB sul pannello                                                                                                                              |
| Spegnimento dello schermo                            | Profilo della comunità: `brightness-zero`. Retroilluminazione PWM confermata, interruzione dell’alimentazione del pannello non testata                   |

Per comunicare i risultati, segui le indicazioni in [Cosa annotare](/it/reference/profiles/testing/#what-to-record).
