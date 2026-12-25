---
title: Enhetsprofilernas arkitektur
description: Hur panelappen väljer en profil, vad en profil kan och inte kan göra och vad som händer om den inte fungerar.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Följ anvisningarna i [Panelprofiler vid körning](/sv/reference/profiles/) för att skriva, testa eller ändra en profil.

En profil är en YAML-fil med uppgifter om en viss typ av panel. En panel kör en profil i taget. Appen väljer profil i följande ordning:

1. Den exakta profilrevision som valts för panelen. Det är en låst profil.
2. Den medföljande profil som bäst matchar panelen.
3. Den medföljande `generic.yaml` om inget matchar eller om de bästa matchningarna är exakt likvärdiga.
4. Ett nödläge utan hårdvarufunktioner om `generic.yaml` saknas eller är ogiltig. Du kan fortfarande hantera panelen lokalt.

Om panelen kör fel profil eller om en ny profil fungerar dåligt kan du välja en annan:

- **Panel Assistant 1.1 med panelappen 1.1:** Öppna **Alla paneler** → **Profiler** i Home Assistant. Leta upp panelen under **Dina paneler** och välj sedan **Automatiskt** eller [en annan profil](/sv/reference/profiles/#panel-assistant-11).
- **Panelappen 1.0:** Öppna panelens [sida **Profil**](/sv/reference/profiles/#panel-app-10), välj en annan profil och tryck på **Aktivera**. **Återgå** återställer den föregående fungerande profilen.

<a id="before-you-save-or-activate"></a>

## Innan du sparar eller aktiverar

I Panel Assistant 1.1 visar **Kontrollera** valideringsproblem och skillnader mot den valda panelens aktiva profil. Funktionen varnar inte för de riskfyllda inställningarna nedan. Leta efter dem i YAML-filen innan du sparar, eftersom paneler som följer profilen kan uppdateras när du sparar:

- root-styrda sökvägar;
- skrivningar till reläer eller GPIO;
- läsning och exklusiv åtkomst via evdev;
- rekommenderade Android-intent för att inaktivera paket;
- metadata för äldre WebView-artefakter;
- en lokal profil som återanvänder en medföljande profils ID.

Förhandsvisningen på sidan **Profil** i 1.0 lyfter däremot fram dessa risker.

<a id="profile-versus-driver"></a>

## Profil och drivrutin

- **Profil**: innehåller panelens identitet, matchningsregler, namngivna strategier, möjliga funktioner, drivrutinsinställningar och [andra fält](/sv/reference/profiles/format/).
- **Drivrutin**: kod som är inbyggd i appen och kontrollerar eller styr en hårdvarumekanism.

En profil kan bara välja drivrutiner som redan finns i den app som körs. Den kan inte innehålla kod, skript, uttryck, villkorliga ändringsblock, skalkommandon, kommandon till hjälptjänsten, nativa bibliotek, ioctl-data eller ett nytt protokoll. En ny mekanism måste först läggas till i en ny version av appen.

På sidan **Profil** i 1.0 visar **Validera YAML** om en drivrutin saknas i appen. I redigeraren i 1.1 validerar den valda panelen YAML-filen.

Produkt- och referenslänkar använder HTTPS och visas enbart som information. Appen hämtar aldrig innehållet.

<a id="activation"></a>

## Aktivering

När du byter profil startas appens tjänst om. På sidan **Profil** i 1.0 går det till så här:

1. Appen validerar YAML-filen utan att ändra något på panelen som körs.
2. Den visar kandidatens hashvärde, kompatibilitet, matchningsresultat, risker och skillnader mot den aktiva revisionen.
3. När du sparar eller importerar lagras en inaktiv revision som inte går att redigera.
4. När du aktiverar den exakta revisionen sparar appen ditt val och startar om tjänsten.
5. Appen markerar aktiveringen som lyckad först när starten nått den föreskrivna kontrollpunkten.
6. Om profilen inte kan läsas in eller starten misslyckas väljer appen den senast fungerande revisionen och startar om.

### Panel Assistant 1.1

Med panelappen 1.1 finns profilbiblioteket i Home Assistant:

- **Spara profil** sparar en revision i biblioteket och kan uppdatera de paneler som tilldelats profilen.
- En profil som valts för en enskild panel har företräde framför standardprofilen för paneltypen.
- Panelen validerar fortfarande profilen och startar om för att aktivera den.
- **Återställning** är skild från biblioteket. En central tilldelning eller ett centralt standardval kan åsidosätta eller hindra en återställningsåtgärd.

<a id="sources"></a>

## Källor

[Medföljande profiler](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) ingår i APK-filen och kan varken redigeras eller tas bort. Om du redigerar en sådan profil skapas en lokal kopia.

Panelen lagrar varje importerad revision med profilens ID och SHA-256-värdet för det exakta YAML-innehållet, angivet med gemener. Vid import på panelen sparas bara exakt det YAML-innehåll du förhandsgranskade.

<a id="matching"></a>

## Matchning

Vid matchningen läser appen av modell, enhet och visnings-ID för Android-bygget samt tillverkarens produktversion. `ro.build.display.id` heter `build_display` i YAML. Panelappen 1.1 använder fler uppgifter, bland annat kort, hårdvara och OEM-varumärke. Se [hela listan](/sv/reference/profiles/format/#match).

Flera kort rapporterar `px30_evb`, så 1.1 kontrollerar även installerade paket, vissa systemfiler samt skärmens storlek och pixeltäthet. Matchningen skriver inte till hårdvaran och kör inga privilegierade kommandon.

Exakta produktmatchningar har företräde framför medföljande reservval för plattformar som `px30`, `rk3326`, `rk3566` och `rk3576`. Appen jämför först den högsta prioriteten bland matchande grupper och sedan profilernas prioritet.

Du måste aktivera eller tilldela lokala profiler och profiler från användargemenskapen. Panelen avvisar en sådan profil om reglerna inte matchar panelen. I 1.1 kan den godta en medföljande profil för en annan modell, så kontrollera modellen först. En panel med låst profil behåller exakt den revisionen även om du importerar en nyare.

Namngivna strategier som är inbyggda i appen kan använda dessa uppgifter för att ange ett fåtal värden, till exempel modellbeteckning eller pixeltäthet.

<a id="live-checks"></a>

## Kontroller vid körning

När Android erbjuder en tillförlitlig kontroll bekräftar drivrutinen att hårdvaran finns och går att nå.

- **Generic är försiktig.** Profilen kan till exempel använda vanliga Android-sensorer och tillgängliga reglerlägen för processorn. Den utelämnar reläer, evdev-knappar, tillverkarspecifik radioutrustning, klimatkretsar och uppdateringsartefakter.
- **Generic kan använda root.** Om panelen har Androids vanliga `su` försöker Generic använda det för att till exempel ta skärmbilder och styra processorhastigheten.
- **En profil ger inte root-åtkomst.** En root-drivrutin är otillgänglig om kontrollerna av `su` eller hjälptjänsten misslyckas vid körning.
- **Funktioner som saknas rapporteras.** Gränssnittet och diagnostiken visar vad som fungerar och när åtkomst saknas.

Vissa uppgifter går inte att upptäcka och måste därför finnas i profilen:

- SoC-modell och typ av CPU-kärna;
- en separat nod för knappbelysning;
- knappmappning för evdev;
- sensorbeteende som beror på den fasta programvaran;
- skärmens fysiska pixeltäthet i PPI;
- ID:t för en uppdateringsartefakt som man vet fungerar. Artefaktens URL och version samt signerarens hashvärde är inbyggda i appen.

En profil kan också innehålla uppmätta kalibreringsvärden för närhetssensorn. Appen kontrollerar sensorn vid körning innan den använder värdena.

<a id="generic-passive-draft"></a>

## Passivt utkast från Generic

På sidan **Profil** i 1.0 på en panel som kör Generic skapar **Generera enhetsutkast** en profil att utgå från. Funktionen skriver inte till hårdvaran och gör inga aktiva undersökningar av den. Den ändrar inte heller inställningar, kör `su` eller anropar hjälptjänsten.

Okända värden markeras. Se [Utgå från Generic](/sv/reference/profiles/#starting-from-generic).

Redigeraren i Panel Assistant 1.1 har ingen sådan knapp. Utgå från [det minimala exemplet från användargemenskapen](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

<a id="schema-and-compatibility"></a>

## Schema och kompatibilitet

- Schema 2 är det enda format som godtas. Sparade revisioner enligt schema 1 går att identifiera, exportera och ta bort. De kan varken aktiveras eller användas för att återgå till en tidigare revision.
- Okända fält gör att valideringen misslyckas. Nödvändiga ID:n för drivrutiner och recept måste finnas i den app som körs.
- Appen validerar installerade profiler på nytt efter en uppdatering. En inkompatibel lokal revision kan inte ersätta en fungerande aktiv profil.

Se [Säkerhet](/sv/reference/security/) för information om root, hjälptjänsten och nätverksåtkomst.
