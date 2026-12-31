---
title: Meta Portal-serien
description: Hvilke Meta Portal-modeller der kan køre Panel Assistant, hvordan du ser forskel på dem, og hvad du bør vide, før du køber en brugt Portal.
vendor: Meta
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
panelIndex: true
sidebar:
  label: Oversigt
  order: 0
---

Hvis du vil købe en Portal, så gå efter **Portal 10" (2. generation)**, model **WD50JM**. Det er den eneste Portal, vi har testet. Du skal forblive logget ind på en Meta-konto. Læs først [Før du køber](/da/hardware/panels/meta/portal-10-gen2/#before-you-buy). Fejlfindingsforbindelsen (ADB), der bruges til opsætningen, gendannes som standard ikke efter en genstart.

<a id="models-and-support"></a>

## Modeller og understøttelse

| Model                                                                      | Udgivelsesår | Skærm                              | Android | Enhedskodenavn                 | Status i Panel Assistant                                                   |
| -------------------------------------------------------------------------- | ------------ | ---------------------------------- | ------- | ------------------------------ | -------------------------------------------------------------------------- |
| **[Portal 10" (2. generation)](/da/hardware/panels/meta/portal-10-gen2/)** | 2019         | 10,1 tommer, 1280×800              | 10      | `omni` (målt)                  | **Foreløbig understøttelse**. Én enhed testet                              |
| [Portal Mini](/da/hardware/panels/meta/portal-mini/)                       | 2019         | 8 tommer, 1280×800                 | 10      | `omni` (én ejerrapport)        | Ikke testet. Bruger serieprofilen                                          |
| [Portal+ (2. generation)](/da/hardware/panels/meta/portal-plus-gen2/)      | 2021         | 14 tommer, 2160×1440               | 10      | `cipher` (rapport fra brugere) | Ikke testet. Bruger serieprofilen                                          |
| [Portal Go](/da/hardware/panels/meta/portal-go/)                           | 2021         | 10,1 tommer, 1280×800, batteri     | 10      | `terry` (rapport fra brugere)  | Ikke testet                                                                |
| [Portal (1. generation)](/da/hardware/panels/meta/portal-gen1/)            | 2018         | 10,1 tommer, 1280×800              | 9       | `aloha` (ejerrapporter)        | Ikke testet. Har ifølge rapporter en lyssensor, men ingen bevægelsessensor |
| [Portal+ (1. generation)](/da/hardware/panels/meta/portal-gen1/)           | 2018         | 15,6 tommer, 1920×1080, kan drejes | 9       | `aloha` (ejerrapporter)        | Ikke testet                                                                |
| Portal TV                                                                  | 2019         | Ingen, tilsluttes et tv            | 9       | `ripley` (ejerrapporter)       | **Understøttes ikke**. Den har hverken egen skærm eller touchbetjening     |

Portal-profilerne kræver version 1.0 eller nyere af panelappen. Profilerne fra version 1.1 er endnu ikke efterprøvet på en fysisk enhed. Oplysningerne om de modeller, vi ikke har testet, stammer fra Meta og offentlige rapporter.

<a id="set-up-a-portal"></a>

## Konfigurer en Portal

:::caution
**Forbliv logget ind på Meta-kontoen, og deaktiver ikke Metas opsætningsapp.** Da vi fjernede kontoen og deaktiverede appen, forsvandt ADB-kontakten på den testede Portal. Kun en [hardwarenulstilling](/da/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) fik den tilbage, og det sletter alt.
:::

Disse trin virkede på 10" (2. generation) og er ikke efterprøvet på andre modeller. [Meta beskriver ADB-kontakten](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) for alle modeller.

I trin 3 forsøger Panel Assistant at slå Androids pakkekontrol fra på Portal-enheder, der rapporterer `omni` eller `aloha`. Fra 1.1.0-rc2 gælder det også `cipher` og `terry`. I tidligere versioner kan disse modeller afvise appopdateringer. Android springer derefter Metas signaturkontrol over for apps og opdateringer.

**Fjern fra dette panel** forsøger at gendanne indstillingen via netværks-ADB, men fjernelsen kan fortsætte, hvis det mislykkes.

1. Log ind hos Meta med Facebook under opsætningen, da WhatsApp ikke virkede for os. Afvis firmwaredownloaden, hvis du kan. Meta har ikke beskrevet, hvordan du vender tilbage til en tidligere version.
2. Åbn **Indstillinger › Fejlfinding**, og tryk på [**ADB aktiveret**](/da/hardware/panels/meta/portal-10-gen2/#enabling-adb). Hvis du bliver bedt om det, skal du indtaste den PIN-kode, du valgte til Meta-kontoen under opsætningen.
3. Installer panelappen fra Home Assistant med [USB-installationsprogrammet](/da/install/install-over-usb/).

<a id="how-to-tell-which-model-you-have"></a>

## Sådan finder du din model

Se efter **WD50JM** på mærkaten på 10" (2. generation). Sælgere skriver ofte bare »Portal« uanset generation. Den ældre Portal (1. generation) har samme skærmstørrelse, men mangler skydeknappen med tre positioner til beskyttelse af privatlivet.

For alle andre modeller kan du sammenligne skærmen med [tabellen ovenfor](#models-and-support).

Efter installationen viser panelappens [diagnostik](/da/manage/troubleshooting/), hvilken profil den har valgt. Kodenavnet står i parentes sidst på linjen med `Device=`. Ifølge ejere bruger begge modeller af 1. generation kodenavnet `aloha`, så appen kontrollerer også hardwarenavnet.

| Hvad Android rapporterer                               | Profil                                                                 |
| ------------------------------------------------------ | ---------------------------------------------------------------------- |
| Modellen **Portal** og enheden `omni`                  | [Portal 10" (2. generation)](/da/hardware/panels/meta/portal-10-gen2/) |
| `terry`                                                | Portal Go, fra version 1.1                                             |
| Hardware `ohana`                                       | Portal (1. generation), fra version 1.1                                |
| Både enhed og hardware `aloha`                         | Portal+ (1. generation), fra version 1.1                               |
| Alle andre `omni`, `aloha` eller `ohana` samt `cipher` | Meta Portal-serien                                                     |
| Alt andet, herunder `ripley`                           | [Generisk](/da/install/supported-panels/#every-other-android-panel)    |

Serieprofilen gør det muligt at slukke skærmen helt. Panelappen kontrollerer selv, om enheden har kamera, mikrofon og lyssensor.

Hvis du ejer en model, vi ikke har testet, kan du [indsende](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) dens kodenavn og profil.

<a id="limits-to-expect"></a>

## Begrænsninger, du kan forvente

- **Root er ikke nødvendigt.** Portal-enheder med fabriksfirmware har ikke root-adgang. Hvis Androids installationsdialog bliver stående under en [opdatering](/da/hardware/panels/meta/portal-10-gen2/#updates) af panelappen, skal du trykke på **Installer**.
- **Fjernvisning:** Fra version 1.1 kan du se og trykke på det indbyggede betjeningspanel fra Home Assistant, mens det vises. Andre skærmbilleder kræver root eller Android 11, og den testede Portal har ingen af delene.
- **Kun Meta kan opdatere WebView** på den verificerede fabriksfirmware. Den testede Portal blev leveret med Chromium **131**, som Meta opdaterede til **138** i november 2026.
- **Chromium 138 modtager ikke længere sikkerhedsrettelser til Chromium.** Vi kender ikke til fejl på betjeningspanelet, der skyldes dette. WebView-versionerne på andre modeller er ikke verificeret.
- [Meta stoppede salget af Portal-enheder i 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Regn med, at flere af Metas tjenester og muligvis også login holder op med at virke. Panelappen er uafhængig af disse tjenester.
- **Kun Meta råder over kontoen**, og ADB-kontakten afhænger af den. Det gør opsætningen efter en fabriksnulstilling også.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 og brugernes metode til opsætning

Panel Assistant har ikke brug for denne metode og bruger den heller ikke. Forsøg kan få enheden til at hænge eller genstarte.

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) er en fejl i Linux-kernen, der kan give en skadelig app kontrol over enheden. Alvorligheden er [vurderet som høj](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) med en CVSS 3.1-score på **7,8**.

[Et brugerprojekt](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) udnytter fejlen til at få midlertidig adgang med udvidede rettigheder på Portal-enheder. Pr. 29. oktober 2026 [oplyser forfatteren at have testet følgende builds](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models).

| Model                                   | Firmwarebuild      |
| --------------------------------------- | ------------------ |
| Portal og Portal+ (1. generation)       | `1041515800015050` |
| Portal 10" (2. generation), Portal Mini | `3051355900018050` |
| Portal+ (2. generation)                 | `4051355900018050` |
| Portal Go                               | `5051355900018050` |

Vi har ikke testet disse builds. Metoden virker muligvis ikke på andre builds.

- **Projektets anbefalede `kiosk`-forvalg erstatter Panel Assistant.** Det installerer en anden app som startskærm og Device Owner, fjerner Meta-konti og slår tjenester fra.
- **Metoden retter ikke fejlen.** Projektet har ikke påvist en måde at opgradere WebView på.

## Firmware

Builds, downloads fra Meta og kopier i Internet Archive. Linkene til Meta kan udløbe.

- [Portal (1. generation)](/da/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1. generation)](/da/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2. generation)](/da/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/da/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2. generation)](/da/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/da/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/da/hardware/firmware/builds/meta-portal-tv/).

<a id="also-sold-as"></a>

## Sælges også som

Facebook Portal, Portal Plus.
