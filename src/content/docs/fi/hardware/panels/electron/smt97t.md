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
---

:::note
Tämä sivu ja paneelisovelluksen `zx-smt97`-profiili perustuvat [omistajan laiteraporttiin](https://github.com/panel-assistant/ha-integration/issues/37). Profiili sisältyy paneelisovelluksen versioon 1.0.5. Reletuki perustuu omistajan kuvaukseen valmistajan relerajapinnasta. Tukea ei ole vielä varmennettu laitteella, jossa on käytössä Panel Assistant.
:::

SMT97T on **Electronin** (ELC) 9,7 tuuman Android 13 -seinäpaneeli. Se ilmoittaa täsmälleen saman `rk3566_t`-malli- ja laitetunnuksen kuin [SMT156](/fi/hardware/panels/electron/smt156/), joten paneelisovellus erottaa ne laiteohjelmiston koontitunnuksella `ro.build.display.id`, joka alkaa merkkijonolla `ZX-SMT97`.

<a id="initial-debugging-access"></a>

## Virheenkorjauksen käyttöönotto

**Verkon kautta käytettävää ADB-yhteyttä TCP-portissa 5555 ilman tietokonetta ei ole varmistettu.** Omistajan raportti ei kerro, miten virheenkorjaus otetaan käyttöön uudessa paneelissa.

**Myöskään USB-virheenkorjauksen ensimmäisen käyttöönoton vaiheita ei ole varmistettu.** Pyydä toimittajalta juuri oman laiteohjelmistoversiosi virheenkorjausohjeet ja varmista, että laitteessa on tiedonsiirtoon soveltuva USB-portti. Jos laite tukee USB-virheenkorjausta, käytä [USB-asennusohjelmaa](/fi/install/install-over-usb/).

Root-oikeuksien tarkistamiseen tarvitaan toimiva ADB-yhteys. Root-oikeudet ja virheenkorjauksen käyttöönotto ovat eri asioita.

<a id="what-the-owner-reported"></a>

## Omistajan havainnot

|                           |                                                                                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profiilin laitetunnisteet | malli ja laite `rk3566_t`; laiteohjelmisto `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                                                                         |
| Järjestelmäpiiri          | Rockchip rk3566                                                                                                                                               |
| Android                   | 13 (API 33), `userdebug`-koonti, SELinux sallivassa tilassa                                                                                                   |
| Kojelauta                 | toimii pystyasennossa, myös suoraa kuvaa näyttävä kamerakortti                                                                                                |
| Kirkkaus ja lepotila      | toimivat Home Assistantista; fyysisen virtapainikkeen käyttöä ei vielä ilmoiteta Home Assistantille                                                           |
| RGB-LED                   | toimii, myös värit ja tehosteet                                                                                                                               |
| Valoanturi                | ilmoittaa arvot vain suurin askelin                                                                                                                           |
| Läheisyys                 | ei lukemia; käden heilautus ei herätä näyttöä                                                                                                                 |
| Kaiutin ja mikrofoni      | toimivat, myös laitteessa tunnistettava herätyssana                                                                                                           |
| Releet                    | **kaksi**, GPIO 4 ja 5 valmistajan `/dev/gpio_control`-laitteessa, jota tavallinen sovellus voi käyttää; paneelisovellus ohjaa releitä versiosta 1.0.5 alkaen |

<a id="relays"></a>

## Releet

Releet eivät ole sysfs-luokka kuten [NSPanel Pro Gen2:ssa](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/). Valmistajan relesovellus kytkee niitä `/dev/gpio_control`-laitteen ioctl-kutsulla, jonka argumentti on GPIO-numero. Rele 1 käyttää GPIO 4:ää ja rele 2 GPIO 5:tä. Kaikilla käyttäjillä on laitesolmun luku- ja kirjoitusoikeus, joten paneelisovellus ohjaa releitä omalla natiivikoodillaan ilman root-oikeuksia tai apuohjelmaa. Releet näkyvät Home Assistantissa vain, jos laitesolmu on olemassa. SMT97-profiilia ei voi valita muille laitteille.

Jos sinulla on SMT97T, [vika- tai tukiraportista](https://github.com/panel-assistant/android/issues/new/choose) on apua. Erityisen hyödyllistä on vahvistaa, että molemmat releet kytkeytyvät ja ilmoittavat tilansa.
