---
title: SMT97T
description: Electron SMT97T:n laitetiedot. Tässä 9,7 tuuman Rockchip rk3566 -seinäpaneelissa on kaksi relettä ja suoraan sovelluksesta ohjattava RGB-LED. Laitteen tunnistaa ZX-SMT97-koontitunnuksesta.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 tuumaa
support: Vain omistajan raportti
root: Ei varmistettu
webview_ships_with: 'Ei varmistettu'
webview_can_reach: 'Ei varmistettu'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Kysy toimittajalta, miten USB-virheenkorjaus otetaan käyttöön juuri sinun laiteohjelmistoversiossasi. Pyydä toimittajaa vahvistamaan, että paneelissa on tiedonsiirtoon soveltuva USB-portti. Latausportti ei välttämättä tue tiedonsiirtoa.

Jos USB-virheenkorjaus on käytettävissä, käytä [USB-asennusohjelmaa](/fi/install/install-over-usb/) tietokoneen ja USB-datakaapelin kanssa.

Tämä paneeli vaatii paneelisovelluksen version 1.0.5 tai uudemman. Versiossa 1.0.5 lisättiin paneelin `zx-smt97`-profiili.

Nämä tiedot **Electronin** (ELC) 9,7 tuuman paneelista perustuvat [omistajan laiteraporttiin](https://github.com/panel-assistant/ha-integration/issues/37).

<a id="initial-debugging-access"></a>

## Virheenkorjauksen käyttöönotto

- **ADB-yhteys verkon kautta TCP-portissa 5555 ilman tietokonetta:** ei varmistettu. Tiedossa ei vielä ole keinoa muodostaa yhteyttä.
- **USB-virheenkorjauksen ensimmäinen käyttöönotto:** menettelyä ei ole varmistettu. Kysy ohjeet toimittajalta.
- **Root-oikeudet:** ei varmistettu. Root-oikeuksien tarkistamiseen tarvitaan jo toimiva ADB-yhteys.

<a id="what-the-owner-reported"></a>

## Omistajan havainnot

|                           |                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------ |
| Profiilin laitetunnisteet | malli ja laite `rk3566_t`; laiteohjelmisto `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`      |
| Järjestelmäpiiri          | Rockchip rk3566                                                                            |
| Android                   | 13 (API 33), `userdebug`-koonti, SELinux sallivassa tilassa                                |
| Kojelauta                 | toimii pystyasennossa, myös suoraa kuvaa näyttävä kamerakortti                             |
| Kirkkaus ja lepotila      | toimivat Home Assistantista; virtapainikkeen käyttöä ei vielä ilmoiteta Home Assistantille |
| RGB-LED                   | toimii, myös värit ja tehosteet                                                            |
| Valoanturi                | ilmoittaa arvot vain suurin askelin                                                        |
| Läheisyys                 | ei lukemia; käden heilautus ei herätä näyttöä                                              |
| Kaiutin ja mikrofoni      | toimivat, myös laitteessa tunnistettava herätyssana                                        |
| Releet                    | **kaksi**, GPIO 4 (rele 1) ja GPIO 5 (rele 2) `/dev/gpio_control`-rajapinnassa             |

[SMT156](/fi/hardware/panels/electron/smt156/) ilmoittaa saman malli- ja laitetunnuksen. SMT97T:n laiteohjelmiston nimi (`ro.build.display.id`) alkaa merkkijonolla `ZX-SMT97`.

<a id="relays"></a>

## Releet

Paneelisovellus ohjaa molempia releitä versiosta 1.0.5 alkaen ilman root-oikeuksia tai apuohjelmaa. Kukaan ei ole vielä vahvistanut tätä SMT97T-paneelissa, jossa on käytössä Panel Assistant. Releet näkyvät Home Assistantissa vain, jos valmistajan relerajapinta `/dev/gpio_control` on käytettävissä.

[Kerro meille](https://github.com/panel-assistant/android/issues/new/choose), kytkeytyvätkö molemmat releet ja ilmoittavatko ne tilansa.
