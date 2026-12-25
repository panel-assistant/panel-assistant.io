---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Så provar du communityprofilen för Lenovo Smart Clock 2 (CD-24502F, Helios) med originalversionen av Android 10 Go.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Använd den här communityprofilen på en Lenovo Smart Clock 2 (`LenovoCD-24502F`, kort `Helios`) som du redan har förberett själv. Profilen bygger på den ursprungliga fasta programvaran `1.2.2`. Projektet har inte testat den på en fysisk klocka.

Panel Assistant levereras utan verktyg för att låsa upp klockan eller skriva om den fasta programvaran. USB-data går via kontakterna på den magnetiska dockan. Det finns ingen USB-port. Klockan saknar rootåtkomst, framåtriktad kamera, reläer och radio för Zigbee eller Thread.

<a id="first-activation"></a>

## Första aktiveringen

1. Se till att du kan nå klockan och följ [anvisningarna i communitykatalogen](/sv/reference/profiles/community/#trying-a-community-profile-safely) för att importera, kontrollera och aktivera `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`. Profilen kräver Panel Assistant 1.1. I [katalogen](/sv/reference/profiles/community/#catalogue) finns en länk till mappen med filen.
2. Efter omstarten kontrollerar du att profilsidan visar `Unofficial Lenovo Smart Clock 2 (CD-24502F)` som aktiv profil och inte Generic.
3. Kontrollera dimning, släckning och väckning både från panelens gränssnitt och från Home Assistant.
4. Kontrollera att mätvärdena för ljus och närhet ändras. Prova sedan volymknapparna och skjutbrytaren på baksidan som stänger av mikrofonen.
5. Öva på att gå tillbaka innan du lämnar klockan utan tillsyn. På profilsidan väljer du **Automatiskt** under **Dina paneler**. Kontrollera att profilen ändras och välj sedan den här profilen igen.

**Återgå till den senaste fungerande profilen** under **Återställning** är inte tillgängligt så länge en profil är vald för klockan. Välj **Automatiskt** i stället.

<a id="webview-and-memory"></a>

## WebView och minne

Uppgradera systemets WebView, `com.android.webview`, med ett 32-bitarsbygge för `armeabi-v7a`. Fabriksversionen är föråldrad. Undvik äldre Bromite-byggen eftersom de har återinfört problem med omvända proxyservrar.

Den inbyggda renderaren använder samma WebView och behöver därför också uppgraderingen. Projektet har inte bekräftat att något bygge eller någon installationsmetod fungerar på den här klockan.

Håll översikterna lätta, till exempel med en sängbordsklocka eller kompakta kort i form av plattor anpassade till skärmen på 480×800. Med 1 GB RAM kan en tung översikt eller en översikt som visas samtidigt som en kameraström få Android att stänga appar.

<a id="vendor-packages"></a>

## Tillverkarpaket

Med Panel Assistant som startapp kan du säkert inaktivera följande förinstallerade paket:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (Cast-mottagare)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) och `com.tonly.helios.ota` (`AsseccoryOTA`, OTA för dockan)

Låt `com.google.oem` vara aktivt om du inte har verifierat att klockan inte använder det.

<a id="hardware-and-software"></a>

## Hårdvara och programvara

|                          |                                                                                                                                                            |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilens identifierare  | modell `lenovocd-24502f`                                                                                                                                   |
| SoC                      | MediaTek MT8167S (`mt8167s-som`)                                                                                                                           |
| Android                  | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                   |
| ABI i användarrymden     | Enbart 32-bitars `armeabi-v7a` (`ro.product.cpu.abilist64` är tom). Appar för `arm64-v8a` kan inte köras                                                   |
| Skärm                    | 480×800 WVGA, 4,0 tum, `ro.sf.lcd_density=240`                                                                                                             |
| RAM                      | 1 GB (`low_ram`)                                                                                                                                           |
| Root                     | Ingen (`su_form: none`, `app_can_su: false`)                                                                                                               |
| Sensorer                 | Omgivningsljus och närhet via två alternativa Android-sensorer (`stk3x1x` / `ltr559`) och accelerometer för knackningar och snoozning (`mc3416` / `da213`) |
| Fysiska reglage          | Volym upp, volym ned och skjutbrytare på baksidan för att stänga av mikrofonen (aktiv vid låg signalnivå, `KEY_MICMUTE`, knappkod 248)                     |
| Kamera, reläer och radio | Ingen framåtriktad kamera (`camera: false`), inga inbyggda reläer och ingen Zigbee- eller Thread-radio                                                     |
| Släckt skärm             | `brightness-zero` som standard (originalversionen av Android 10 Go stöder också vanligt viloläge)                                                          |

Systemets certifikatlager innehåller `ISRG Root X1` (`6187b673.0`) men saknar `ISRG Root X2` (`8794b4e3.0`).
