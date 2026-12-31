---
title: 'Amazon Fire HD 10 (11e generatie)'
description: 'Zo stel je de Amazon Fire HD 10 (11e generatie, 2021, KFTRWI / trona) met Fire OS 7.3.3.1 in als wandpaneel. Inclusief hardwarespecificaties.'
vendor: Amazon
model: 'Fire HD 10 (11e gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 inch, 1200 × 1920'
support: Niet getest
root: 'Geen op standaard Fire OS (vergrendelde bootloader, SELinux in enforcing-modus). USB ADB is voldoende voor de installatie'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 op Fire OS 7.3.3.1'
webview_can_reach: 'Beperkt tot com.amazon.webview.chromium. Updates komen alleen via Amazon OTA of Amazon Appstore (onder de minimumeis van Chromium 132 voor de moderne versie van Home Assistant 2026.12)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11e gen.)'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Voer deze stappen uit voordat je de tablet monteert. **Niet getest:** we hebben deze tablet zelf niet gebruikt. De informatie komt uit de standaardfirmware van Fire OS 7.3.3.1 en de gepubliceerde specificaties.

Panel Assistant 1.1 herkent model `KFTRWI` automatisch en gebruikt daarvoor het profiel `amazon-fire-hd-10-trona`. Dit profiel is niet geschikt voor de Fire HD 10 Plus (`KFTRPWI`) of andere Fire-generaties.

<a id="set-up-the-tablet"></a>

## De tablet instellen

<a id="1-install-panel-assistant-over-usb"></a>

### 1. Panel Assistant via USB installeren

1. Open **Instellingen › Apparaatopties › Over de Fire-tablet** en tik zeven keer op **Serienummer**.
2. Open **Instellingen › Apparaatopties › Ontwikkelaarsopties** en schakel **ADB inschakelen** (USB-foutopsporing) in.
3. Sluit de tablet met een USB-C-datakabel aan op je computer en geef toestemming voor foutopsporing.
4. Installeer Panel Assistant met het [USB-installatieprogramma](/nl/install/install-over-usb/).

Bij een herstart wordt foutopsporing via het netwerk uitgeschakeld. Als een app-update daarna mislukt, [sluit je de tablet opnieuw aan via USB](/nl/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

<a id="2-turn-off-smart-suspend"></a>

### 2. Smart Suspend uitschakelen

Schakel **Instellingen › Batterij › Smart Suspend** uit. Deze functie verbreekt de wifi-verbinding als de tablet niet wordt gebruikt en 's nachts.

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. Panel Assistant uitsluiten van batterijoptimalisatie

Anders kan Fire OS de tablet snel in diepe slaapstand zetten. Pas dit aan in de instellingen van Fire OS of voer de volgende opdracht uit via USB. [Installeer eerst `adb` op je computer](/nl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. Het vergrendelscherm en de advertenties verwijderen

1. Verwijder Special Offers (de advertenties) via je Amazon-account of de apparaatinstellingen.
2. Stel **Schermvergrendeling** in op **Geen**. Fire OS voorkomt dat andere apps boven het vergrendelscherm worden weergegeven.

Als je de advertenties niet kunt verwijderen, stel dan de minimale helderheid in (`3` van `255`) en laat het scherm aan. De [ingebouwde renderer](/nl/manage/built-in-renderer/#setting-it-up) houdt het scherm aan zolang **Dimmen bij inactiviteit voorkomen** is ingeschakeld en **Automatische slaapstand** is uitgeschakeld. Dit zijn de standaardinstellingen.

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. Show Mode, Alexa en de schermbeveiliging uitschakelen

Schakel in de instellingen van Fire OS **Alexa Hands-Free**, **Show Mode** en **Schermbeveiliging / Dreams** uit. Show Mode en de schermbeveiliging kunnen je dashboard bedekken wanneer de stroom wordt in- of uitgeschakeld.

<a id="6-limit-charging-to-80"></a>

### 6. Opladen beperken tot 80%

Als de batterij continu op 100% blijft, zwelt ze sneller op. Panel Assistant kan het opladen op standaard Fire OS niet beperken.

1. Sluit de lader aan op een slimme stekker die je via Home Assistant bedient.
2. Gebruik in Panel Assistant 1.1 de entiteit **Batterijniveau** om de stekker bij **80%** uit te schakelen en bij **20%** weer in te schakelen.
3. Houd bij een gesloten wandframe de entiteit **Batterijtemperatuur** in de gaten.

<a id="7-check-the-mount"></a>

### 7. De montage controleren

- Een magneet bij de sensor voor de hoes schakelt het scherm uit. Gebruik een frame zonder magneten of test de positie van de magneten met het scherm aan.
- Houd de USB-C-poort droog en goed geventileerd. Vocht in de poort kan het opladen onderbreken.

<a id="return-to-the-dashboard-automatically"></a>

## Automatisch terugkeren naar het dashboard

Gebruik de [ingebouwde renderer](/nl/manage/built-in-renderer/#setting-it-up) om je Home Assistant-dashboard weer te geven. Op die pagina lees je hoe je je aanmeldt, een dashboard kiest en **Configureren** opent.

Schakel op de pagina **Configureren** de optie **App-waakhond** in bij de geavanceerde instellingen voor **Gedrag**. Als je een andere app open laat staan, keert de tablet na ongeveer vijf minuten terug naar het dashboard.

**Android vergrendelen op het dashboard** vereist roottoegang. Standaard Fire OS biedt die niet, dus deze functie werkt hier niet.

<a id="webview-and-https"></a>

## WebView en HTTPS

Installeer `com.android.webview` of `com.google.android.webview` nooit via sideloading. Android negeert ze en Panel Assistant weigert ze. Updates komen alleen via Fire OS of de Amazon Appstore.

Fire OS 7.3.3.1 bevat Chromium 120, dat Home Assistant-dashboards momenteel kan weergeven. Deze versie ligt onder de [minimumeis van Chromium 132](/nl/hardware/guides/home-assistant-frontend-floor/) voor Home Assistant 2026.12. Daarom levert Home Assistant de oudere, tragere versie van de frontend.

Vanaf 1.1.0-rc2 installeert Panel Assistant in plaats daarvan [een eigen browserengine](/nl/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated) als er voldoende opslagruimte is. Als op de tablet nog versie 1.0 van de app draait, krijgt de tablet de browserengine één update later.

Als je HTTPS met een certificaat van Let's Encrypt gebruikt, moet de certificaatketen eindigen bij **ISRG Root X1**. Fire OS 7.3.3.1 bevat **ISRG Root X2** niet.

<a id="disable-amazon-apps-optional"></a>

## Amazon-apps uitschakelen (optioneel)

Deze opdrachten werken via USB op Fire OS 7.3.2.2 en hoger. Voer `adb shell pm enable <package>` uit om een opdracht ongedaan te maken.

Het onderstaande blok werkt niet in Windows PowerShell. Voer daar voor elke pakketnaam één keer `.\adb.exe shell pm disable-user --user 0 <package>` uit.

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

Laat deze pakketten ingeschakeld:

- **Nodig voor de tablet:** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **Nodig voor WebView-updates via de Appstore:** `com.amazon.venezia`
- **Beschermd door Fire OS:** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Pogingen om deze pakketten uit te schakelen mislukken.

## Hardware

|            |                                                                                                                                                                                                     |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Model      | `KFTRWI`, codenaam `trona`                                                                                                                                                                          |
| Processor  | MediaTek **MT8183**, 8 cores (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` en `armeabi-v7a`                                                                                                           |
| Geheugen   | **3 GB** RAM, **32 GB** eMMC-opslag (24 GiB voor apps en gegevens), microSD-sleuf                                                                                                                   |
| Scherm     | 10,1 inch IPS-lcd, **1200×1920** in staande stand, 240 dpi, 60 Hz. Staande of liggende montage mogelijk                                                                                             |
| Helderheid | Android-instelling, `3` tot `255`, standaard `77`                                                                                                                                                   |
| Android    | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                                                                                |
| Sensoren   | Omgevingslichtsensor, versnellingsmeter, magnetische Hall-schakelaar voor de hoes. **Geen nabijheidssensor, gyroscoop of kompas**. Wek de tablet door het scherm aan te raken of via Home Assistant |
| Camera's   | 2 MP vooraan (optionele stream, standaard uit, geen bewegingsdetectie), 5 MP achteraan, geblokkeerd bij vlakke wandmontage                                                                          |
| Audio      | Twee microfoons, luidsprekers, 3,5 mm-aansluiting, audio via USB-C en Bluetooth. 25 volumestappen                                                                                                   |
| Batterij   | 6300 mAh Li-ion                                                                                                                                                                                     |
| Netwerk    | Dualband-wifi, Bluetooth / BLE. Bekabeld ethernet mogelijk via een USB-C-splitter voor ethernet en voeding                                                                                          |
| Knoppen    | Aan/uit, volume omhoog, volume omlaag. Geen trilmotor                                                                                                                                               |
| Root       | Geen op standaard Fire OS (vergrendelde bootloader, SELinux in enforcing-modus)                                                                                                                     |
