---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Hårdvara och installation av den manuellt importerbara communityprofilen för Lenovo Smart Clock 2 (CD-24502F, Helios) med fabrikens Android 10 Go.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Den här communityprofilen kan bara importeras manuellt. Den bygger på statisk analys av fabrikens fasta programvara för Lenovo Smart Clock 2 (`CD-24502F`, `Helios`, `1.2.2`). Projektet levererar den inte med appen, väljer den inte automatiskt och har inte verifierat den på fysisk hårdvara. Panel Assistant tillhandahåller inga verktyg för att låsa upp starthanteraren, använda BROM/EDL eller skriva om den fasta programvaran.
:::

Lenovo Smart Clock 2 (`LenovoCD-24502F`, kort `Helios`) är en fristående smartklocka på 4,0 tum. Den levereras med Android 10 Go (`QP1A.190711.020`, `ro.config.low_ram=true`), 1 GB RAM och en användarmiljö för enbart 32-bitars `armeabi-v7a`. Höljet har ingen tillgänglig USB-port (USB-data går via fjäderkontakterna till den magnetiska dockan på baksidan), och fabrikens `user/release-keys`-bygge saknar `su`. Profilen är därför bara avsedd för installation med startapp och kioskläge utan root som ägaren har förberett.

|                          |                                                                                                                                                      |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilens identifierare  | modell `lenovocd-24502f`                                                                                                                             |
| SoC                      | MediaTek MT8167S (`mt8167s-som`)                                                                                                                     |
| Android                  | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                             |
| ABI i användarmiljön     | Enbart 32-bitars `armeabi-v7a` (`ro.product.cpu.abilist64` är tom)                                                                                   |
| Skärm                    | 480×800 WVGA, 4,0 tum, `ro.sf.lcd_density=240`                                                                                                       |
| RAM                      | 1 GB (`low_ram`)                                                                                                                                     |
| Root                     | Ingen (`su_form: none`, `app_can_su: false`)                                                                                                         |
| Sensorer                 | Omgivningsljus och närhet via två alternativa Android-sensorer (`stk3x1x` / `ltr559`) och accelerometer för tryck och snoozning (`mc3416` / `da213`) |
| Fysiska reglage          | Volym upp, volym ned och aktivt låg skjutbrytare på baksidan för att stänga av mikrofonen (`KEY_MICMUTE`, knappkod 248)                              |
| Kamera, reläer och radio | Ingen framåtriktad kamera (`camera: false`), inga inbyggda reläer och ingen Zigbee- eller Thread-radio                                               |
| Släckt skärm             | `brightness-zero` är ett försiktigt standardval. Fabrikens Android 10 Go stöder också vanligt Android-viloläge.                                      |

<a id="memory-webview-and-tls-trust"></a>

## Minne, WebView och betrodda TLS-certifikat

Med 1 GB RAM och Android 10 Gos minnesbegränsningar kan tunga Home Assistant-översikter eller samtidig användning av WebView och kamerastreaming få systemet att avsluta processer när minnet tar slut. Håll översikten lätt, till exempel med en sängbordsklocka eller kompakta panelkort anpassade till skärmen på 480×800.

Alla APK-filer, paket för den inbyggda visningen och plattformsspecifika hjälpprogram måste innehålla binärfiler för `armeabi-v7a`, eftersom 64-bitars binärfiler för `arm64-v8a` inte kan köras. Fabrikens AOSP `com.android.webview` på API 29 är föråldrad. Systemets CA-lager innehåller `ISRG Root X1` (`6187b673.0`), medan `ISRG Root X2` (`8794b4e3.0`) saknas. Uppgradera `com.android.webview` för `armeabi-v7a` (undvik äldre Bromite-byggen som har problem med omvända proxyservrar) eller använd den inbyggda visningen för `armeabi-v7a`.

<a id="vendor-packages"></a>

## Tillverkarpaket

När ägaren har valt Panel Assistant som startapp kan följande fabrikspaket inaktiveras eller begränsas på ett säkert sätt:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-mottagare)
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` och `AsseccoryOTA` (OTA för dockan)

Låt `com.google.oem` vara aktivt om du inte har verifierat att paketet är oanvänt på enheten.

<a id="first-activation"></a>

## Första aktiveringen

Följ [anvisningarna i communitykatalogen](/sv/reference/profiles/community/) för att importera `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` (i Panel Assistant 1.1). Validera och aktivera profilen medan någon kan se och vidröra klockan. Efter omstart:

1. Kontrollera att profilsidan visar `Unofficial Lenovo Smart Clock 2 (CD-24502F)` som aktiv och att profilen inte återgår till Generic.
2. Kontrollera dimning, släckning och väckning både från panelens gränssnitt och från Home Assistant.
3. Kontrollera att avläsningarna av omgivningsljus och närhet reagerar på verkliga ändringar. Prova också volymknapparna och mikrofonens skjutbrytare på baksidan.
4. Prova **Roll back** innan du låter klockan använda profilen utan tillsyn.
