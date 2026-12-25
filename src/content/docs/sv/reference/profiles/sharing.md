---
title: Dela och bidra med profiler
description: Så delar du en panelprofil, granskar den innan du använder den och föreslår att den ska ingå i panelappen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="share-your-profile"></a>

## Dela din profil

1. Hämta hela YAML-texten för den version du delar:
   - I 1.0 använder du **Exportera** på sidan **Profil**.
   - I Panel Assistant 1.1 öppnar du profilen under **Alla paneler** → **Profiler** och kopierar all text.
2. [Fyll i metadata](#metadata-to-fill-in).
3. Skriv en kort README-fil eller ett inlägg som anger vilken hårdvara och fast programvara du har testat.
4. Bifoga [testresultaten från varje etapp](/sv/reference/profiles/testing/) och passiv diagnostik där privata uppgifter har tagits bort. Se [vad du ska dokumentera](/sv/reference/profiles/testing/#what-to-record).
5. [Ta bort privata uppgifter](#privacy-and-redaction) från varje fil innan du publicerar den.

Bädda inte in APK-filer, nativa bibliotek, skalskript, binärfiler för fast programvara, inloggningsuppgifter eller privata diagnostikarkiv i en profil. Bidra med en ny drivrutin separat till panelappen ha-paneld. Profilen kan kräva drivrutinen när den ingår i en utgiven version.

<a id="privacy-and-redaction"></a>

## Integritet och borttagning av känsliga uppgifter

Ta bort följande:

- panelnamn, panel-ID:n och rumsnamn
- IP-adresser, inklusive offentliga IPv6-adresser, och MAC-adresser
- SSID:n eller inloggningsuppgifter för Wi-Fi
- värdnamn, användarnamn och lösenord för MQTT
- URL:er till Home Assistant, token, entitetstillstånd och innehåll i kontrollpaneler
- privata paket- eller programdata
- serienummer eller tillverkar-ID:n som är unika för en viss enhet, om de inte är absolut nödvändiga och lämnas ut medvetet.

Behåll modell- och enhetsuppgifterna från Android-bygget, Android-versionen, ABI, tillverkarens produktversion och sökvägarna till hårdvaran. De underlättar oftast matchningen. Granska även en rensad rapport innan du publicerar den.

<a id="check-a-profile-before-you-use-it"></a>

## Granska en profil innan du använder den

Att någon har publicerat en profil innebär inte att projektet ger stöd för den eller rekommenderar den. En signatur visar inte att profilen passar din panel. En mognadsgrad som `verified` beskriver testunderlaget och säger inget om huruvida signaturen är betrodd.

1. Kontrollera att [matchningsreglerna](/sv/reference/profiles/format/#match) identifierar din produkt och inte bara dess krets (SoC).
2. Granska [drivrutiner](/sv/reference/profiles/format/#capabilities-and-compiled-drivers), behörighetskrav, filsystems- och enhetssökvägar, paketrekommendationer och ID:n för uppdateringsartefakter som kärnan ansvarar för.
3. Verifiera upphovsperson, källa, licens och det hashvärde som utgivaren anger för filen.
4. Behåll en revision som du vet fungerar och kontrollera att en hanterad tilldelning eller ett standardval tillåter att du går tillbaka till den.
5. Förhandsvisa och validera profilen på målpanelen och jämför den med den aktiva revisionen.
6. Spara och använd profilen enligt anvisningarna nedan. Se till att någon är vid panelen under det första testet.

[Anvisningarna för profiler från användare](/sv/reference/profiles/community/#trying-a-community-profile-safely) visar hur du läser in filen och går tillbaka till föregående revision.

**I 1.0:** Spara lokalt på sidan **Profil** och aktivera bara exakt den revision du har granskat.

**I Panel Assistant 1.1 med panelappen 1.1:**

1. Öppna **Alla paneler** → **Profiler**, välj målpanelen under **Kontrollera på** och välj sedan **Kontrollera**.
2. Använd **Ny profil** eller **Redigera en kopia** för det första testet. Om du sparar en uppdatering av en delad profil kan tilldelade paneler uppdateras automatiskt. Det gäller även frånkopplade paneler när de ansluter igen.
3. Välj **Spara profil** och tilldela sedan profilen till enbart den panelen.

<a id="metadata-to-fill-in"></a>

## Metadata att fylla i

- stabilt profil-ID och version för profilinnehållet
- panelfamilj och modell i klartext
- upphovsperson eller ansvarig organisation
- `metadata.source`: profilens hemsida
- `metadata.links`: valfria länkar till produkt-, tillverkar-, användargrupps- eller referenssidor
- en licens som tillåter vidare spridning
- mognadsgrad enligt tabellen nedan
- exakt vilka modeller, Android-byggen och versioner av fast programvara som testats samt viktiga varianter som inte testats
- begränsningar, nedsatt funktionalitet och information om återställning
- källor för hårdvarufakta som inte är självklara eller inte kan kontrolleras vid körning.

Länkar måste använda HTTPS. I [formatreferensen](/sv/reference/profiles/format/#metadata-and-requires) finns en lista över de exakta fälten.

| Mognadsgrad    | Använd den när                                                                                                                                             |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `draft`        | Filen bygger främst på [Generic](/sv/reference/profiles/#starting-from-generic), uppgifter från fast programvara eller återförsäljares uppgifter.          |
| `experimental` | Profilen har körts på hårdvara, men viktiga reglage eller varianter av fast programvara har ännu inte verifierats.                                         |
| `verified`     | Det uppgivna beteendet har testats på den angivna hårdvaran och det finns belägg för både återgång till en tidigare revision och återställning av driften. |

Ange alltid ett antagande som en begränsning, aldrig som en funktion.

<a id="propose-a-profile-for-the-panel-app"></a>

## Föreslå en profil för panelappen

En medföljande profil levereras med ha-paneld och kan inte redigeras i den installerade appen. Popularitet eller en giltig fil räcker inte. Ta med allt du skulle [dela](#share-your-profile) och dessutom följande:

- en uppsättning testfall där exakta matchningsregler går före breda, med exempel som matchar och exempel som nästan matchar
- testtäckning för schemat och för de villkor som måste gälla för funktioner i alla profiler
- belägg för varje sökväg som kräver särskilda behörigheter, varje vald uppdateringsartefakt som kärnan ansvarar för och varje uppgift om hårdvaran som appen inte kan ta reda på själv
- belägg för att profilen begränsar funktionaliteten på ett säkert sätt vid problem
- validering för varje angiven familj av fast programvara, eller uttryckligt angivna varianter eller begränsningar där täckningen är ofullständig
- tester med någon på plats för att kontrollera användarsynliga hårdvarufunktioner, återgång till en tidigare revision och att skärmen aldrig blir helt tom
- en offentlig hårdvarusida om SoC/ABI, skärm, sensorer, LED-lampor, reläer, knappar, radioenheter, behörighet och distributionsmetod
- uppdateringar av listan över stödd hårdvara och båda listorna i ärendemallarna för panelhårdvara
- offentlig information om var fast programvara kan hämtas eller finns arkiverad om den får spridas vidare enligt lag, men inga binärfiler för fast programvara
- versionsinformation som beskriver hur installation och konfiguration påverkas och vilka åtgärder som eventuellt krävs för befintliga installationer.

En profil kan ligga kvar på mognadsgraden `draft` eller `experimental` tills det finns belägg från fysisk hårdvara.

<a id="maintain-a-shared-profile"></a>

## Underhåll en delad profil

- Publicera varje ändring som en [ny version av profilinnehållet](/sv/reference/profiles/format/#identity-and-versions). Ändra aldrig en utgiven version.
- Behåll gamla filer och hashvärden.
- Lyft fram ändringar i matchning, drivrutiner, behörighet och standardval. Håll korrigeringar som bara berör metadata åtskilda från ändringar i beteendet.
- Testa med den äldsta versionen av ha-paneld som du anger stöd för och testa igen efter ändringar i kärnans schema eller drivrutiner.
- Om du slutar underhålla profilen anger du det i källans metadata och begränsar intervallet av versioner av fast programvara som anges som testade.
