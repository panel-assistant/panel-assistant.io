---
title: Sikkerhetsmodell
description: Les om hvordan du begrenser tilgangen til et panel, hva panelappen åpner på nettverket ditt, og hvordan hver del beskyttes.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Hold panelet på et nettverk du stoler på, og bruk ruteren eller brannmuren til å [begrense hvilke enheter som kan nå det](/nb/manage/panel-security/#put-the-panel-on-a-separate-network).

Panelets nettjeneste bruker ukryptert HTTP. En enhet på nettverket ditt kan nå den uten å logge på.

Sjekk deretter følgende:

- **[Eldre REST API](/nb/reference/api/#the-rest-api-is-deprecated)**: av som standard med panelapp 1.1 når Panel Assistant 1.1 administrerer panelet.
- **Tillat APK-installasjon på dette panelet**: på som standard. Fjern avmerkingen for å slå av **Installer en APK**.
- **ADB over nettverket**: innstillingen er av som standard, men en ny installasjon via USB prøver å åpne ADB på port 5555. ADB som panelets egen fastvare åpner, forblir åpen.
- **[Taleassistent](/nb/manage/voice-assistant/#turn-it-on)**: på mange paneler med mikrofon er den på fra starten og lytter etter et aktiveringsord.
- **Hold ADB avslått**: av som standard på støttede paneler med root-tilgang. Funksjonen stenger ADB mens panelet er koblet til Home Assistant. ADB kan åpnes igjen hvis forbindelsen brytes.

<a id="who-the-panel-trusts"></a>

## Hvem panelet stoler på

- **Panel Assistant**: forespørsler bruker panelets autentiserte forbindelse til Home Assistant og krever administratorrettigheter der.
- **Lokalnettet ditt**: nettjenesten har verken API-token eller en liste over tillatte enheter. Home Assistants IP-tillatelsesliste og `ip_ban` gjelder ikke for den.
- **Programvare på panelet**: panelet stoler på apper som allerede er installert. Sikkerhetsmodellen omfatter verken angripere med root- eller filtilgang eller kryptering av lagret påloggingsinformasjon.

<a id="what-the-panel-opens"></a>

## Hva panelet åpner

| Angrepsflate                                                     | Eksponering                                                                                                                                                                                                                                                                                                                                   | Begrensninger                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Nettjeneste** (standard `:8888`)                               | Alle grensesnitt (`::`, IPv4 og IPv6), ukryptert HTTP uten autentisering                                                                                                                                                                                                                                                                      | Se [nettleserkontroller](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Fjernfeilsøking av WebView** (DevTools-relé, CDP) `:9222`      | Av til du starter funksjonen fra panelets sider. Deretter `0.0.0.0` uten autentisering                                                                                                                                                                                                                                                        | Full tilgang til dashbordøkten mens funksjonen kjører.                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Kamera-RTSP** `:8554`                                          | Alle grensesnitt, uten autentisering. Porten er åpen når kameraet er på. Kameraet er av som standard. Fra og med 1.1.0-rc2 åpner et panel med høyttaler også porten for samtaler så snart det har koblet seg til Panel Assistant, uansett hva Kamera er satt til. Porten forblir åpen for samtaler til du fjerner panelet fra Panel Assistant | H.264-video med valgfri romlyd der mikrofontilgang er tillatt. Opptak krever en synlig indikator for at kameraet er i bruk. Når du aktiverer kameraentiteten i Home Assistant, blir du bedt om å godkjenne det på panelet. Du kan også aktivere kameraet separat via **Konfigurer**. Når kameraet er av, vises ikke noe bilde. Ved samtaler spiller panelet av stemmen som sendes til det, og sender først lyd fra rommet etter at noen har trykket på **Svar** på panelet. |
| **ADB over nettverket** `5555`                                   | Innstillingen er av som standard, men en ny installasjon via USB prøver å åpne ADB. Når ADB er på, er det åpent for lokalnettet                                                                                                                                                                                                               | Android kan også åpne trådløs feilsøking med paring på en dynamisk TLS-port.                                                                                                                                                                                                                                                                                                                                                                                                |
| **Root-hjelpeprosess** (abstrakt UNIX-socket `@hapaneld-helper`) | Bare ha-paneld-appen og root                                                                                                                                                                                                                                                                                                                  | Se [root-hjelpeprosessen](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Tilgjengelighetstjeneste**                                     | Appen slår den på ved hver oppstart                                                                                                                                                                                                                                                                                                           | Leser vindusinnhold, registrerer tastetrykk og simulerer trykk på skjermen. Tar skjermbilder på Android 11 eller nyere. Håndterer begrenset valg av HOME og bekreftelse av appens egen oppdatering.                                                                                                                                                                                                                                                                         |
| **Kall til `su`**                                                | I appen                                                                                                                                                                                                                                                                                                                                       | CPU-regulatoren sjekkes mot et mønster og Zigbee-rollen mot en tillatelsesliste.                                                                                                                                                                                                                                                                                                                                                                                            |

<a id="what-the-web-service-can-do"></a>

## Hva nettjenesten kan gjøre

Når **REST API** er av, har andre enheter bare lesetilgang til nettsidene.

- **Endre adressen til Home Assistant**: dette sletter den lagrede påloggingsinformasjonen med mindre du lagrer ny påloggingsinformasjon samtidig. Endringen kan avbryte forbindelsen.
- **Spill av medier**: alle HTTP- og HTTPS-adresser kan brukes. HTTPS bruker plattformens lager for klarerte sertifikater og vanlig kontroll av vertsnavn. Med Panel Assistant 1.1 og panelapp 1.1 stoler panelet også på sertifikatet til din egen Home Assistant-instans.
- **Endre profilen**: lagring, aktivering eller tilbakerulling kan endre maskinvaredrivere og tilgjengelige funksjoner etter at tjenesten starter på nytt.
- **Rapporter diagnostikk**: `GET /diag` gir opplysninger om enheten og funksjonene den støtter.
- **Vis og styr skjermen**: via root, hjelpeprosessen eller tilgjengelighetstjenesten. Skjermbilder via tilgjengelighetstjenesten krever Android 11 eller nyere.
- **Installer komponenter**: versjoner av ha-paneld eller minimalutgaven av Home Assistant-mobilappen med låst signeringsidentitet.
- **Installer en APK**: installer andre apper fra en opplastet fil eller en `https`-lenke. Dette krever root eller hjelpeprosessen. Disse appene har ingen låst signeringsidentitet, så sjekk signeringsidentiteten som vises før du installerer appen.
- **Sikkerhetskopier og gjenopprett**: en fullstendig sikkerhetskopi kan inneholde hemmelige opplysninger fra konfigurasjonen. Med root eller hjelpeprosessen kan den også inneholde påloggingsinformasjonen for Home Assistant-mobilappen hvis du velger det. Bruk det krypterte `.hpb`-formatet.

<a id="browser-checks"></a>

## Nettleserkontroller

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) beskytter mot forespørsler på tvers av nettsteder (CSRF) og DNS-rebinding.

- **Endringer** (`POST`, `PUT`, `PATCH`, `DELETE`): `Origin` må samsvare med forespørselens `Host`. Bare hvis `Origin` mangler, er tom eller bare inneholder mellomrom, må `Referer` i stedet samsvare med `Host`. Hvis minst ett av disse hodene sendes, avvises forespørselen hvis `Host` mangler eller opprinnelsen ikke kan leses. Forespørsler uten noen av hodene passerer kontrollen, for eksempel fra curl og Home Assistant `rest_command`.
- **Vertskontroll**: gjelder alle HTTP-metoder. Forespørsler uten `Host`-hode passerer kontrollen. Det gjør også navnene nedenfor. Andre navn avvises, så bruk panelets IP-adresse i stedet.
  - IP-adresser, `localhost` og `*.local` (mDNS).
  - Panelets eget vertsnavn og enhetsnavn, alene eller med nettverkets søkedomene.
  - Navn oppført i `http_allowed_hosts`.
- **Aktive `GET`-forespørsler** (opptak, en underprosess, prøvetaking eller nettverksoppdatering): forespørselen avvises hvis `Sec-Fetch-Site` har verdien `cross-site` eller `same-site`.
  - Ellers må `Origin` eller `Referer` samsvare med verten hvis hodet er oppgitt.
  - Forespørsler som ser ut til å komme fra en nettleser, men mangler alle disse hodene, avvises. Automatisering uten hoder passerer kontrollen.
- **Vanlige `GET`-forespørsler**: bare vertskontrollen gjelder.

<a id="root-helper"></a>

## Root-hjelpeprosess

- **Hvem som kan kalle hjelpeprosessen**: begge ender kontrollerer bruker-ID-er (`SO_PEERCRED`). Tjeneren må være root, og klienten må være ha-paneld eller root. Et vanlig ADB-skall avvises.
- **Kommandoer**: vanlige kommandoer må stå på en tillatelsesliste og renses for ugyldige tegn. Én administrasjonskommando er bare tilgjengelig for disse klientene og kan kjøre et hvilket som helst program som root innenfor grenser for kjøretid og mengde utdata.
- **Pålogging i Home Assistant-mobilappen**: sikkerhetskopiering og gjenoppretting er begrenset til én pakke på tillatelseslisten og et fast sett med filer.

<a id="downloads"></a>

## Nedlastinger

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) laster bare ned APK-filer via HTTPS. Dette gjelder også alle videresendinger. Deretter hindrer en kontroll av signeringsidentiteten og pakken at en APK-fil som er byttet ut, blir installert. Unntaket er **Installer en APK**.

For WebView-oppdateringer er HTTPS-adressen, versjonen, kontrollsummen og hashverdien for signeringsidentiteten kompilert inn i appen. En oppdatering du starter, kjøres bare når den installerte WebView-leverandøren, signeringsidentiteten, Android-versjonen, ABI-en og installasjonsmetoden er kompatible.

<a id="profiles"></a>

## Profiler

Profilfiler behandles som data fra en ikke-klarert kilde. De kan bare velge drivere som er kompilert inn i ha-paneld. De kan ikke gi rettigheter eller inneholde skallkommandoer, kommandoer til hjelpeprosessen, plattformspesifikk maskinkode eller skript.

- **Panel Assistant 1.1**: **Kontroller** validerer filen, men advarer ikke om risikable innstillinger. [Se etter slike innstillinger](/nb/reference/profiles/architecture/#before-you-save-or-activate) før du lagrer, fordi lagring kan oppdatere alle paneler som følger profilen.
- **Profilsiden i 1.0**: forhåndsvisningen fremhever risikable deklarasjoner. YAML-teksten du lagrer, må være identisk med den du forhåndsviste. Den lagres som en uforanderlig revisjon. Deretter aktiverer du nøyaktig denne revisjonen med den tilhørende hashverdien.
- **Oppstart**: appen går tilbake til den siste revisjonen som fungerte.
- **Maskinvare**: hver driver validerer sine sikkerhetsfølsomme parametere. Deklarasjoner erstatter aldri kontroller av root-tilgang, hjelpeprosessen eller maskinvaren under kjøring.

Se [profilarkitekturen](/nb/reference/profiles/architecture/).
