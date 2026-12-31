---
title: 'Reparationer'
description: 'Så här åtgärdar du varje reparationsärende för Panel Assistant i Home Assistant.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Öppna **Inställningar → System → Reparationer** i Home Assistant och välj meddelandet från Panel Assistant. **Läs mer** öppnar motsvarande avsnitt nedan. Om det inte finns något sådant avsnitt följer du anvisningarna i reparationsärendet.

Om inget reparationsärende förklarar problemet kan du läsa [Felsökning](/sv/manage/troubleshooting/).

<a id="remove-panel-assistant-from-panel"></a>

## Ta bort Panel Assistant från &lt;panel&gt;

Inget ändras på panelen förrän du bekräftar.

- **Om du vill behålla appen:** välj **Behåll Panel Assistant**.
- **Om du vill ta bort appen:** välj **Ta bort Panel Assistant**, läs [vad som händer när du tar bort appen och hur du installerar om den](/sv/manage/removal-risks/) och välj sedan **Bekräfta**.

Om borttagningen lyckas tas panelen även bort från Home Assistant. Om du i reparationsärendet uppmanas att tillåta Home Assistant på panelen gör du det och bekräftar sedan borttagningen igen.

<a id="panel-app-too-old"></a>

## Panelappen är för gammal

Öppna **Inställningar → System → Uppdateringar** i Home Assistant, installera appuppdateringen för den här panelen och vänta tills panelen ansluter igen. Om ingen uppdatering erbjuds följer du [guiden för en panel som inte kan uppdateras](/sv/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Installera inte en äldre version på måfå.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Panelen kör fortfarande den gamla appen

Panel Assistant 1.0 och senare kan inte migrera den gamla ha-paneld-appen automatiskt. När du byter ut appen blir panelen en ny enhet i Home Assistant med en ny historik.

1. Öppna **Installera** i den gamla appens webbgränssnitt och välj **Exportera inställningar**. I versioner före 0.9.5 väljer du i stället **Exportera paket** under **Konfigurera**.

   Spara filen innan du tar bort appen. Lösenord och token utelämnas som standard, så anteckna dem du kommer att behöva igen.

2. Läs [hur borttagningen kan påverka panelen](/sv/manage/removal-risks/) innan du ändrar startskärmen. Låt ADB via nätverket vara aktiverat på port **5555** så att Panel Assistant kan installera den nya appen.

   Starta inte om panelen mellan avinstallationen av den gamla appen och installationen av den nya. Från vissa startskärmar går det inte att öppna inställningarna i Android. Det gäller bland annat Shelly Wall Display och Sonoff NSPanel Pro med firmwareversioner före 4.0.0.

   Du behöver komma åt inställningarna i Android om panelen inte finns i Panel Assistant eller om den gamla appen har en tidigare version än 0.9.8. Kontrollera nu att du kan [öppna inställningarna i Android från den gamla appen](/sv/manage/removal-risks/#opening-android-settings-from-ha-paneld). Om det inte går ska du avbryta här och fortsätta använda den gamla appen.

   Om du använde den gamla appen för att begränsa tillverkarens appar öppnar du sidan **Installera** i den gamla appen och väljer **Återställ startskärmen**. I versioner före 0.9.8 väljer du i stället **Aktivera igen** bredvid varje app under **Tillverkarens paket** (på sidan **Konfigurera** i versioner före 0.9.5).

3. Ta bort den gamla appen. Om panelen finns i Panel Assistant och kör version 0.9.8 eller senare av den gamla appen öppnar du panelens meny **Konfigurera** i Home Assistant.

   Välj **Ta bort från den här panelen** och sedan **Bekräfta**. Då avinstalleras den gamla appen och panelen tas bort från Home Assistant.

   I annat fall, eller om borttagningen avbryts på grund av ett fel som du inte kan åtgärda, öppnar du inställningarna i Android från den gamla appen. Under Appar väljer du först en annan startapp som standard. Öppna sedan ha-paneld och välj **Avinstallera**.

   Om du inte kan öppna inställningarna i Android eller om det inte finns någon annan startapp att välja ska du inte avinstallera appen. Fortsätt använda den gamla appen. Återställ inte panelen.

4. Ta bort eventuell kvarvarande post för panelen i Panel Assistant. [Lägg sedan till panelen](/sv/install/installing-ha-paneld/) med den aktuella versionen av Panel Assistant. När du uppmanas att välja version väljer du den senaste 1.0-versionen. Appversion 1.1.0-rc2 och senare kan inte importera den gamla appens inställningar.

   Slutför konfigurationen på den länkade sidan för panelinställningar. Gå sedan tillbaka till Home Assistant och välj **Bekräfta**.

5. Öppna **Installera** i den nya appens webbgränssnitt, välj **Importera inställningar…** och välj den exporterade filen. Granska ändringarna innan du tillämpar dem.

   MQTT-inställningarna följer inte med. Den gamla appens standardinställningar kan ersätta den nya appens, så kontrollera röstassistenten och entitetsfiltret under **Konfigurera**.

6. Öppna **Konfigurera → Anslutning till Home Assistant** och välj **Återanslut** bredvid **Webbläsarinloggning**. Importen kan radera delar av inloggningsinformationen.

   Kontrollera att instrumentpanelen läses in och att panelen ansluter till Home Assistant. Uppdatera sedan automatiseringar som använder de gamla entiteterna.

<a id="panel-permissions"></a>

## Panelens behörigheter

Vissa panelfunktioner fungerar först när Android har gett dem behörighet. Instrumentpanelen fungerar fortfarande.

1. Öppna Inställningar → Appar → Panel Assistant i Android på panelen. Tillåt åtkomst till kameran och mikrofonen samt aviseringar där alternativen finns.
2. Under Särskild appåtkomst tillåter du Ändra systeminställningar och Visa ovanpå andra appar.
3. Aktivera Panel Assistant under Hjälpmedel.
4. Gå tillbaka till reparationsärendet och välj **Bekräfta**.

Kamerabehörighet behövs medan kameran är på. Mikrofonbehörighet behövs medan kameran eller röstfunktionen är på.

<a id="finish-setting-up"></a>

## Slutför konfigurationen

1. Kontrollera att panelen är på och ansluten. Slutför panelens konfigurationsguide om det behövs.
2. Vänta tills eventuella installationer eller uppdateringar på panelen är klara.
3. Öppna reparationsärendet, välj **Slutför konfigurationen nu** om alternativet finns och välj sedan **Bekräfta**.
4. Godkänn Home Assistant på panelen om du uppmanas att göra det. Om Android begär behörighet som enhetsadministratör bekräftar du det så att appen kan låsa skärmen.

Om det fortfarande inte fungerar åtgärdar du orsaken som anges under **Vad kontrollen visade** i reparationsärendet och försöker sedan igen.

Om du vill lämna panelen som den är väljer du **Sluta fråga** om alternativet finns. Nästa gång du startar en installation eller uppdatering för panelen körs konfigurationssteget igen.

<a id="panel-proximity-setup"></a>

## Konfigurera panelens närhetssensor

Panelen kan inte väckas med en handviftning förrän närhetssensorn har konfigurerats. Du kan fortfarande väcka panelen genom att trycka på skärmen om panelen har stöd för det.

1. Öppna avsnittet **Närvaro och väckning** på panelens sida **Konfigurera** och välj **Konfigurera närhetssensorn på panelen**.
2. Ställ dig vid panelen och följ anvisningarna på den.

Om du inte vill göra detta eller om konfigurationen inte kan slutföras stänger du av **Väck med en handviftning** eller väljer **Ignorera** i reparationsärendet.

Automatiskt viloläge kan kräva samma konfiguration när **Närvaro** är inställt på **Automatisk**, **Manuell** eller **Hybrid**. Funktionen pausas tills sensorn har kalibrerats. På vissa paneler kan lägena **Automatisk** och **Hybrid** lära sig av hur du rör vid skärmen.

<a id="dashboard-unfiltered"></a>

## Instrumentpanelen är ofiltrerad

Panelen läser in alla entiteter i Home Assistant i stället för bara dem som används på instrumentpanelen.

1. Öppna den här panelen i sidofältet i Panel Assistant och välj sedan **Entiteter** för att se vad panelen väntar på.
2. Besvara eventuella frågor om flaggade regler där.
3. Om Home Assistant nekade inloggningen loggar du in igen under **Konfigurera**.
4. Om Panel Assistant erbjuder en nyare webbläsarmotor för panelen installerar du den.

Panelen återgår sedan till den filtrerade instrumentpanelen och reparationsärendet försvinner automatiskt.

<a id="voice-microphone-silent"></a>

## Röstassistentens mikrofon är tyst

Panelen lyssnar inte efter ett aktiveringsord eftersom mikrofonkontrollen bara registrerade tystnad eller konstant bakgrundsljud.

1. Öppna den här panelen i sidofältet i Panel Assistant och välj sedan **Konfigurera → Röstassistent**.
2. Stäng av röstassistenten och slå på den igen för att köra en ny kontroll.
3. Om kontrollen fortfarande misslyckas ändrar du **Ljudkälla**, en avancerad inställning på samma kort.

Reparationsärendet försvinner när kontrollen lyckas. Det försvinner också om du stänger av röstfunktionen.

<a id="voice-microphone-no-audio"></a>

## Inget ljud från röstassistentens mikrofon

Panelen lyssnar inte efter ett aktiveringsord eftersom mikrofonkontrollen inte tog emot något ljud. Följ stegen i [Röstassistentens mikrofon är tyst](#voice-microphone-silent).

<a id="voice-microphone-no-audio-detail"></a>

## Mer information om uteblivet ljud från röstassistentens mikrofon

Mikrofonkontrollen tog inte emot något ljud och reparationsärendet visar felet som panelen rapporterade. Följ stegen i [Röstassistentens mikrofon är tyst](#voice-microphone-silent).

<a id="wake-word-kept"></a>

## Aktiveringsordet har behållits

Den här panelen har en egen modell med samma ID för aktiveringsordet och använder därför inte den delade modellen. Om det var avsikten behöver du inte göra något.

För att använda den delade modellen öppnar du panelen i Panel Assistant och väljer sedan **Konfigurera**, **Väckningsord**. I 1.1 visar du först de avancerade inställningarna på kortet **Röst**.

Importera det .json-manifest och den .tflite-fil som hör till den delade modellen där. Detta ersätter den delade kopian och kan uppdatera andra paneler.

Om panelen i stället visar **Ändra i Alla paneler** följer du anvisningarna för att [ersätta ett delat aktiveringsord](/sv/manage/custom-wake-words/#replacing-a-shared-wake-word). Du behöver båda filerna och ett nytt namn för dem. Om du saknar filerna lämnar du allt som det är.

<a id="wake-word-refused"></a>

## Aktiveringsordet avvisades

Panelen avvisade det delade aktiveringsordet. Panelens övriga aktiveringsord fungerar fortfarande.

1. Utgå från orsaken som anges i reparationsärendet för att korrigera eller träna om microWakeWord-modellen.
2. Öppna den här panelen i Panel Assistant och välj sedan **Konfigurera**, **Aktiveringsord**.
3. I 1.1 visar du först de avancerade inställningarna på kortet **Röst**. Importera tillhörande .json-manifest och .tflite-fil. Detta ersätter den delade kopian och kan uppdatera andra paneler.
4. Välj aktiveringsordet om du vill att panelen ska lyssna efter det.

Om panelen i stället visar **Ändra i Alla paneler** följer du anvisningarna för att [ersätta ett delat aktiveringsord](/sv/manage/custom-wake-words/#replacing-a-shared-wake-word) med de korrigerade filerna. Behåll det gamla aktiveringsordet tills det nya fungerar, eftersom det gamla försvinner från alla paneler om du tar bort det.

<a id="volume-number-removed"></a>

## Den numeriska volymentiteten har tagits bort

Panelens mediespelare styr nu volymen och den separata numeriska volymentiteten har tagits bort.

1. Öppna Automatiseringar eller Skript och leta upp de automatiseringar eller skript som anges i reparationsärendet.
2. Ersätt åtgärderna number.set_value för den borttagna numeriska entiteten med media_player.volume_set för panelens mediespelare.
3. Ange ett värde mellan 0 och 1 för volume_level, till exempel 0.5 för 50 %.
4. Uppdatera eventuella andra referenser till den gamla numeriska entiteten, spara och kontrollera att varje referens fungerar. Ignorera sedan reparationsärendet.

<a id="restart-required"></a>

## Omstart krävs

Home Assistant kör fortfarande den tidigare versionen av Panel Assistant. Öppna reparationsärendet och välj **Bekräfta** när du är redo att starta om Home Assistant.

<a id="panel-user-mismatch"></a>

## Fel användare för panelen

En inloggad användare i Home Assistant har begärt att få ansluta som den här panelen. Välj **Bekräfta** endast om du har konfigurerat den användare som anges i reparationsärendet för just den här panelen. Om du inte väntade dig begäran stänger du dialogrutan och ignorerar reparationsärendet.

Om panelen redan har ett annat konto kommer det kontot inte längre att godtas om du bekräftar.

<a id="no-update-route"></a>

## Ingen tillgänglig uppdateringsmetod

Följ [guiden för en panel som inte kan uppdateras](/sv/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Återställ åtkomsten till felsökning eller anslut på nytt via USB endast när guiden anger det.

Panelen fortsätter att fungera med den nuvarande appversionen.

<a id="merged-panel-identity"></a>

## Sammanslagen panelidentitet

Flera paneler rapporterar samma identitet, så Home Assistant kan inte skilja dem åt.

1. Uppdatera appen på alla berörda paneler så att varje panel rapporterar sin egen identitet.
2. Ta bort den sammanslagna enheten i Home Assistant. Då raderas även enhetens reglage, sensorer, lagringshistorik och inspelningar vid aktivering, men inte panelens app eller dess inställningar.
3. Lägg till panelerna igen, en i taget.
4. Granska eventuella entiteter som inaktiverats av en tidigare version. De återställs inte automatiskt.

<a id="installer-failure"></a>

## Fel i installationsprogrammet

Öppna reparationsärendets [supportrapport](/sv/home-assistant/support-report/#copy-the-report-instead), åtgärda orsaken som anges där och välj sedan **Försök igen**.

Starta ingen ny automatisk installation, avinstallera inget och gör ingen återställning förrän du vet vad som är installerat. Se [återställning efter installationsfel](/sv/manage/troubleshooting/#a-network-install-stopped-partway).

**Rensa fel** raderar rapporten utan att ändra något på panelen.

<a id="installer-failure-authorization-failed"></a>

## Fel i installationsprogrammet: auktoriseringen misslyckades

Installationen avbröts innan något på panelen ändrades. Lägg till panelen igen med samma adress och godkänn Home Assistant på panelen om du uppmanas att göra det. Om det misslyckas skickar du en [supportrapport](/sv/home-assistant/support-report/).

<a id="installer-failure-preflight-rejected"></a>

## Fel i installationsprogrammet: panelen underkändes vid förhandskontrollen

Appen installerades inte eftersom panelen inte klarade en kontroll. Åtgärda problemet som anges i [supportrapporten](/sv/home-assistant/support-report/#copy-the-report-instead). Kontrollera att du fortfarande vill använda den valda panelen och versionen och välj sedan **Försök igen**.

<a id="installer-failure-artifact-rejected"></a>

## Fel i installationsprogrammet: installationspaketet avvisades

Appen installerades inte eftersom versionen inte kunde verifieras eller förberedas. Åtgärda problemet som anges i [supportrapporten](/sv/home-assistant/support-report/#copy-the-report-instead) och försök sedan igen via reparationsärendet.

<a id="installer-failure-transport-failed"></a>

## Fel i installationsprogrammet: överföringen misslyckades

Home Assistant kunde inte slutföra överföringen eller installationen av appen. Återställ panelens anslutning och välj sedan **Försök igen**. Panel Assistant kontrollerar panelen innan installationen fortsätter.

<a id="installer-failure-install-failed"></a>

## Fel i installationsprogrammet: installationen misslyckades

Android avvisade installationen. Åtgärda det Android-fel som anges i [supportrapporten](/sv/home-assistant/support-report/#copy-the-report-instead) och välj sedan **Försök igen**.

<a id="installer-failure-launch-failed"></a>

## Fel i installationsprogrammet: appen kunde inte startas

Appen är installerad men startade inte. Öppna Panel Assistant från panelens applista och välj sedan **Försök igen**. Läs [supportrapporten](/sv/home-assistant/support-report/#copy-the-report-instead) om appen inte går att öppna.

<a id="installer-failure-health-check-failed"></a>

## Fel i installationsprogrammet: hälsokontrollen misslyckades

Home Assistant fick inget svar från appen på TCP-port 8888.

1. Kontrollera att panelen är påslagen och ansluten till sitt vanliga nätverk. Öppna sedan Panel Assistant på panelen.
2. Kontrollera i routern att panelens adress är den du angav i Home Assistant.
3. Om adressen stämmer ändrar du brandväggs- eller nätverksreglerna så att Home Assistant kan nå panelen på TCP-port 8888.
4. Lägg till panelen igen med dess nuvarande adress.
5. Om reparationsärendet finns kvar efteråt väljer du **Rensa fel**.

<a id="installer-failure-ambiguous-mutation"></a>

## Fel i installationsprogrammet: oklart om panelen ändrades

Panel Assistant kan inte avgöra om det misslyckade försöket ändrade något på panelen. Avinstallera inte appen, rensa inte appdata och återställ inte panelen för att få bort meddelandet.

Läs reparationsärendets [supportrapport](/sv/home-assistant/support-report/#copy-the-report-instead).

Om Panel Assistant finns på panelen och går att öppna väljer du **Försök igen**. I annat fall ska du [be om hjälp](/sv/manage/troubleshooting/#the-install-may-have-changed-the-panel) innan du försöker igen.

<a id="installer-failure-verification-required"></a>

## Fel i installationsprogrammet: verifiering krävs

Panel Assistant måste kontrollera panelen innan programmet installerar något mer.

Avinstallera inte appen, rensa inte appdata och återställ inte panelen för att få bort meddelandet. Läs [supportrapporten](/sv/home-assistant/support-report/#copy-the-report-instead).

Om Panel Assistant finns på panelen och går att öppna väljer du **Försök igen**. I annat fall ska du [be om hjälp](/sv/manage/troubleshooting/#the-install-may-have-changed-the-panel) innan du försöker igen.

<a id="installer-failure-update"></a>

## Fel i installationsprogrammet: uppdatering

Home Assistant kunde inte bekräfta att uppdateringen slutfördes. Det är möjligt att appen redan har uppdaterats men att webbläsarmotorn (WebView) inte har det. Avinstallera inte appen och återställ inte panelen så länge du är osäker.

1. Om alternativet **Tillåt uppdateringar** finns i reparationsärendet använder du det för att godkänna Home Assistant på panelen.
2. Läs [supportrapporten](/sv/home-assistant/support-report/#copy-the-report-instead) och åtgärda anslutnings- eller installationsproblemet som anges där.
3. Välj **Försök igen**. Om bara webbläsarmotorn återstår att uppdatera och appversionen är bekräftad installeras appen inte om.

Om webbläsarmotorn inte kan uppdateras finns mer information i [WebView-guiden](/sv/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Fel i installationsprogrammet: nytt försök pausat

En säkerhetskontroll eller ett oväntat fel pausade det nya försöket. Installera inte om, avinstallera inte och gör ingen återställning så länge du är osäker på vad som är installerat.

Åtgärda orsaken som anges i [supportrapporten](/sv/home-assistant/support-report/#copy-the-report-instead). Kontrollera att du fortfarande vill använda den valda panelen och versionen och välj sedan **Försök igen**.

<a id="panel-address-unreachable"></a>

## Panelens adress kan inte nås

Home Assistant kan fortfarande styra panelen, men panelens sparade adress har slutat svara. Anslut panelen till nätverket igen eller [lägg till samma panel igen](/sv/install/installing-ha-paneld/) med dess nuvarande adress. Godkänn inte en annan panel på den adressen.

<a id="panel-address-unverified"></a>

## Panelens adress har inte verifierats

Home Assistant kan fortfarande styra panelen, men kunde inte verifiera panelens adress. Anslut panelen till nätverket igen eller [lägg till samma panel igen](/sv/install/installing-ha-paneld/) med dess nuvarande adress. Godkänn inte en annan panel på den adressen.

<a id="panel-identity-mismatch"></a>

## Panelens identitet stämmer inte

En annan panel eller installation kan svara på den här panelens adress. Därför blockeras både statusinformation och styrning.

Kontrollera panelen och dess adress. Om panelen har bytt adress lägger du till den igen med den nuvarande adressen. Godkänn aldrig en annan identitet bara för att den använder den gamla adressen.

<a id="panel-link-shared"></a>

## Delad panelkoppling

Panel Assistant kan inte avgöra vilken befintlig post en ominstallerad panel hör till. Behåll posterna för de paneler du fortfarande använder. Ta bara bort poster som inte används eller lägg till den ominstallerade panelen separat.

<a id="panel-identity-confirmation"></a>

## Bekräfta panelens identitet

Panel Assistant kunde inte koppla paneler med nya identiteter till deras befintliga konfigurationer. Kontrollera alla panelnamn och adresser i listan. Välj **Bekräfta** endast om varje panel i listan hör till sin befintliga konfiguration.

<a id="installer-failure-adb-authorization"></a>

## Installationsfel: ADB-behörighet

1. Välj **Tillåt uppdateringar** i reparationen och välj **Bekräfta**.
2. Markera **Tillåt alltid från den här datorn** på den angivna panelen och tryck på **Tillåt**.
3. Gå tillbaka till reparationen och välj **Försök igen**.

<a id="adb-update-authorization"></a>

## Behörighet för uppdateringar via ADB

Home Assistant kan inte uppdatera den här panelen förrän panelen tillåter det. Öppna reparationen och välj **Bekräfta**. Markera **Tillåt alltid från den här datorn** på den angivna panelen och tryck på **Tillåt**.

<a id="home-assistant-certificate"></a>

## Certifikat för Home Assistant

Panelen är inloggad men kan inte verifiera certifikatet på sin Home Assistant-adress. Certifikatåterställning kräver Panel Assistant 1.1 och en panelapp som har stöd för funktionen.

1. Om det står i reparationen att återställning pågår ger du panelen tid att återansluta.
2. Kontrollera annars att adressen på panelen pekar på din Home Assistant-instans.
3. Kontrollera att certifikatet är giltigt och omfattar adressen.
4. Om en omvänd proxy presenterar certifikatet ska du konfigurera proxyn med ett certifikat som panelen redan litar på. Du kan också använda en Home Assistant-adress med ett betrott certifikat.

Vissa paneler kan återaktivera hanterad ADB-åtkomst via nätverket för certifikatåterställning efter fem minuter utan anslutning. De stänger av åtkomsten igen när de återansluter.

<a id="local-https-for-new-panels"></a>

### Lokal HTTPS för nya paneler

Om Home Assistant använder okrypterad HTTP kan du lägga till en separat HTTPS-adress för nya paneler. Det kräver Panel Assistant 1.1.0-rc2 eller senare och en panelapp som har stöd för funktionen.

1. Öppna **Inställningar → Enheter och tjänster → Panel Assistant** i Home Assistant och välj **Konfigurera** på valfri panel.
2. Välj **Lokal HTTPS**, aktivera **Aktivera lokal HTTPS för nya paneler** och välj **Skicka**.

Adressen använder TCP-port 8124 på den privata adress som identifierats för Home Assistant. Din nuvarande HTTP-port, befintliga klienter och konfigurerade paneler förblir oförändrade.

Slutför inloggningen på en ny panel så att den kan använda adressen och certifikatet.

<a id="panel-storage-low"></a>

## Lite ledigt lagringsutrymme på panelen

Panelen fungerar fortfarande, men utrymmet kanske inte räcker för nästa appuppdatering.

1. Starta om panelen och lås upp den om du uppmanas att göra det.
2. Om reparationen finns kvar efter tio minuter, ta bort appar du inte använder i panelens Android-inställningar.

Behåll Panel Assistant och appens data på panelen. Om du rensar appens data försvinner inställningarna och parkopplingen.

<a id="another-home-assistant"></a>

## En annan Home Assistant-instans

Den här panelen är konfigurerad för en annan Home Assistant-instans. Om du lägger till panelen här ändras varken den sparade servern eller det sparade kontot.

Om panelen hör hemma på den andra servern låter du inställningarna vara och ignorerar den här reparationen. Så här ansluter du den hit i stället:

1. Öppna **Konfigurera** på panelens egen skärm och välj sedan **Anslutning till Home Assistant**.
2. Ange adressen till den här Home Assistant-instansen och spara.
3. Återanslut och logga in med det konto som du vill att panelen ska använda.

<a id="entity-filter-not-converged"></a>

## Entitetsfiltret är inte synkroniserat

Det har gått minst 30 minuter utan att panelen har godkänt en och samma uppdatering av entitetsfiltret. Kontrollpanelen fortsätter att använda den tidigare uppsättningen entiteter. Den här reparationen ingår från och med Panel Assistant 1.1.

Om något på kontrollpanelen saknas eller är inaktuellt startar du om panelen. Lås upp den om du uppmanas att göra det. Reparationen försvinner när panelen godkänner uppdateringen.

<a id="entity-filter-analysis-unavailable"></a>

## Analys av entitetsfiltret är inte tillgänglig

Panel Assistant kunde inte läsa eller analysera en kontrollpanel. Kontrollera att kontrollpanelen går att öppna i Home Assistant. Om statusen kvarstår letar du efter fel från Panel Assistant under **Inställningar → System → Loggar**.

Den här statusen finns från och med Panel Assistant 1.1.

<a id="panel-storage-writes"></a>

## Skrivningar till panelens lagringsminne

Panelen fungerar fortfarande. På senare tid har den skrivit så mycket data till lagringsminnet att det kan slitas ut i förtid. Reparationen visar hur mycket data panelen skriver per dag och vilken gräns som gäller för den här panelen.

1. Installera eventuella appuppdateringar som Home Assistant erbjuder för den här panelen. Nyare versioner av appen skriver mindre data.
2. Gå till panelens Android-inställningar och ta bort appar som du inte använder. Behåll Panel Assistant och dess data på panelen.
3. Om reparationen finns kvar efter en vecka öppnar du den, väljer **Fråga utvecklaren**, låter **Automatiskt** vara valt och väljer **Bekräfta**.

En enstaka dag med hög aktivitet, till exempel vid en appuppdatering, utlöser vanligtvis inte den här reparationen. Det krävs ett högt genomsnitt under tre till sju dagar. Reparationen försvinner automatiskt när genomsnittet sjunker. Det kan ta flera dagar.

Om du vill se snabbare om en ändring hjälpte kan du kontrollera **Skrivet till lagringen per dag** på panelens enhetssida. Värdet gäller det senaste dygnet.

Den här reparationen ingår från och med Panel Assistant 1.1.

<a id="home-screen-kept"></a>

## Startskärmen behålls

På den här panelen behåller Android sin egen startapp som startskärm. Panel Assistant körs fortfarande och konfigurationen är klar. Välj **Ignorera**.

<a id="root-access-lost"></a>

## Rootåtkomsten har gått förlorad

Starta om panelen för att få tillbaka rootåtkomsten. Om panelen saknar skärmlås kan Home Assistant starta om den från reparationsärendet. Annars startar du om panelen manuellt och låser upp den.
