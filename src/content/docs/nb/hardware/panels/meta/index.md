---
title: Meta Portal-serien
description: Hvilke Meta Portal-modeller som kan kjøre Panel Assistant, hvordan du skiller dem fra hverandre, og hva du bør vite før du kjøper en brukt Portal.
vendor: Meta
panelIndex: true
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
sidebar:
  label: Oversikt
  order: 0
---

Skal du kjøpe en Portal, bør du se etter **Portal 10" (2. generasjon)**, modell **WD50JM**. Det er den eneste Portal-modellen vi har testet. Du må være pålogget med en Meta-konto. Les [Før du kjøper](/nb/hardware/panels/meta/portal-10-gen2/#before-you-buy) først. Som standard brytes feilsøkingstilkoblingen (ADB) som brukes under oppsettet, ved omstart.

<a id="models-and-support"></a>

## Modeller og støtte

| Modell                                                                     | Lansert | Skjerm                          | Android | Enhetens kodenavn                    | Status i Panel Assistant                                                     |
| -------------------------------------------------------------------------- | ------- | ------------------------------- | ------- | ------------------------------------ | ---------------------------------------------------------------------------- |
| **[Portal 10" (2. generasjon)](/nb/hardware/panels/meta/portal-10-gen2/)** | 2019    | 10,1 tommer, 1280×800           | 10      | `omni` (målt)                        | **Foreløpig støtte**: én enhet testet                                        |
| [Portal Mini](/nb/hardware/panels/meta/portal-mini/)                       | 2019    | 8 tommer, 1280×800              | 10      | `omni` (rapport fra én eier)         | Ikke testet. Bruker serieprofilen                                            |
| [Portal+ (2. generasjon)](/nb/hardware/panels/meta/portal-plus-gen2/)      | 2021    | 14 tommer, 2160×1440            | 10      | `cipher` (rapport fra brukermiljøet) | Ikke testet. Bruker serieprofilen                                            |
| [Portal Go](/nb/hardware/panels/meta/portal-go/)                           | 2021    | 10,1 tommer, 1280×800, batteri  | 10      | `terry` (rapport fra brukermiljøet)  | Ikke testet                                                                  |
| [Portal (1. generasjon)](/nb/hardware/panels/meta/portal-gen1/)            | 2018    | 10,1 tommer, 1280×800           | 9       | `aloha` (rapporter fra eiere)        | Ikke testet. Ifølge rapportene har den lyssensor, men ingen bevegelsessensor |
| [Portal+ (1. generasjon)](/nb/hardware/panels/meta/portal-gen1/)           | 2018    | 15,6 tommer, 1920×1080, dreibar | 9       | `aloha` (rapporter fra eiere)        | Ikke testet                                                                  |
| Portal TV                                                                  | 2019    | Ingen skjerm. Kobles til en TV  | 9       | `ripley` (rapporter fra eiere)       | **Støttes ikke**. Den har verken egen skjerm eller berøringsstyring          |

Portal-profilene krever versjon 1.0 eller nyere av panelappen. Profilene fra versjon 1.1 er ennå ikke bekreftet på en fysisk enhet. Opplysningene om de utestede modellene kommer fra Meta og offentlige rapporter.

<a id="set-up-a-portal"></a>

## Slik setter du opp en Portal

:::caution
**Hold Meta-kontoen pålogget, og ikke deaktiver Metas oppsettsapp.** Da vi fjernet kontoen og deaktiverte appen, forsvant ADB-bryteren på Portal-enheten vi testet. Vi fikk den bare tilbake ved å [tilbakestille enheten med de fysiske knappene](/nb/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset), og det sletter alt.
:::

Disse trinnene fungerte på 10" (2. generasjon), men er ikke bekreftet på andre modeller. [Meta dokumenterer ADB-bryteren](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) for alle modellene.

I trinn 3 prøver Panel Assistant å slå av Androids pakkekontroll på Portal-modeller som oppgir `omni` eller `aloha`. Fra 1.1.0-rc2 gjør Panel Assistant det også på `cipher` og `terry`. Med tidligere versjoner kan disse modellene avvise appoppdateringer. Når pakkekontrollen er slått av, hopper Android over Metas signaturkontroll av apper og oppdateringer.

**Fjern fra dette panelet** prøver å gjenopprette innstillingen via ADB over nettverket, men fjerningen kan fortsette selv om det mislykkes.

1. Logg på Meta med Facebook under oppsettet, siden WhatsApp ikke fungerte for oss. Avslå nedlastingen av fastvare hvis du kan, siden Meta ikke har publisert noen fremgangsmåte for å gå tilbake til en tidligere versjon.
2. Åpne **Innstillinger › Feilsøking** og trykk på [**ADB aktivert**](/nb/hardware/panels/meta/portal-10-gen2/#enabling-adb). Hvis du blir bedt om det, oppgir du PIN-koden du valgte for Meta-kontoen under oppsettet.
3. Installer panelappen fra Home Assistant med [installasjonsverktøyet for USB](/nb/install/install-over-usb/).

<a id="how-to-tell-which-model-you-have"></a>

## Slik finner du ut hvilken modell du har

Se etter **WD50JM** på etiketten på 10" (2. generasjon). Selgere kaller ofte alle generasjonene «Portal». Den eldre Portal (1. generasjon) har samme skjermstørrelse, men mangler skyvebryteren for personvern med tre posisjoner.

For andre modeller kan du sammenligne skjermen med [tabellen ovenfor](#models-and-support).

Etter installasjonen viser [diagnostikken](/nb/manage/troubleshooting/) i panelappen hvilken profil appen valgte. Kodenavnet står i parentes på slutten av linjen `Device=`. Ifølge eiere bruker begge førstegenerasjonsmodellene kodenavnet `aloha`, så appen sjekker også maskinvarenavnet.

| Hva Android oppgir                                                       | Profil                                                                 |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| Modell **Portal** og enhet `omni`                                        | [Portal 10" (2. generasjon)](/nb/hardware/panels/meta/portal-10-gen2/) |
| `terry`                                                                  | Portal Go, fra versjon 1.1                                             |
| Maskinvare `ohana`                                                       | Portal (1. generasjon), fra versjon 1.1                                |
| Både enhet og maskinvare `aloha`                                         | Portal+ (1. generasjon), fra versjon 1.1                               |
| Alle andre med `omni`, `aloha` eller `ohana`, eller enheter med `cipher` | Meta Portal-serien                                                     |
| Alt annet, inkludert `ripley`                                            | [Generisk](/nb/install/supported-panels/#every-other-android-panel)    |

Med serieprofilen kan du slå skjermen helt av. Panelappen sjekker selv om enheten har kamera, mikrofon og lyssensor.

Har du en modell vi ikke har testet, kan du [sende inn](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) kodenavnet og profilen.

<a id="limits-to-expect"></a>

## Begrensninger du bør kjenne til

- **Du trenger ikke root-tilgang.** Portal-enheter med fabrikkfastvare har ikke root-tilgang. Hvis Androids installasjonsmelding blir stående på skjermen under en [oppdatering](/nb/hardware/panels/meta/portal-10-gen2/#updates) av panelappen, trykker du på **Installer**.
- **Fjernvisning:** Fra versjon 1.1 kan du se og trykke på det innebygde dashbordet fra Home Assistant mens det vises på panelet. Andre skjermbilder krever root-tilgang eller Android 11. Portal-enheten vi testet, har ingen av delene.
- **Bare Meta kan oppdatere WebView** på den verifiserte fabrikkfastvaren. Portal-enheten vi testet, ble levert med Chromium **131**, og Meta oppdaterte den til **138** i november 2026.
- **Chromium 138 får ikke lenger sikkerhetsrettelser for Chromium.** Vi kjenner ikke til noen dashbordfeil som skyldes denne versjonen. WebView-versjonene på andre modeller er ikke verifisert.
- [Meta sluttet å selge Portal-enheter i 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Regn med at flere av Metas tjenester, og kanskje også påloggingen, vil slutte å virke. Panelappen er uavhengig av disse tjenestene.
- **Bare Meta styrer kontoen**, og ADB-bryteren er avhengig av den. Det samme gjelder oppsettet etter en tilbakestilling til fabrikkinnstillingene.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 og oppsettsmetoden fra brukermiljøet

Panel Assistant verken trenger eller bruker denne metoden. Forsøk kan få enheten til å henge eller starte på nytt.

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) er en feil i Linux-kjernen som kan la en ondsinnet app ta kontroll over enheten. Feilen har [høy alvorlighetsgrad](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) og en CVSS 3.1-poengsum på **7,8**.

[Et prosjekt i brukermiljøet](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) utnytter feilen for å få midlertidig tilgang med utvidede rettigheter på Portal-enheter. Per 29. oktober 2026 [oppgir forfatteren å ha testet disse byggene](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models):

| Modell                                  | Fastvarebygg       |
| --------------------------------------- | ------------------ |
| Portal og Portal+ (1. generasjon)       | `1041515800015050` |
| Portal 10" (2. generasjon), Portal Mini | `3051355900018050` |
| Portal+ (2. generasjon)                 | `4051355900018050` |
| Portal Go                               | `5051355900018050` |

Vi har ikke testet disse byggene. Det er ikke sikkert at metoden fungerer på andre bygg.

- **Prosjektets anbefalte forhåndsinnstilling `kiosk` erstatter Panel Assistant.** Den installerer en annen app som startskjerm og enhetseier (Device Owner), fjerner Meta-kontoer og deaktiverer tjenester.
- **Metoden retter ikke feilen.** Prosjektet har ikke funnet en måte å oppgradere WebView på.

<a id="firmware"></a>

## Fastvare

Her finner du fastvarebygg, nedlastinger fra Meta og kopier i Internet Archive. Lenkene til Meta kan utløpe.

- [Portal (1. generasjon)](/nb/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1. generasjon)](/nb/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2. generasjon)](/nb/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/nb/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2. generasjon)](/nb/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/nb/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/nb/hardware/firmware/builds/meta-portal-tv/).

<a id="also-sold-as"></a>

## Andre salgsnavn

Facebook Portal, Portal Plus.
