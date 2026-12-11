---
title: Prestanda
description: Varför en kontrollpanel som fungerar bra på telefonen kan kännas långsam på väggpanelen, hur du mäter det och vilka åtgärder som ger störst effekt.
---

En billig Android-väggpanel kan kännas trög, hacka när du rullar, bli tom eller sluta uppdateras, även när samma kontrollpanel fungerar bra på telefonen eller datorn. Börja med att granska hur mycket Home Assistant skickar till panelen och mät sedan hur själva kontrollpanelen och hårdvaran begränsar prestandan. Då kan du avgöra om panelen behöver bytas.

:::tip
En vanlig orsak är mängden entitetstillstånd och uppdateringar som Home Assistant skickar till kontrollpanelen. [Prestandajämförelsen](/sv/manage/drag-race/) visar två identiska paneler sida vid sida, med olika renderare, WebView-motorer och entitetsprenumerationer. En stor installation kan tvinga en svag panel att bearbeta tusentals entiteter som aldrig visas. Med den [inbyggda renderaren](/sv/manage/built-in-renderer/) är entitetsfiltrering den första åtgärden att prova.
:::

<a id="measure-before-changing-anything"></a>

## Mät innan du ändrar något

**Besök** på panelens enhetssida i Home Assistant öppnar normalt panelen i Panel Assistant-sidofältet. Om du kan nå panelen direkt kan du även öppna dess webbgränssnitt på den inställda adressen, till exempel `http://<panel-ip>:8888/` med standardporten. Öppna panelappens flik **Kontrollpanel** (**<span lang="en">Dashboard</span>** i version 1.0.7) och mät samma vy under ungefär lika lång tid före och efter varje ändring.

- **Kontrollpanelens svarstid**: tid tills kontrollpanelen går att använda och oväntade omladdningar av renderaren. Här visas också uppmätt fördröjning vid tryck och den långsammaste uppmätta interaktionen, uppdelad i tid för inmatning, händelsehantering och visning. När WebView-mätvärden är tillgängliga visas även blockering av huvudtråden.
- **Tillståndsflöde från Home Assistant**: tillståndsuppdateringar per sekund, mängd okomprimerad JSON per tidsenhet, antal tillstånd vid den första inläsningen och en uppskattning av huvudtrådens fördröjning baserad på stickprov. När automatisk entitetsinlärning har samlat in trafik per entitet visas också upp till tre entiteter med störst observerad datamängd för tillstånd under ungefär den senaste timmen, med antalet uppdateringar under samma period.
- **Prestanda** och **Processer med högst belastning**: CPU, RAM, GPU, klockfrekvens, temperatur och de mest belastade processerna, i den mån panelen har uppgifterna.
- **Kameraström**, på en panel som erbjuder en kamera: vilka prenumeranter som håller sessionen öppen, vilken kodare som används, jämförelsen mellan begärd och levererad bildfrekvens samt levererad bithastighet jämfört med kodarens gräns. Om bildfrekvensen ligger långt under den begärda visas det utan att något pekas ut som orsak. Kamerans bildtagningstakt i svagt ljus, kodningsvägen och konkurrens om videohårdvaran kan alla spela in. Appen sänker aldrig begäran i tysthet. Om sessionen inte kan ge strömmen den bildfrekvens den bad om visar kortet den begärda frekvensen bredvid den som kodaren fick. Kortet utelämnar CPU-siffran eftersom maskinvarukodning använder både kodekens maskinvara, bildkompositionen och appen. Ingen enskild process visar kamerans totala kostnad. Läs av hela panelens belastning under **Prestanda** och **Processer med högst belastning**.
- Sidan **Entiteter**, på paneler där filtreringen kan styras lokalt: vad den inbyggda renderaren prenumererar på, vad den automatiska inlärningen hittade och vilka regler som fortfarande kräver ett beslut.
- **Diagnostikrapport** (`/diag`): en rapport som du kan kopiera till en felanmälan om orsaken fortfarande är oklar.

Den inbyggda renderaren samlar in webbläsarmätningarna direkt utan rootåtkomst eller WebView-felsökning. Med en separat app för kontrollpanelen kan panelappen visa renderarens CPU-användning och Androids renderingsvärden när rootåtkomst eller hjälpprogrammet finns, men den kan inte mäta den appens faktiska svarstid vid interaktion.

Huvudtrådsmåttet för tillståndshändelser uppskattar tiden från en relevant Home Assistant-meddelandelyssnare till ett återanrop som schemalagts i en senare uppgift. Tiden kan omfatta panelappens observatör, andra händelsehanterare och mikrouppgifter samt väntan på återanropet. Datamängden mäts som okomprimerad JSON i de observerade WebSocket-meddelandena.

Använd diagrammet med gemensam tidsaxel för att leta efter samband. Om interaktionsfördröjningen stiger samtidigt som tillståndstrafiken är tung och tillståndshändelser upptar huvudtråden kan det vara flödets storlek som bromsar. Lång tid i händelsehanteraren när tillståndsflödet är lugnt pekar på kontrollpanelens JavaScript. Fördröjd visning och långa renderingsbildrutor pekar på layout, animationer, kamera eller uppspelning. Upprepade omladdningar av renderaren pekar på minnesproblem eller instabilitet. Läs mätvärdena tillsammans. Ett enda CPU-värde räcker inte för att fastställa orsaken.

Raden **Trolig orsak** använder de här reglerna försiktigt och anger hur säker bedömningen är. Om underlaget inte räcker för att peka ut en dominerande orsak står det där.

<a id="comparing-filtered-and-unfiltered-from-outside-the-panel"></a>

### Jämför med och utan filter från en annan dator

Om en ofiltrerad kontrollpanel överbelastar sin egen WebView kan mätvärdena på sidan sluta uppdateras. Bidragsgivare som vill spela in båda lägena för jämförelse med mätning utanför panelen kan använda insamlingsskriptet i [utvecklingsmiljön](/sv/reference/development-environment/#measuring-dashboard-performance-from-a-computer).

<a id="optional-remote-webview-debugging"></a>

### Valfri fjärrfelsökning av WebView

De inbyggda prestandakorten behöver inte DevTools. Använd kortet **Fjärrfelsökning av WebView** (**<span lang="en">Remote WebView debugging</span>** i version 1.0.7) bara om du behöver granska sidans källkod på djupet.

Om du använder en separat app för kontrollpanelen måste du först slå på WebView-fjärrfelsökning i den appen och starta om kontrollpanelen. Annars hittar nätverksreläet inte appens WebView. Själva nätverksreläet kräver rootåtkomst.

<a id="rule-out-the-stock-nspanel-pro-zigbee-watchdog-defect"></a>

### Uteslut felet i NSPanel Pros Zigbee-övervakning i originalprogramvaran

I äldre originalfirmware för Sonoff NSPanel Pro med den rekursiva tilldelningen `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` kan tillverkarens `guard_process.sh` själv vara prestandaproblemet. En [undersökning från användargemenskapen](https://github.com/panel-assistant/android/issues/34) bekräftade felet på en NSPanel Pro 120 med originalfirmware 3.8.0. Rapportören såg det på alla sina 16 paneler. Skriptet lägger sin katalog först i sökvägen var femte sekund. Efter ungefär tio timmar överskrider miljövariabelns sträng den längdgräns Linux har för en enskild sträng när ett program startas. Externa kommandon börjar då misslyckas med `E2BIG`, `sleep` fördröjer inte längre loopen och övervakningen kan belasta en hel CPU-kärna. Den kan då också misslyckas med att starta om en stoppad `zgateway`, så att Zigbee slutar fungera. Firmware från 1.x till 3.x kan vara drabbad där samma rad finns, men det har inte verifierats oberoende.

Leta efter det här mönstret när en i övrigt inaktiv NSPanel Pro med originalfirmware återkommande rapporterar hög systembelastning:

- `guard_process.sh` ligger nära 100 % av en CPU-kärna och processens storlek växer långt över det normala värdet på omkring 9 MB.
- `zgateway` saknas eller går inte längre att få igång igen.
- En omstart hjälper, men belastningen återkommer omkring tio timmar senare.

En omstart nollställer bara den växande miljövariabeln för stunden. Det länkade ärendet innehåller en lösning från rapportören som använder rootåtkomst och ADB. Projektet har inte verifierat den oberoende. Använd den bara om den exakta rekursiva tilldelningen finns exakt en gång i leverantörens skript. Innan en reparation måste du verifiera en säkerhetskopia som inte är tom och bevara ägare, filrättigheter och SELinux-metadata. Avbryt före alla ändringar om träffen ser annorlunda ut än väntat. Återställ ändringen om omstarten eller verifieringen misslyckas. Återställ `/vendor` till skrivskyddat läge och kontrollera både `zgateway` och att den är tillgänglig i Home Assistant. En firmwareuppdatering som skriver över `/vendor` tar bort den lokala rättningen. Felet återkommer då bara om den nya firmwaren fortfarande innehåller tilldelningen. Användargemenskapens granskning av firmware 4.0.12 och 4.6.0 hittade inte tilldelningen.

Det här felet skiljer sig från när en i övrigt stabil `zgateway` kör i en tät loop vid en radio som inte svarar. Panelens Zigbee-statussensor skiljer övervakarens och gatewayens CPU-användning åt och visar anslutningsunderlag och omstartshistorik. Den varnar för just den rekursiva tilldelningen utan att redigera tillverkarens skript. Efter en startfrist på 15 minuter kan appen försöka begränsa problemet om den är inställd på att köra gatewayen, känner igen dess uppbyggnad och vet om den har anslutit till Zigbee-nätet. För en oansluten gateway utlöses försöket när antingen övervakaren eller gatewayen överskrider 50 % av en kärna vid fem mätningar i rad. Mätningarna sker normalt med en minuts mellanrum. För en ansluten router ger enbart ihållande hög CPU-belastning en varning. Upprepade gatewayomstarter kan utlösa en begränsningsåtgärd även när gatewayen är ansluten. Sensorn visar om åtgärden lyckades.

<a id="fixes-in-order-of-impact"></a>

## Åtgärder i ordning efter effekt

<a id="1-filter-the-built-in-renderers-entity-subscription"></a>

### 1. Filtrera den inbyggda renderarens entitetsprenumeration

Home Assistants gränssnitt prenumererar normalt på tillståndet för varje entitet som den inloggade användaren kan se. Panelen måste ta emot och bearbeta alla tillstånd även när kontrollpanelen bara använder några få. Den inbyggda renderaren kan begränsa prenumerationen till de entiteter som inlärningen hittat för kontrollpanelen. Då filtrerar Home Assistant flödet innan det serialiseras och skickas. Panelen behåller sin vanliga autentiserade anslutning till Home Assistant. Ingen proxy eller extra server används.

Entitetsfiltret gäller bara den inbyggda renderaren. På paneler där filtret kan styras lokalt frågar den guidade konfigurationen om du vill aktivera det innan kontrollpanelen läses in första gången. I version 1.0.7 visas kontrollerna på engelska (**<span lang="en">Configure</span>**, **<span lang="en">Dashboard</span>**, **<span lang="en">Dashboard app</span>**, **<span lang="en">Built-in renderer (Panel Assistant)</span>**, **<span lang="en">Entity filtering</span>**, **<span lang="en">Entities</span>**, **<span lang="en">Scan dashboard now</span>**). Om panelen redan är konfigurerad och har kvar de lokala reglagen:

1. Öppna panelens sida **Konfigurera** och leta upp avsnittet **Kontrollpanel**. Under **Instrumentpanelens app** väljer du **Inbyggd renderare (Panel Assistant)** och slår på **Entitetsfiltrering**.
2. Öppna fliken **Entiteter** och välj **Genomsök instrumentpanelen nu**.
3. Besök alla kontrollpanelsflikar och använd deras reglage, popupfönster och villkorsstyrda innehåll så att beroendena kan upptäckas under körning.
4. Granska aktuella, föreslagna och uteslutna entiteter. Fäst alla som anpassade kort eller mallar behöver indirekt.
5. Åtgärda eventuella anmärkningar från entitetsfiltret. Begränsa breda eller dynamiska kontrollpanelregler där det går. I annat fall gör du ett uttryckligt val och bekräftar varningen från panelen.
6. Tillämpa entitetsuppsättningen, låt kontrollpanelen läsa in på nytt och jämför samma vyer med prestandakorten på fliken **Kontrollpanel**.

Automatisk inlärning kan inte fastställa alla beroenden som ett anpassat kort eller en dynamisk mall har. Om en entitet saknas kan ett kort bli otillgängligt eller visa inaktuella värden. Granska resultatet först på en panel som du inte är beroende av och låt filtreringen vara avstängd tills förslaget verkar tillförlitligt. Du kan alltid återgå till den ofiltrerade prenumerationen genom att stänga av **Entitetsfiltrering** och läsa in kontrollpanelen på nytt.

Om tidigare observationer eller manuella val inte längre stämmer för kontrollpanelen, välj **Rensa inlärda data** (**<span lang="en">Reset learned data</span>** i version 1.0.7) på sidan **Entiteter**. När du bekräftar rensas uppgifterna om vilka entiteter kontrollpanelen använder, vilka som har fästs eller uteslutits och vilka säkerhetskontroller du valt att ignorera. Det aktiva filtret som redan fungerar behålls och en ny genomsökning startar. Filtret finns kvar som reserv medan förslaget byggs om.

I utvecklingsversioner av Panel Assistant-integrationen 1.1 som har **Alla paneler → Entitetsfilter** kan du granska vad som hittats på kontrollpanelen och spara val på servern. Att spara ett val där ändrar inte något aktivt filter på panelen.

<a id="2-lighten-the-dashboard-itself"></a>

### 2. Gör själva kontrollpanelen lättare

- Dela upp en tät kontrollpanel i vyer med tydliga uppgifter och undvik att läsa in kort som panelen aldrig behöver.
- Föredra inbyggda kort om ett anpassat kort ständigt animerar, bygger ett stort dokumentträd eller ofta kör JavaScript.
- Följ hur interaktioner bearbetas, långa animationsbildrutor och renderarens omladdningar. Om en vy står för det mesta, förenkla den eller använd panelens omladdningsknapp för att tillfälligt komma vidare medan du letar efter kortet som drar resurser. Om den inbyggda omladdningsentiteten är tillgänglig i Home Assistant kan dess ID se ut som `button.<panel>_reload`.
- Testa kamera- och diagramkort för sig. Avkodning, historikfrågor och rendering kan dominera även om entitetsfiltreringen fungerar.

<a id="3-reduce-unnecessary-updates-at-the-source"></a>

### 3. Minska onödiga uppdateringar vid källan

Entitetsfiltrering skyddar panelen mot entiteter som den inte visar, men minskar inte arbetet för en entitet som behövs. Om kontrollpanelen visar en effektmätare, en Bluetooth-avståndssensor, en mall som ändras snabbt eller en diagnostikentitet som uppdateras ofta kan du sänka uppdateringsfrekvensen vid källan om integrationen tillåter det. Det kan även minska belastningen på Home Assistants historikinspelning och databas.

Användbara reglage är bland annat ESPHomes throttle- och deltafilter, rapporteringsintervall för Zigbee, integrationens `scan_interval` och mindre täta malluppdateringar. Kontrollera att ändringen inte gör en automation eller historikvy mindre användbar innan du inför den överallt.

<a id="4-match-the-remaining-dashboard-to-the-hardware"></a>

### 4. Anpassa kontrollpanelen till hårdvaran

Paneler med PX30 och RK3566 kan köra en väl avgränsad kontrollpanel, men prestandan för en enskild tråd är begränsad och de har vanligtvis bara 2 GB RAM. Entitetsfiltrering tar bort onödigt arbete med tillstånd, men en för stor kameraström, en komplicerad animation eller ett stort historikdiagram kräver fortfarande resurser. Utforma kontrollpanelen efter panelens logiska visningsstorlek och testa den mest krävande vyn. Låt inte den första fliken avgöra bedömningen. [Hårdvarusidorna](/sv/hardware/) jämför de paneler som stöds.

<a id="checklist"></a>

## Checklista

- [ ] Renderaren uppfyller kontrollpanelens krav, även Android-pushnotiser från Companion om de behövs.
- [ ] På paneler med lokala reglage är automatisk entitetsfiltrering aktiverad. Genomsökningen har körts, granskats och uttryckligen tillämpats.
- [ ] Alla kontrollpanelens flikar, popupfönster och villkorsstyrda vägar användes under inlärningen.
- [ ] Beroenden i anpassade kort och mallar är fästa eller hanterade på annat sätt.
- [ ] Entitetsfiltrets kontroller har hanterats medvetet.
- [ ] Samma vyer har jämförts före och efter filtrering med prestandakorten på fliken **Kontrollpanel**.
- [ ] Om den ofiltrerade sidan fastnar har båda körningarna samlats in och kontrollerats med mätskriptet.
- [ ] Tunga kort, kameraströmmar och diagram har testats för sig.
- [ ] Nödvändiga entiteter med hög uppdateringsfrekvens har justerats vid källan där det passar.
- [ ] På en NSPanel Pro med tillverkarens Zigbee-programvara har `guard_process.sh` kontrollerats.
- [ ] Omladdning har provats, liksom att stänga av filtret där lokala reglage finns.

<a id="reference"></a>

## Referens

<a id="why-a-large-home-assistant-installation-can-slow-a-panel"></a>

### Varför en stor Home Assistant-installation kan göra panelen långsam

Home Assistants gränssnitt använder en WebSocket-prenumeration för det aktuella tillståndet och alla senare uppdateringar för entiteterna som användaren har åtkomst till. Utan en begränsad entitetsuppsättning får renderaren mycket mer data än en avskalad väggkontrollpanel använder. JavaScripts huvudtråd måste tolka meddelandena, uppdatera gränssnittets tillståndsmodell och avgöra om något synligt ändrades.

Billiga paneler är särskilt känsliga eftersom JavaScript, layout och uppritning till stor del är beroende av en enda renderartråd. Fler CPU-kärnor hjälper till med annat arbete men tar inte bort fördröjningen. Begränsat RAM gör dessutom att skräpinsamlingen stör allt mer när WebViews minnesanvändning växer.

<a id="common-symptoms"></a>

### Vanliga symtom

| Symtom                                                                                                                     | Trolig orsak                                                                            |
| -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Fördröjda tryck, trög navigering eller hackig rullning                                                                     | Arbete på renderarens huvudtråd från ett stort entitetsflöde, tunga kort eller båda.    |
| En kontrollpanelsvy fungerar mycket sämre än övriga                                                                        | Tunga kort, kameraavkodning, historikdata eller ett stort dokumentträd i den vyn.       |
| Hela vyn blir tom medan gränssnittet runtom finns kvar                                                                     | Minnesbrist i WebView eller renderarfel.                                                |
| Kontrollpanelen försämras gradvis under flera dagar                                                                        | Växande minnesanvändning, fragmentering eller ett kort som samlar på sig arbete.        |
| Entiteter slutar uppdateras och kommer sedan i en skur                                                                     | Avbrott eller återanslutning i WebSocket, eller en renderare som inte hinner med.       |
| Liknande paneler beter sig olika                                                                                           | Skillnader i innehåll, entitetsprenumeration, WebView-version, drifttid eller värme.    |
| En NSPanel Pro med originalfirmware börjar hacka cirka tio timmar efter start och `guard_process.sh` använder en hel kärna | Den rekursiva tilldelningen i leverantörens Zigbee-övervakning, som leder till `E2BIG`. |

Skräpinsamlingen pausar JavaScript då och då för att frigöra oanvänt minne. Nära minnesgränsen blir pauserna längre och tätare. Då kan det bli för lite tid kvar för rendering även om själva Android-processen inte har kraschat.
