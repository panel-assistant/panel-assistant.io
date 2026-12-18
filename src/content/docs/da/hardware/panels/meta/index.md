---
title: Meta Portal-serien
description: Hvilke Meta Portal-modeller der kan køre Panel Assistant, hvor godt de virker, hvordan panelappen genkender dem, og hvad du bør vide, før du køber en brugt eller uåbnet Portal som vægpanel til Home Assistant.
vendor: Meta
sourceCommit: 8c7d72f1542ef68fa4ee7ee5cb4e71d20153e850
panelIndex: true
sidebar:
  label: Oversigt
  order: 0
---

Der er ikke fundet udgivelsesnoter fra producenten, som svarer til buildnumrene i Portal-indekset. Firmwarekataloget registrerer pakkernes metadata og arkiverede downloads. Metas produktmeddelelser dokumenterer ingen ændringer i de enkelte builds.

:::note
**Én model er undersøgt på fysisk hardware: [Portal 10" (2. generation)](/da/hardware/panels/meta/portal-10-gen2/).** På modellens side kan du se målingerne, hvad der virker, hvad der ikke virker, og hvilke trin i opsætningen der er vigtige. Panelappen understøtter Portal fra version 1.0, som indeholder begge Portal-profiler. Tidligere versioner bruger den generiske profil på en Portal. Panel Assistant 1.1 tilføjer særskilte profiler til Portal (1. generation), Portal+ (1. generation) og Portal Go. Oplysningerne om de øvrige modeller på denne side stammer fra Metas udviklerdokumentation og offentlige rapporter fra ejere. De er endnu ikke efterprøvet på en fysisk enhed.
:::

Meta, tidligere Facebook, solgte Portal som en smartskærm til videoopkald fra 2018, indtil salget af forbrugermodeller ophørte i 2022 ([MobileSyrup, juni 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)). Alle Portal-modeller kører Android under Metas egen brugerflade. Metas udviklerdokumentation beskriver en **ADB Enabled**-kontakt under **Settings › Debug** på alle modeller ([Meta, opsætning af Portal til Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)). Kontakten gør det muligt for Panel Assistant at installere panelappen. Portal er dermed en af de få billige, lettilgængelige smartskærme, der kan bruges som Home Assistant-panel uden root.

På brugtmarkedet kan du ofte få en velbygget 10-tommers skærm med kamera, mikrofoner, højttaler og en skydeknap til beskyttelse af privatlivet for få penge. Der følger dog vilkår med, som et egentligt vægpanel normalt er foruden. Først og fremmest skal Meta-kontoen forblive logget ind, og fejlfindingsforbindelsen afbrydes ved genstart. Læs [siden om 10" (2. generation)](/da/hardware/panels/meta/portal-10-gen2/#before-you-buy), før du køber.

<a id="also-sold-as"></a>

## Sælges også som

Facebook Portal, Meta Portal, Portal (2nd gen), Portal 10", Portal Mini, Portal+, Portal Plus, Portal Go, model WD50JM (10", 2. generation), enhedskodenavnene `omni`, `aloha`, `ohana`, `cipher` og `terry` og Metas pakkepræfiks `com.facebook.aloha`.

<a id="models-and-support"></a>

## Modeller og understøttelse

| Model                                                                 | Udgivelsesår | Skærm                              | Android | Enhedskodenavn                 | Status i Panel Assistant                                                                                                                                                                                                             |
| --------------------------------------------------------------------- | ------------ | ---------------------------------- | ------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Portal (2. generation)**                                            | 2019         | 10,1 tommer, 1280×800, liggende    | 10      | `omni` (målt)                  | **[Foreløbig understøttelse](/da/hardware/panels/meta/portal-10-gen2/)**. Én enhed testet med egen hardwareprofil                                                                                                                    |
| [Portal Mini](/da/hardware/panels/meta/portal-mini/)                  | 2019         | 8 tommer, 1280×800                 | 10      | `omni` (én ejerrapport)        | Serieprofil, ikke testet                                                                                                                                                                                                             |
| [Portal+ (2. generation)](/da/hardware/panels/meta/portal-plus-gen2/) | 2021         | 14 tommer, 2160×1440               | 10      | `cipher` (rapport fra brugere) | Ikke testet. Bruger serieprofilen                                                                                                                                                                                                    |
| [Portal Go](/da/hardware/panels/meta/portal-go/)                      | 2021         | 10,1 tommer, 1280×800, batteri     | 10      | `terry` (rapport fra brugere)  | Ikke testet. Har sin egen profil i Panel Assistant 1.1. Profilen er endnu ikke efterprøvet på en fysisk enhed.                                                                                                                       |
| [Portal (1. generation)](/da/hardware/panels/meta/portal-gen1/)       | 2018         | 10,1 tommer, 1280×800              | 9       | `aloha` (ejerrapporter)        | Ikke testet. Har sin egen profil i Panel Assistant 1.1. Profilen er endnu ikke efterprøvet på en fysisk enhed. Ældre platform med færre sensorer. Ifølge rapporterne har den en sensor til omgivelseslys, men ingen bevægelsessensor |
| [Portal+ (1. generation)](/da/hardware/panels/meta/portal-gen1/)      | 2018         | 15,6 tommer, 1920×1080, kan drejes | 9       | `aloha` (ejerrapporter)        | Ikke testet. Har sin egen profil i Panel Assistant 1.1. Profilen er endnu ikke efterprøvet på en fysisk enhed.                                                                                                                       |
| Portal TV                                                             | 2019         | Ingen, tilsluttes et tv            | 9       | `ripley` (ejerrapporter)       | **Understøttes ikke**. Den har hverken egen skærm eller touchbetjening                                                                                                                                                               |

Android-versionerne følger Metas udviklerdokumentation. Den angiver Android 10 til 2. generation, Mini og Go og Android 9 til 1. generation. Begge versioner ligger over Panel Assistants minimumskrav på Android 8.0.

<a id="how-to-tell-which-model-you-have"></a>

## Sådan finder du din model

**10" (2. generation)** har modelnummeret **WD50JM** på mærkaten. Se efter det nummer i en brugtannonce. Sælgere skriver ofte bare »Portal« uanset generation, og 1. generation bruger en anden, ældre platform.

Ved automatisk profilvalg bruger panelappen de oplysninger, Android rapporterer om enheden. Navnet på Metas emballage spiller ingen rolle.

- En Portal, der rapporterer modellen **Portal** og enhedskodenavnet **`omni`**, identificeres som 10" (2. generation). Den får [sin egen profil](/da/hardware/panels/meta/portal-10-gen2/), hvor kamera, mikrofoner og lyssensor er slået til i overensstemmelse med målingerne.
- I Panel Assistant 1.1 får en Portal, der rapporterer **`terry`**, Portal Go-profilen. En Portal af første generation får Portal-profilen, hvis den rapporterer hardware **`ohana`**, og Portal+-profilen, hvis den rapporterer både enhed og hardware **`aloha`**. De tre profiler er endnu ikke efterprøvet på en fysisk enhed.
- Alle andre Portal-enheder, der rapporterer **`omni`** (Android 10-platformen, som Mini ifølge rapporterne deler), **`aloha`** eller **`ohana`** (Android 9-platformen i Portal og Portal+ af 1. generation) eller **`cipher`** (rapporteret for Portal+ af 2. generation), får **profilen for Meta Portal-serien**. Den bevarer muligheden for at slukke skærmen helt og håndteringen af Metas startapp. Panelet kontrollerer selv kamera og mikrofon. Profilen angiver hverken lyssensor eller skærmtæthed, da det endnu ikke er målt på disse modeller.
- En Portal, der rapporterer et andet kodenavn, herunder Portal TV med `ripley`, bruger [den generiske profil](/da/install/supported-panels/#every-other-android-panel).

Panelappens diagnostik viser den valgte profil. Hvis du har en Portal Mini, Portal+ eller Portal Go, kan du [indsende](https://github.com/panel-assistant/android/issues) enhedens kodenavn og den valgte profil. Det hjælper med at verificere modellens oplysninger på [panellisten](/da/install/supported-panels/).

<a id="what-applies-to-the-whole-family"></a>

## Det gælder for hele serien

Punkterne stammer fra Metas dokumentation eller beskriver egenskaber ved Metas fælles software. De er bekræftet på 10" (2. generation) og forventes at gælde for de andre modeller, hvor de endnu ikke er verificeret.

- **ADB slås til i Metas indstillinger.** Kontakten ligger uden for Androids udviklerindstillinger under **Settings › Debug › ADB Enabled**. Indtast din PIN-kode, hvis du bliver bedt om det, som beskrevet i Metas dokumentation. På den testede enhed var det den PIN-kode, der blev valgt til Meta-kontoen under opsætningen.
- **Du skal logge ind hos Meta under opsætningen** for at få adgang til indstillingerne. Meta tilbyder login med Facebook og WhatsApp. I vores test virkede kun Facebook. Sørg for, at kontoen forbliver logget ind, så længe du bruger Portal som panel. Du kan læse hvorfor på [siden om 10" (2. generation)](/da/hardware/panels/meta/portal-10-gen2/#before-you-buy).
- **Fabriksfirmwaren giver ikke root-adgang.** Portal-enheder i almindeligt salg leveres med låste produktionsbuilds uden `su`. Der kendes ingen metode til at låse bootloaderen op. Brugerundersøgelser beskriver nu midlertidig opsætning med udvidede rettigheder på bestemte builds. Se [CVE-2026-43499](#cve-2026-43499-and-community-provisioning). Panel Assistant kræver ingen root på en Portal, men selvopdatering via root og fjernstyring baseret på skærmbilleder er utilgængelige. Den testede Portal kører Android 10. Skærmbilleder uden root via Androids tilgængelighedsfunktion kræver Android 11.
- **Under opsætningen forsøger Panel Assistant at slå pakkekontrollen fra på Portal-enheder, der rapporterer `omni` eller `aloha`.** Når kontrollen er slået fra, springer Androids installationsprogram Metas signaturkontrol over for apps og opdateringer, herunder opdateringer til panelappen. Opsætningen gemmer den indstilling for pakkekontrollen, som senere skal gendannes. Hvis kontrollen allerede er slået fra, første gang indstillingen registreres, gemmer opsætningen fabriksindstillingen, hvor kontrollen er slået til. **Fjern fra dette panel** i Panel Assistant forsøger at gendanne den gemte indstilling via netværks-ADB. Appen kan stadig fjernes, hvis gendannelsen mislykkes.
- **Metas egen WebView.** Den verificerede fabriksfirmware accepterer kun Metas WebView-implementering, så kun Meta kan opdatere den. Den testede Portal på 10 tommer (2. generation) blev leveret med Chromium **131**. I november 2026 installerede Metas egen opdateringsfunktion WebView 16.0.1 med Chromium **138**. Chromium 138 modtager ikke længere sikkerhedsrettelser til Chromium, men ingen fejl på betjeningspanelet er tilskrevet den. Brugerundersøgelserne nedenfor har ikke påvist en verificeret metode til at opgradere WebView. Versioner og mulige øvre grænser på andre Portal-modeller er fortsat uverificerede.
- **Meta udfaser Portal.** Meta stoppede salget i 2022 og har fjernet funktioner siden. Regn med, at flere af Metas egne tjenester og muligvis nogle loginmetoder holder op med at virke med tiden. Panelappen er uafhængig af disse tjenester, men Meta alene råder over kontoen og dermed adgangen til ADB-kontakten.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 og brugernes undersøgelser af opsætning

**Pr. 29. oktober 2026.** [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499), offentliggjort 21. maj 2026, er en fejl i Linux-kernens rtmutex-/futex-låsning. Den kan give kode, der allerede kører lokalt, højere rettigheder. [Den officielle CVE-post](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) vurderer alvorligheden som høj, med en CVSS 3.1-score på **7.8**. Lokal kode fra en kilde, man ikke har tillid til, f.eks. en skadelig app, kan udnytte fejlen til at overtage enheden. Fejlen giver også ejere mulighed for at ændre indstillinger, der ellers er låst.

[Brugernes undersøgelser af opsætning på Portal](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) tilpasser GhostLock-udnyttelsen til Portal-firmwaren. Forfatteren [oplyser at have testet følgende modeller og builds](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models).

| Model                      | Kodenavn | Android | Firmwarebuild      | Kerne           |
| -------------------------- | -------- | ------- | ------------------ | --------------- |
| Portal (1. generation)     | `aloha`  | 9       | `1041515800015050` | `4.4.153+`      |
| Portal+ (1. generation)    | `aloha`  | 9       | `1041515800015050` | `4.4.153+`      |
| Portal 10" (2. generation) | `omni`   | 10      | `3051355900018050` | `4.9.227-perf+` |
| Portal Mini                | `omni`   | 10      | `3051355900018050` | `4.9.227-perf+` |
| Portal+ (2. generation)    | `cipher` | 10      | `4051355900018050` | `4.9.227-perf+` |
| Portal Go                  | `terry`  | 10      | `5051355900018050` | `4.9.227-perf+` |

Tabellen gengiver forfatterens egne rapporter om, hvor fejlen kan udnyttes. Panel Assistant har ikke verificeret dem uafhængigt, og rapporterne omfatter kun bestemte firmwarebuilds. Kilden angiver firmwarens fulde fingeraftryk. Forskningsprojektet nævner også Portal TV, som Panel Assistant fortsat ikke understøtter.

Ifølge projektet kan midlertidig kørsel med udvidede rettigheder holde trådløs ADB aktiv efter en genstart, ændre låste lydindstillinger eller installere hjælpeprogrammer med begrænset funktionalitet uden at installere en permanent `su` eller root-tjeneste. Projektets anbefalede `kiosk`-forvalg installerer en anden app som startskærm og Device Owner, fjerner Meta-konti og slår tjenester fra. Det erstatter således Panel Assistant.

Panel Assistant bruger fortsat [den eksisterende USB-installation på fabriksfirmware](/da/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant) og integrerer ikke udnyttelsen. Forsøg på at udnytte fejlen kan få enheden til at hænge eller genstarte. Varige ændringer af opsætningen retter ikke sårbarheden. Målingerne på fabriksfirmwaren og oplysningerne om modelunderstøttelse på disse sider gælder fortsat.

## Firmware

Katalogerne viser indekserede builds, de oprindelige downloadadresser hos Meta og kopier i Internet Archive. De oprindelige adresser er signerede CDN-links, der kan udløbe.

- [Portal (1. generation)](/da/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1. generation)](/da/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2. generation)](/da/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/da/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2. generation)](/da/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/da/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/da/hardware/firmware/builds/meta-portal-tv/), som Panel Assistant ikke understøtter som panel.

<a id="sources"></a>

## Kilder

- [Meta for Developers: Opsæt Portal til Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/). Fremgangsmåden under **Settings › Debug › ADB Enabled**, listen over understøttede modeller og deres Android-versioner.
- [MobileSyrup, juni 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Meta indstiller salget af Portal til forbrugere.
