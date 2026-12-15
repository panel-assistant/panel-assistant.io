---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus -laitteen laitteistotiedot laiteohjelmistoanalyysistä sekä alkuperäisen käyttöjärjestelmän ja ADB:n rajoitukset. Alkuperäinen laiteohjelmisto on lukittu eikä sitä tueta; tarvitaan omistajan valmistelema Android.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Tutkimus
root: Ei alkuperäisessä laiteohjelmistossa; lukittu käynnistyslatain ja tuotannon user-koontiversio
webview_ships_with: 'AOSP System WebView product-osiossa (laiteohjelmisto 4.5.80_0016.0017)'
webview_can_reach: "Ei selvitetty; vaatii 32-bittisen armeabi-v7a-WebView'n omistajan valmistelemassa Androidissa"
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
---

:::note
**Vain laiteohjelmistoanalyysi: projekti ei ole testannut fyysistä laitetta, eikä tälle paneelille toimiteta profiilia.** Aqaran alkuperäistä laiteohjelmistoa ei tueta. Tämän sivun laitteistotiedot ovat vain viitteeksi, myös omistajille, jotka jo ylläpitävät omaa valmisteltua Android-ympäristöään Panel Assistantin asennuksen ulkopuolella.
:::

## Alkuperäisen laiteohjelmiston rajoitukset

Alkuperäisen koontiversion `4.5.80_0016.0017` laiteohjelmistoanalyysi vahvistaa, että Aqara Panel Hub S1 Plus toimitetaan lukitulla käynnistyslataimella ja lukitulla Android 10:n tuotannon `user`-koontiversiolla (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`), eikä `LumiSettings` tarjoa käyttäjälle kehittäjäasetuksia tai ADB-kytkintä. Koska alkuperäinen laiteohjelmisto ei tarjoa ADB-asennusreittiä ilman root-oikeuksia, paneelia ei tueta alkuperäisellä laiteohjelmistolla. Panel Assistant ei kehitä tukea alkuperäiselle käyttöjärjestelmälle eikä tarjoa ohjeita käynnistyslataimen lukituksen avaamiseen, laiteohjelmiston kirjoittamiseen tai korotettujen käyttöoikeuksien hankkimiseen.

## Mallit ja piirilevyn tunnisteet

- **Myyntinimet ja mallitunnukset:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Piirilevyn tunniste:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Tutkittu laiteohjelmisto:** `4.5.80_0016.0017`.

## Laitteistoviite omistajan valmistelemille laitteille

Seuraavat rajapinnat perustuvat laiteohjelmiston `4.5.80_0016.0017` staattiseen analyysiin, eikä niitä ole varmennettu fyysisellä laitteella.

- **Järjestelmäpiiri ja ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **vain 32-bittinen `armeabi-v7a`-käyttäjätila** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` on tyhjä). Omistajan valmistelemalle laitteelle asennettava APK tai System WebView (`product/app/webview`) vaatii `armeabi-v7a`-ohjelmatiedostot; 64-bittisiä (`arm64-v8a`) APK-paketteja ei voi suorittaa.
- **Seinäalustan releet (`switch_ch`):** Irrotettavan pohjalevyn mikrokontrolleri (`lichun`) hallitsee niitä UART-liitännän `/dev/ttyS5` (`system:system`) kautta. Fyysisiä relekanavia ja tehomittausta käsitellään sarjaliikenteellä suoran GPIO:n tai `/sys/class/strelay`-sysfs-solmujen sijaan.
- **Zigbee-/Thread-radio:** Silicon Labs EFR32 NCP UART-liitännässä `/dev/ttyS3` (`0777`, `system:system`), alkuperäisessä laiteohjelmistossa yhdessä palvelujen `cpcd` ja `zigbeed` / `Z3Gateway` kanssa (PTY `/dev/ttyZigbeeNCP`); suora sarjaliikenne kilpailee näiden palvelujen kanssa niiden ollessa käynnissä.
- **Mikrofonit ja ääni:** 4-kanavainen digitaalinen mikrofoniryhmä (`SUNXI-DMIC`) Androidin `AudioRecord`-rajapinnan kautta (ALSA-mikserikortti `1`, säätimet `0..3` työkalulla `tinymix`) sekä kaiutin (`SUNXI-CODEC`).
- **Läheisyys/mmWave-tutka:** Käytettävissä Androidin `SensorManager`-rajapinnan kautta (`TYPE_PROXIMITY`), ja tutkan pitokynnysten sysfs-solmut ovat polussa `/sys/class/input/event6/device/{ahold,bhold}`.
- **Näyttö, kosketus ja lämpötila:** Taustavalo asetuksella `Settings.System.screen_brightness` (`0`–`255`) tai PWM-sysfs-polulla `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` on vain `system:system`-käyttäjän ja -ryhmän käytettävissä); `ro.sf.lcd_density=240`; kapasitiivinen Goodix-kosketusohjain (`/sys/class/ctp/tp_version`); järjestelmäpiirin lämpötila polussa `/sys/class/thermal/thermal_zone0/temp` (celsiusasteen tuhannesosina).
- **Ei käytettävissä:** Alkuperäisen laiteohjelmiston käyttäjälle näkyvät kehittäjäasetukset tai ADB-kytkin, 64-bittinen (`arm64-v8a`) suoritus, fyysinen kameralaitteisto (vaikka polussa `/vendor/etc/init` on viivästetysti käynnistyviä kameran HAL-tynkiä) sekä suorat GPIO-sysfs-relesolmut.
