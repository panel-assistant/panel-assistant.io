---
title: Reparationer
description: Vad varje reparation från Panel Assistant betyder, varför den visas och hur du åtgärdar den.
---

Öppna **Inställningar → System → Lagningar** i Home Assistant och välj meddelandet från Panel Assistant. Den första länken öppnar den aktuella inställningen eller återställningsstegen. Välj **Läs mer** för att läsa förklaringen nedan.

Om du väljer **Bekräfta** i en lagning i Panel Assistant 1.1 och sidan är kvar med ett felmeddelande kan du välja **Försök igen**, **Skicka till utvecklaren** eller **Supportrapport** på samma sida.

Behåll den sparade supportrapporten medan du undersöker en misslyckad installation eller uppdatering. Åtgärden **Rensa felet** (**Clear error**) tar bort rapporten och lämnar panelen oförändrad.

Använd **Försök igen** (**Try again**) i den befintliga reparationen först efter att du har kontrollerat rapporten och panelen. Åtgärden omfattar säkerhetskontroller. Starta ingen ny automatisk installation, avinstallation eller återställning så länge du inte vet vad som är installerat på panelen. Se [Återställning efter en installation](/sv/manage/troubleshooting/#a-network-install-stopped-partway) och [Supportrapporter](/sv/home-assistant/support-report/).

<a id="find-your-repair"></a>

## Hitta din reparation

- [Ta bort Panel Assistant från &lt;panel&gt;](#remove-panel-assistant-from-panel)
- [Panelappen är för gammal](#panel-app-too-old)
- [Panelen kör fortfarande den gamla appen](#old-app-needs-090)
- [Panelens behörigheter](#panel-permissions)
- [Slutför konfigurationen](#finish-setting-up)
- [Konfigurera panelens närhetsavkänning](#panel-proximity-setup)
- [Kontrollpanelen visas utan entitetsfilter](#dashboard-unfiltered)
- [Röstassistentens mikrofon är tyst](#voice-microphone-silent)
- [Röstassistentens mikrofon ger inget ljud](#voice-microphone-no-audio)
- [Röstassistentens mikrofon ger inget ljud, med felinformation](#voice-microphone-no-audio-detail)
- [Väckningsordet behölls](#wake-word-kept)
- [Väckningsordet avvisades](#wake-word-refused)
- [Volymens nummerentitet togs bort](#volume-number-removed)
- [Omstart krävs](#restart-required)
- [Bekräfta panelens användare](#panel-user-mismatch)
- [Ingen fungerande uppdateringsväg](#no-update-route)
- [Paneler med samma identitet](#merged-panel-identity)
- [Installationsfel](#installer-failure)
- [Installationsfel vid godkännande](#installer-failure-authorization-failed)
- [Installationsfel vid förkontroll](#installer-failure-preflight-rejected)
- [Installationsfel i versionspaketet](#installer-failure-artifact-rejected)
- [Installationsfel vid överföring](#installer-failure-transport-failed)
- [Installationsfel vid installation i Android](#installer-failure-install-failed)
- [Installationsfel vid appstart](#installer-failure-launch-failed)
- [Installationsfel vid statuskontroll](#installer-failure-health-check-failed)
- [Installationsfel med okända ändringar](#installer-failure-ambiguous-mutation)
- [Installationsfel som kräver verifiering](#installer-failure-verification-required)
- [Installationsfel vid uppdatering](#installer-failure-update)
- [Installationsfel med pausat nytt försök](#installer-failure-retry-hold)
- [Panelens adress kan inte nås](#panel-address-unreachable)
- [Panelens adress har inte verifierats](#panel-address-unverified)
- [Panelens identitet stämmer inte](#panel-identity-mismatch)
- [Panelens enhetslänk delas](#panel-link-shared)
- [Bekräfta panelernas identiteter](#panel-identity-confirmation)
- [Installationsfel som kräver ADB-godkännande](#installer-failure-adb-authorization)
- [Godkänn ADB-uppdateringar](#adb-update-authorization)
- [Home Assistants certifikat](#home-assistant-certificate)
- [Lite ledigt lagringsutrymme på panelen](#panel-storage-low)
- [En annan Home Assistant-instans](#another-home-assistant)

<a id="remove-panel-assistant-from-panel"></a>

## Ta bort Panel Assistant från &lt;panel&gt;

**Vad det betyder.** Någon tryckte på **Ta bort från den här panelen** (**Remove from this panel**) på panelens enhetssida. Knappen skapar en väntande begäran och lämnar panelen som den är.

**Varför det händer.** Panel Assistant ber dig bekräfta innan den börjar lämna tillbaka startskärmen och försöker avinstallera ha-paneld. När borttagningen lyckas försvinner panelen även från Home Assistant.

**Så åtgärdar du det.** Välj **Behåll Panel Assistant** (**Keep Panel Assistant**) i reparationens meny för att återkalla begäran. Om du vill fortsätta väljer du **Ta bort Panel Assistant** (**Remove Panel Assistant**), läser [vad som händer vid borttagning och hur du installerar om](/sv/manage/removal-risks/) och väljer **Bekräfta** (**Submit**). Om reparationen ber dig att godkänna Home Assistant på panelen följer du anvisningarna och bekräftar sedan borttagningen igen när formuläret visas på nytt.

<a id="panel-app-too-old"></a>

## Panelappen är för gammal

**Vad det betyder.** Home Assistant kan inte se eller styra panelen via det aktuella anslutningsprotokollet.

**Varför det händer.** Panelappen rapporterar inget anslutningsprotokoll som stöds, eller så överlappar dess protokollversioner inte de versioner som denna Panel Assistant stöder.

**Så åtgärdar du det.** Öppna Uppdateringar i Home Assistant och installera en kompatibel appuppdatering för panelen om en sådan erbjuds. Vänta tills den ansluter igen. Om ingen erbjuds följer du guiden för uppdateringsåterställning. Nedgradera inte utan att först kontrollera kompatibiliteten.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Panelen kör fortfarande den gamla appen

**Vad det betyder.** Panelen kör fortfarande den gamla ha-paneld-appen. Den aktuella versionen av Panel Assistant kan inte migrera den automatiskt.

**Varför det händer.** Den automatiska migreringen från den gamla ha-paneld-appen togs bort i 1.0.

**Så åtgärdar du det.** Ersätt den gamla appen med den aktuella versionen av Panel Assistant. Det skapar en ny enhet i Home Assistant som börjar samla historik på nytt. Kontrollera de automatiseringar som använder de gamla entiteterna.

1. Öppna **Install** i den gamla appens webbgränssnitt och välj **Export settings**. Spara filen innan du tar bort appen. Exporten utelämnar lösenord och token som standard, så spara de inloggningsuppgifter du behöver ange igen.
2. Om du använde den gamla appen för att begränsa tillverkarapparna väljer du **Restore the home screen** på sidan **Install** innan du tar bort appen. Låt nätverks-ADB vara aktiverat på port **5555** så att Panel Assistant kan installera den nya appen.
3. Anslut till panelen via ADB och ta bara bort den gamla appen.

   ```sh
   adb connect PANEL_IP:5555
   adb uninstall io.github.maxlyth.hapaneld
   ```

   Byt ut `PANEL_IP` mot panelens adress. Återställ inte panelen.

4. Ta bort panelens befintliga post från Panel Assistant i Home Assistant om den har en. Med den aktuella versionen av Panel Assistant installerad [lägger du till panelen](/sv/install/installing-ha-paneld/) för att installera den aktuella appen. Slutför den länkade konfigurationssidan med panelens namn, Home Assistant-adress, inloggning och kontrollpanel. Gå sedan tillbaka till Home Assistant och välj **Bekräfta** (**Submit**).
5. Öppna **Installera** (**Install**) i den nya appens webbgränssnitt. Välj **Importera inställningar …** (**Import settings…**) och välj exportfilen. Granska listan över ändringar innan du tillämpar dem. MQTT-inställningarna följer inte med. Värden som sparades som standardinställningar i den gamla appen kan ersätta den nya appens standardvärden. Kontrollera därför röstassistenten och entitetsfiltret under **Konfigurera** efteråt.
6. Efter importen öppnar du **Konfigurera → Anslutning till Home Assistant** och väljer **Anslut igen** vid **Logga in via webbläsaren** för att logga in på nytt. Importen kan rensa en del av inloggningen och leda till **Inbyggd visning: inloggningen till Home Assistant avvisades** (**Home Assistant sign-in rejected**) när token förnyas nästa gång. Kontrollera att kontrollpanelen laddas och att panelen ansluter i Home Assistant. Kontrollera sedan dina inställningar och automatiseringar.

<a id="panel-permissions"></a>

## Panelens behörigheter

**Vad det betyder.** Vissa panelfunktioner fungerar inte eftersom Android inte har beviljat deras behörigheter. Kontrollpanelen går fortfarande att använda.

**Varför det händer.** En äldre installation eller en ändrad Android-behörighet kan göra att en nödvändig behörighet saknas. Kamerabehörighet krävs när kameran är aktiverad. Mikrofonbehörighet krävs när kameran eller röstfunktionen är aktiverad. När funktionernas tillstånd är okänt ligger varningen kvar tills det går att kontrollera.

**Så åtgärdar du det.** Öppna Androids Inställningar → Appar → Panel Assistant på den fysiska panelen. Tillåt kamera, mikrofon och aviseringar där alternativen visas. Tillåt Ändra systeminställningar och Visa över andra appar under Särskild appåtkomst. Aktivera sedan Panel Assistant under Tillgänglighet. Om navigeringen är inställd på **Visa med svep** eller **Alltid på** och överlagringsbehörigheten saknas, sveper du uppåt från kontrollpanelens nederkant för att öppna Visa över andra appar. Ge behörigheten, gå tillbaka och svep igen. Gå tillbaka till reparationen och välj **Bekräfta**. Home Assistant måste kontrollera varje relevant behörighet på nytt. En misslyckad avläsning eller en appuppdatering räcker inte för att stänga reparationen.

<a id="finish-setting-up"></a>

## Slutför konfigurationen

**Vad det betyder.** Det sista konfigurationssteget blev inte klart efter en installation eller uppdatering. Steget tillämpar inställningarna för panelmodellen och gör Panel Assistant till startskärm om det har begärts. Det kan också ge panelappen behörighet som enhetsadministratör så att den kan låsa skärmen.

**Varför det händer.** Panel Assistant behöver ett aktuellt svar från rätt panel, en slutförd konfiguration på panelen och en anslutning som gör att arbetet kan slutföras. Reparationen stängs när konfigurationskontrollerna är godkända och panelen bekräftar att begäran om startskärm inte längre väntar på behandling. Om konfigurationen begär behörighet som enhetsadministratör måste Android bekräfta behörigheten. Om reparationen visar **Kontrollens resultat** (**What the check found**) efter att du skickat formuläret anges vilken kontroll som stoppade försöket.

**Så åtgärdar du det.** Kontrollera att panelen är på och ansluten, slutför konfigurationsguiden vid behov och vänta tills en pågående installation eller uppdatering på panelen är klar. Öppna reparationen, välj **Slutför konfigurationen nu** (**Finish the setup now**) om alternativet visas och välj sedan **Bekräfta**. Godkänn Home Assistant på panelen om den ber om det. Åtgärda den rapporterade orsaken om kontrollen fortfarande misslyckas innan du försöker igen.

Om reparationen erbjuder **Fråga inte igen** (**Stop asking**) kan du välja det för att stänga reparationen och lämna panelen som den är. Nästa installation eller uppdatering du startar för panelen kör konfigurationssteget igen. Panel Assistant 1.0.4 visar **Bekräfta** (**Submit**) direkt och ger ett allmänt felmeddelande om panelen ännu inte är redo.

<a id="panel-proximity-setup"></a>

## Konfigurera panelens närhetsavkänning

**Vad det betyder.** Panelen kan inte väckas med en handrörelse förrän närhetssensorn har konfigurerats. Närhetsavkänning är valfri. Det går alltid att väcka panelen genom att röra vid skärmen och det är bara **Väck med en handrörelse** som kräver närhetsavkänning.

**Varför det händer.** **Väck med en handrörelse** är på, men panelen rapporterar att närhetssensorn saknar en sparad kalibrering. Kalibreringen mäter den här installationen och kräver att en person står framför panelen.

**Så åtgärdar du det.** Öppna panelens sida **Konfigurera** vid **Närvaro och väckning** och välj **Konfigurera närhetsavkänning på panelen** för att använda väckning med en handrörelse. Följ anvisningarna på panelen. Det tar ungefär en minut. Du kan också börja på själva panelen med kontrollpanelens åtgärd **Öppna närhetsinställningarna**. Reparationen stängs automatiskt när panelen rapporterar en sparad kalibrering. Om du inte vill väcka panelen med en handrörelse eller om konfigurationen inte kan slutföras, stänger du av **Väck med en handrörelse** eller väljer **Ignorera** i reparationen.

<a id="dashboard-unfiltered"></a>

## Kontrollpanelen visas utan entitetsfilter

**Vad det betyder.** Panelen visar sin kontrollpanel med alla Home Assistants entiteter i stället för bara de entiteter som kontrollpanelen använder.

**Varför det händer.** Medan panelen lär sig vilka entiteter kontrollpanelen använder visas en vänteskärm som berättar vad den väntar på. Om det tar längre än 90 sekunder visas kontrollpanelen utan filter, så att den går att använda. En kort stund utan filter ger bara en varning i Home Assistants logg. Reparationen visas om kontrollpanelen fortfarande är ofiltrerad efter 30 minuter. Vanliga orsaker är en genomsökning som Home Assistant inte svarade på, en avvisad inloggning, kontrollpanelsregler som kräver ditt beslut eller en webbläsarmotor som är för gammal för att filtrera. Panelen fortsätter att försöka i bakgrunden.

**Så åtgärdar du det.** Öppna panelen i Panel Assistants sidofält och välj sedan **Entiteter** för att se vad den väntar på. Ta ställning till de markerade reglerna där, eller logga in igen från **Konfigurera** om Home Assistant avvisade inloggningen. Installera en nyare webbläsarmotor om Panel Assistant erbjuder en sådan för panelen. Panelen återgår själv till den filtrerade kontrollpanelen och reparationen stängs automatiskt.

<a id="voice-microphone-silent"></a>

## Röstassistentens mikrofon är tyst

**Vad det betyder.** Panelen lyssnar inte efter ett väckningsord eftersom mikrofonkontrollen bara spelade in tystnad.

**Varför det händer.** Kontrollen hittade bara tystnad eller en oföränderlig grundnivå i ljudsignalen.

**Så åtgärdar du det.** Öppna panelen i Panel Assistants sidofält och välj **Konfigurera → Röstassistent**. Stäng av röstassistenten och slå på den igen för att starta en ny kontroll. Om kontrollen fortfarande misslyckas ändrar du **Ljudkälla** på samma röstkort. Direktlänken visar den avancerade inställningen. En godkänd kontroll stänger reparationen. Om du stänger av röstfunktionen försvinner reparationen också eftersom panelen inte längre ska lyssna.

<a id="voice-microphone-no-audio"></a>

## Röstassistentens mikrofon ger inget ljud

**Vad det betyder.** Panelen lyssnar inte efter ett väckningsord eftersom mikrofonkontrollen inte fick något ljud.

**Varför det händer.** Androids ljudinspelning levererade inget ljud och gav ingen närmare felinformation.

**Så åtgärdar du det.** Öppna panelen i Panel Assistants sidofält och välj **Konfigurera → Röstassistent**. Stäng av röstassistenten och slå på den igen för att starta en ny kontroll. Om kontrollen fortfarande misslyckas ändrar du **Ljudkälla** på samma röstkort. Direktlänken visar den avancerade inställningen. En godkänd kontroll stänger reparationen. Om du stänger av röstfunktionen försvinner reparationen också eftersom panelen inte längre ska lyssna.

<a id="voice-microphone-no-audio-detail"></a>

## Röstassistentens mikrofon ger inget ljud, med felinformation

**Vad det betyder.** Panelen lyssnar inte efter ett väckningsord eftersom mikrofonkontrollen inte fick något ljud.

**Varför det händer.** Androids ljudinspelning levererade inget ljud. Informationen från panelen förklarar inspelningsfelet.

**Så åtgärdar du det.** Öppna panelen i Panel Assistants sidofält och välj **Konfigurera → Röstassistent**. Stäng av röstassistenten och slå på den igen för att starta en ny kontroll. Om kontrollen fortfarande misslyckas ändrar du **Ljudkälla** på samma röstkort. Direktlänken visar den avancerade inställningen. En godkänd kontroll stänger reparationen. Om du stänger av röstfunktionen försvinner reparationen också eftersom panelen inte längre ska lyssna.

<a id="wake-word-kept"></a>

## Väckningsordet behölls

**Vad det betyder.** Panelen behöll sin egen modell för det delade väckningsordets ID och använder därför inte den delade modellen.

**Varför det händer.** Den installerade modellen har en annan SHA-256-kontrollsumma än den delade modellen och är ingen tidigare delad kopia. Panel Assistant bevarar modeller som importerats separat.

**Så åtgärdar du det.** Öppna panelen i Panel Assistant och välj **Konfigurera → Väckningsord**. Om du vill använda den delade modellen där importerar du dess matchande .json-manifest och .tflite-modell till panelen. Om du vill ha kvar den aktuella modellen låter du den vara. Automatisk delning ersätter den aldrig. En import via sidofältet gör också den importerade modellen till den delade kopian. Delning aktiverar inga väckningsord.

Import via sidofältet ersätter den delade kopian och kan uppdatera andra paneler. Se [Anpassade väckningsord](/sv/manage/custom-wake-words/).

<a id="wake-word-refused"></a>

## Väckningsordet avvisades

**Vad det betyder.** Det delade väckningsordet installerades inte på panelen. Panelens andra installerade väckningsord går fortfarande att använda.

**Varför det händer.** Panelen avvisade den importerade modellen och rapporterade en orsak. Manifestet kan vara ogiltigt, modellen kan överskrida gränserna eller underkännas av väckningsordsmotorn, eller så kan den inte sparas. En modell som fungerar på en panel kan avvisas av en annan.

**Så åtgärdar du det.** Öppna panelen i Panel Assistant och välj **Konfigurera → Väckningsord**. Åtgärda den rapporterade orsaken eller träna om microWakeWord-modellen. Importera sedan dess matchande .json-manifest och .tflite-fil där. Importen visar panelens svar och behåller den senast fungerande modellen om den nya avvisas. Delning aktiverar inte väckningsordet. Markera det om du vill att panelen ska lyssna efter det. Kommandon som äldre appar saknar stöd för och anslutningar som överskrider väntetiden ger varningar utan att skapa den här reparationen.

Import via sidofältet ersätter den delade kopian och kan uppdatera andra paneler. Se [Anpassade väckningsord](/sv/manage/custom-wake-words/).

<a id="volume-number-removed"></a>

## Volymens nummerentitet togs bort

**Vad det betyder.** Automatiseringar eller skript hänvisar fortfarande till en separat nummerentitet för volym som togs bort från en panel som nu har en mediespelare. De åtgärderna behöver uppdateras.

**Varför det händer.** Panelens mediespelare hanterar nu volymen. När Home Assistant har startat tar Panel Assistant bara bort den tidigare nummerentiteten för volym på den aktuella panelen. Reparationen listar automatiseringar och skript som fortfarande använder entiteten.

**Så åtgärdar du det.** Öppna Automatiseringar eller Skript och leta upp de automatiseringar eller skript som visas i reparationen. Ersätt number.set_value-åtgärder som använder den borttagna nummerentiteten med media_player.volume_set för panelens mediespelare. Ange volume_level mellan 0 och 1, till exempel 0.5 för 50 %. Uppdatera andra hänvisningar efter vad de används till. Spara, kontrollera att automatiseringen eller skriptet fungerar och ignorera sedan reparationen. Panel Assistant skriver inte om dem automatiskt.

<a id="restart-required"></a>

## Omstart krävs

**Vad det betyder.** Home Assistant kör fortfarande den föregående versionen av Panel Assistant.

**Varför det händer.** Den installerade versionen eller bygget av integrationen skiljer sig från den kod som redan laddats i Home Assistant.

**Så åtgärdar du det.** Öppna reparationen och kontrollera den installerade och den körande versionen. Välj **Bekräfta** när du är redo att starta om Home Assistant och läsa in den installerade versionen.

<a id="panel-user-mismatch"></a>

## Bekräfta panelens användare

**Vad det betyder.** En begäran om ett panelkonto väntar på ditt godkännande.

**Varför det händer.** En inloggad användare i Home Assistant bad om att ansluta som den här panelen. Den första kopplingen eller en ändring av det sparade kontot kräver ditt godkännande.

**Så åtgärdar du det.** Öppna reparationen och jämför den angivna panelen och användaren med det konto du avsiktligt konfigurerade. Välj **Bekräfta** bara om du känner igen begäran. Om panelen redan har ett annat konto slutar det kontot att godtas när du bekräftar ändringen. Stäng dialogen och ignorera reparationen om du inte väntade dig någon begäran. Alla inloggade användare kan begära en panelanslutning.

<a id="no-update-route"></a>

## Ingen fungerande uppdateringsväg

**Vad det betyder.** Panel Assistant kan inte installera appuppdateringar. Panelen behåller sin nuvarande appversion och de andra funktionerna fortsätter att fungera.

**Varför det händer.** Det finns inte längre någon fungerande uppdateringsväg till panelen. Det kan inträffa efter ändringar i firmware eller efter en återställning.

**Så åtgärdar du det.** Följ [guiden för en panel som inte kan uppdateras](/sv/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Återställningen beror på modell och firmware. Återställ åtkomst till felsökning eller anslut igen via USB bara om guiden anger det. Reparationen stängs när Home Assistant har en fungerande uppdateringsväg.

<a id="merged-panel-identity"></a>

## Paneler med samma identitet

**Vad det betyder.** Flera poster gör anspråk på samma identitet, vilket gör att integrationen inte kan tilldela panelen säkert.

**Varför det händer.** Kopierade eller äldre delade identifierare gör sessionen tvetydig. Integrationen avstår från att välja panel.

**Så åtgärdar du det.** Uppdatera appen på varje berörd fysisk panel så att den rapporterar sin egen identitet. Ta sedan bort den sammanslagna enheten i Home Assistant och låt panelerna registrera sig igen. Granska entiteter som en tidigare version kan ha inaktiverat. De återställs inte automatiskt.

<a id="installer-failure"></a>

## Installationsfel

**Vad det betyder.** Installationen eller uppdateringen slutfördes inte.

**Varför det händer.** Felet matchade ingen mer specifik anledning till en reparation.

**Så åtgärdar du det.** Öppna reparationens **Supportrapport** (**Support report**) för att se vad som hände och använd **Försök igen** när du har åtgärdat den rapporterade orsaken.

<a id="installer-failure-authorization-failed"></a>

## Installationsfel vid godkännande

**Vad det betyder.** Installationen kunde inte ansluta till Android på panelen.

**Varför det händer.** Panelen godtog inte Home Assistants ADB-anslutning.

**Så åtgärdar du det.** Kontrollera panelens felsökning och godkännandefråga med hjälp av guiden Förbered en panel och välj sedan **Försök igen** i reparationen.

<a id="installer-failure-preflight-rejected"></a>

## Installationsfel vid förkontroll

**Vad det betyder.** Den begärda appen installerades inte.

**Varför det händer.** Installationsprogrammets kontroller underkände panelen före installationen.

**Så åtgärdar du det.** Öppna **Supportrapport**, åtgärda det som kontrollen anmärkte på och välj sedan **Försök igen** om panelen och den valda versionen fortfarande stämmer.

<a id="installer-failure-artifact-rejected"></a>

## Installationsfel i versionspaketet

**Vad det betyder.** Den begärda appen installerades inte.

**Varför det händer.** Versionens äkthet kunde inte verifieras eller den lokala förberedelsen av paketet misslyckades, till exempel på grund av en osäker eller upptagen sökväg för mellanlagring.

**Så åtgärdar du det.** Öppna **Supportrapport** för att identifiera det avvisade versionspaketet eller kontrollen av mellanlagringen. Gör ett nytt försök via reparationen när orsaken är åtgärdad.

<a id="installer-failure-transport-failed"></a>

## Installationsfel vid överföring

**Vad det betyder.** Home Assistant kunde inte slutföra överföringen eller installationen av appen.

**Varför det händer.** Ett överföringssteg misslyckades. Det kan bero på ett anslutningsproblem eller på att en överförings- eller installationsåtgärd avvisades.

**Så åtgärdar du det.** Återställ panelens anslutning. Välj sedan **Försök igen** i reparationen så att Panel Assistant kontrollerar panelens aktuella tillstånd innan arbetet fortsätter.

<a id="installer-failure-install-failed"></a>

## Installationsfel vid installation i Android

**Vad det betyder.** Android avvisade den begärda installationen.

**Varför det händer.** Paketinstallationen på panelen misslyckades. Resultatet visas i supportrapporten.

**Så åtgärdar du det.** Läs supportrapporten och åtgärda det rapporterade Android-felet. Välj sedan **Försök igen** i reparationen.

<a id="installer-failure-launch-failed"></a>

## Installationsfel vid appstart

**Vad det betyder.** Appen är installerad men startade inte.

**Varför det händer.** Installationsprogrammet kunde inte starta Panel Assistant efter installationen.

**Så åtgärdar du det.** Öppna Panel Assistant från panelens applista och välj sedan **Försök igen** i reparationen för att kontrollera och slutföra försöket. Om appen inte öppnas använder du reparationens supportrapport för att få hjälp.

<a id="installer-failure-health-check-failed"></a>

## Installationsfel vid statuskontroll

**Vad det betyder.** Appen har startat, men det är ännu inte bekräftat att den fungerar.

**Varför det händer.** Installationsprogrammet fick inte det svar som krävdes för att bekräfta appens status.

**Så åtgärdar du det.** Kontrollera appen på panelen och välj sedan **Försök igen** i reparationen för att kontrollera dess tillstånd. Använd supportrapporten om appen fortfarande inte fungerar som den ska.

<a id="installer-failure-ambiguous-mutation"></a>

## Installationsfel med okända ändringar

**Vad det betyder.** Panel Assistant kan inte avgöra om det misslyckade försöket ändrade panelen.

**Varför det händer.** Installationsresultatet gick inte att använda för att fastställa paketets slutliga tillstånd på panelen.

**Så åtgärdar du det.** Kontrollera vad som finns på den fysiska panelen och öppna reparationens supportrapport. Använd **Försök igen**, som gör säkerhetskontroller, först efter att du har kontrollerat det rapporterade tillståndet. Avinstallera inte appen, rensa inte appdata och återställ inte panelen för att ta bort meddelandet.

<a id="installer-failure-verification-required"></a>

## Installationsfel som kräver verifiering

**Vad det betyder.** En ny installation är spärrad tills panelen kan kontrolleras.

**Varför det händer.** Det föregående försöket måste verifieras före nästa installation.

**Så åtgärdar du det.** Kontrollera panelen och dess supportrapport. Välj sedan **Försök igen** i reparationen för att kontrollera panelens aktuella tillstånd på nytt. Avinstallera inte appen, rensa inte appdata och återställ inte panelen för att ta bort meddelandet.

<a id="installer-failure-update"></a>

## Installationsfel vid uppdatering

**Vad det betyder.** Home Assistant kunde inte bekräfta att uppdateringen slutfördes. Panelappen kan redan vara installerad även om uppdateringen av dess webbläsarmotor ännu inte har slutförts.

**Varför det händer.** Appuppdateringen eller uppdateringen av webbläsarmotorn misslyckades eller gick inte att verifiera. Reparationen sparar rapporten för hela försöket.

**Så åtgärdar du det.** Läs supportrapporten, återställ anslutningen eller uppfyll installationskravet som rapporterades och välj sedan **Försök igen**. Om bara webbläsarmotorns uppdatering återstår och Panel Assistant bekräftar att den begärda appversionen är installerad, fortsätter Panel Assistant med det steget utan att installera om appen. Om **Tillåt uppdateringar** (**Allow updates**) erbjuds godkänner du först Home Assistant på panelen med det alternativet. Se [WebView-guiden](/sv/hardware/guides/update-the-webview/) om webbläsarmotorn inte kan uppdateras.

<a id="installer-failure-retry-hold"></a>

## Installationsfel med pausat nytt försök

**Vad det betyder.** Det nya försöket har pausats och har inte fått tillstånd att fortsätta.

**Varför det händer.** En säkerhetskontroll eller ett oväntat fel stoppade försöket. Den sparade rapporten visar vad som observerades. En paus innebär inget tillstånd att installera om.

**Så åtgärdar du det.** Läs det rapporterade felet och supportrapporten och kontrollera att avsedd panel och version fortfarande stämmer. Välj sedan **Försök igen** när orsaken är åtgärdad. Om du rensar felet tas bara reparationen och den sparade rapporten bort.

<a id="panel-address-unreachable"></a>

## Panelens adress kan inte nås

**Vad det betyder.** Styrningen fungerar fortfarande via den aktiva anslutningen. HTTP-åtgärder saknar en verifierad adress som går att nå.

**Varför det händer.** Den sparade adressen slutade svara och den automatiska återställningen hittade ingen användbar alternativ adress eller kunde inte verifiera den.

**Så åtgärdar du det.** Återställ åtkomsten till panelen via nätverket och HTTP eller lägg till samma panel med dess aktuella adress. Förbigå inte identitetskontrollen.

<a id="panel-address-unverified"></a>

## Panelens adress har inte verifierats

**Vad det betyder.** Styrningen fungerar fortfarande via den aktiva anslutningen. HTTP-åtgärder saknar en verifierad adress som går att nå.

**Varför det händer.** Den sparade adressen slutade svara och den automatiska återställningen hittade ingen användbar alternativ adress eller kunde inte verifiera den.

**Så åtgärdar du det.** Återställ åtkomsten till panelen via nätverket och HTTP eller lägg till samma panel med dess aktuella adress. Förbigå inte identitetskontrollen.

<a id="panel-identity-mismatch"></a>

## Panelens identitet stämmer inte

**Vad det betyder.** Panelstatus och styråtgärder blockeras vid en anslutningspunkt som uppger en annan identitet.

**Varför det händer.** En adress svarar nu som en annan installation eller så går det inte att på ett säkert sätt förena de sparade identitetsuppgifterna.

**Så åtgärdar du det.** Kontrollera den fysiska panelen och dess adress. Om panelen har flyttats lägger du till den kända panelen på nytt. Godkänn aldrig en annan identitet enbart för att den använder den gamla adressen.

<a id="panel-link-shared"></a>

## Panelens enhetslänk delas

**Vad det betyder.** En ominstallerad panel kan inte säkert kopplas till en enda befintlig konfiguration.

**Varför det händer.** Flera poster har samma äldre enhetslänk sparad. Det är inte åtkomsten till adressen som orsakar problemet.

**Så åtgärdar du det.** Behåll de andra paneler som fortfarande används. Ta bara bort oanvända poster eller lägg till den ominstallerade panelen separat.

<a id="panel-identity-confirmation"></a>

## Bekräfta panelernas identiteter

**Vad det betyder.** Befintliga panelkonfigurationer väntar på din bekräftelse när panelerna har rapporterat nya enhetsidentiteter.

**Varför det händer.** Panel Assistant kunde inte automatiskt verifiera att varje ny identitet hör till den tidigare konfigurationen.

**Så åtgärdar du det.** Granska varje panelnamn och adress i listan. Välj **Bekräfta** bara om varje listad panel hör till sin befintliga konfiguration. Att öppna dialogen ändrar ingenting.

<a id="installer-failure-adb-authorization"></a>

## Installationsfel som kräver ADB-godkännande

**Vad det betyder.** Den misslyckade uppdateringen kan inte fortsätta förrän panelen godkänner Home Assistant.

**Varför det händer.** ADB-anslutningen måste fortfarande godkännas. Rapporten från den misslyckade uppdateringen går fortfarande att läsa.

**Så åtgärdar du det.** Välj **Tillåt uppdateringar** i reparationen och sedan **Bekräfta**. Markera därefter **Tillåt alltid från den här datorn** (**Always allow from this computer**) och tryck på **Tillåt** (**Allow**) på panelen som anges. Gå tillbaka till reparationen och välj **Försök igen** för den misslyckade uppdateringen.

<a id="adb-update-authorization"></a>

## Godkänn ADB-uppdateringar

**Vad det betyder.** Home Assistant kan inte använda ADB för att uppdatera panelen förrän panelen godkänner det.

**Varför det händer.** Uppdateringsvägen kräver ett uttryckligt godkännande på panelen.

**Så åtgärdar du det.** Öppna reparationen och välj **Bekräfta**. Markera sedan **Tillåt alltid från den här datorn** (**Always allow from this computer**) på den angivna panelen och tryck på **Tillåt** (**Allow**). Android kan kalla Home Assistant för en dator. Flödet fortsätter efter godkännandet.

<a id="home-assistant-certificate"></a>

## Home Assistants certifikat

> Certifikatåterställning och lokal HTTPS kommer i Panel Assistant 1.1. Följande anvisningar kräver en panelapp och en Home Assistant-integration som båda stöder funktionerna.

**Vad det betyder.** Panelen är inloggad men kan inte verifiera certifikatet på sin Home Assistant-adress. Kontrollpanelen och Home Assistant-styrningen kan vara otillgängliga tills den ansluter igen.

**Så fungerar återställningen.** När Home Assistant själv tillhandahåller HTTPS kan Panel Assistant skicka dess certifikat över en redan godkänd Android Debug Bridge-anslutning (ADB). En panel som stöder hanterat nätverks-ADB kan öppna det igen efter fem minuter utan anslutning till Panel Assistant om certifikatfelet kvarstår. Panelen stänger hanterat nätverks-ADB när den återansluter.

**Så åtgärdar du det.** Om reparationen säger att återställning pågår ger du panelen tid att ansluta igen. Annars öppnar du panelens sida **Loggar** för att kontrollera den misslyckade anslutningen. Bekräfta att URL:en på panelen leder till din Home Assistant och att certifikatet är giltigt och täcker adressen. Om en omvänd proxy visar certifikatet konfigurerar du proxyn med ett certifikat som panelen redan litar på, eller använder en Home Assistant-adress med ett betrott certifikat. Reparationen stängs när panelen återansluter.

<a id="local-https-for-new-panels"></a>

### Lokal HTTPS för nya paneler

Om Home Assistant använder vanlig HTTP kan du välja att aktivera en separat HTTPS-adress för panelerna. Lägg till följande i Home Assistants `configuration.yaml`, i det befintliga blocket `panel_assistant` om det redan finns ett, och starta om Home Assistant.

```yaml
panel_assistant:
  local_https: true
```

Panel Assistant använder TCP-port 8124 på den privata adress som Panel Assistant upptäcker för Home Assistant. Home Assistant behåller sin nuvarande HTTP-port och befintliga klienter och konfigurerade paneler behåller sina URL:er. En kompatibel ny panel kan få HTTPS-adressen och certifikatet vid konfigurationen. Slutför inloggningen på panelen så att den kan använda det mottagna certifikatet.

<a id="panel-storage-low"></a>

## Lite ledigt lagringsutrymme på panelen

**Vad det betyder.** Panelen fungerar fortfarande, men utrymmet kanske inte räcker för nästa appuppdatering. Från 1.1.0-rc2 skickar Panel Assistant bara uppdateringar som får plats på panelen. Automatiska uppdateringar väntar tills det finns tillräckligt med utrymme.

**Varför det händer.** Installationen kräver plats för flera kopior av appen samtidigt. Android reserverar också en del utrymme. På Android 11 kunde äldre versioner lämna kvar en gammal kopia efter varje uppdatering tills panelen startades om. Version 1.1.0-rc2 förhindrar detta, men när den installeras kan en sista kopia bli kvar.

**Så åtgärdar du det.** Starta om panelen och lås upp den om du uppmanas att göra det. Om reparationen finns kvar efter tio minuter, ta bort appar du inte använder i panelens Android-inställningar. Behåll Panel Assistant och appens data. Om du rensar appens data försvinner inställningarna och parkopplingen. Reparationen försvinner automatiskt när utrymmet räcker.

<a id="another-home-assistant"></a>

## En annan Home Assistant-instans

**Vad det betyder.** Att lägga till panelen här ändrar inte dess sparade server eller konto.

**Varför det händer.** Home Assistant-adressen som sparats på panelen pekar på en annan server än den här.

**Så åtgärdar du det.** Om du vill att panelen ska ansluta hit följer du länken i reparationen till **Konfigurera**, anger adressen till den här Home Assistant-instansen och sparar. Anslut sedan igen och logga in med det konto som panelen ska använda. Om den hör till den andra servern lämnar du dess inställningar som de är och ignorerar reparationen. Om sidofältet inte når panelen öppnar du **Konfigurera** direkt från panelens nätverk.

<a id="entity-filter-not-converged"></a>

## Entitetsfiltret har inte uppdaterats

> Serverhanterad entitetsfiltrering kommer i Panel Assistant 1.1.

Panelen har avvisat eller misslyckats med samma uppdatering av entitetsfiltret i minst 30 minuter. Kontrollpanelen fortsätter att använda den föregående uppsättningen entiteter.

Öppna **entitetsinställningarna** från reparationen för att granska panelens filter och anslutningsstatus. Följ de anvisningar som visas. Varningen försvinner när panelen godtar uppdateringen eller rapporterar att motsvarande uppsättning redan används eller väntar på att tillämpas.

<a id="entity-filter-analysis-unavailable"></a>

## Entitetsfilteranalysen är inte tillgänglig

> Serverhanterad entitetsfiltrering kommer i Panel Assistant 1.1.

Det här är en status för analys av kontrollpanelen. Panel Assistant kan visa den när en kontrollpanel inte går att läsa eller analysera. Kontrollera att kontrollpanelen går att öppna i Home Assistant. Om statusen kvarstår öppnar du **Inställningar → System → Loggar** och letar efter fel från Panel Assistant.
