---
title: 'Amazon Fire HD 10 (11. generation)'
description: 'Sådan konfigurerer du Amazon Fire HD 10 (11. generation, 2021, KFTRWI / trona) med Fire OS 7.3.3.1 som vægpanel. Se også hardwarespecifikationerne.'
vendor: Amazon
model: 'Fire HD 10 (11. gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1", 1200 × 1920'
support: Ikke testet
root: 'Ingen root-adgang på standardudgaven af Fire OS (låst bootloader, SELinux i håndhævende tilstand). ADB via USB er nok til opsætningen'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 på Fire OS 7.3.3.1'
webview_can_reach: 'Låst til com.amazon.webview.chromium. Opdateringer kommer kun via Amazon OTA eller Amazon Appstore (under minimumskravet på Chromium 132 for den moderne udgave af Home Assistant 2026.12)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11. gen.)'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Gør dette, før du monterer tabletten. **Ikke testet:** Vi har ikke afprøvet denne tablet. Oplysningerne stammer fra standardfirmwaren til Fire OS 7.3.3.1 og offentliggjorte specifikationer.

Panel Assistant 1.1 genkender automatisk modellen `KFTRWI` og bruger profilen `amazon-fire-hd-10-trona`. Profilen passer ikke til Fire HD 10 Plus (`KFTRPWI`) eller andre Fire-generationer.

<a id="set-up-the-tablet"></a>

## Konfigurer tabletten

<a id="1-install-panel-assistant-over-usb"></a>

### 1. Installér Panel Assistant via USB

1. Åbn **Indstillinger › Enhedsindstillinger › Om Fire-tabletten**, og tryk på **Serienummer** syv gange.
2. Åbn **Indstillinger › Enhedsindstillinger › Udviklerindstillinger**, og slå **Aktivér ADB** (USB-fejlfinding) til.
3. Slut tabletten til computeren med et USB-C-datakabel, og godkend anmodningen om fejlfinding.
4. Installér Panel Assistant med [USB-installationsprogrammet](/da/install/install-over-usb/).

Ved genstart slås netværksfejlfinding fra. Hvis en appopdatering derefter mislykkes, skal du [oprette forbindelse via USB igen](/da/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

<a id="2-turn-off-smart-suspend"></a>

### 2. Slå Smart Suspend fra

Slå **Indstillinger › Batteri › Smart Suspend** fra. Funktionen afbryder Wi-Fi-forbindelsen, når tabletten er inaktiv, og om natten.

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. Undtag Panel Assistant fra batterioptimering

Ellers kan Fire OS hurtigt sætte tabletten i dyb dvale. Skift indstillingen i Fire OS, eller kør denne kommando via USB. [Installér `adb` på computeren](/da/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) først.

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. Fjern låseskærmen og reklamerne på den

1. Fjern Special Offers (reklamerne) via din Amazon-konto eller enhedsindstillingerne.
2. Sæt **Skærmlås** til **Ingen**. Fire OS forhindrer andre apps i at blive vist oven på låseskærmen.

Hvis du ikke kan fjerne reklamerne, skal du sætte lysstyrken til minimum (`3` ud af `255`) og holde skærmen tændt. Den [indbyggede renderer](/da/manage/built-in-renderer/#setting-it-up) holder skærmen tændt, så længe **Undgå dæmpning ved inaktivitet** er slået til, og **Automatisk dvale** er slået fra. Det er standardindstillingerne.

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. Slå Show Mode, Alexa og pauseskærmen fra

Slå **Håndfri Alexa**, **Show Mode** og **Pauseskærm / Dreams** fra i Fire OS-indstillingerne. Show Mode og pauseskærmen kan skjule dit dashboard, når strømmen slås til eller fra.

<a id="6-limit-charging-to-80"></a>

### 6. Begræns opladningen til 80 %

Hvis batteriet konstant er opladet til 100 %, svulmer det hurtigere op. Panel Assistant kan ikke begrænse opladningen på standardudgaven af Fire OS.

1. Sæt opladeren i en smart stikkontakt, der er tilsluttet Home Assistant.
2. Brug entiteten **Batteriniveau** i Panel Assistant 1.1 til at slukke stikkontakten ved **80 %** og tænde den ved **20 %**.
3. Hold øje med entiteten **Batteritemperatur**, hvis tabletten sidder i en lukket ramme.

<a id="7-check-the-mount"></a>

### 7. Kontrollér monteringen

- En magnet tæt på coversensoren slukker skærmen. Brug en ramme uden magneter, eller afprøv magneternes placering med skærmen tændt.
- Hold USB-C-porten tør og godt ventileret. Fugt i porten kan stoppe opladningen.

<a id="return-to-the-dashboard-automatically"></a>

## Vend automatisk tilbage til dashboardet

Brug den [indbyggede renderer](/da/manage/built-in-renderer/#setting-it-up), som viser dit Home Assistant-dashboard. På siden kan du se, hvordan du logger ind, vælger et dashboard og åbner **Konfigurer**.

På siden **Konfigurer** skal du slå **Appovervågning** til i de avancerede indstillinger under **Adfærd**. Funktionen vender tilbage til dashboardet, når en anden app har stået åben i cirka fem minutter.

**Lås Android til dashboardet** kræver root-adgang, som standardudgaven af Fire OS ikke giver. Derfor virker funktionen ikke her.

<a id="webview-and-https"></a>

## WebView og HTTPS

Installér aldrig `com.android.webview` eller `com.google.android.webview` manuelt uden om appbutikken. Android ignorerer dem, og Panel Assistant afviser dem. Opdateringer kommer kun via Fire OS eller Amazon Appstore.

Fire OS 7.3.3.1 har Chromium 120, som i dag kan vise Home Assistant-dashboards. Versionen ligger under [minimumskravet på Chromium 132](/da/hardware/guides/home-assistant-frontend-floor/) i Home Assistant 2026.12, så Home Assistant leverer den ældre udgave, som er langsommere.

Fra 1.1.0-rc2 installerer Panel Assistant i stedet [sin egen browsermotor](/da/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated), hvis der er plads. Hvis appen på tabletten stadig er i version 1.0, får tabletten browsermotoren én opdatering senere.

Hvis du bruger HTTPS med et Let's Encrypt-certifikat, skal certifikatkæden føre til **ISRG Root X1**. Fire OS 7.3.3.1 indeholder ikke **ISRG Root X2**.

<a id="disable-amazon-apps-optional"></a>

## Deaktivér Amazon-apps (valgfrit)

Disse kommandoer køres via USB på Fire OS 7.3.2.2 og nyere. Du kan fortryde en deaktivering ved at køre `adb shell pm enable <package>`.

Kodeblokken nedenfor virker ikke i Windows PowerShell. Kør i stedet `.\adb.exe shell pm disable-user --user 0 <package>` én gang for hvert navn.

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

Lad følgende være aktiveret:

- **Nødvendige for tabletten:** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **Nødvendig for WebView-opdateringer via Appstore:** `com.amazon.venezia`
- **Beskyttet af Fire OS:** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Forsøg på at deaktivere dem mislykkes.

## Hardware

|            |                                                                                                                                                                  |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Model      | `KFTRWI`, kodenavn `trona`                                                                                                                                       |
| Processor  | MediaTek **MT8183**, 8 kerner (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` og `armeabi-v7a`                                                                       |
| Hukommelse | **3 GB** RAM, **32 GB** eMMC-lagerplads (24 GiB til apps og data), microSD-kortplads                                                                             |
| Skærm      | 10,1" IPS LCD, **1200×1920** i stående format, 240 dpi, 60 Hz. Kan monteres stående eller liggende                                                               |
| Lysstyrke  | Android-indstilling, `3` til `255`, standard `77`                                                                                                                |
| Android    | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                                             |
| Sensorer   | Lyssensor, accelerometer, magnetisk Hall-sensor til coveret. **Ingen nærhedssensor, gyroskop eller kompas**. Væk tabletten ved berøring eller fra Home Assistant |
| Kameraer   | 2 MP foran (valgfri videostream, slået fra som standard, ingen bevægelsesregistrering). 5 MP bagpå, blokeret ved planmontering                                   |
| Lyd        | To mikrofoner, højttalere, 3,5 mm jackstik, lyd via USB-C og Bluetooth. 25 lydstyrketrin                                                                         |
| Batteri    | 6300 mAh Li-ion                                                                                                                                                  |
| Netværk    | Dual-band Wi-Fi, Bluetooth / BLE. Kablet Ethernet er muligt via en USB-C-splitter til Ethernet og strøm                                                          |
| Knapper    | Tænd/sluk, lydstyrke op, lydstyrke ned. Ingen vibrator                                                                                                           |
| Root       | Ingen root-adgang på standardudgaven af Fire OS (låst bootloader, SELinux i håndhævende tilstand)                                                                |
