---
title: Panelprofiler från användare
description: Importera en profil från en användare, främst för paneler utan inbyggd profil, eller aktivera en kamera som profilen inte deklarerar.
sidebar:
  label: Översikt
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Leta upp din panel i [katalogen](#catalogue), hämta YAML-filen och följ sedan stegen för din version. Om panelen saknas i katalogen kan du [skriva en profil](/sv/reference/profiles/).

Panelappen väljer aldrig de här profilerna automatiskt. En profil kan beskriva en modifierad panel eller en enskild rapporterad installation. Att en panel finns med i katalogen innebär inte att panelappen ha-paneld fungerar på panelen i det skick den säljs.

<a id="trying-a-community-profile-safely"></a>

## Prova en profil från en användare på ett säkert sätt

Gör detta bara när någon kan se och röra panelen. Följ [checklistan för att testa profiler](/sv/reference/profiles/testing/).

Läs YAML-filen innan du importerar den. Uppgifterna om fast programvara och modifieringar samt alla regler i en hel [matchningsgrupp](/sv/reference/profiles/format/#match) måste stämma med din panel.

Öppna `http://<panel-ip>:8888/diag` för att se panelens värden. Sist på raden `Device` står modellen följd av enhetsnamnet inom parentes. `Firmware` visar `build_display` och `ha-paneld` visar appversionen. För att se ett värde som heter `ro.…` i katalogen kör du `adb shell getprop` följt av namnet.

<a id="released-panel-app-10"></a>

### Panelappen 1.0 (utgiven version)

1. Öppna panelens enhetssida i Home Assistant, välj **Besök** och öppna sedan **Profil**. Du kan också öppna `http://<panel-ip>:8888/profiles` (standardporten).
2. Exportera den aktiva revisionen och [ta en fullständig säkerhetskopia av panelen](/sv/manage/updates-and-recovery/#make-a-backup).
3. Välj **Importera** och sedan **Validera YAML**. Fortsätt inte om identiteten inte matchar helt, en nödvändig drivrutin saknas eller en osäker inmatningsmappning rapporteras.
4. Välj **Spara revision**.
5. Välj **Aktivera**. Panelappen startar om.
6. Kontrollera den aktiva revisionen och testa sedan reglagen och entiteterna i Home Assistant. En lyckad aktivering bevisar inte att alla fungerar.
7. Testa **Återställ revision** innan du lämnar panelen utan tillsyn. Om appen inte startar som den ska kan den själv återgå till den senast fungerande profilen.

Med **Använd automatiskt val** återgår panelen till sin inbyggda profil eller till Generic om ingen profil matchar.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 med panelappen 1.1

1. [Ta en fullständig säkerhetskopia av panelen](/sv/manage/updates-and-recovery/#make-a-backup).

   Öppna **Alla paneler** → **Profiler** i Home Assistant och öppna sedan den aktiva profilen. Kopiera hela texten och spara den tillsammans med den nya YAML-filen.

2. Välj **Ny profil** och ersätt texten i redigeraren med innehållet i den nya YAML-filen.
3. Välj panelen under **Kontrollera på** och välj **Kontrollera**. Fortsätt inte om en nödvändig drivrutin saknas eller en osäker inmatningsmappning rapporteras.

   **Kontrollera** varnar dig inte om profilen är avsedd för annan hårdvara, så jämför matchningsreglerna själv.

4. Välj **Spara profil**. Om du i stället redigerar en delad profil kan alla paneler som tilldelats profilen uppdateras.
5. Använd knappen **Prova på** med din panels namn. Panelappen startar om.
6. Kontrollera vilken revision som körs och testa sedan reglagen och entiteterna i Home Assistant. En lyckad aktivering bevisar inte att alla fungerar.
7. Testa att gå tillbaka innan du lämnar panelen utan tillsyn. Välj **Automatiskt** eller panelens tidigare profil under **Dina paneler**.

Om skärmen slocknar eller slutar svara följer du [de här stegen för återställning](/sv/reference/profiles/testing/#the-panel-is-dark-or-unresponsive). Det gäller båda versionerna.

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Aktivera kameran när panelens profil inte anger någon kamera

På de flesta paneler med en fungerande kamera behöver du inte ändra profilen. Om kameran inte går att välja öppnar du panelens enhetssida i Home Assistant, väljer **Besök** och sedan **Konfigurera**. Kortet Kamera visar en av följande orsaker:

- **Profilen döljer kameran.** `hardware.camera: false` anger att enheten inte kan användas som rumskamera, till exempel en enhet för HDMI-videoinspelning. Ta bort raden eller sätt värdet till `true` för att göra kameran valbar.
- **Android hittade ingen kamera.** Om panelen har en kamera anger du `hardware.camera: true` i profilen.
- **Android har inte svarat än.** Vänta några sekunder och läs in **Konfigurera** igen.

Om du vill ändra profilen redigerar du en kopia och använder den på panelen. Följ [stegen för 1.1](/sv/reference/profiles/#panel-assistant-11) eller [stegen för 1.0](/sv/reference/profiles/#panel-app-10). I [formatreferensen](/sv/reference/profiles/format/#platform-and-hardware) beskrivs `hardware.camera`.

Om du deklarerar en kamera som panelen saknar misslyckas försöket att öppna den med felet `no_camera_id`. När skärmen är släckt fungerar kameran bara om panelen har en fungerande LED-indikator.

Kameran är avstängd tills du aktiverar den. Om du slår på den via dess entitet i Home Assistant får du en begäran om godkännande på panelens skärm.

<a id="catalogue"></a>

## Katalog

Alla profiler här är utkast. Filer utan egen länk finns i [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) och kräver Panel Assistant 1.1 med panelappen 1.1.

Upplåsning, flashning och ROM-underhåll behandlas inte här.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 och Echo Spot

För MT8163-enheter med LineageOS 18.1 som ägaren har installerat. Den förinstallerade versionen av Fire OS stöds inte. Leta upp enhetens kodnamn i [modelltabellen](/sv/hardware/panels/amazon/echo-show-5-gen2/#models) och läs sedan [anteckningarna om vad som har verifierats](/sv/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` och `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

Det länkade utkastet för `cronos` kräver panelappen 1.1. För 1.0 använder du [1.0-versionen av utkastet för `cronos`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), som släcker skärmen med `brightness-zero`.

Version 1.0 kontrollerar inte om LineageOS är installerat och förutsätter att appar har rootåtkomst. Den matchar bara det exakta modellnamnet `AMZN Echo Show 5 (2nd Generation)` i Android.

I Panel Assistant 1.1 gäller följande för alla tre utkasten:

- De kräver `ro.product.system.device` och ett bygg-ID för LineageOS.
- De körs utan root och använder Androids `AccessibilityService` utan `su` för appen.
- De släcker som standard skärmen med `brightness-zero`.
- De utgår från att `rook` saknar närhetssensor. Dess `OPT3001` mäter enbart omgivningsljus.
- De har enbart läsåtkomst till kameraluckans brytare på Show 5/8.

Det länkade utkastet för `cronos` anger också `dashboard_zoom: 85`.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 och S1 Pro

För enheter som ägaren har förberett. På enheter i fabriksskick finns ingen ADB-inställning som ägaren kommer åt. Förberedelserna kräver FEL (S1) eller MediaTek BROM/fastboot (S1 Pro).

|               | MagicPad S1                          | MagicPad S1 Pro                                 |
| ------------- | ------------------------------------ | ----------------------------------------------- |
| Fil           | `community-aqara-magicpad-s1.yaml`   | `community-aqara-magicpad-s1-pro.yaml`          |
| Modell        | `lumi.controller.a4acn1`             | `lumi.controller.acn002` / `AIP10A`             |
| Processor     | Allwinner R311                       | MediaTek MT8788                                 |
| Android       | 8.1                                  | 9                                               |
| ABI           | Enbart `armeabi-v7a`                 | `arm64-v8a` + `armeabi-v7a`                     |
| Närhetssensor | Inverterad `Si1151` `TYPE_PROXIMITY` | Inverterad `STK3x1x`/`EPL2219` `TYPE_PROXIMITY` |
| Radio         | UART `EFR32MG21` på `/dev/ttyS2`     | Ingen Zigbee-radio                              |
| Reläer        | Inga                                 | Inga                                            |

### JBL Link View

- `community-jbl-link-view.yaml`: `opal`-enheter som ägaren har förberett och som kör Android Things 8.1 (`OIMK.211005.001`).
- Profilen kräver att `ro.oem.product.brand` är `jbl`, oavsett stora eller små bokstäver, så den matchar aldrig en Lenovo Smart Display 8/10.
- Den släcker skärmen med `brightness-zero`.
- Låt `com.google.android.things.sparrow.oem` vara aktiverat. Se [anteckningarna om vad som har verifierats](/sv/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: `CD-24502F`-enheter (`Helios`) som ägaren har förberett och som kör den förinstallerade versionen av Android 10 Go.
- Profilen är avsedd för en 32-bitars `armeabi-v7a`-installation med startapp eller kioskläge utan root. Se [anteckningarna om vad som har verifierats](/sv/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 och 10

- `community-lenovo-smart-display-8-10.yaml`: enheter av modell 8 (`amber`) och 10 (`blueberry`) som ägaren har förberett och som kör Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml`: enheter av modell 7 (`ivy`) som ägaren har förberett och som enbart kör `OIMC`. Profilen matchar inte det användarutvecklade systemet `ivy-aosp81`.
- Jämför modellnumret och den fasta programvaran med uppgifterna i [anteckningarna om vad som har verifierats](/sv/reference/profiles/community/lenovo-smart-display/).
- Båda profilerna stöder enbart 32-bitars `armeabi-v7a` och släcker skärmen med `brightness-zero`.
- Låt `com.google.android.things.sparrow.oem` vara aktiverat.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) är avsedd för enheter med LineageOS 15.1 (Android 8.1) som ägaren har installerat. Profilen matchar `lenovo starview` / `starfire`.

- Den släcker skärmen med `KEYCODE_SLEEP`.
- Beröring väcker inte panelen, men det gör en volymknapp.
- Bidragsgivaren har bekräftat att det går att dimma och släcka skärmen och väcka panelen från Home Assistant. Se [installationsstegen](/sv/reference/profiles/community/lenovo-thinksmart-view/).

Det länkade utkastet (`0.4.1`) kräver panelappen 1.1 och `ro.lineage.device=starfire`. För 1.0 använder du [utkastet `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) är avsedd för versionen av [Portworld YC-SM10P](/sv/hardware/panels/portworld/yc-sm10p/) med RK3566 och Android 11. Profilen kräver att appar har rootåtkomst. Använd samma fil för 1.0 och 1.1.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) är avsedd för KonstaKANG LineageOS (Android 16) med en separat inköpt pekskärm. Beröring väcker skärmen först när du har lagt till en konfigurationsfil för pekskärmen i Androids inmatningssystem. Använd samma fil för 1.0 och 1.1.

### Sunworld YC-SM55P

Prova först den medföljande profilen `sunworld-p76s01`. Sedan version 1.0.10 av panelappen matchar den prefixet `P76S01-` i det visade bygg-ID:t på både YC-SM55P och YC-SM08P. I 1.1 läser den även av rörelsesensorn om en sådan finns.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) bygger på en bidragsgivares 5,5-tums YC-SM55P med en RK3576S.

- Panelen använder Portworld P76S01-kortet, som även finns i 8-tums YC-SM08P och varianterna som säljs under namnen Wiren Board, ALLNET och herry-24.
- Valfria sensorer och kameran förblir inaktiverade tills de har testats på en fysisk panel. Se [anteckningarna om vad som har verifierats](/sv/reference/profiles/community/sunworld-yc-sm55p/).
- Det länkade utkastet kräver panelappen 1.1. För 1.0 använder du [revision `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
