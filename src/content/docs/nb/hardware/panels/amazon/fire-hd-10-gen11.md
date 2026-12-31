---
title: 'Amazon Fire HD 10 (11. generasjon)'
description: 'Slik setter du opp Amazon Fire HD 10 (11. generasjon, 2021, KFTRWI / trona) med Fire OS 7.3.3.1 som veggpanel. Her finner du også maskinvarespesifikasjonene.'
vendor: Amazon
model: 'Fire HD 10 (11. gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 tommer, 1200 × 1920'
support: Ikke testet
root: 'Ingen root-tilgang på standard Fire OS (låst bootloader, SELinux i enforcing-modus). USB ADB er nok for oppsettet'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 på Fire OS 7.3.3.1'
webview_can_reach: 'Låst til com.amazon.webview.chromium. Oppdateringer kommer bare fra Amazon OTA eller Amazon Appstore (under minstekravet på Chromium 132 for den moderne versjonen av Home Assistant 2026.12)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11. gen.)'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Gjør dette før du monterer nettbrettet. **Ikke testet:** Vi har ikke prøvd dette nettbrettet. Opplysningene kommer fra standardfastvaren for Fire OS 7.3.3.1 og publiserte spesifikasjoner.

Panel Assistant 1.1 gjenkjenner automatisk modellen `KFTRWI` og bruker profilen `amazon-fire-hd-10-trona`. Profilen passer ikke til Fire HD 10 Plus (`KFTRPWI`) eller andre Fire-generasjoner.

<a id="set-up-the-tablet"></a>

## Sett opp nettbrettet

<a id="1-install-panel-assistant-over-usb"></a>

### 1. Installer Panel Assistant via USB

1. Åpne **Innstillinger › Enhetsalternativer › Om Fire-nettbrettet** og trykk på **Serienummer** sju ganger.
2. Åpne **Innstillinger › Enhetsalternativer › Utvikleralternativer** og slå på **Aktiver ADB** (USB-feilsøking).
3. Koble nettbrettet til datamaskinen med en USB-C-datakabel og godta forespørselen om feilsøking.
4. Installer Panel Assistant med [installasjonsverktøyet for USB](/nb/install/install-over-usb/).

Ved omstart slås nettverksfeilsøking av. Hvis en appoppdatering da mislykkes, [kobler du til på nytt via USB](/nb/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

<a id="2-turn-off-smart-suspend"></a>

### 2. Slå av Smart Suspend

Gå til **Innstillinger › Batteri › Smart Suspend** og slå av funksjonen. Funksjonen kobler fra Wi-Fi når nettbrettet ikke er i bruk og om natten.

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. Unnta Panel Assistant fra batterioptimalisering

Ellers kan Fire OS raskt sette nettbrettet i dyp dvale. Endre dette i Fire OS-innstillingene, eller kjør denne kommandoen via USB. [Installer `adb` på datamaskinen](/nb/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) først.

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. Fjern låseskjermen og annonsene på den

1. Fjern Special Offers (annonsene) via Amazon-kontoen din eller enhetsinnstillingene.
2. Sett **Skjermlås** til **Ingen**. Fire OS hindrer andre apper i å vises over låseskjermen.

Hvis du ikke kan fjerne annonsene, setter du lysstyrken til minimum (`3` av `255`) og lar skjermen stå på. Den [innebygde gjengivelsesmotoren](/nb/manage/built-in-renderer/#setting-it-up) holder skjermen på så lenge **Hindre dimming ved inaktivitet** er på og **Automatisk dvale** er av. Dette er standardinnstillingene.

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. Slå av Show Mode, Alexa og skjermspareren

Slå av **Alexa Hands-Free**, **Show Mode** og **Skjermsparer / Dreams** i Fire OS-innstillingene. Show Mode og skjermspareren kan dekke dashbordet når strømmen slås på eller av.

<a id="6-limit-charging-to-80"></a>

### 6. Begrens ladingen til 80 %

Hvis batteriet holdes på 100 %, begynner det å svelle tidligere. Panel Assistant kan ikke begrense ladingen på standard Fire OS.

1. Koble laderen til en smartplugg i Home Assistant.
2. I Panel Assistant 1.1 bruker du entiteten **Batterinivå** til å slå av smartpluggen ved **80 %** og på ved **20 %**.
3. Følg med på entiteten **Batteritemperatur** hvis nettbrettet står i en lukket ramme.

<a id="7-check-the-mount"></a>

### 7. Kontroller festet

- En magnet nær dekselsensoren slår av skjermen. Bruk en ramme uten magneter, eller test plasseringen av magnetene med skjermen på.
- Hold USB-C-porten tørr og godt ventilert. Fuktighet i porten kan stanse ladingen.

<a id="return-to-the-dashboard-automatically"></a>

## Gå automatisk tilbake til dashbordet

Bruk den [innebygde gjengivelsesmotoren](/nb/manage/built-in-renderer/#setting-it-up) til å vise Home Assistant-dashbordet. På siden om gjengivelsesmotoren ser du hvordan du logger på, velger et dashbord og åpner **Konfigurer**.

På siden **Konfigurer** slår du på **Appovervåking** i de avanserte innstillingene for **Atferd**. Hvis en annen app blir stående åpen, går Panel Assistant tilbake til dashbordet etter omtrent fem minutter.

**Lås Android til dashbordet** krever root-tilgang. Standard Fire OS gir ikke slik tilgang, så funksjonen virker ikke her.

<a id="webview-and-https"></a>

## WebView og HTTPS

Installer aldri `com.android.webview` eller `com.google.android.webview` manuelt utenom appbutikken. Android ignorerer dem, og Panel Assistant avviser dem. Oppdateringer kommer bare via Fire OS eller Amazon Appstore.

Fire OS 7.3.3.1 har Chromium 120, som i dag kan vise Home Assistant-dashbord. Versjonen er under [minstekravet på Chromium 132](/nb/hardware/guides/home-assistant-frontend-floor/) i Home Assistant 2026.12, så Home Assistant leverer den eldre versjonen, som er tregere.

Fra 1.1.0-rc2 installerer Panel Assistant [sin egen nettlesermotor](/nb/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated) i stedet hvis det er plass. Hvis nettbrettet fortsatt kjører versjon 1.0 av appen, får det nettlesermotoren én oppdatering senere.

Hvis du bruker HTTPS med et sertifikat fra Let's Encrypt, må sertifikatkjeden ende i **ISRG Root X1**. Fire OS 7.3.3.1 inneholder ikke **ISRG Root X2**.

<a id="disable-amazon-apps-optional"></a>

## Deaktiver Amazon-apper (valgfritt)

Disse kommandoene kjøres via USB på Fire OS 7.3.2.2 og nyere. Du kan angre en deaktivering ved å kjøre `adb shell pm enable <package>`.

Kodeblokken nedenfor fungerer ikke i Windows PowerShell. Kjør i stedet `.\adb.exe shell pm disable-user --user 0 <package>` én gang for hvert pakkenavn.

```sh
# Disable the Show Mode, Alexa, demo and telemetry apps over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```

La disse være aktivert:

- **Nødvendige for nettbrettet:** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **Nødvendig for WebView-oppdateringer via Appstore:** `com.amazon.venezia`
- **Beskyttet av Fire OS:** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Forsøk på å deaktivere disse mislykkes.

<a id="hardware"></a>

## Maskinvare

|           |                                                                                                                                                                              |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modell    | `KFTRWI`, kodenavn `trona`                                                                                                                                                   |
| Prosessor | MediaTek **MT8183**, 8 kjerner (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` og `armeabi-v7a`                                                                                  |
| Minne     | **3 GB** RAM, **32 GB** eMMC-lagring (24 GiB til apper og data), microSD-spor                                                                                                |
| Skjerm    | 10,1-tommers IPS LCD, **1200×1920** i stående format, 240 dpi, 60 Hz. Kan monteres stående eller liggende                                                                    |
| Lysstyrke | Android-innstilling, `3` til `255`, standardverdi `77`                                                                                                                       |
| Android   | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                                                         |
| Sensorer  | Omgivelseslyssensor, akselerometer, Hall-bryter for magnetisk deksel. **Mangler nærhetssensor, gyroskop og kompass**. Vekk nettbrettet med berøring eller fra Home Assistant |
| Kameraer  | 2 MP foran (valgfri videostrøm, av som standard, ingen bevegelsesdeteksjon), 5 MP bak, tildekket ved innfelt montering                                                       |
| Lyd       | To mikrofoner, høyttalere, 3,5 mm lydkontakt, lyd via USB-C og Bluetooth, 25 volumtrinn                                                                                      |
| Batteri   | 6300 mAh Li-ion                                                                                                                                                              |
| Nettverk  | Tobånds Wi-Fi, Bluetooth / BLE. Kablet Ethernet er mulig via en USB-C-splitter for Ethernet og strøm                                                                         |
| Knapper   | Av/på, volum opp, volum ned. Ingen vibrator                                                                                                                                  |
| Root      | Ingen root-tilgang på standard Fire OS (låst bootloader, SELinux i enforcing-modus)                                                                                          |
