---
title: Sunworld YC-SM55P
description: En ägares rapport om stöd för kontrollpanelen och vilka tester som har gjorts på Sunworld YC-SM55P.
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
        notes: Ägaren rapporterade att enheten fungerade som Generic. Den inbyggda renderaren rapporterade att kontrollpanelen visades. Pekstyrning verifierades inte separat.
      - behavior: proximity
        outcome: not-fitted
        notes: Ägaren bekräftade att hårdvara för närhetsavkänning saknades.
      - behavior: leds
        outcome: not-fitted
        notes: Ägaren rapporterade att färgade lysdioder saknades.
    limitations:
      - Rapporterat med Generic. En användarprofil som publicerades senare visar inte att den har aktiverats eller att hårdvaran stöds.
      - Säljs som Sunworld YC-SM55P med kortet Portworld P76S01. Androids obearbetade modellnamn är rk3576s_u.
      - Ägaren bekräftade att ingen kamera var monterad. Deklarationer i den fasta programvaran bevisar inte att hårdvaran finns.
sourceCommit: f48cae37b1569e09b02fb20336a54a662dfcbac6
---

En ägare rapporterar att grundläggande visning av kontrollpanelen fungerar med Generic. Resultat för enskilda reglage och sensorer visas separat nedan. Det här är ingen undersökning på testbänk och säger inget om kompatibilitet för alla versioner av den fasta programvaran.

<a id="initial-debugging-access"></a>

## Första åtkomsten för felsökning

I den undersökta Android 14-versionen (`P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`) levereras panelen med standard-Android 14 (`Launcher3QuickStep` och Androids vanliga inställningar, utan tillverkarens kiosklåsning). **Både USB-felsökning och nätverks-ADB på TCP-port 5555 är aktiverade från fabrik.** Anslut panelen till wifi eller Ethernet, läs av dess IP-adress i inställningarna och ange `<ip>:5555` i Panel Assistant, eller anslut en USB-kabel som kan överföra data och använd [USB-installationsprogrammet](/sv/install/install-over-usb/). Du kan även använda standardvägen i Android 14. Öppna **Inställningar → Om surfplattan → Versionsnummer** (tryck sju gånger) och sedan **System → Utvecklaralternativ**.

Säljarna annonserar också varianter med Android 11 eller 13 som inte har verifierats genom granskning av den fasta programvaran. Kontrollera därför vilken Android-version du köper innan du beställer. Om panelen har fastnat, se [Få igång en panel som har fastnat](/sv/hardware/guides/rescue-a-stuck-panel/).

<a id="published-specifications"></a>

## Publicerade specifikationer

En annons på AliExpress anger märket Sunworld och beskriver en IPS-skärm på 5,5 tum med 1280 × 720 pixlar, två mikrofoner, en högtalare på 1 W och ingen kamera. Den anger också RJ45 och strömförsörjning via 12 V likström eller Ethernet. Rubriken nämner dessutom RS485. Säljare anger Android 11 eller 13. Ägarrapporten ovan gäller en enhet med Android 14. Det här är säljaruppgifter som lästes i november 2026, inte mätningar. [Annons](https://www.aliexpress.com/item/1005012430488902.html).
