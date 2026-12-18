---
title: Meta Portal-serien
description: Hvilke Meta Portal-modeller som kan kjøre Panel Assistant, hvor godt de fungerer, hvordan panelappen identifiserer dem, og hva du bør vite før du kjøper en brukt eller uåpnet Portal som veggpanel for Home Assistant.
vendor: Meta
panelIndex: true
sourceCommit: 8c7d72f1542ef68fa4ee7ee5cb4e71d20153e850
sidebar:
  label: Oversikt
  order: 0
---

Vi fant ingen utgivelsesmerknader fra Meta som samsvarer med Portal-byggnumrene i katalogen. Fastvarekatalogen inneholder pakkemetadata og arkiverte nedlastinger. Metas produktkunngjøringer sier ikke hvilke endringer et bestemt bygg inneholder.

:::note
**Én modell er undersøkt på en fysisk enhet: [Portal 10" (2. generasjon)](/nb/hardware/panels/meta/portal-10-gen2/).** Modellsiden viser hva vi målte, hva som fungerer, hva som ikke fungerer, og hvilke trinn som er viktige under oppsettet. Panelappen støtter Portal fra versjon 1.0, med begge Portal-profilene. Tidligere versjoner bruker den generiske profilen på Portal. Panel Assistant 1.1 legger til egne profiler for Portal (1. generasjon), Portal+ (1. generasjon) og Portal Go. Opplysningene om de øvrige modellene kommer fra Metas utviklerdokumentasjon og offentlige rapporter fra eiere. Vi har ikke kontrollert dem på fysiske enheter.
:::

Meta (tidligere Facebook) solgte Portal som en smartskjerm for videosamtaler fra 2018 til selskapet sluttet å selge forbrukermodeller i 2022 ([MobileSyrup, juni 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)). Alle Portal-modeller kjører Android under Metas eget grensesnitt, og Metas utviklerdokumentasjon beskriver bryteren **ADB Enabled** under **Settings › Debug** på alle modeller ([Meta, Portal-oppsett for Android-apper](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)). Bryteren gjør at Panel Assistant kan installere panelappen. Dermed er Portal en av få rimelige og lett tilgjengelige smartskjermer som kan bli et Home Assistant-panel uten root-tilgang.

Det gjør Portal til et attraktivt bruktkjøp. Du får en solid 10-tommers skjerm med kamera, mikrofoner, høyttaler og en skyvebryter for personvern, ofte til en lav pris. Portal har også noen vilkår du slipper med et dedikert veggpanel. De viktigste er at Meta-kontoen må forbli pålogget, og at tilkoblingen for feilsøking faller bort ved omstart. Les [siden for 10" (2. generasjon)](/nb/hardware/panels/meta/portal-10-gen2/#before-you-buy) før du kjøper.

<a id="also-sold-as"></a>

## Andre salgsnavn

Facebook Portal, Meta Portal, Portal (2nd gen), Portal 10", Portal Mini, Portal+, Portal Plus, Portal Go, modell WD50JM (10" 2. generasjon), enhetskodenavnene `omni`, `aloha`, `ohana`, `cipher` og `terry`, og Metas prefiks for programvarepakker `com.facebook.aloha`.

<a id="models-and-support"></a>

## Modeller og støtte

| Modell                                                                | Lansert | Skjerm                          | Android | Enhetens kodenavn              | Status i Panel Assistant                                                                                                                                                                                    |
| --------------------------------------------------------------------- | ------- | ------------------------------- | ------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Portal (2. generasjon)**                                            | 2019    | 10,1 tommer, 1280×800, liggende | 10      | `omni` (målt)                  | **[Foreløpig støtte](/nb/hardware/panels/meta/portal-10-gen2/)**: én enhet testet, med egen maskinvareprofil                                                                                                |
| [Portal Mini](/nb/hardware/panels/meta/portal-mini/)                  | 2019    | 8 tommer, 1280×800              | 10      | `omni` (rapport fra én eier)   | Bruker serieprofilen. Ikke testet                                                                                                                                                                           |
| [Portal+ (2. generasjon)](/nb/hardware/panels/meta/portal-plus-gen2/) | 2021    | 14 tommer, 2160×1440            | 10      | `cipher` (brukerrapport)       | Ikke testet. Bruker serieprofilen                                                                                                                                                                           |
| [Portal Go](/nb/hardware/panels/meta/portal-go/)                      | 2021    | 10,1 tommer, 1280×800, batteri  | 10      | `terry` (brukerrapport)        | Ikke testet. Har egen profil i Panel Assistant 1.1. Profilen er ennå ikke bekreftet på en fysisk enhet.                                                                                                     |
| [Portal (1. generasjon)](/nb/hardware/panels/meta/portal-gen1/)       | 2018    | 10,1 tommer, 1280×800           | 9       | `aloha` (rapporter fra eiere)  | Ikke testet. Har egen profil i Panel Assistant 1.1. Profilen er ennå ikke bekreftet på en fysisk enhet. Eldre plattform med færre sensorer. Ifølge rapportene har den lyssensor, men ingen bevegelsessensor |
| [Portal+ (1. generasjon)](/nb/hardware/panels/meta/portal-gen1/)      | 2018    | 15,6 tommer, 1920×1080, dreibar | 9       | `aloha` (rapporter fra eiere)  | Ikke testet. Har egen profil i Panel Assistant 1.1. Profilen er ennå ikke bekreftet på en fysisk enhet.                                                                                                     |
| Portal TV                                                             | 2019    | Ingen skjerm. Kobles til en TV  | 9       | `ripley` (rapporter fra eiere) | **Støttes ikke**. Den har verken egen skjerm eller berøringsstyring                                                                                                                                         |

Android-versjonene kommer fra Metas utviklerdokumentasjon. Der står det at andre generasjon, Mini og Go kjører Android 10, og at førstegenerasjonsmodellene kjører Android 9. Begge versjonene er nyere enn Panel Assistants minstekrav, Android 8.0.

<a id="how-to-tell-which-model-you-have"></a>

## Slik finner du ut hvilken modell du har

**10" (2. generasjon)** har modellnummeret **WD50JM** på etiketten. Se etter dette nummeret i bruktannonser. Selgere kaller ofte alle generasjonene «Portal», selv om første generasjon har en eldre plattform.

Ved automatisk profilvalg bruker panelappen enhetsopplysningene fra Android til å identifisere Portal-modellen. Navnet på esken styrer ikke profilvalget.

- Når Android oppgir modellen **Portal** og enhetens kodenavn **`omni`**, behandler panelappen den som 10" (2. generasjon) og velger [modellens egen profil](/nb/hardware/panels/meta/portal-10-gen2/). Profilen aktiverer kamera, mikrofoner og lyssensor i tråd med målingene.
- I Panel Assistant 1.1 får en Portal som oppgir **`terry`**, den egne profilen for Portal Go. En Portal av første generasjon får Portal-profilen når den oppgir maskinvare **`ohana`**, og Portal+-profilen når den oppgir både enhet og maskinvare **`aloha`**. De tre profilene er ennå ikke bekreftet på fysiske enheter.
- Andre Portal-modeller som rapporterer **`omni`** (Android 10-plattformen som Mini ifølge rapporter bruker), **`aloha`** eller **`ohana`** (Android 9-plattformen i første generasjon Portal og Portal+) eller **`cipher`** (rapportert for Portal+ av andre generasjon), får **serieprofilen for Meta Portal**. Profilen beholder muligheten til å slå skjermen helt av og håndteringen av Metas startapp. Panelet selv sjekker om det har kamera og mikrofon, og profilen angir verken lyssensor eller skjermtetthet. Ingen av disse egenskapene er målt på de aktuelle modellene.
- En Portal som oppgir et annet kodenavn, for eksempel `ripley` på Portal TV, bruker [den generiske profilen](/nb/install/supported-panels/#every-other-android-panel).

Diagnostikken i panelappen viser hvilken profil appen valgte. Har du en Portal Mini, Portal+ eller Portal Go, kan du [sende inn](https://github.com/panel-assistant/android/issues) enhetens kodenavn og den valgte profilen. Da hjelper du oss å verifisere oppføringen i [panellisten](/nb/install/supported-panels/).

<a id="what-applies-to-the-whole-family"></a>

## Dette gjelder hele serien

Opplysningene kommer fra Metas dokumentasjon eller beskriver programvaren modellene har til felles. De er bekreftet på 10" (2. generasjon). Vi forventer at de også gjelder de andre modellene, men har ikke verifisert det.

- **ADB styres av en Meta-innstilling, utenom Androids utvikleralternativer.** Du finner den under **Settings › Debug › ADB Enabled**. Metas dokumentasjon ber deg oppgi PIN-koden hvis du blir bedt om det. På enheten vi testet, var dette PIN-koden som ble satt for Meta-kontoen under oppsettet.
- **Du må logge på med en Meta-konto** før du kommer til innstillingene. Meta tilbyr pålogging med Facebook og WhatsApp. Hos oss fungerte bare Facebook. La kontoen forbli pålogget så lenge du bruker Portal som panel. [Siden for 10" (2. generasjon)](/nb/hardware/panels/meta/portal-10-gen2/#before-you-buy) forklarer hvorfor.
- **Fabrikkfastvaren gir ingen root-tilgang.** Portal-enheter i salg leveres med låste produksjonsbygg uten `su`, og det finnes ingen kjent metode for å låse opp oppstartslasteren. Brukernes undersøkelser beskriver nå midlertidig oppsett med høyere privilegier på bestemte bygg. Se [CVE-2026-43499](#cve-2026-43499-and-community-provisioning). Panel Assistant trenger ikke root på Portal. Panelappens selvoppdatering, som krever root, og fjernstyring basert på skjermbilder er likevel utilgjengelig. Den testede Portal-enheten kjører Android 10. Skjermbilder via tilgjengelighetstjenesten uten root krever Android 11.
- **Under oppsettet prøver Panel Assistant å slå av pakkekontrollen på Portal-modeller som oppgir `omni` eller `aloha`.** Når pakkekontrollen er av, hopper Androids installasjonsprogram over Metas signaturkontroll av apper og appoppdateringer, inkludert oppdateringer av panelappen. Oppsettet registrerer hvilken innstilling for pakkekontroll som skal gjenopprettes. Hvis pakkekontrollen allerede er av første gang innstillingen registreres, lagres fabrikkinnstillingen, der kontrollen er på. Valget **Fjern fra dette panelet** i Panel Assistant prøver å gjenopprette den registrerte innstillingen via ADB over nettverket. Appen kan fortsatt fjernes hvis gjenopprettingen mislykkes.
- **Metas egen WebView.** Den verifiserte fabrikkfastvaren godtar bare Metas WebView-implementering, så bare Meta kan oppdatere den. Portal 10" (2. generasjon) som vi testet, ble levert med Chromium **131**. I november 2026 installerte Metas egen oppdateringsfunksjon WebView 16.0.1 med Chromium **138**. Chromium 138 får ikke lenger sikkerhetsrettelser for Chromium, men ingen dashbordfeil er tilskrevet denne versjonen. Brukernes undersøkelser av oppsett nedenfor har ikke etablert en verifisert metode for å oppgradere WebView. Versjonene og de øvre versjonsgrensene for andre Portal-modeller er fortsatt uverifiserte.
- **Meta avvikler Portal gradvis.** Meta sluttet å selge Portal-enheter i 2022 og har siden fjernet funksjoner. Regn med at flere av Metas tjenester, og kanskje noen påloggingsmetoder, kan slutte å virke. Panelappen er uavhengig av disse tjenestene, men bare Meta styrer kontoen og ADB-bryteren som krever pålogging.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 og brukernes undersøkelser av oppsett

**Per 29. oktober 2026:** [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499), publisert 21. mai 2026, er en feil i Linux-kjernens låsing med rtmutex/futex. Feilen kan gi kode som allerede kjører lokalt, høyere privilegier. [Den offisielle CVE-oppføringen](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) gir den alvorlighetsgraden Høy og poengsummen **7.8** i CVSS 3.1. Upålitelig lokal kode, for eksempel en ondsinnet app, kan utnytte feilen til å ta kontroll over enheten. Feilen åpner også for at eiere kan endre innstillinger som ellers er låst.

[Brukernes undersøkelser av oppsett på Portal](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) tilpasser utnyttelsen GhostLock til Portal-fastvaren. Forfatteren [oppgir å ha testet akkurat disse kombinasjonene](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models):

| Modell                     | Kodenavn | Android | Fastvarebygg       | Kjerne          |
| -------------------------- | -------- | ------- | ------------------ | --------------- |
| Portal (1. generasjon)     | `aloha`  | 9       | `1041515800015050` | `4.4.153+`      |
| Portal+ (1. generasjon)    | `aloha`  | 9       | `1041515800015050` | `4.4.153+`      |
| Portal 10" (2. generasjon) | `omni`   | 10      | `3051355900018050` | `4.9.227-perf+` |
| Portal Mini                | `omni`   | 10      | `3051355900018050` | `4.9.227-perf+` |
| Portal+ (2. generasjon)    | `cipher` | 10      | `4051355900018050` | `4.9.227-perf+` |
| Portal Go                  | `terry`  | 10      | `5051355900018050` | `4.9.227-perf+` |

Dette er kombinasjonene forfatteren rapporterer å ha brukt til å utnytte feilen. Panel Assistant har ikke verifisert dem uavhengig, og listen sier ikke at alle fastvarebygg støttes. Kilden oppgir fullstendige fastvarefingeravtrykk. Undersøkelsen lister også Portal TV, som Panel Assistant fortsatt ikke støtter.

Ifølge prosjektet kan midlertidig kjøring med høyere privilegier holde trådløs ADB tilgjengelig etter omstart, endre låste lydinnstillinger eller installere hjelpeprogrammer med begrenset funksjon, uten å installere en permanent `su` eller root-tjeneste. Den anbefalte forhåndsinnstillingen `kiosk` installerer en annen app som startskjerm og enhetseier (Device Owner), fjerner Meta-kontoer og deaktiverer tjenester. Dermed erstatter den Panel Assistant i stedet for å klargjøre panelet for det.

Panel Assistant bruker fortsatt den etablerte [USB-installasjonen med fabrikkfastvare](/nb/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant) og har ingen integrasjon med denne utnyttelsen. Forsøk på å utnytte feilen kan få enheten til å henge eller starte på nytt. Vedvarende endringer i oppsettet retter ikke sårbarheten. Målingene med fabrikkfastvare og opplysningene om modellstøtte på disse sidene gjelder fortsatt.

<a id="firmware"></a>

## Fastvare

Katalogene lister indekserte bygg, Metas opprinnelige nedlastingsadresser og kopier i Internet Archive. De opprinnelige adressene er signerte CDN-lenker og kan utløpe.

- [Portal (1. generasjon)](/nb/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1. generasjon)](/nb/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2. generasjon)](/nb/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/nb/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2. generasjon)](/nb/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/nb/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/nb/hardware/firmware/builds/meta-portal-tv/), som ikke støttes som panel i Panel Assistant.

<a id="sources"></a>

## Kilder

- [Meta for Developers: Portal-oppsett for Android-apper](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) beskriver fremgangsmåten for **Settings › Debug › ADB Enabled** og lister støttede modeller med Android-versjonen for hver modell.
- [MobileSyrup, juni 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/) omtaler Metas avvikling av Portal-modellene for forbrukere.
