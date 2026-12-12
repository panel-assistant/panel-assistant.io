---
title: Enhetsprofilernas arkitektur
description: Så väljer panelappen en oföränderlig profil per tjänstestart, matchar paneler och håller hårdvarukunskap åtskild från kompilerade drivrutiner.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Varje panel som stöds har en huvudprofil som anger allt ha-paneld gör särskilt för den hårdvaran. De gemensamma funktionsmodulerna använder den valda profilen i stället för att hårdkoda sökvägar och särdrag. Det finns därmed ett enda svar på frågan ”Vad gör ha-paneld för den här panelen?”.

Profiler är versionshanterade YAML-dokument som läses in vid körning. ha-paneld levereras med oföränderliga profiler för den hårdvara som projektet underhåller. Administratörer kan granska, kopiera, importera och aktivera lokala revisioner utan att bygga om Android-appen. Båda källorna använder samma parser, validerare, matchning och katalog med kompilerade drivrutiner. YAML samlar panelens hårdvarukunskap på ett ställe och skiljer den från appens utgivningstakt. De kompilerade drivrutinerna står för själva implementationen av respektive funktion.

Se [Panelprofiler vid körning](/sv/reference/profiles/) för hur du skriver profiler och [Profilformat och kompatibilitet](/sv/reference/profiles/format/) för dokumentmodellen.

<a id="profile-versus-driver"></a>

## Profil och drivrutin

En profil beskriver hårdvaran och väljer mekanismer. En drivrutin implementerar en mekanism.

- **Profil**: panelens identitet, regler för fingeravtryck, namngivna strategier för fast programvara och modell, kandidater till funktioner, typade parametrar för drivrutiner, metadata för skärm, sensorer och SoC, passiva referenslänkar samt råd om uppdatering och åtkomst.
- **Drivrutin**: kompilerad kod som undersöker eller använder ett Android-API, en enhetsnod, en sysfs-klass, ett kommando till hjälptjänsten eller en annan avgränsad mekanism.

Uppdelningen sätter en gräns för säkerhet och underhåll. En importerad profil kan bara välja drivrutiner som den körande kärnan känner till och kan inte innehålla körbar kod, skalkommandon, kommandon till hjälptjänsten, nativa bibliotek, ioctl-data eller ett nytt protokoll. Produkt- och referenslänkar över HTTPS visas enbart. De hämtas aldrig och tolkas aldrig som installationsdata. En helt ny mekanism kräver fortfarande vanlig implementation och utgivning av ha-paneld. När mekanismen väl finns i katalogen kan den väljas i YAML för kommande paneler.

<a id="one-resolved-profile-per-service-lifetime"></a>

## En vald profil under hela tjänstens körtid

Förgrundstjänsten väljer profil en gång vid start och ger sedan samma oföränderliga resultat till sensorerna, hårdvarustyrningen, HTTP-gränssnittet och entiteterna i Panel Assistant. En profil aktiveras därför genom omstart. Om enstaka fält byttes under körning skulle kvarvarande styrenheter, evdev-lyssnare och entiteter i Home Assistant kunna använda olika uppgifter om panelen.

När en profil aktiveras lokalt via den fristående sidan <span lang="en">**Profile**</span> (profil) i den utgivna versionen 1.0 sker följande:

1. Tolka och validera obetrodd YAML utan att ändra tillståndet.
2. Visa kandidatens exakta hash, resultat för kompatibilitet och matchning, risker och skillnader mot den aktiva revisionen.
3. Spara en oföränderlig, inaktiv revision. Att spara eller importera ändrar aldrig profilvalet i sig.
4. Vid uttrycklig aktivering lagras exakt önskad revision och generation. Först skickas HTTP-svaret och sedan startas tjänsten om.
5. Läs in revisionen och skapa alla styrenheter utifrån den.
6. Markera aktiveringen som lyckad först när starten nått den föreskrivna kontrollpunkten.
7. Om profilen inte kan läsas in, starten misslyckas eller tjänsten inte kommer igång väljs den senast fungerande revisionen och en försiktig omstart görs.

I steg 4 skickas HTTP-svaret _före_ omstarten så att anroparen får veta utfallet innan anslutningen bryts.

Panelappen håller lokal hantering tillgänglig även vid profilfel. Om ingen installerad, panelspecifik profil kan köras väljer ha-paneld normalt den medföljande reservprofilen `generic.yaml`. Om även den saknas eller är skadad används ett reservkontrakt utan hårdvarufunktioner som håller lokal hantering tillgänglig.

I den kompatibla utvecklingsmiljön för Panel Assistant 1.1 finns det hanterade profilbiblioteket i Home Assistant. **Kontrollera** förhandsvisar osparad YAML på en vald panel. **Spara profil** sparar en biblioteksrevision och kan flytta fram revisionen som tilldelade paneler följer. Ett åsidosättande för en panel har företräde framför ett gemensamt standardval för typen. Leveransen går fortfarande genom panelens validering och aktivering via omstart. **Återställning** är skild från biblioteket, och en central tilldelning eller standardpolicy kan åsidosätta eller hindra en återställningsåtgärd.

<a id="sources-and-immutability"></a>

## Källor och oföränderliga revisioner

Medföljande revisioner ingår i APK-filen och kan varken redigeras eller tas bort. En redigering skapar en komplett lokal kopia som aldrig behöver förlita sig på ett dolt, föränderligt tillstånd i den medföljande versionen. De medföljande filerna finns i ha-paneld under [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

På panelen lagras importerade revisioner med ett stabilt profil-ID och ett SHA-256-värde med gemener för de exakta YAML-byten. Förhandsvisningens token binder den lokala importen till de byte som granskades. Den lokala katalogens generationer hindrar en inaktuell åtgärd från att välja en annan revision om en annan administratör har ändrat katalogen.

Panelen använder antingen en uttryckligen låst revision eller en automatisk matchning. Att spara en inaktiv revision på panelen ändrar inte valet.

<a id="matching"></a>

## Matchning

Automatisk matchning utgår enbart från oföränderliga bygguppgifter: Androids byggmodell, byggenhet, tillverkarens egenskap för produktversion och Androids visnings-ID för bygget (`ro.build.display.id`, som matchas som `build_display` i profilens YAML). Den undersöker inte sysfs och kör inga privilegierade kommandon.

Exakta medföljande produktidentiteter bedöms före medföljande reservval för referensplattformar som `px30`, `rk3326`, `rk3566` och `rk3576`, eftersom olika tillverkare kan använda samma SoC. Matchningen jämför först den högsta prioriteten för en matchande grupp och sedan profilprioriteten. Vid exakt lika prioritet används den medföljande profilen Generic, eller reservkontraktet utan hårdvarufunktioner om profilfilen saknas. De två nivåerna gör att en profil kan ange både en exakt identitet och ett bredare kompatibilitetsval med lägre prioritet utan att det bredare valet tränger undan en annan produkts exakta regel. Matchningsregler i lokala profiler och profiler från användare är bara underlag för förhandsvisningen och deltar aldrig i det automatiska valet. En lokal revision kan bara åsidosätta den medföljande matchningen genom uttrycklig aktivering. När revisionen låsts håller panelen fast vid exakt den revisionen även efter en senare import.

Matchningen sker i denna ordning:

1. Använd en uttryckligen låst revision om det finns en sådan.
2. Läs annars de oföränderliga bygguppgifterna och samla de medföljande profiler som matchar exakt produktidentitet eller en referensplattform.
3. Rangordna kandidaterna först efter högsta matchande grupps prioritet och sedan efter profilprioritet.
4. Använd den medföljande `generic.yaml` om inget matchar eller om de högst rankade kandidaterna har exakt samma prioritet.
5. Använd reservkontraktet utan hårdvarufunktioner om den medföljande profilen Generic saknas eller är ogiltig.

Vid varje osäkert utfall faller valet tillbaka till Generic och därefter till reservkontraktet. Systemet chansar aldrig på hårdvaran.

Namngivna strategier i kärnan kan härleda ett fåtal avgränsade värden från samma uppgifter, till exempel en produktvariant som ändrar den lokala modellbeteckningen eller den rekommenderade densiteten. Schemat stöder inga allmänna skript, godtyckliga uttryck eller villkorliga ändringsblock. Profiler kan innehålla uppmätt kalibrering för närhet, med observationer av fritt läge och närläge samt ett validerat mönster för vinkning. Systemet kontrollerar ändå den faktiska källan innan den används.

<a id="the-rule-that-keeps-profiles-from-being-brittle"></a>

## Så håller profilerna när hårdvaran varierar

En profil anger **kandidater och särdrag**. Drivrutinen undersöker ändå förhållandena vid körning när plattformen erbjuder en tillförlitlig kontroll. Profilen anger var eller hur den ska leta, och kontrollen avgör om gränssnittet faktiskt finns och går att nå.

Vissa uppgifter går inte att upptäcka på ett allmänt sätt och anges därför uttryckligen i profilen: SoC-modell och typ av CPU-kärna, en separat nod för knappbelysning, en knappmappning för evdev, sensorbeteende som beror på fast programvara, skärmens fysiska PPI eller ID:t för ett beprövat uppdateringspaket som kärnan hanterar. Paketets URL, version och hash för signeraren är kompilerade i kärnan och tillhandahålls aldrig via YAML. Den som delar en profil ansvarar för belägg och kompatibilitet för dessa uppgifter.

Det innebär följande:

- **Generic är försiktig.** Vanliga Android-sensorer, tillgängliga reglerlägen för processorn och andra säkra vägar kan observeras. Reläer, evdev-knappar, tillverkarspecifik radioutrustning, klimatkretsar, uppdateringspaket och privilegierade vägar förblir otillgängliga tills de har angetts i en granskad profil.
- **Deklarationer ger ingen behörighet.** En root-drivrutin är otillgänglig om kontrollerna av `su` eller hjälptjänsten misslyckas vid körning.
- **Funktioner begränsas när de inte går att använda.** Gränssnittet och diagnostiken skiljer mellan det som är deklarerat, det som faktiskt är tillgängligt och det som saknar nödvändig behörighet.
- **En profil kan aldrig utöka hjälptjänstens protokoll.** Kommandon för root eller hjälptjänsten förblir kompilerade, autentiserade, tillåtelselista-styrda och avgränsade oberoende av YAML.

<a id="generic-passive-draft"></a>

## Passivt utkast från Generic

En okänd panel kan exportera ett utkast som enbart bygger på passiva belägg. När utkastet skapas läses det oföränderliga fingeravtrycket och ett begränsat antal Android-observationer. Det får inte skriva till hårdvaran, ändra inställningar, köra `su`, anropa hjälptjänsten eller göra utforskande aktiva kontroller.

Utkastet innehåller avsiktligt okända värden och TODO-markeringar. Det ger den som skriver en profil en säker, reproducerbar utgångspunkt. Filnamn och påståenden från säljare räcker inte som belägg för en funktion. Se [Utgå från Generic](/sv/reference/profiles/#starting-from-generic).

<a id="schema-and-compatibility"></a>

## Schema och kompatibilitet

Profilens schemabeskrivning och katalogen över drivrutiner är typade kontrakt som systemet äger och använder för validering. Den fristående sidan <span lang="en">**Profile**</span> (profil) i 1.0 visar den här informationen. I redigeraren för utvecklingsversion 1.1 tillhandahåller den valda panelen sitt schema och validerar YAML. Vanliga okända fält underkänns vid validering, nödvändiga ID:n för drivrutiner och recept måste finnas i den körande kärnan och schema 2 är det enda dokumentformat som godtas. Sparade lokala revisioner enligt schema 1 går fortfarande att identifiera, exportera och ta bort. De kan varken aktiveras eller användas som mål för återställning.

Profilens egen innehållsversion är oberoende av dokumentets schema. Installerade profiler valideras på nytt när appen uppdateras. En inkompatibel lokal revision kan inte ta över från en fungerande aktiv profil.

<a id="risks-highlighted-before-import"></a>

## Risker som visas före import

Valideringen lyfter fram beteenden med särskilt stora följder separat från vanliga metadata. Förhandsvisningen visar root-styrda vägar, skrivningar till relä eller GPIO, läsning och exklusiv åtkomst via evdev, rekommendationer om att inaktivera paket, metadata för äldre WebView-paket och när en lokal profil åsidosätter en medföljande matchning. De här uppgifterna är till för granskning och ger inga behörigheter. Aktivering kräver fortfarande en exakt bekräftad revision, och varje drivrutin genomför fortfarande sin egen kontroll av parametrar och faktisk åtkomst.

:::note
Se [Säkerhet](/sv/reference/security/) för säkerhetsgränserna vid profilimport, för root-hjälptjänsten, `su` och HTTP-gränssnittet på det lokala nätverket.
:::
