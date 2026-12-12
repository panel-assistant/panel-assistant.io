---
title: Testa och felsöka profiler
description: Prova en panelprofil stegvis på riktig hårdvara, dokumentera resultaten och återställ panelen om en kandidat orsakar problem.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

En giltig YAML-fil är ännu ingen verifierad hårdvaruprofil. Valideringen visar att dokumentet är säkert för ha-paneld att tolka rent strukturellt. Testning i etapper visar om uppgifterna och de valda drivrutinerna beskriver den fysiska panelen.

<a id="before-activation"></a>

## Före aktivering

Se till att någon på plats kan se och röra panelen när en kandidat påverkar skärmens ström, registrering av inmatning, LED-lampor, reläer, startappar, paket eller privilegierad hårdvara. Starta inte om en fjärrpanel, avinstallera inget från den och installera inte ny fast programvara på den som del av ett profiltest. Starta inte om en fjärrpanel som är PIN-låst. Androids filbaserade kryptering kan hindra ha-paneld från att starta före upplåsning.

Kontrollera att den aktiva revisionen fungerar och verifiera målet för återställning innan du förbereder en ändring. I den utgivna panelappen 1.0 använder du den fristående sidan <span lang="en">**Profile**</span> (profil). I den kompatibla utvecklingsmiljön för Panel Assistant 1.1 öppnar du **Alla paneler** → **Profiler**, väljer panelen under **Panelverktyg** och öppnar sedan **Återställning**. Exportera eller behåll exakt YAML för både den aktiva revisionen och den nya kandidaten. Se till att panelen förblir nåbar via det lokala gränssnittet för hantering och att en vanlig kontrollpanel är konfigurerad innan du testar skärmens beteende.

<a id="staged-test-sequence"></a>

## Testa i etapper

<a id="stage-1-identity-and-matching-only"></a>

### Etapp 1: enbart identitet och matchning

Börja med metadata, krav och exakta matchningsregler och lämna valfri hårdvara utanför. På sidan <span lang="en">**Profile**</span> i 1.0 importerar och validerar du utan att aktivera. I redigeraren för utvecklingsversion 1.1 väljer du målpanelen under **Kontrollera på** och väljer **Kontrollera** för att validera och jämföra osparad YAML på panelen. Kontrollera att rätt fingeravtryck matchar och att närliggande varianter inte gör det. Var särskilt noga med paneler som delar referensmodell från Rockchip. Om en profil också har en bred reservregel ger du den gruppen lägre grenprioritet och testar en kollision mellan profiler där en annan produkts exakta regel måste vinna.

Aktivera den här minimala revisionen först. I 1.0 sparar du en inaktiv lokal revision innan du aktiverar den. I det hanterade arbetsflödet för utvecklingsversion 1.1 sparar du en fristående profil innan du tilldelar den till testpanelen. När ändringar i en delad profil sparas kan panelerna som följer den uppdateras. Bekräfta att tjänsten kommer tillbaka, att rätt revision körs, att de säkra funktionerna från Generic fortfarande fungerar och att återställning går tillbaka till den tidigare revisionen. Kontrollera vilken central tilldelning eller vilket standardval som faktiskt gäller innan du förlitar dig på att en hanterad panel stannar på sin återställda revision.

<a id="stage-2-standard-android-capabilities"></a>

### Etapp 2: vanliga funktioner i Android

Lägg till beskrivande skärm- och sensoruppgifter samt vanliga Android-mekanismer. Verifiera ljusstyrka, ljud, navigering, visning av kontrollpanelen, ljus- och närhetssensorer som Android exponerar samt funktionsrapporten. En profil ska fortsätta fungera med begränsad funktion när Android inte exponerar en tillvalssensor.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Etapp 3: passiva kandidater och skrivskyddade belägg

Lägg till kandidatsökvägar eller varianter av fast programvara som stöds av passiv diagnostik. Kontrollera i diagnostiken att deklarerade och faktiskt tillgängliga funktioner skiljs åt på rätt sätt. En kompilerad drivrutin eller ett nodnamn i den fasta programvaran räcker inte. Målpanelen måste exponera gränssnittet och medge åtkomst till det vid körning.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Etapp 4: ett märkbart reglage i taget

Testa en LED-lampa, knapp, ett relä eller en skärmmekanism per revision. Se till att det fysiska resultatet går att observera och att det finns en återställningsväg oberoende av det nya reglaget. När en kandidat ska släcka skärmen måste du först bevisa att panelen går att väcka lokalt, till exempel med beröring eller en fysisk knapp, innan du förlitar dig på Home Assistant eller närhet. ha-paneld får aldrig lämna panelen med mörk skärm och utan respons.

För inmatningsenheter kontrollerar du händelsenod, typ, kod, beteende när knappen trycks ned och släpps, samt om exklusiv åtkomst hindrar någon viktig Android-åtgärd. Ta inte exklusiv åtkomst till en ström- eller navigeringsknapp bara för att dess händelsenummer verkar rimligt.

För reläer och nätansluten utrustning använder du en elsäker testlast under uppsikt. Verifiera både från- och tillslag. Dra aldrig slutsatsen att det finns ett fysiskt relä enbart från skennoder i sysfs.

<a id="stage-5-authority-dependent-behaviour"></a>

### Etapp 5: beteende som kräver behörighet

Testa en deklarerad väg för privilegierad åtkomst först när standardvägen fungerar. Verifiera den faktiska behörigheten separat från profilens deklaration.

En drivrutin med stöd av root eller hjälptjänsten måste förbli begränsad till sin kompilerade åtgärd och sina validerade parametrar. Testa som normala felfall att hjälptjänsten saknas, att `su` nekas, att noden inte kan nås och att återlästa data har fel format.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Etapp 6: omstart, uppgradering och återställning

Starta om ha-paneld med arbetsflödet för profilaktivering. Testa därefter en vanlig omstart av enheten endast på hårdvara med någon på plats och bara när omstart i övrigt är säker. Bekräfta att den valda revisionen kommer tillbaka, att förlorad behörighet rapporteras utan att systemet chansar och att gränssnittet för hantering fungerar även efter en misslyckad kontroll av en drivrutin.

Förhandsvisa en avsiktligt ogiltig eller inkompatibel kandidat och kontrollera att den inte kan aktiveras via det normala arbetsflödet. I 1.0 måste den lokala valideringen i förhandsvisningen lyckas före <span lang="en">**Save revision**</span> (spara revision). I redigeraren för utvecklingsversion 1.1 använder du **Kontrollera** på målpanelen före sparande eller tilldelning. Prova i en särskild testmiljö för utveckling att en redan installerad revision blir inkompatibel efter en uppgradering av kärnan. Bekräfta automatisk återgång till den senast fungerande revisionen. Kontrollera att en ändring av funktionerna både tar bort föråldrade entiteter från automatisk upptäckt i Home Assistant och lägger till nya.

<a id="what-to-record"></a>

## Dokumentera testningen

Användbara belägg för varje testad funktion omfattar:

- panelens tillverkare, modell och exakta sträng för produktversion i Android
- profil-ID, version, revision och innehållshash
- version av ha-paneld
- Android-version och ABI
- vilken behörighetsväg som faktiskt finns: standard-Android, hjälptjänsten, tillverkarens `su` eller det uttryckligen deklarerade alternativet
- passiva diagnostikuppgifter som stöder valet av drivrutin
- observerat fysiskt resultat och utfall av återställningen
- testade versioner av fast programvara och viktiga versioner som inte testats
- varje funktion som saknas, nekas eller är begränsad.

Publicera inte paneladresser, panel-ID:n, Wi-Fi-uppgifter, MQTT-inloggning, Home Assistant-adresser eller token, innehåll i kontrollpaneler eller privata uppgifter om paket och appar.

<a id="troubleshooting"></a>

## Felsökning

<a id="the-yaml-will-not-import"></a>

### YAML-filen går inte att importera

Använd fältets sökväg, rad och kolumn som anges i felet. Vanliga orsaker är dubblerade nycklar, indrag, okända fält, skalärvärden av fel typ, uppräkningsvärden eller drivrutins-ID:n som inte stöds, eller dokument som skapats för ett nyare schema. Flytta inte ett okänt fält till ett annat avsnitt för att kringgå felet. Validera mot målpanelens schema och katalog över drivrutiner.

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Valideringen kräver en nyare kärna eller en drivrutin som saknas

Det aktuella bygget av ha-paneld kan inte tolka det begärda beteendet säkert. Uppdatera ha-paneld till en kompatibel utgåva eller ändra profilen så att den bara använder de mekanismer den faktiskt behöver. Installation av en hjälptjänst eller root-behörighet kan inte lägga till en drivrutin som inte kompilerats in i appen.

<a id="the-profile-does-not-match"></a>

### Profilen matchar inte

Jämför fingeravtrycket i utkastet med regeln exakt, inklusive skiljetecken från tillverkaren och formatet för produktversionen. Rätta i första hand till en snäv regel innan du överväger ett brett SoC-alias. Om medföljande profiler matchar med exakt samma prioritet gör systemet ett säkert återfall till Generic. Rätta underlaget och ordningen mellan exakta regler och reservgrenar i stället för att höja prioriteter utan grund. En lokal profil eller en profil från en användare måste fortfarande väljas uttryckligen, oavsett matchningsprioritet.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Profilen valideras men en funktion går inte att använda

Valideringen bekräftar deklarationen och parametrarna. Den bekräftar inte den fysiska hårdvaran. Kontrollera utfallet av kontrollen vid körning och det faktiska behörighetsläget. Noden kanske saknas i den fasta programvaran, SELinux kan neka appen åtkomst, en deklarerad privilegierad väg kan vara otillgänglig eller den sålda modellen kan sakna hårdvara som finns i en närbesläktad variant.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Aktiveringen väntar och sidan tappar anslutningen

Ett tillfälligt avbrott väntas medan tjänsten startar om. Den utgivna 1.0-sidan <span lang="en">**Profile**</span> frågar regelbundet efter tjänstens status och katalogen. Anslut till samma panel igen och kontrollera om kandidaten blev aktiv, väntade en kort tid eller återställdes automatiskt. I redigeraren för utvecklingsversion 1.1 kontrollerar du vilken version som rapporteras som aktiv efter att panelen anslutit igen. En sparad tilldelning bekräftar inte i sig att profilen aktiverats.

<a id="the-candidate-auto-rolled-back"></a>

### Kandidaten återställdes automatiskt

Behåll den senast fungerande revisionen aktiv. På en centralt hanterad panel kontrollerar du om en tilldelning eller ett gemensamt standardval kan åsidosätta eller hindra en återställningsåtgärd. Exportera eller behåll kandidaten som misslyckades och granska aktiveringsdiagnostiken innan du redigerar den till en ny revision. Aktivera inte samma byte upprepade gånger. Begränsa ändringen till en enda funktion, bekräfta kraven och behörigheten och testa igen.

<a id="a-save-preview-or-activation-is-stale"></a>

### Förhandsvisningen vid sparande eller aktiveringen är inaktuell

På 1.0-sidan <span lang="en">**Profile**</span> validerar du samma oförändrade YAML igen om förhandsvisningen blivit inaktuell och försöker sedan med <span lang="en">**Save revision**</span> på nytt. Det lokala sparandet använder en kortlivad engångstoken som binds till YAML-filens exakta byte. Om aktiveringen rapporterar en inaktuell katalogrevision läser du in katalogen igen, jämför på nytt och försöker aktivera exakt den revision som du granskade. I redigeraren för utvecklingsversion 1.1 behöver du läsa in och jämföra igen om någon annan redan har uppdaterat den delade revisionen, eller välja **Redigera en kopia** för att behålla ett fristående utkast.

<a id="the-local-profile-catalogue-is-full"></a>

### Den lokala profilkatalogen är full

Exportera de revisioner du fortfarande behöver och ta sedan bort föråldrade inaktiva lokala revisioner. Katalogen begränsar avsiktligt det totala antalet revisioner, antalet revisioner för ett enda profil-ID och det sammanlagda antalet YAML-byte. Aktiva, väntande och senast fungerande revisioner kan inte tas bort. Aktivera och verifiera en ersättare innan du avvecklar ett skyddat återställningsmål.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant visar fortfarande en borttagen entitet

Låt den omstartade panelappen ansluta igen så att rensningen når Home Assistant. Är panelen offline kan rensningen inte nå fram än. Kontrollera att panelen är ansluten innan du tar bort entiteter manuellt.

<a id="the-panel-is-dark-or-unresponsive"></a>

### Panelen är mörk eller svarar inte

Använd genast den etablerade lokala återställningsvägen och avbryt profiltestningen. Återställ ljusstyrkan eller bakgrundsbelysningen och den senast fungerande profilen. En kandidat som kan lämna skärmen mörk utan möjlighet att väcka den är oacceptabel även när fjärrväckning i Home Assistant fungerar normalt.
