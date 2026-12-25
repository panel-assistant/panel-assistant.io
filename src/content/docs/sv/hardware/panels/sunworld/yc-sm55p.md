---
title: Sunworld YC-SM55P
description: Anslut en Sunworld YC-SM55P till Panel Assistant och se vad som fungerade enligt en ägare.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 tum, 1280 × 720
support: Testad av användare
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Ägaren rapporterade att enheten fungerade som Generic. Den inbyggda renderaren rapporterade statusen rendered. Pekstyrning verifierades inte separat.
      - behavior: proximity
        outcome: not-fitted
        notes: Ägaren bekräftade att hårdvara för närhetsavkänning saknades.
      - behavior: leds
        outcome: not-fitted
        notes: Ägaren rapporterade att färgade lysdioder saknades.
    limitations:
      - Rapporterat med Generic. En profil från användargemenskapen som publicerades senare visar inte att profilen har aktiverats eller att hårdvaran stöds.
      - Säljs som Sunworld YC-SM55P med kortet Portworld P76S01. Androids obearbetade modellnamn är rk3576s_u.
      - Ägaren bekräftade att ingen kamera var monterad. Deklarationer i den fasta programvaran bevisar inte att hårdvaran finns.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Första åtkomsten för felsökning

1. Anslut panelen till wifi eller Ethernet och läs av IP-adressen i Inställningar.
2. Välj **Lägg till en panel i ditt nätverk** i Panel Assistant och ange adressen utan portnummer. Panel Assistant provar automatiskt port 5555.

Du kan också använda en USB-kabel som kan överföra data och [USB-installationsprogrammet](/sv/install/install-over-usb/). Det finns ingen uppgift här om var på höljet USB-porten sitter.

Den undersökta versionen kör Android 14: `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`. USB-felsökning och nätverks-ADB på TCP-port 5555 är aktiverade från fabrik.

Om felsökning är avstängd på din panel trycker du sju gånger på **Inställningar → Om surfplattan → Versionsnummer**. Öppna sedan **System → Utvecklaralternativ** och [aktivera felsökning](/sv/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Om panelen har fastnat, se [Få igång en panel som har fastnat](/sv/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Vad som fungerar

En ägare rapporterade att kontrollpanelen fungerade på Android 14 med profilen Generic. Reglage och sensorer listas i ägarrapporten ovan. Resultaten kan variera med andra versioner av den fasta programvaran.

<a id="before-you-buy"></a>

## Innan du köper

Fråga säljaren vilken Android-version du får. I vissa annonser erbjuds Android 11 eller 13, som inte har verifierats.

I [en annons på AliExpress](https://www.aliexpress.com/item/1005012430488902.html) som lästes i november 2026 uppger säljaren följande:

- IPS-skärm, ingen kamera
- två mikrofoner, högtalare på 1 W
- RJ45-nätverksuttag, RS485 nämns bara i rubriken
- strömförsörjning via 12 V likström eller Ethernet
