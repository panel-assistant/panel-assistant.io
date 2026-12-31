---
title: 'Amazon Fire HD 10 (11:e generationen)'
description: 'Så ställer du in Amazon Fire HD 10 (11:e generationen, 2021, KFTRWI / trona) med Fire OS 7.3.3.1 som väggpanel. Här finns även hårdvarufakta.'
vendor: Amazon
model: 'Fire HD 10 (11:e gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 tum, 1200 × 1920'
support: Otestad
root: 'Ingen rootåtkomst i standardversionen av Fire OS (låst bootloader, SELinux i tvingande läge). USB ADB räcker för installationen.'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 på Fire OS 7.3.3.1'
webview_can_reach: 'Låst till com.amazon.webview.chromium. Uppdateringar kommer endast via Amazon OTA eller Amazon Appstore (under minimikravet på Chromium 132 för den moderna versionen av gränssnittet i Home Assistant 2026.12)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11:e gen.)'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Gör detta innan du monterar surfplattan. **Otestad:** Vi har inte testat den här surfplattan. Uppgifterna kommer från den fasta programvaran i standardversionen av Fire OS 7.3.3.1 och publicerade specifikationer.

Panel Assistant 1.1 känner automatiskt igen modellen `KFTRWI` och använder profilen `amazon-fire-hd-10-trona`. Profilen matchar inte Fire HD 10 Plus (`KFTRPWI`) eller andra Fire-generationer.

<a id="set-up-the-tablet"></a>

## Ställ in surfplattan

<a id="1-install-panel-assistant-over-usb"></a>

### 1. Installera Panel Assistant via USB

1. Öppna **Inställningar › Enhetsalternativ › Om Fire-surfplattan** och tryck på **Serienummer** sju gånger.
2. Öppna **Inställningar › Enhetsalternativ › Utvecklaralternativ** och slå på **Aktivera ADB** (USB-felsökning).
3. Anslut surfplattan till datorn med en USB-C-datakabel och godkänn begäran om felsökning.
4. Installera Panel Assistant med [USB-installeraren](/sv/install/install-over-usb/).

Vid omstart stängs nätverksfelsökningen av. Om en appuppdatering sedan misslyckas, [anslut igen via USB](/sv/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

<a id="2-turn-off-smart-suspend"></a>

### 2. Stäng av Smart Suspend

Stäng av **Inställningar › Batteri › Smart Suspend**. Funktionen kopplar bort Wi-Fi när surfplattan är inaktiv och under natten.

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. Undanta Panel Assistant från batterioptimering

Annars kan Fire OS snabbt försätta surfplattan i djupvila. Ändra inställningen i Fire OS eller kör följande kommando via USB. [Installera `adb` på datorn](/sv/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) först.

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. Ta bort låsskärmen och reklamen på den

1. Ta bort Special Offers (reklamen) via ditt Amazon-konto eller enhetsinställningarna.
2. Ställ in **Skärmlås** på **Inget**. Fire OS hindrar andra appar från att visas ovanpå låsskärmen.

Om du inte kan ta bort reklamen, ställ in lägsta ljusstyrka (`3` av `255`) och låt skärmen vara på. Den [inbyggda renderaren](/sv/manage/built-in-renderer/#setting-it-up) håller skärmen på så länge **Förhindra nedtoning vid inaktivitet** är på och **Automatisk vila** är av. Det är standardinställningarna.

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. Stäng av Show Mode, Alexa och skärmsläckaren

Stäng av **Alexa Hands-Free**, **Show Mode** och **Skärmsläckare / Dreams** i inställningarna för Fire OS. Show Mode och skärmsläckaren kan täcka kontrollpanelen när strömmen slås på eller av.

<a id="6-limit-charging-to-80"></a>

### 6. Begränsa laddningen till 80 %

Om batteriet hålls laddat till 100 % börjar det svälla tidigare. Panel Assistant kan inte begränsa laddningen i standardversionen av Fire OS.

1. Anslut laddaren till ett smart uttag i Home Assistant.
2. Använd entiteten **Batterinivå** i Panel Assistant 1.1 för att stänga av uttaget vid **80 %** och slå på det vid **20 %**.
3. Håll ett öga på entiteten **Batteritemperatur** om surfplattan sitter i en sluten ram.

<a id="7-check-the-mount"></a>

### 7. Kontrollera fästet

- En magnet nära fodralsensorn stänger av skärmen. Använd en ram utan magneter eller testa magneternas placering med skärmen på.
- Håll USB-C-porten torr och välventilerad. Fukt i porten kan stoppa laddningen.

<a id="return-to-the-dashboard-automatically"></a>

## Återgå automatiskt till kontrollpanelen

Använd den [inbyggda renderaren](/sv/manage/built-in-renderer/#setting-it-up) som visar din kontrollpanel i Home Assistant. På sidan om renderaren ser du hur du loggar in, väljer en kontrollpanel och öppnar **Konfigurera**.

På sidan **Konfigurera** slår du på **Appövervakning** under de avancerade inställningarna för **Beteende**. Funktionen återgår till kontrollpanelen ungefär fem minuter efter att du lämnat en annan app öppen.

**Lås Android till kontrollpanelen** kräver rootåtkomst, vilket standardversionen av Fire OS inte ger. Funktionen fungerar därför inte här.

<a id="webview-and-https"></a>

## WebView och HTTPS

Sidoladda aldrig `com.android.webview` eller `com.google.android.webview`. Android ignorerar dem och Panel Assistant avvisar dem. Uppdateringar kommer endast via Fire OS eller Amazon Appstore.

Fire OS 7.3.3.1 har Chromium 120, som kan visa Home Assistant-kontrollpaneler i dag. Versionen ligger under [minimikravet på Chromium 132](/sv/hardware/guides/home-assistant-frontend-floor/) i Home Assistant 2026.12, så Home Assistant levererar den äldre versionen av gränssnittet, som är långsammare.

Från och med 1.1.0-rc2 installerar Panel Assistant i stället [en egen webbläsarmotor](/sv/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated) om det finns plats. Om surfplattan fortfarande kör version 1.0 av appen får den webbläsarmotorn en uppdatering senare.

Om du använder HTTPS med ett certifikat från Let's Encrypt måste certifikatkedjan leda till **ISRG Root X1**. Fire OS 7.3.3.1 saknar **ISRG Root X2**.

<a id="disable-amazon-apps-optional"></a>

## Inaktivera Amazon-appar (valfritt)

De här kommandona körs via USB på Fire OS 7.3.2.2 och senare. Kör `adb shell pm enable <package>` för att ångra ett kommando.

Kodblocket nedan fungerar inte i Windows PowerShell. Kör i stället `.\adb.exe shell pm disable-user --user 0 <package>` en gång för varje paketnamn.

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

Låt följande paket vara aktiverade:

- **Behövs för surfplattan:** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **Behövs för WebView-uppdateringar via Appstore:** `com.amazon.venezia`
- **Skyddas av Fire OS:** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Försök att inaktivera dessa misslyckas.

<a id="hardware"></a>

## Hårdvara

|            |                                                                                                                                                                                                          |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modell     | `KFTRWI`, kodnamn `trona`                                                                                                                                                                                |
| Processor  | MediaTek **MT8183**, 8 kärnor (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` och `armeabi-v7a`                                                                                                              |
| Minne      | **3 GB** RAM, **32 GB** eMMC-lagring (24 GiB för appar och data), microSD-plats                                                                                                                          |
| Skärm      | 10,1 tum IPS LCD, **1200×1920** i stående läge, 240 dpi, 60 Hz. Kan monteras stående eller liggande                                                                                                      |
| Ljusstyrka | Android-inställning, `3` till `255`, standardvärde `77`                                                                                                                                                  |
| Android    | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                                                                                     |
| Sensorer   | Omgivningsljussensor, accelerometer, magnetisk Hall-brytare för fodral. **Ingen närhetssensor, inget gyroskop och ingen kompass**. Väck surfplattan genom att trycka på skärmen eller via Home Assistant |
| Kameror    | 2 MP fram (valfri kameraström, avstängd som standard, ingen rörelsedetektering). 5 MP bak, täckt vid montering tätt mot väggen                                                                           |
| Ljud       | Två mikrofoner, högtalare, 3,5 mm-uttag, ljud via USB-C och Bluetooth. 25 volymsteg                                                                                                                      |
| Batteri    | 6300 mAh Li-ion                                                                                                                                                                                          |
| Nätverk    | Wi-Fi på två frekvensband, Bluetooth / BLE. Trådbundet Ethernet är möjligt via en USB-C-splitter för Ethernet och ström                                                                                  |
| Knappar    | Ström, volym upp, volym ned. Ingen vibrator                                                                                                                                                              |
| Root       | Ingen rootåtkomst i standardversionen av Fire OS (låst bootloader, SELinux i tvingande läge)                                                                                                             |
