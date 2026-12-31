---
title: Meta Portal-familjen
description: Vilka Meta Portal-modeller som kan köra Panel Assistant, hur du skiljer dem åt och vad du bör veta innan du köper en begagnad Portal.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
vendor: Meta
panelIndex: true
sidebar:
  label: Översikt
  order: 0
---

Om du ska köpa en Portal, leta efter **Portal 10" (2:a generationen)**, modell **WD50JM**. Det är den enda Portal vi har testat. Du måste vara inloggad på ett Meta-konto hela tiden. Läs [Innan du köper](/sv/hardware/panels/meta/portal-10-gen2/#before-you-buy) först. Med standardinställningarna försvinner felsökningsanslutningen (ADB) som används vid konfigurationen när enheten startas om.

<a id="models-and-support"></a>

## Modeller och stöd

| Modell                                                                | Lanserad | Skärm                        | Android | Enhetens kodnamn           | Status med Panel Assistant                                      |
| --------------------------------------------------------------------- | -------- | ---------------------------- | ------- | -------------------------- | --------------------------------------------------------------- |
| **[Portal 10" (2:a gen.)](/sv/hardware/panels/meta/portal-10-gen2/)** | 2019     | 10,1 tum, 1280×800           | 10      | `omni` (uppmätt)           | **Preliminärt stöd**, ett exemplar testat                       |
| [Portal Mini](/sv/hardware/panels/meta/portal-mini/)                  | 2019     | 8 tum, 1280×800              | 10      | `omni` (en ägarrapport)    | Ej testad. Familjeprofil                                        |
| [Portal+ (2:a gen.)](/sv/hardware/panels/meta/portal-plus-gen2/)      | 2021     | 14 tum, 2160×1440            | 10      | `cipher` (användarrapport) | Ej testad. Familjeprofil                                        |
| [Portal Go](/sv/hardware/panels/meta/portal-go/)                      | 2021     | 10,1 tum, 1280×800, batteri  | 10      | `terry` (användarrapport)  | Ej testad                                                       |
| [Portal (1:a gen.)](/sv/hardware/panels/meta/portal-gen1/)            | 2018     | 10,1 tum, 1280×800           | 9       | `aloha` (ägarrapporter)    | Ej testad. Uppges ha en ljussensor men ingen rörelsesensor      |
| [Portal+ (1:a gen.)](/sv/hardware/panels/meta/portal-gen1/)           | 2018     | 15,6 tum, 1920×1080, vridbar | 9       | `aloha` (ägarrapporter)    | Ej testad                                                       |
| Portal TV                                                             | 2019     | Ingen, ansluts till en tv    | 9       | `ripley` (ägarrapporter)   | **Stöds inte**, eftersom den saknar egen skärm och pekinmatning |

Portal-profilerna kräver version 1.0 eller senare av panelappen. Profilerna i version 1.1 har ännu inte bekräftats på ett fysiskt exemplar. Uppgifterna om otestade modeller kommer från Meta och offentliga rapporter.

<a id="set-up-a-portal"></a>

## Konfigurera en Portal

:::caution
**Låt Meta-kontot förbli inloggat och inaktivera inte Metas konfigurationsapp.** När vi tog bort kontot och inaktiverade appen försvann ADB-reglaget på den testade Portal-enheten. Det enda sättet att få tillbaka det var en [hårdvaruåterställning](/sv/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset), som raderar allt.
:::

De här stegen fungerade på 10" (2:a generationen) men har inte verifierats på andra modeller. [Meta beskriver ADB-reglaget](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) för alla modeller.

I steg 3 försöker Panel Assistant stänga av Androids paketverifierare på Portal-enheter som rapporterar `omni` eller `aloha`. Från och med 1.1.0-rc2 gör Panel Assistant det även på `cipher` och `terry`. I tidigare versioner kan de modellerna neka appuppdateringar. När paketverifieraren är avstängd hoppar Android över Metas signaturkontroll av appar och uppdateringar.

**Ta bort från den här panelen** försöker återställa inställningen via nätverks-ADB, men borttagningen kan fortsätta även om det misslyckas.

1. Logga in på Meta med Facebook under konfigurationen, eftersom WhatsApp inte fungerade för oss. Tacka nej till att ladda ned firmware om du kan, eftersom Meta inte har publicerat något sätt att återgå till en tidigare version.
2. Öppna **Inställningar › Felsökning** och tryck på [**ADB aktiverat**](/sv/hardware/panels/meta/portal-10-gen2/#enabling-adb). Om du uppmanas att ange en PIN-kod använder du den du valde för Meta-kontot under konfigurationen.
3. Installera panelappen från Home Assistant med [USB-installationsprogrammet](/sv/install/install-over-usb/).

<a id="how-to-tell-which-model-you-have"></a>

## Så ser du vilken modell du har

Leta efter **WD50JM** på etiketten på 10" (2:a generationen). Säljare kallar ofta alla generationer för ”Portal”. Den äldre Portal (1:a generationen) har samma skärmstorlek men saknar integritetsreglaget med tre lägen.

För övriga modeller kan du jämföra skärmen med [tabellen ovan](#models-and-support).

Efter installationen visar panelappens [diagnostik](/sv/manage/troubleshooting/) vilken profil den valde. Kodnamnet står inom hakparenteser i slutet av raden `Device=`. Enligt ägarrapporter använder båda modellerna i första generationen kodnamnet `aloha`, så appen kontrollerar även hårdvarunamnet.

| Vad Android rapporterar                                      | Profil                                                                     |
| ------------------------------------------------------------ | -------------------------------------------------------------------------- |
| Modellen **Portal** och enheten `omni`                       | [Portal 10" (2:a gen.)](/sv/hardware/panels/meta/portal-10-gen2/)          |
| `terry`                                                      | Portal Go, från version 1.1                                                |
| Hårdvaran `ohana`                                            | Portal (1:a gen.), från version 1.1                                        |
| Både enheten och hårdvaran `aloha`                           | Portal+ (1:a gen.), från version 1.1                                       |
| Övriga fall med `omni`, `aloha` eller `ohana`, samt `cipher` | Meta Portal-familjen                                                       |
| Allt annat, inklusive `ripley`                               | [Generisk profil](/sv/install/supported-panels/#every-other-android-panel) |

Familjeprofilen har stöd för att släcka skärmen helt. Panelappen kontrollerar själv om det finns kamera, mikrofon och ljussensor.

Om du har en otestad modell får du gärna [skicka in](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) dess kodnamn och profil.

<a id="limits-to-expect"></a>

## Begränsningar att räkna med

- **Ingen rootåtkomst behövs.** Portal-enheter med originalfirmware saknar rootåtkomst. Om Androids installationsfråga ligger kvar på skärmen när panelappen [uppdateras](/sv/hardware/panels/meta/portal-10-gen2/#updates) trycker du på **Installera**.
- **Fjärrvisning:** Från version 1.1 kan du se och trycka på den inbyggda kontrollpanelen från Home Assistant medan den visas. Andra skärmvyer kräver rootåtkomst eller Android 11. Den testade Portal-enheten har ingetdera.
- **Bara Meta kan uppdatera WebView** med den verifierade originalfirmwaren. Den testade Portal-enheten levererades med Chromium **131**, som Meta uppdaterade till **138** i november 2026.
- **Chromium 138 får inte längre säkerhetsfixar från Chromium.** Vi känner inte till några fel på kontrollpanelen som beror på detta. WebView-versionerna på andra modeller har inte verifierats.
- [Meta slutade sälja Portal 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Räkna med att fler av Metas tjänster och eventuellt även inloggningen slutar fungera. Panelappen är inte beroende av de tjänsterna.
- **Bara Meta har kontroll över kontot**, som krävs för att komma åt ADB-reglaget. Kontot krävs också för konfiguration efter en fabriksåterställning.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 och användarnas konfigurationsmetod

Panel Assistant varken behöver eller använder den här metoden. Försök kan få enheten att hänga sig eller starta om.

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) är en sårbarhet i Linuxkärnan som kan låta en skadlig app ta kontroll över enheten. Den har [hög allvarlighetsgrad](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json), CVSS 3.1 **7.8**.

[Ett användarprojekt](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) utnyttjar sårbarheten för att tillfälligt få förhöjda behörigheter på Portal-enheter. Enligt [upphovspersonens rapport](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models) hade följande byggen testats fram till den 29 oktober 2026.

| Modell                             | Firmwarebygge      |
| ---------------------------------- | ------------------ |
| Portal och Portal+ (1:a gen.)      | `1041515800015050` |
| Portal 10" (2:a gen.), Portal Mini | `3051355900018050` |
| Portal+ (2:a gen.)                 | `4051355900018050` |
| Portal Go                          | `5051355900018050` |

Vi har inte testat dessa byggen. Metoden kanske inte fungerar på andra byggen.

- **Projektets rekommenderade förval `kiosk` ersätter Panel Assistant.** Det installerar en annan app som hemskärm och enhetsägare, tar bort Meta-konton och inaktiverar tjänster.
- **Metoden åtgärdar inte sårbarheten.** Projektet har inte kunnat bekräfta något sätt att uppgradera WebView.

## Firmware

Byggen, nedladdningar från Meta och kopior hos Internet Archive. Metas länkar kan upphöra att gälla.

- [Portal (1:a gen.)](/sv/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1:a gen.)](/sv/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2:a gen.)](/sv/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/sv/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2:a gen.)](/sv/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/sv/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/sv/hardware/firmware/builds/meta-portal-tv/).

<a id="also-sold-as"></a>

## Säljs även som

Facebook Portal, Portal Plus.
