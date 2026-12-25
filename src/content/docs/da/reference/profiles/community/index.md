---
title: Fællesskabets panelprofiler
description: Importér en profil fra fællesskabet, især til paneler uden en indbygget profil, eller aktivér et kamera, der ikke er angivet i profilen.
sidebar:
  label: Oversigt
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Find dit panel i [kataloget](#catalogue), hent YAML-filen, og følg trinnene for din version. Hvis panelet ikke står på listen, kan du [skrive en profil](/da/reference/profiles/).

Panelappen vælger aldrig disse profiler automatisk. En profil kan beskrive et ændret panel eller en enkelt rapporteret installation. At panelet står på listen, betyder ikke, at panelappen ha-paneld virker på panelet, som det sælges.

<a id="trying-a-community-profile-safely"></a>

## Sikker afprøvning af en fællesskabsprofil

Gør kun dette, mens nogen kan se og røre panelet. Følg [tjeklisten til profiltest](/da/reference/profiles/testing/).

Læs YAML-filen, før du importerer den. Den angivne firmware, ændringerne og alle regler i mindst én hel [matchgruppe](/da/reference/profiles/format/#match) skal passe til dit panel.

Åbn `http://<panel-ip>:8888/diag` for at se panelets værdier. Sidst i `Device` står modellen efterfulgt af enheden i parentes. `Firmware` er `build_display`, og `ha-paneld` er appversionen. Hvis en værdi i kataloget hedder `ro.…`, skal du køre `adb shell getprop` efterfulgt af det pågældende navn.

<a id="released-panel-app-10"></a>

### Udgivet panelapp 1.0

1. Åbn panelets enhedsside i Home Assistant, vælg **Besøg**, og åbn **Profil**. Eller åbn `http://<panel-ip>:8888/profiles` (standardport).
2. Eksportér den aktive revision, og [lav en fuld sikkerhedskopi af panelet](/da/manage/updates-and-recovery/#make-a-backup).
3. Vælg **Importér** og derefter **Validér YAML**. Fortsæt ikke, hvis identiteten ikke matcher fuldt ud, en nødvendig driver mangler, eller der rapporteres en usikker inputtilknytning.
4. Vælg **Gem revision**.
5. Vælg **Aktivér**. Panelappen genstarter.
6. Kontrollér den aktive revision, og afprøv derefter betjeningsmulighederne og entiteterne i Home Assistant. En vellykket aktivering er ingen garanti for, at de alle virker.
7. Afprøv **Rul tilbage**, før du lader panelet stå uden opsyn. Hvis appen ikke starter korrekt, kan den selv vende tilbage til den senest fungerende profil.

**Brug automatisk valg** får panelet til at vende tilbage til den indbyggede profil eller til Generic, hvis ingen profil matcher.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 med panelappen 1.1

1. [Lav en fuld sikkerhedskopi af panelet](/da/manage/updates-and-recovery/#make-a-backup).

   Åbn **Alle paneler** → **Profiler** i Home Assistant og derefter den aktive profil. Kopiér hele teksten, og gem den sammen med den nye YAML-fil.

2. Vælg **Ny profil**, og erstat teksten i editoren med den nye YAML.
3. Vælg panelet under **Kontrollér på**, og vælg **Kontrollér**. Fortsæt ikke, hvis en nødvendig driver mangler, eller der rapporteres en usikker inputtilknytning.

   **Kontrollér** advarer dig ikke, hvis profilen er til anden hardware, så sammenlign selv matchreglerne med dit panel.

4. Vælg **Gem profil**. Hvis du i stedet redigerer en delt profil, kan det opdatere alle paneler, der har fået tildelt profilen.
5. Brug knappen **Prøv på** med dit panels navn. Panelappen genstarter.
6. Kontrollér den kørende revision, og afprøv derefter betjeningsmulighederne og entiteterne i Home Assistant. En vellykket aktivering er ingen garanti for, at de alle virker.
7. Afprøv, om du kan skifte tilbage, før du lader panelet stå uden opsyn. Vælg **Automatisk** eller panelets tidligere profil under **Dine paneler**.

Hvis skærmen bliver mørk eller holder op med at reagere, skal du i begge versioner følge [disse trin til gendannelse](/da/reference/profiles/testing/#the-panel-is-dark-or-unresponsive).

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Aktivér et kamera, der ikke er angivet i panelets profil

På de fleste paneler med et fungerende kamera behøver du ikke at ændre profilen. Hvis kameraet ikke tilbydes, skal du åbne panelets enhedsside i Home Assistant, vælge **Besøg** og derefter **Konfigurér**. Kortet Kamera viser en af følgende årsager:

- **Profilen undertrykker kameraet.** `hardware.camera: false` angiver, at enheden ikke kan bruges som rumkamera, f.eks. hvis den er en HDMI-optageindgang. Fjern linjen, eller sæt den til `true` for at tilbyde kameraet.
- **Android registrerede intet kamera.** Hvis panelet har et kamera, skal du angive `hardware.camera: true` i profilen.
- **Android har ikke svaret endnu.** Vent et par sekunder, og genindlæs **Konfigurér**.

Hvis du vil ændre profilen, skal du redigere en kopi og bruge den på panelet. Følg [trinnene for 1.1](/da/reference/profiles/#panel-assistant-11) eller [trinnene for 1.0](/da/reference/profiles/#panel-app-10). [Formatreferencen](/da/reference/profiles/format/#platform-and-hardware) beskriver `hardware.camera`.

Hvis du angiver et kamera, som panelet ikke har, får du fejlen `no_camera_id`, når du forsøger at åbne det. Når skærmen er slukket, virker kameraet kun, hvis panelet har en fungerende LED-indikator.

Kameraet er slukket, indtil du aktiverer det. Hvis du tænder det via dets entitet i Home Assistant, bliver du bedt om at godkende det på panelets skærm.

<a id="catalogue"></a>

## Katalog

Alle profilerne er udkast. Filer uden eget link findes i [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) og kræver Panel Assistant 1.1 med panelappen 1.1.

Oplåsning, flashing og vedligeholdelse af ROM'er er ikke dækket her.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 og Echo Spot

Til MT8163-enheder, hvor ejeren har installeret LineageOS 18.1. Fabriksudgaven af Fire OS understøttes ikke. Find panelets kodenavn i [modeltabellen](/da/hardware/panels/amazon/echo-show-5-gen2/#models), og læs derefter [dokumentationen](/da/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` og `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

Det linkede udkast til `cronos` kræver panelappen 1.1. På 1.0 skal du bruge [1.0-versionen af udkastet til `cronos`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), som slukker skærmen med `brightness-zero`.

1.0-versionen kontrollerer ikke, om LineageOS er installeret, og forudsætter, at apps kan få rootadgang. Den matcher kun det nøjagtige Android-modelnavn `AMZN Echo Show 5 (2nd Generation)`.

I Panel Assistant 1.1 gælder følgende for alle tre udkast:

- De kræver `ro.product.system.device` og en LineageOS-buildidentitet.
- De kører uden rootadgang og bruger Androids `AccessibilityService` uden `su` på appniveau.
- De slukker som standard skærmen med `brightness-zero`.
- De forventer ingen nærhedssensor på `rook`. Dens `OPT3001` måler kun omgivelseslys.
- De tillader kun aflæsning af kontakten til kameraets privatlivsblænde på Show 5/8.

Det linkede udkast til `cronos` angiver også `dashboard_zoom: 85`.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 og S1 Pro

Til enheder, som ejeren selv har klargjort. Fabriksudgaverne har ingen ADB-indstilling, som ejeren kan få adgang til. Klargøring kræver FEL (S1) eller MediaTek BROM/fastboot (S1 Pro).

|               | MagicPad S1                          | MagicPad S1 Pro                                 |
| ------------- | ------------------------------------ | ----------------------------------------------- |
| Fil           | `community-aqara-magicpad-s1.yaml`   | `community-aqara-magicpad-s1-pro.yaml`          |
| Model         | `lumi.controller.a4acn1`             | `lumi.controller.acn002` / `AIP10A`             |
| Processor     | Allwinner R311                       | MediaTek MT8788                                 |
| Android       | 8.1                                  | 9                                               |
| ABI           | Kun `armeabi-v7a`                    | `arm64-v8a` + `armeabi-v7a`                     |
| Nærhedssensor | Inverteret `Si1151` `TYPE_PROXIMITY` | Inverteret `STK3x1x`/`EPL2219` `TYPE_PROXIMITY` |
| Radio         | UART `EFR32MG21` på `/dev/ttyS2`     | Ingen Zigbee-radio                              |
| Relæer        | Ingen                                | Ingen                                           |

### JBL Link View

- `community-jbl-link-view.yaml`: ejerklargjorte `opal`-enheder med Android Things 8.1 (`OIMK.211005.001`).
- Profilen kræver, at `ro.oem.product.brand` er `jbl`, uanset store og små bogstaver, så den matcher aldrig en Lenovo Smart Display 8/10.
- Den slukker skærmen med `brightness-zero`.
- Lad `com.google.android.things.sparrow.oem` være aktiveret. Se [dokumentationen](/da/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: ejerklargjorte `CD-24502F`-enheder (`Helios`) med fabriksudgaven af Android 10 Go.
- Profilen er til en 32-bit `armeabi-v7a`-opsætning som launcher eller kiosk uden rootadgang. Se [dokumentationen](/da/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 og 10

- `community-lenovo-smart-display-8-10.yaml`: ejerklargjorte modeller 8 (`amber`) og 10 (`blueberry`) med Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml`: kun ejerklargjorte enheder af model 7 (`ivy`) med `OIMC`. Profilen matcher ikke fællesskabets `ivy-aosp81`-system.
- Sammenlign dit modelnummer og din firmware med [dokumentationen](/da/reference/profiles/community/lenovo-smart-display/).
- Begge profiler understøtter kun 32-bit `armeabi-v7a` og slukker skærmen med `brightness-zero`.
- Lad `com.google.android.things.sparrow.oem` være aktiveret.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) er til enheder, hvor ejeren har installeret LineageOS 15.1 (Android 8.1). Profilen matcher `lenovo starview` / `starfire`.

- Den slukker skærmen med `KEYCODE_SLEEP`.
- Berøring vækker ikke panelet, men det gør et tryk på en lydstyrkeknap.
- Bidragyderen har bekræftet, at man kan dæmpe skærmen, slukke den og vække panelet fra Home Assistant. Se [opsætningsvejledningen](/da/reference/profiles/community/lenovo-thinksmart-view/).

Det linkede udkast (`0.4.1`) kræver panelappen 1.1 og `ro.lineage.device=starfire`. På 1.0 skal du bruge [udkastet `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) er til udgaven af [Portworld YC-SM10P](/da/hardware/panels/portworld/yc-sm10p/) med RK3566 og Android 11. Profilen kræver, at apps kan få rootadgang. Brug samme fil på 1.0 og 1.1.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) er til KonstaKANG LineageOS (Android 16) med en separat indkøbt touchskærm. Berøring vækker først skærmen, når du har tilføjet en Android-konfigurationsfil til skærmens input. Brug samme fil på 1.0 og 1.1.

### Sunworld YC-SM55P

Prøv først den medfølgende profil `sunworld-p76s01`. Siden panelappen 1.0.10 har den matchet præfikset `P76S01-` i buildets visningsnavn på både YC-SM55P og YC-SM08P. I 1.1 aflæser den også bevægelsessensoren, hvis panelet har en.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) bygger på én bidragyders 5,5-tommers YC-SM55P med en RK3576S.

- Panelet bruger Portworld P76S01-printkortet, som også findes i den 8-tommers YC-SM08P og varianterne fra Wiren Board, ALLNET og herry-24.
- Valgfrie sensorer og kameraet forbliver deaktiverede, indtil de er afprøvet på et fysisk panel. Se [dokumentationen](/da/reference/profiles/community/sunworld-yc-sm55p/).
- Det linkede udkast kræver panelappen 1.1. På 1.0 skal du bruge [revision `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
