---
title: Säkerhetsmodell
description: Så begränsar du åtkomsten till en panel, vad panelappen öppnar i nätverket och hur varje del skyddas.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Håll panelen på ett betrott nätverk och [begränsa vilka enheter som kan nå den](/sv/manage/panel-security/#put-the-panel-on-a-separate-network) med routern eller brandväggen.

Panelens webbtjänst använder okrypterad HTTP. En enhet i nätverket kan nå den utan att logga in.

Kontrollera sedan följande:

- **[Äldre REST-API](/sv/reference/api/#the-rest-api-is-deprecated)**: avstängt som standard med panelappen 1.1 när Panel Assistant 1.1 hanterar panelen.
- **Tillåt APK-installation på den här panelen**: aktiverat som standard. Avmarkera för att stänga av **Installera en APK**.
- **ADB via nätverket**: inställningen är avstängd som standard, men en nyinstallation via USB försöker öppna ADB på port 5555. ADB som panelens egen firmware öppnar förblir öppet.
- **[Röstassistent](/sv/manage/voice-assistant/#turn-it-on)**: på många paneler med mikrofon är den aktiverad från början och lyssnar efter ett väckningsord.
- **Håll ADB avstängt**: avstängt som standard på paneler som stöds och har rootåtkomst. Funktionen stänger ADB medan panelen är ansluten till Home Assistant. ADB kan öppnas igen om anslutningen bryts.

<a id="who-the-panel-trusts"></a>

## Vem panelen litar på

- **Panel Assistant**: begäranden använder panelens autentiserade anslutning till Home Assistant och kräver administratörsbehörighet där.
- **Ditt lokala nätverk**: webbtjänsten har varken en API-token eller en lista över tillåtna enheter. Home Assistants lista över tillåtna IP-adresser och `ip_ban` gäller inte för den.
- **Programvara på panelen**: panelen litar på appar som redan finns där. Säkerhetsmodellen omfattar varken angripare med root- eller filåtkomst eller kryptering av lagrade inloggningsuppgifter.

<a id="what-the-panel-opens"></a>

## Vad panelen öppnar

| Yta                                                            | Exponering                                                                                                                                                                                                                                                                                                                          | Begränsningar                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Webbtjänst** (standardport `:8888`)                          | Alla gränssnitt (`::`, IPv4 och IPv6), utan autentisering, okrypterad HTTP                                                                                                                                                                                                                                                          | Se [webbläsarkontroller](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Fjärrfelsökning av WebView** (DevTools-relä, CDP) `:9222`    | Avstängd tills den startas från panelens sidor. Därefter `0.0.0.0` utan autentisering                                                                                                                                                                                                                                               | Full åtkomst till kontrollpanelens session medan felsökningen pågår.                                                                                                                                                                                                                                                                                                                                                                                                        |
| **RTSP för kamera** `:8554`                                    | Alla gränssnitt, utan autentisering. Porten är öppen när kameran är på. Kameran är av som standard. Från och med 1.1.0-rc2 öppnar en panel med högtalare även porten för samtal när den har anslutit till Panel Assistant, oavsett inställningen för Kamera. Porten förblir då öppen tills du tar bort panelen från Panel Assistant | H.264-video och valfritt rumsljud när mikrofonåtkomst är tillåten. För att använda kameran krävs en synlig indikator som visar att den är aktiv. När du aktiverar kameraentiteten i Home Assistant uppmanas du att godkänna det på panelen. **Konfigurera** är ett separat sätt att aktivera kameran. När kameran är av visas ingen bild. Vid samtal spelar panelen upp rösten som skickas till den och skickar rumsljudet först när någon trycker på **Svara** på panelen. |
| **ADB via nätverket** `5555`                                   | Inställningen är avstängd som standard, men en nyinstallation via USB försöker öppna ADB. När ADB är på är det öppet för det lokala nätverket                                                                                                                                                                                       | Android kan också öppna parkopplad trådlös felsökning på en dynamisk TLS-port.                                                                                                                                                                                                                                                                                                                                                                                              |
| **Root-hjälptjänst** (abstrakt UNIX-socket `@hapaneld-helper`) | Endast appen ha-paneld och root                                                                                                                                                                                                                                                                                                     | Se [root-hjälptjänsten](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Tillgänglighetstjänst**                                      | Appen aktiverar den vid varje start                                                                                                                                                                                                                                                                                                 | Läser fönsterinnehåll, registrerar tangenttryckningar och simulerar tryck på skärmen. Tar skärmbilder på Android 11 eller senare. Hanterar begränsat val av HOME och bekräftelse av appens egna uppdateringar.                                                                                                                                                                                                                                                              |
| **Anrop till `su`**                                            | Inuti appen                                                                                                                                                                                                                                                                                                                         | Processorns frekvensregulator kontrolleras mot ett mönster och Zigbee-rollen mot en tillåtelselista.                                                                                                                                                                                                                                                                                                                                                                        |

<a id="what-the-web-service-can-do"></a>

## Vad webbtjänsten kan göra

När **REST-API** är avstängt är webbsidorna skrivskyddade vid åtkomst från en annan enhet.

- **Ändra adressen till Home Assistant**: detta rensar de sparade inloggningsuppgifterna om du inte anger nya när du sparar ändringen. Anslutningen kan brytas.
- **Spela upp media**: valfri HTTP- eller HTTPS-URL. HTTPS använder plattformens lager för betrodda certifikat och kontrollerar värdnamnet på vanligt sätt. Med Panel Assistant 1.1 och panelappen 1.1 litar panelen även på certifikatet för din egen Home Assistant-instans.
- **Ändra profilen**: om du sparar, aktiverar eller återgår till en tidigare profil kan hårdvarudrivrutiner och tillgängliga funktioner ändras när tjänsten startas om.
- **Rapportera diagnostik**: `GET /diag` returnerar information om enheten och dess funktioner.
- **Visa och styra skärmen**: via root, hjälptjänsten eller tillgänglighetstjänsten. Skärmbilder via tillgänglighetstjänsten kräver Android 11 eller senare.
- **Installera komponenter**: versioner av ha-paneld eller den minimala mobilappen för Home Assistant med en fastställd signerare.
- **Installera en APK**: andra appar från en uppladdad fil eller en `https`-länk. Det kräver root eller hjälptjänsten. De här apparna har ingen fastställd signerare, så kontrollera signeraren som visas innan du installerar.
- **Säkerhetskopiera och återställa**: en fullständig säkerhetskopia kan innehålla hemligheter från konfigurationen. Med root eller hjälptjänsten kan den även innehålla inloggningen för Home Assistants mobilapp om du väljer det. Använd det krypterade formatet `.hpb`.

<a id="browser-checks"></a>

## Webbläsarkontroller

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) skyddar mot förfalskade begäranden från andra webbplatser (CSRF) och DNS-ombindning.

- **Ändringar** (`POST`, `PUT`, `PATCH`, `DELETE`): ett icke-tomt `Origin` eller, i andra hand, `Referer` måste stämma med begärans `Host`. Om något av huvudena skickas avvisas begäran om `Host` saknas eller ursprunget inte går att läsa. Begäranden som saknar båda huvudena godkänns, till exempel från curl och `rest_command` i Home Assistant.
- **Host-kontroll**: gäller alla HTTP-metoder. Begäranden utan `Host`-huvud godkänns, liksom följande namn. Andra namn avvisas, så använd panelens IP-adress i stället.
  - IP-adresser, `localhost` och `*.local` (mDNS).
  - Panelens eget värdnamn och enhetsnamn, med eller utan nätverkets sökdomän.
  - Namn som anges i `http_allowed_hosts`.
- **Aktiva `GET`-begäranden** (inspelning, en underprocess, mätningar eller en nätverksuppdatering): `Sec-Fetch-Site` med värdet `cross-site` eller `same-site` avvisas.
  - I övriga fall måste `Origin` eller `Referer` stämma överens om det anges.
  - Begäranden som ser ut att komma från en webbläsare men saknar alla dessa huvuden avvisas. Automatisering utan huvuden godkänns.
- **Vanliga `GET`-begäranden**: endast Host-kontrollen gäller.

<a id="root-helper"></a>

## Root-hjälptjänst

- **Anropare**: båda parter kontrollerar användar-ID:n (`SO_PEERCRED`). Servern måste vara root och klienten ha-paneld eller root. Ett vanligt ADB-skal avvisas.
- **Kommandon**: vanliga kommandon måste finnas på en tillåtelselista och rensas från otillåtna tecken. Ett administrativt kommando som bara är tillgängligt för dessa anropare kan köra valfritt program som root, med gränser för körtid och mängden utdata.
- **Inloggning för Home Assistants mobilapp**: säkerhetskopiering och återställning är begränsade till ett paket på tillåtelselistan och fasta filer.

<a id="downloads"></a>

## Hämtningar

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) hämtar APK-filer endast via HTTPS. Det gäller även varje omdirigering. En kontroll av signeraren och paketet blockerar sedan en utbytt APK, utom när du använder **Installera en APK**.

För WebView-uppdateringar byggs HTTPS-adressen, versionen, kontrollsumman och signerarens hashvärde in i appen vid kompileringen. En uppdatering som du startar körs bara om den installerade leverantören, signeraren, Android-versionen, ABI:n och installationsvägen är kompatibla.

<a id="profiles"></a>

## Profiler

Profilfiler behandlas som obetrodda data. De kan bara välja drivrutiner som finns kompilerade i ha-paneld. De kan inte bevilja behörigheter eller innehålla skalkommandon, kommandon till hjälptjänsten, nativ kod eller skript.

- **Panel Assistant 1.1**: **Kontrollera** validerar filen men varnar inte för riskfyllda inställningar. [Leta efter dem](/sv/reference/profiles/architecture/#before-you-save-or-activate) innan du sparar, eftersom alla paneler som följer profilen kan uppdateras när du sparar.
- **Profilsidan i 1.0**: förhandsgranskningen markerar riskfyllda deklarationer. När du sparar måste YAML-innehållet vara exakt det du förhandsgranskade. Det sparas som en oföränderlig revision. Sedan aktiverar du exakt den revisionen och dess hash.
- **Start**: appen använder den senaste fungerande revisionen som reserv.
- **Hårdvara**: varje drivrutin validerar sina säkerhetskänsliga parametrar. Deklarationer ersätter aldrig faktiska kontroller av rootåtkomst, hjälptjänst eller hårdvara.

Se [profilernas arkitektur](/sv/reference/profiles/architecture/).
