---
title: Sikkerhedsmodel
description: Sådan begrænser du adgangen til et panel, hvad panelappen åbner på dit netværk, og hvordan hver del er beskyttet.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Hold panelet på et betroet netværk, og brug din router eller firewall til at [begrænse, hvilke enheder der kan nå det](/da/manage/panel-security/#put-the-panel-on-a-separate-network).

Panelets webtjeneste bruger ukrypteret HTTP. En enhed på dit netværk kan nå den uden at logge ind.

Kontrollér derefter følgende:

- **[Ældre REST API](/da/reference/api/#the-rest-api-is-deprecated)**: Slået fra som standard med panelapp 1.1 og Panel Assistant 1.1 som administrator af panelet.
- **Tillad installation af APK-filer på dette panel**: Slået til som standard. Fjern markeringen for at slå **Installér en APK-fil** fra.
- **ADB over netværk**: Indstillingen er slået fra som standard, men en ny installation via USB forsøger at åbne ADB på port 5555. ADB, som panelets egen firmware åbner, forbliver åben.
- **[Stemmeassistent](/da/manage/voice-assistant/#turn-it-on)**: På mange paneler med mikrofon er den slået til fra starten og lytter efter et aktiveringsord.
- **Hold ADB slået fra**: Slået fra som standard på understøttede paneler med root. Funktionen lukker ADB, mens panelet er forbundet til Home Assistant. ADB kan åbne igen, hvis forbindelsen afbrydes.

<a id="who-the-panel-trusts"></a>

## Hvem panelet har tillid til

- **Panel Assistant**: Anmodninger bruger panelets godkendte forbindelse til Home Assistant og kræver administratorrettigheder i Home Assistant.
- **Dit lokalnetværk**: Webtjenesten har hverken et API-token eller en liste over tilladte enheder. Home Assistants IP-tilladelsesliste og `ip_ban` gælder ikke for den.
- **Software på panelet**: Panelet har tillid til de apps, der allerede er installeret. Sikkerhedsmodellen omfatter hverken angribere med root- eller filadgang eller kryptering af gemte legitimationsoplysninger.

<a id="what-the-panel-opens"></a>

## Hvad panelet åbner

| Flade                                                           | Adgang                                                                                                                                                                                                                                                                                                                                        | Begrænsninger                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Webtjeneste** (som standard `:8888`)                          | Alle grænseflader (`::`, IPv4 og IPv6), ukrypteret HTTP uden godkendelse                                                                                                                                                                                                                                                                      | Se [browserkontroller](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Fjernfejlfinding i WebView** (DevTools-relæ, CDP) `:9222`     | Slået fra, indtil funktionen startes fra panelets sider. Derefter `0.0.0.0` uden godkendelse                                                                                                                                                                                                                                                  | Fuld adgang til dashboardsessionen, mens funktionen kører.                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Kamera via RTSP** `:8554`                                     | Alle grænseflader uden godkendelse. Porten er åben, når kameraet er slået til. Kameraet er som standard slået fra. Fra 1.1.0-rc2 åbner et panel med højttaler også porten til opkald, når det har oprettet forbindelse til Panel Assistant, uanset indstillingen Kamera. Porten forbliver åben, indtil du fjerner panelet fra Panel Assistant | H.264-video og valgfri rumlyd, hvis mikrofonadgang er tilladt. Optagelse kræver en synlig indikator for, at kameraet er aktivt. Når du aktiverer kameraentiteten i Home Assistant, bliver du bedt om at godkende det på panelet. Du kan også aktivere kameraet via **Konfigurér**. Når kameraet er slået fra, er der intet billede. Ved opkald afspiller panelet den tale, det modtager, og sender først lyden fra rummet, når nogen trykker på **Besvar** på panelet. |
| **ADB over netværk** `5555`                                     | Indstillingen er slået fra som standard, men en ny installation via USB forsøger at åbne ADB. Når ADB er slået til, er der adgang fra lokalnetværket                                                                                                                                                                                          | Android kan desuden åbne parret trådløs fejlfinding på en dynamisk TLS-port.                                                                                                                                                                                                                                                                                                                                                                                           |
| **Root-hjælpeproces** (abstrakt UNIX-socket `@hapaneld-helper`) | Kun ha-paneld-appen og root                                                                                                                                                                                                                                                                                                                   | Se [root-hjælpeproces](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Tilgængelighedstjeneste**                                     | Appen slår den til ved hver start                                                                                                                                                                                                                                                                                                             | Læser vinduesindhold, registrerer tastetryk og simulerer tryk. Tager skærmbilleder på Android 11 eller nyere. Håndterer valg af HOME inden for fastlagte rammer og bekræftelse af opdateringer af selve appen.                                                                                                                                                                                                                                                         |
| **`su`-kald**                                                   | I appen                                                                                                                                                                                                                                                                                                                                       | CPU-regulatoren kontrolleres mod et mønster og Zigbee-rollen mod en tilladelsesliste.                                                                                                                                                                                                                                                                                                                                                                                  |

<a id="what-the-web-service-can-do"></a>

## Hvad webtjenesten kan gøre

Når **REST API** er slået fra, har du kun læseadgang til websiderne fra en anden enhed.

- **Skift Home Assistant-adresse**: Det sletter de gemte legitimationsoplysninger, medmindre du angiver nye, når du gemmer ændringen. Det kan afbryde forbindelsen.
- **Afspil medier**: Enhver HTTP- eller HTTPS-URL kan bruges. HTTPS anvender platformens betroede certifikater og normal kontrol af værtsnavnet. Med Panel Assistant 1.1 og panelapp 1.1 har panelet også tillid til certifikatet fra din egen Home Assistant.
- **Skift profil**: Hvis du gemmer, aktiverer eller ruller en profil tilbage, kan hardwaredrivere og funktioner ændre sig efter en genstart af tjenesten.
- **Vis diagnosticeringsoplysninger**: `GET /diag` returnerer oplysninger om enheden og dens funktioner.
- **Se og styr skærmen**: Via root, hjælpeprocessen eller tilgængelighedstjenesten. Skærmbilleder via tilgængelighedstjenesten kræver Android 11 eller nyere.
- **Installér komponenter**: Udgaver af ha-paneld eller den minimale Home Assistant-mobilapp med en på forhånd fastlagt signeringsidentitet.
- **Installér en APK-fil**: Andre apps fra en uploadet fil eller et `https`-link. Det kræver root eller hjælpeprocessen. Disse apps har ingen på forhånd fastlagt signeringsidentitet, så kontrollér den viste signeringsidentitet før installationen.
- **Sikkerhedskopiér og gendan**: En fuld sikkerhedskopi kan indeholde hemmelige konfigurationsoplysninger. Med root eller hjælpeprocessen kan den også indeholde loginoplysninger til Home Assistants mobilapp, hvis du vælger det. Brug det krypterede `.hpb`-format.

<a id="browser-checks"></a>

## Browserkontroller

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) beskytter mod anmodninger på tværs af websteder (CSRF) og DNS-rebinding.

- **Ændringer** (`POST`, `PUT`, `PATCH`, `DELETE`): En ikke-tom `Origin` eller, hvis den mangler eller er tom, `Referer` skal svare til anmodningens `Host`. Hvis en af dem sendes, afvises anmodningen, hvis `Host` mangler, eller oprindelsen ikke kan læses. Anmodninger med hverken `Origin` eller `Referer` passerer kontrollen, f.eks. fra curl og Home Assistants `rest_command`.
- **Kontrol af værtsnavn**: Gælder alle HTTP-metoder. Anmodninger uden en `Host`-header passerer kontrollen, og det samme gælder følgende navne. Andre navne afvises, så brug i stedet panelets IP-adresse.
  - IP-adresser, `localhost` og `*.local` (mDNS).
  - Panelets eget værtsnavn og enhedsnavn, alene eller med dit netværks søgedomæne.
  - Navne på listen `http_allowed_hosts`.
- **Aktive `GET`-anmodninger** (optagelse, en underproces, dataindsamling eller en netværksopdatering): Anmodninger med `Sec-Fetch-Site` sat til `cross-site` eller `same-site` afvises.
  - Ellers skal en angivet `Origin` eller `Referer` svare til anmodningens værtsnavn.
  - Anmodninger, der ligner browseranmodninger, afvises, hvis ingen af disse headere er til stede. Automatisering uden headere passerer kontrollen.
- **Almindelige `GET`-anmodninger**: Kun kontrollen af værtsnavnet gælder.

<a id="root-helper"></a>

## Root-hjælpeproces

- **Kaldende processer**: Begge parter kontrollerer bruger-id'er (`SO_PEERCRED`). Serveren skal være root, og klienten skal være ha-paneld eller root. En almindelig ADB-shell afvises.
- **Kommandoer**: Almindelige kommandoer skal stå på en tilladelsesliste og renses for ugyldige tegn. Én administrationskommando, som kun disse kaldende processer har adgang til, kan køre ethvert program som root med grænser for køretid og output.
- **Login til Home Assistants mobilapp**: Sikkerhedskopiering og gendannelse er begrænset til en pakke på tilladelseslisten og bestemte filer.

<a id="downloads"></a>

## Hentning af filer

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) henter kun APK-filer over HTTPS, også ved hver viderestilling. Derefter blokerer en kontrol af signeringsidentiteten og pakken en udskiftet APK-fil, undtagen ved brug af **Installér en APK-fil**.

Ved WebView-opdateringer er HTTPS-URL, version, kontrolsum og signeringsidentitetens hashværdi kompileret ind i appen. En opdatering, du starter, kører kun, hvis den installerede udbyder, signeringsidentiteten, Android-versionen, ABI'en og installationsmetoden er kompatible.

<a id="profiles"></a>

## Profiler

Profilfiler behandles som data, der ikke er betroet. De kan kun vælge drivere, der er kompileret ind i ha-paneld. De kan ikke give rettigheder eller indeholde shellkommandoer, kommandoer til hjælpeprocessen, maskinkode eller scripts.

- **Panel Assistant 1.1**: **Kontrollér** validerer filen, men advarer ikke om risikable indstillinger. [Se efter dem](/da/reference/profiles/architecture/#before-you-save-or-activate), før du gemmer, da det kan opdatere alle paneler, der følger profilen.
- **Profilsiden i 1.0**: Forhåndsvisningen fremhæver risikable deklarationer. Det YAML-indhold, du gemmer, skal svare nøjagtigt til forhåndsvisningen og gemmes som en uforanderlig version. Derefter aktiverer du netop den version og dens hashværdi.
- **Opstart**: Appen falder tilbage til den senest fungerende version.
- **Hardware**: Hver driver validerer sine sikkerhedsfølsomme parametre. Deklarationer erstatter aldrig kontroller af root, hjælpeprocessen eller hardwaren under kørsel.

Se [profilarkitekturen](/da/reference/profiles/architecture/).
