---
title: JBL Link View (opal)
description: Importera och kontrollera communityprofilen för JBL Link View (opal) som du själv har förberett och som kör Android Things 8.1.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Använd den här communityprofilen på en JBL Link View (`opal`) som du redan har förberett själv. Att skärmen finns med i listan betyder inte att panelappen fungerar på den i leveransskick. Panel Assistant innehåller inga verktyg för att låsa upp enheten eller skriva om den fasta programvaran.

Profilen bygger på statisk analys av den fasta programvaran `OIMK.211005.001`. Projektet har inte testat den på fysisk hårdvara.

<a id="try-the-profile"></a>

## Prova profilen

Gör detta medan någon kan se och trycka på skärmen.

1. Följ [anvisningarna i communitykatalogen](/sv/reference/profiles/community/#trying-a-community-profile-safely) för att importera, validera och aktivera `community-jbl-link-view.yaml`. Hämta den från [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Den kräver Panel Assistant 1.1.
2. Panelappen startar om. Kontrollera att sidan Profiler visar `Unofficial JBL Link View (opal)` som aktiv och att profilen inte har återgått till Generic.
3. Testa både från panelens gränssnitt och från Home Assistant att det går att dimma skärmen, släcka den och väcka den med ett tryck.
4. Kontrollera att mätvärdena ändras när ljuset ändras. Inaktivera aldrig `com.google.android.things.sparrow.oem`. Paketet styr ljussensorn och de fysiska knapparna.
5. Prova att ångra ändringen innan du lämnar panelen utan tillsyn. Välj **Automatisk** under **Dina paneler** på sidan Profiler, kontrollera att profilen ändras och välj sedan den här profilen igen.

<a id="update-webview"></a>

## Uppdatera WebView

Uppgradera den föråldrade, förinstallerade versionen av WebView som även den inbyggda renderingsmotorn använder. Använd en `armeabi-v7a`-version av `com.android.webview` för API 27. Den här fasta programvaran godtar inget annat paket. Chromium 138 är den senaste versionen som profilen tillåter.

Bland systemcertifikaten finns `ISRG Root X1` (`6187b673.0`) men inte `ISRG Root X2` (`8794b4e3.0`).

<a id="known-problems"></a>

## Kända problem

- **För låg mikrofonvolym:** I leveransskick är mikrofonvolymen för låg för väckningsord eller röststyrning med Assist. På en `userdebug`-installation lägger du till `DEC1 Volume=108` och `DEC2 Volume=108` under `speaker-dmic-endfire-TERT_MI2S_TX` i `/system/etc/mixer_paths.xml`.
- **Klockan går fel:** `/system/usr/share/zoneinfo/tzdata` är från 2021. Uppdatera filen om sommartidsreglerna där du bor har ändrats sedan dess, annars kan klockan gå en timme fel.

<a id="hardware-and-profile-facts"></a>

## Fakta om hårdvaran och profilen

|                         |                                                                                                                                                                                                      |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilens identifierare | modell `iot_msm8x53_som`, enhet `msm8x53_som` och `ro.oem.product.brand` `jbl`                                                                                                                       |
| Matchar inte            | Lenovo Smart Display 8 och 10 (`amber` / `blueberry`) eller ett omärkt `iot_msm8x53_som`-kort                                                                                                        |
| SoC                     | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), åtta Cortex-A53-kärnor                                                                                                                              |
| Android                 | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                                     |
| ABI i användarmiljön    | Enbart 32-bitars `armeabi-v7a` (`ro.product.cpu.abilist64` är tom)                                                                                                                                   |
| Skärm                   | 800×1280 MIPI-DSI liggande, 8,0 tum, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                                      |
| Root                    | Behövs inte (`su_form: none`, `app_can_su: false`)                                                                                                                                                   |
| Sensorer                | Androids omgivningsljussensor (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                                 |
| Kamera och ljud         | Frontkamera på 5 MP med fysisk kameralucka, två mikrofoner och två stereohögtalare på 10 W (stöd för inspelning med kamera och mikrofon anges först efter test på fysisk hårdvara)                   |
| Reläer och radio        | Inga reläer och inget stöd för Zigbee eller Thread                                                                                                                                                   |
| Släckt skärm            | `brightness-zero`: bakgrundsbelysningens ljusstyrka sätts till `0` och ett överlägg låter dig väcka skärmen genom att trycka på den, eftersom den fasta programvaran inte tillåter Androids viloläge |
