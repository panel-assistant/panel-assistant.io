---
title: Dela och bidra med profiler
description: Så paketerar, granskar och delar du en panelprofil på ett säkert sätt, och det här krävs för att den ska kunna följa med panelappen.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Med profiler som läses in vid körning går det att dela stöd för en panel utan att varje användare behöver bygga ha-paneld. Varje fil som delas får inte därmed officiellt stöd. Gör det enkelt att prova profiler och samtidigt tydligt varifrån de kommer, vilka belägg som finns och hur väl de är testade.

<a id="community-and-curated-profiles"></a>

## Profiler från användare och medföljande profiler

En **profil från en användare** skrivs och delas fristående och installeras sedan avsiktligt av en paneladministratör. Den kan använda hela det offentliga profilschemat och katalogen över kompilerade drivrutiner. Att den finns i ett ärende, foruminlägg eller kodarkiv från tredje part innebär inget stöd eller säkerhetsgodkännande från projektet.

En **medföljande, granskad profil** levereras med ha-paneld. Den är oföränderlig i den installerade appen och följer projektets krav för utgivning, granskning, testning och dokumentation. Användare kan exportera den eller skapa en lokal kopia. Lokala ändringar påverkar aldrig den medföljande källan.

Beslutet att ta med en profil i appen fattas separat. Popularitet eller ett giltigt schema räcker inte. Matchning, hårdvarufakta som inte kan kontrolleras vid körning, privilegierade vägar, täckning för fast programvara och säker begränsning vid fel måste alla ha underlag som går att granska.

<a id="metadata-and-provenance"></a>

## Metadata och ursprung

Fyll i profilens metadata innan du delar den:

- stabilt profil-ID och version för profilinnehållet
- panelfamilj och modell i läsbar form
- upphovsperson eller ansvarig organisation
- källa eller hemsida med uppdateringar och underlag
- valfria länkar till produkt, tillverkare, användargrupp eller referens, som visas med målets värdnamn
- en licens som tillåter vidare spridning
- mognadsgrad, till exempel utkast, experimentell eller verifierad
- exakt vilka modeller, Android-byggen och versioner av fast programvara som testats
- viktiga varianter som inte testats
- begränsningar, nedsatt funktionalitet och information om återställning
- källhänvisningar för hårdvarufakta som inte kan kontrolleras vid körning.

Använd **utkast** för filer som huvudsakligen har skapats från Generic, uppgifter om fast programvara eller återförsäljares uppgifter. Använd **experimentell** när profilen har aktiverats på hårdvara men viktiga reglage eller varianter av fast programvara ännu inte har verifierats. Använd **verifierad** först när det uppgivna beteendet har testats på den angivna hårdvaran och det finns belägg för hur en tidigare revision eller fungerande drift återställs. Beteckningarna beskriver underlaget och har inget med tillit till kodsignering att göra.

Ange antaganden som begränsningar. Presentera dem inte som funktioner som faktiskt finns. En sensordrivrutin i kärnans konfiguration bevisar till exempel inte att sensorn är monterad, ansluten, synlig för Android eller åtkomlig för ha-paneld.

Profillänkar hjälper läsaren att hitta rätt och innebär inget godkännande. De fungerar inte som körbar konfiguration. De måste använda HTTPS och öppnas bara när administratören väljer dem. ha-paneld hämtar inga fjärrbilder, metadata, skript eller profiluppdateringar från dessa URL:er. Använd `metadata.source` för profilens officiella källsida och `metadata.links` för ytterligare produkt-, tillverkar-, Wikipedia-, kodarkivs- eller tekniska referenssidor.

<a id="what-to-share"></a>

## Det som är värt att dela

Ett användbart profilpaket från en användare består normalt av:

1. den exporterade YAML-revisionen
2. en kort README-fil eller ett inlägg som anger testad hårdvara och fast programvara
3. passiv diagnostik där privata uppgifter har tagits bort
4. testresultat i etapper, se [Testning och felsökning](/sv/reference/profiles/testing/)
5. källänkar för uppgifter som inte är självklara
6. kända återställningssteg och begränsningar.

Bädda inte in APK-filer, nativa bibliotek, skalskript, binärfiler för fast programvara, inloggningsuppgifter eller privata diagnostikarkiv i en profil. Om en ny drivrutin behövs bidrar du med den separat till ha-paneld. Profilen kan kräva den när implementationen finns i en utgiven kärna.

<a id="safe-exchange"></a>

## Dela och ta emot profiler på ett säkert sätt

Granska varje profil som konfiguration med konsekvenser för hårdvaran:

- läs matchningsreglerna och kontrollera att de identifierar produkten och inte bara dess SoC
- granska varje drivrutin och kraven på behörighet
- granska filsystems- och enhetssökvägar, rekommendationer om paket och ID:n för uppdateringspaket som kärnan hanterar
- verifiera upphovsperson, källa, licens och filens hash från utgivaren
- förhandsvisa och validera på målpanelen och jämför med den aktiva revisionen före sparande eller tilldelning
- på den utgivna 1.0-sidan <span lang="en">**Profile**</span> (profil), spara lokalt och aktivera bara exakt den granskade revisionen
- i den kompatibla utvecklingsmiljön för Panel Assistant 1.1, öppna **Alla paneler** → **Profiler**, välj målpanelen under **Kontrollera på** och välj sedan **Kontrollera**. **Spara profil** sparar innehåll i biblioteket. Om du sparar en uppdatering av en delad profil kan tilldelade paneler uppdateras automatiskt, även paneler som är offline när de ansluter igen. Använd en fristående profil och tilldela den uttryckligen till en enda panel för det första testet med någon på plats
- behåll en fungerande revision att gå tillbaka till och kontrollera att en tilldelning eller ett standardval i den hanterade miljön tillåter den återställning du behöver.

En separat signatur från upphovspersonen kan bidra till att styrka ursprunget. ha-paneld använder den aldrig som behörighet och den kringgår varken validering, kontroll av faktisk åtkomst eller bekräftelse vid aktivering. En osignerad profil behöver inte vara skadlig, och en signerad profil behöver inte passa exakt din hårdvara.

<a id="privacy-and-redaction"></a>

## Integritet och borttagning av känsliga uppgifter

Ta bort följande innan du bifogar en profil eller diagnostikrapport offentligt:

- panelnamn, panel-ID:n och rumsnamn
- IP- och MAC-adresser samt globalt routbara IPv6-adresser
- trådlösa nätverks SSID:n och inloggningsuppgifter
- värdnamn, användarnamn och lösenord för MQTT
- Home Assistant-adresser, token, entitetstillstånd och innehåll i kontrollpaneler
- privata paket- eller programdata
- serienummer och tillverkar-ID:n som är unika för en viss enhet, om de inte är absolut nödvändiga och lämnas ut medvetet.

Byggmodell, byggenhet, Android-version, ABI, tillverkarens produktversion och avgränsade hårdvarusökvägar är oftast användbara belägg för matchningen. Granska även en automatiskt rensad rapport innan du publicerar den.

<a id="requirements-for-a-bundled-contribution"></a>

## Krav för en medföljande profil

Ett förslag om att ta med en profil bör innehålla allt underlag som krävs för en profil från användare och dessutom:

- en uppsättning matchningsfall där exakta regler går före breda, med positiva exempel och exempel som nästan matchar
- testtäckning för schemat och funktionskrav som ska gälla över flera profiler
- belägg för varje privilegierad väg, valt uppdateringspaket som kärnan hanterar och hårdvarufakta som inte kan kontrolleras vid körning
- validering för varje uppgiven familj av fast programvara, eller uttryckligt angivna varianter och begränsningar där täckningen är ofullständig
- testning av funktioner som användaren märker, med någon på plats, inklusive återgång till tidigare revision och att panelen aldrig blir mörk utan möjlighet att väcka den
- en offentlig hårdvarusida om SoC och ABI, skärm, sensorer, LED-lampor, reläer, knappar, radio, behörighet och distributionsmetod
- uppdateringar av listan över stödd hårdvara och båda listorna i ärendemallarna för panelhårdvara
- offentlig information om var fast programvara kan hämtas och arkiveras när licensen tillåter vidare spridning, utan att lägga binärfilerna i kodarkivet
- versionsinformation som beskriver hur installation och konfiguration påverkas och om befintliga installationer kräver en åtgärd.

Projektet kan välja att behålla en användbar profil som användarprofil eller på experimentell nivå tills det finns fysiska belägg. Det försiktiga beteendet i Generic är bättre än att ta med antaganden som ser säkra ut.

<a id="maintaining-a-shared-profile"></a>

## Underhålla en delad profil

Låt utgivna versioner förbli oförändrade. Publicera en ny version av profilinnehållet vid ändringar och bevara gamla filer och hashvärden så att användare kan återskapa en fungerande installation. Lyft fram ändringar i matchning, drivrutiner, behörighet och standardval. Korrigeringar som bara berör metadata ska gå att skilja från ändrat beteende.

Testa mot den äldsta angivna kompatibla versionen av ha-paneld och validera på nytt efter ändringar av kärnans schema eller drivrutiner. Om underhållet upphör ska det stå i källans metadata. Begränsa vilka versioner av fast programvara som anges som testade så att det inte ser ut som om kompatibiliteten fortfarande underhålls.
