---
title: Testa och felsöka profiler
description: Så testar du en panelprofil på riktig hårdvara, dokumenterar resultaten och återställer panelen om profilen orsakar problem.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Testa profilen i etapper på en panel som du kan se och röra vid. Valideringen kontrollerar bara att filen är säker att läsa, inte att den beskriver panelen korrekt.

<a id="before-activation"></a>

## Före aktivering

Starta inte om en panel på distans, avinstallera inget från den och flasha den inte när du testar profiler. Efter en omstart kan det hända att en PIN-låst panel inte startar ha-paneld förrän någon låser upp den.

1. Öppna profilinställningarna för din version:
   - **Panelappen 1.0:** sidan **Profil** på panelen.
   - **Panel Assistant 1.1 med panelappen 1.1:** **Alla paneler** → **Profiler**. Välj panelen under **Panelverktyg** och öppna sedan **Återställning**.
2. Kontrollera att den aktuella profilen fungerar och vilken profil du kan återgå till.
3. Spara exakta YAML-kopior av både den aktiva revisionen och den nya.
4. Kontrollera att du kan öppna [panelens lokala sida](/sv/home-assistant/connect-a-panel/#open-the-status-page) och att en vanlig kontrollpanel är konfigurerad.

<a id="staged-test-sequence"></a>

## Testa i etapper

<a id="stage-1-identity-and-matching-only"></a>

### Etapp 1: enbart identitet och matchning

1. Börja med metadata, krav och exakta [matchningsregler](/sv/reference/profiles/format/#match-rules). Utelämna hårdvara som inte krävs.
2. Kontrollera YAML-filen utan att aktivera den.
   - **1.0:** importera och validera den.
   - **1.1:** välj panelen under **Kontrollera på** och välj **Kontrollera**.
3. Kontrollera att din panel matchar och att liknande paneler inte gör det. Var särskilt noga med paneler som delar referensmodell från Rockchip. Ge breda grupper av reservregler lägre grenprioritet och testa att en annan produkts exakta regel får företräde.
4. Spara profilen och börja sedan använda den.
   - **1.0:** spara en inaktiv lokal revision och aktivera den sedan.
   - **1.1:** spara en fristående profil och tilldela den sedan till testpanelen. Om du sparar ändringar i en delad profil kan alla paneler som följer den uppdateras.
5. Kontrollera att rätt revision körs och att grundfunktionerna fortfarande fungerar.
6. Testa att du kan återgå till den tidigare profilen.
   - **1.0:** använd **Återställ**.
   - **1.1:** leta upp panelen under **Dina paneler** och välj dess tidigare profil eller **Automatiskt**.

I 1.1 är **Återgå till den senast fungerande profilen** inte tillgängligt så länge panelen eller paneltypen har en tilldelad profil. Använd steg 6 i stället.

<a id="stage-2-standard-android-capabilities"></a>

### Etapp 2: vanliga funktioner i Android

Lägg till uppgifter om skärm och sensorer samt vanliga Android-funktioner. Kontrollera ljusstyrka, ljud, navigering, kontrollpanelen, ljus- och närhetssensorer samt funktionsrapporten.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Etapp 3: passiva kandidater och belägg från enbart läsning

Lägg till möjliga sökvägar eller varianter av fast programvara som stöds av passiv diagnostik. Jämför de deklarerade resultaten med de faktiska. Ett namn i den fasta programvaran räcker inte som bevis. Panelen måste exponera gränssnittet och tillåta att det används.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Etapp 4: ett användarsynligt hårdvarureglage i taget

Testa en LED-lampa, en knapp, ett relä eller ett skärmreglage per revision. Se till att du kan återställa panelen utan att använda det nya reglaget.

- **Släckt skärm:** testa först att du kan väcka panelen med beröring eller en fysisk knapp. Det räcker inte att kunna väcka den från Home Assistant eller via närhetssensorn.
- **Knappar och andra inmatningsenheter:** kontrollera händelsenod, typ, kod och vad som händer när du trycker ned och släpper knappen. Kontrollera om exklusiv åtkomst till inmatningsenheten hindrar någon viktig Android-åtgärd. Ta aldrig exklusiv åtkomst till en inmatningsenhet för strömstyrning eller navigering enbart utifrån dess händelsenummer.
- **Reläer och utrustning som drivs med nätspänning:** stanna vid panelen och använd en elsäker testlast. Kontrollera både från- och tillslag. Utgå aldrig från att det finns ett relä enbart för att det finns noder i sysfs.

<a id="stage-5-authority-dependent-behaviour"></a>

### Etapp 5: beteende som kräver behörighet

Testa åtkomst via root eller en hjälptjänst först när allt ovan fungerar. Kontrollera att åtkomstvägen är tillgänglig. Testa sedan vad som händer om hjälptjänsten saknas, `su` nekas, en nod inte går att nå eller återlästa data har fel format. Varje fel ska hanteras säkert.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Etapp 6: omstart, uppgradering och återställning

1. Starta om ha-paneld genom att byta till den tidigare profilen och sedan tillbaka. Starta bara om panelen om du står bredvid den och det i övrigt är säkert.
2. Kontrollera att den valda revisionen kommer tillbaka, att förlorad behörighet rapporteras och att panelens lokala sida fortfarande fungerar efter en misslyckad drivrutinskontroll.
3. Kontrollera att ändrade funktioner lägger till nya entiteter i Home Assistant och tar bort gamla.

<a id="what-to-record"></a>

## Dokumentera testningen

Diagnostiken på `http://<panel-ip>:8888/diag` visar panelens identitet, versioner och funktioner.

- panelens tillverkare, modell och exakta sträng för produktversion i Android
- profil-ID, version, revision och innehållshash
- version av ha-paneld
- Android-version och ABI
- vilken behörighetsväg som faktiskt finns: standard-Android, hjälptjänsten, tillverkarens `su` eller det deklarerade alternativet
- diagnostikuppgifter som stöder valet av drivrutin
- observerat fysiskt resultat och utfall av återställningen
- testade versioner av fast programvara och viktiga versioner som inte testats
- varje funktion som saknas, nekas eller är begränsad.

Publicera inte paneladresser, panel-ID:n, Wi-Fi-uppgifter eller inloggningsuppgifter för MQTT. Utelämna Home Assistant-adresser, token, innehåll i kontrollpaneler och privata appdata.

<a id="troubleshooting"></a>

## Felsökning

<a id="the-panel-is-dark-or-unresponsive"></a>

### Panelen är mörk eller svarar inte

Avbryt testningen. Använd en annan enhet för att återgå till den senast fungerande profilen enligt steg 6 i [etapp 1](#stage-1-identity-and-matching-only). Om det inte går eller om skärmen förblir mörk följer du guiden [Rädda en panel som har hängt sig](/sv/hardware/guides/rescue-a-stuck-panel/) för att återställa ljusstyrkan eller bakgrundsbelysningen.

Behåll inte en profil som kan lämna skärmen mörk utan att du kan väcka den på själva panelen.

<a id="the-yaml-will-not-import"></a>

### YAML-filen går inte att importera

Gå till fältet, raden och kolumnen som anges i felmeddelandet med hjälp av fältsökvägen. Leta efter dubblerade nycklar, felaktiga indrag, okända fält, felaktiga värdetyper, drivrutiner eller alternativ som inte stöds eller ett nyare schema. Jämför fälten med [formatreferensen](/sv/reference/profiles/format/).

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Valideringen visar att profilen behöver en nyare kärna eller en drivrutin som saknas

Uppdatera ha-paneld till en kompatibel utgåva eller ta bort det som profilen inte behöver. Att installera en hjälptjänst eller ge root-behörighet kan inte lägga till en drivrutin som saknas.

<a id="the-profile-does-not-match"></a>

### Profilen matchar inte

Jämför [fingeravtrycket i utkastet](/sv/reference/profiles/#starting-from-generic) noggrant med regeln, inklusive tillverkarens skiljetecken och formatet för produktversionen. Rätta den snäva regeln i stället för att lägga till ett brett chipalias. Om två medföljande profiler matchar med samma prioritet använder panelen Generic. Rätta ordningen så att exakta regler kommer före reservregler.

Panelen väljer aldrig en lokal profil eller en profil från användargemenskapen utifrån matchningsprioritet. På en fristående panel aktiverar du profilen själv. En hanterad panel följer sin tilldelade profil eller den delade standardprofil som gäller för panelen.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Profilen valideras men en funktion går inte att använda

Kontrollera kortet **Funktioner** på [statussidan](/sv/home-assistant/connect-a-panel/#open-the-status-page). Noden kan saknas i den fasta programvaran, Androids säkerhetssystem (SELinux) kan neka appen åtkomst eller en väg för privilegierad åtkomst kan vara otillgänglig. Din modell kan sakna hårdvaran.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Aktiveringen får statusen väntande och sidan tappar anslutningen

Ett kort avbrott är normalt medan appen startar om. Anslut igen och kontrollera om den nya profilen är aktiv, väntar på aktivering eller har återställts automatiskt. I 1.1 kontrollerar du vilken version som rapporteras som aktiv. En sparad tilldelning bekräftar inte i sig att profilen aktiverats.

<a id="the-candidate-auto-rolled-back"></a>

### Kandidaten återställdes automatiskt

1. Behåll den senast fungerande revisionen aktiv. I 1.1 kontrollerar du om en tilldelning eller en delad standardprofil kan åsidosätta eller hindra återställningen.
2. Exportera eller behåll profilen som misslyckades och läs aktiveringsdiagnostiken. Försök inte aktivera samma fil gång på gång.
3. Begränsa ändringen till en enda funktion, kontrollera kraven och behörigheten och testa sedan ändringen som en ny revision.

<a id="a-save-preview-or-activation-is-stale"></a>

### Förhandsvisningen vid sparande eller aktiveringen är inaktuell

- **1.0, vid sparande:** validera den oförändrade YAML-filen igen och välj sedan **Spara revision** på nytt.
- **1.0, vid aktivering:** uppdatera katalogen, jämför igen och aktivera sedan exakt den revision du granskade.
- **1.1:** om någon annan har ändrat den delade profilen läser du in den på nytt och jämför igen. Välj i stället **Redigera en kopia** om du vill behålla ditt eget utkast.

<a id="the-local-profile-catalogue-is-full"></a>

### Den lokala profilkatalogen är full

I 1.0 exporterar du de revisioner du fortfarande behöver och tar sedan bort gamla inaktiva lokala revisioner på sidan **Profil**. Aktiva, väntande och senast fungerande revisioner kan inte tas bort.

Panelappen 1.1 tar bort äldre importerade revisioner av en profil när en nyare revision från Panel Assistant körs. Den behåller de revisioner som behövs för återställning. **Ta bort den här versionen…** tar bara bort kopian i Home Assistant.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant visar fortfarande en borttagen entitet

Vänta tills panelen har anslutit igen innan du tar bort entiteter manuellt.
