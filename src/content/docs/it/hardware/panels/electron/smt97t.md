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
sourceCommit: 53c8966159b3e9eee8eec90c6d78d71c64701e29
---

:::note
Questa pagina e il profilo `zx-smt97` dell'app del pannello si basano sulla [segnalazione hardware di un proprietario](https://github.com/panel-assistant/ha-integration/issues/37). Il profilo è incluso a partire dalla versione 1.0.5 dell'app del pannello. Il supporto dei relè si basa sulla descrizione dell'interfaccia dei relè del produttore fornita dal proprietario e non è ancora stato confermato su un'unità che esegue Panel Assistant.
:::

L'SMT97T è un pannello da parete da 9,7 pollici di **Electron** (ELC) con Android 13. Come l'[SMT156](/it/hardware/panels/electron/smt156/), riporta esattamente `rk3566_t` sia come modello sia come dispositivo. L'app del pannello distingue i due modelli in base alla stringa di build del firmware, `ro.build.display.id`, che nell'SMT97T inizia con `ZX-SMT97`.

## Accesso iniziale al debug

**ADB di rete sulla porta TCP 5555 senza computer: non accertato.** La segnalazione del proprietario non indica come attivare il debug per la prima volta su un pannello nuovo.

**Neanche la procedura iniziale di debug USB è accertata.** Chiedi al fornitore le istruzioni di debug per la tua versione esatta del firmware e la conferma che il pannello dispone di una porta USB per i dati. Se il pannello offre il debug USB, usa il [programma di installazione USB](/it/install/install-over-usb/).

I controlli dell'accesso root richiedono una connessione ADB già funzionante. L'accesso root e l'accesso iniziale al debug sono questioni separate.

## Cosa ha segnalato il proprietario

|                          |                                                                                                                                                       |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Impronta del profilo     | Modello e dispositivo `rk3566_t`, firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                                                                 |
| SoC                      | Rockchip rk3566                                                                                                                                       |
| Android                  | 13 (API 33), build `userdebug`, SELinux in modalità permissiva                                                                                        |
| Plancia                  | Funziona in verticale, anche con una scheda che mostra il video della telecamera in diretta                                                           |
| Luminosità e sospensione | Si possono controllare da Home Assistant. Le pressioni del pulsante fisico di accensione non vengono ancora segnalate a Home Assistant                |
| LED RGB                  | Funziona, compresi colori ed effetti                                                                                                                  |
| Sensore di luce          | Fornisce solo letture a passi ampi                                                                                                                    |
| Prossimità               | Nessuna lettura. Il pannello non si riattiva passando la mano                                                                                         |
| Altoparlante e microfono | Funzionano, incluso il rilevamento della parola di attivazione sul dispositivo                                                                        |
| Relè                     | **Due**, GPIO 4 e 5 sul nodo del produttore `/dev/gpio_control`, accessibile a un'app normale. L'app del pannello comanda i relè dalla versione 1.0.5 |

## Relè

Sul [NSPanel Pro Gen2](/it/hardware/panels/sonoff/nspanel-pro-gen2-86/) i relè sono esposti come classe sysfs. Sull'SMT97T, l'app del produttore li commuta tramite una chiamata ioctl su `/dev/gpio_control`, passando il numero del GPIO come argomento. Il relè 1 corrisponde a GPIO 4 e il relè 2 a GPIO 5. Il nodo è leggibile e scrivibile da chiunque, quindi l'app del pannello lo usa con il proprio codice nativo, senza root né un helper. I relè compaiono in Home Assistant solo quando il nodo è presente. Il profilo SMT97 si può selezionare solo sull'hardware corrispondente.

Se hai un SMT97T, puoi aiutarci inviando una [segnalazione di errore o un rapporto di supporto](https://github.com/panel-assistant/android/issues/new/choose), soprattutto se conferma che entrambi i relè commutano e segnalano il proprio stato.
