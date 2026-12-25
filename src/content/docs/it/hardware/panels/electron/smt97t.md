---
title: SMT97T
description: Caratteristiche hardware dell'Electron SMT97T, un pannello da parete da 9,7 pollici con Rockchip rk3566, due relè e un LED RGB controllato direttamente dall'app. Si identifica dalla stringa di build ZX-SMT97.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 pollici
support: Solo segnalazione di un proprietario
root: Non accertato
webview_ships_with: 'Non accertato'
webview_can_reach: 'Non accertato'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Chiedi al fornitore come attivare il debug USB per la tua versione esatta del firmware. Chiedigli di confermare che il pannello dispone di una porta USB per i dati. Una porta di ricarica potrebbe non trasmettere dati.

Se il debug USB è disponibile, usa il [programma di installazione USB](/it/install/install-over-usb/) con un computer e un cavo USB per il trasferimento dati.

Questo pannello richiede la versione 1.0.5 o successiva dell'app del pannello, che introduce il profilo `zx-smt97`.

Queste informazioni sul pannello da 9,7 pollici di **Electron** (ELC) provengono dalla [segnalazione hardware di un proprietario](https://github.com/panel-assistant/ha-integration/issues/37).

<a id="initial-debugging-access"></a>

## Accesso iniziale al debug

- **ADB di rete sulla porta TCP 5555 senza computer:** non accertato. Non si conosce ancora un modo per attivarlo.
- **Procedura iniziale di debug USB:** non accertata. Chiedi al fornitore.
- **Accesso root:** non accertato. I controlli dell'accesso root richiedono una connessione ADB già funzionante.

<a id="what-the-owner-reported"></a>

## Cosa ha segnalato il proprietario

|                          |                                                                                                                  |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Impronta del profilo     | Modello e dispositivo `rk3566_t`, firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                            |
| SoC                      | Rockchip rk3566                                                                                                  |
| Android                  | 13 (API 33), build `userdebug`, SELinux in modalità permissiva                                                   |
| Plancia                  | Funziona in verticale, anche con una scheda che mostra il video della telecamera in diretta                      |
| Luminosità e sospensione | Si possono controllare da Home Assistant. Il pulsante di accensione non viene ancora segnalato in Home Assistant |
| LED RGB                  | Funziona, compresi colori ed effetti                                                                             |
| Sensore di luce          | Rileva solo variazioni di luce grossolane                                                                        |
| Prossimità               | Nessuna lettura. Il pannello non si riattiva passando la mano                                                    |
| Altoparlante e microfono | Funzionano, incluso il rilevamento della parola di attivazione sul dispositivo                                   |
| Relè                     | **Due**, GPIO 4 (relè 1) e GPIO 5 (relè 2) su `/dev/gpio_control`                                                |

L'[SMT156](/it/hardware/panels/electron/smt156/) riporta gli stessi valori per modello e dispositivo. Sull'SMT97T, il nome del firmware (`ro.build.display.id`) inizia con `ZX-SMT97`.

<a id="relays"></a>

## Relè

A partire dalla versione 1.0.5, l'app del pannello comanda entrambi i relè senza accesso root né programmi ausiliari. Nessuno ha ancora confermato che funzioni su un SMT97T con Panel Assistant. I relè compaiono in Home Assistant solo se è presente l'interfaccia dei relè del produttore, `/dev/gpio_control`.

[Facci sapere](https://github.com/panel-assistant/android/issues/new/choose) se entrambi i relè commutano e segnalano il proprio stato.
