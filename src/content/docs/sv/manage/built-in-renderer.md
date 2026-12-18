---
title: Den inbyggda renderaren
description: Så visar panelappen själv din Home Assistant-kontrollpanel, återhämtar sig vid fel och filtrerar entiteterna den tar emot.
---

Panelappen visar din Home Assistant-kontrollpanel i sin egen WebView i stället för att lämna över till en separat app. Det gör att den snabbt kan återgå till kontrollpanelen efter en appomstart. Den kan öppna den senaste kontrollpanelen som Home Assistant verifierade för samma server, konto och inställning för startkontrollpanel, medan den kontrollerar den aktuella listan i bakgrunden. Om Home Assistant rapporterar att kontrollpanelen har tagits bort eller att kontots standardval har ändrats växlar panelen till det aktuella valet.

När kontrollpanelen körs kan panelappen upptäcka en anslutning som har hängt sig, frigöra minne som WebView har samlat på sig och begränsa följderna av renderarkrascher. Det är också tack vare den inbyggda anslutningen som kontrollpanelens entiteter kan filtreras. Du har fortfarande bara en app att installera och uppdatera på panelen.

Den inbyggda renderaren är det rekommenderade sättet att visa kontrollpanelen och väljs vid guidad konfiguration. En separat app stöds också, till exempel om panelen behöver ansluta till flera Home Assistant-servrar eller ta emot Android-pushnotiser från Companion-appen (se [Begränsningar](#limits)). På en panel med mikrofon sköter panelens egen [röstassistent](/sv/manage/voice-assistant/) röststyrning med Assist oavsett vilken app som visar kontrollpanelen.

<a id="startup-and-recovery"></a>

## Start och återhämtning

Renderaren använder Home Assistants dokumenterade gränssnitt `?external_auth=1`. Det gör att panelappen kan se när kontrollpanelen har anslutit. Appen:

- Öppnar den senast verifierade kontrollpanelen efter en appomstart och uppdaterar listan över kontrollpaneler från Home Assistant i bakgrunden. En kort kompatibilitetskontroll körs fortfarande först. Den sparade kontrollpanelen hör till Home Assistant-servern, kontot och den inställda kontrollpanelen. Har du valt en viss kontrollpanel eller flik används den om den är tillgänglig.
- Pausar kontrollpanelen när skärmen är avstängd och återupptar den när skärmen tänds. Om sidan fortfarande läses in när skärmen stängs av får den köra en kort stund innan den pausas.
- Läser in en kontrollpanel på nytt om den öppnades men aldrig anslöt. Efter upprepade fel blir det längre mellan försöken. Panelen visar **Återansluter till Home Assistant…** i stället för webbläsarens felsida.
- Upprepar kontroller efter fel som går att återhämta sig från, med allt längre väntetid. Om inloggningen avvisas permanent stoppas försöken och panelen visar hur du loggar in via webbläsaren. Om Home Assistant-versionen saknar stöd eller WebView är inkompatibel anger panelen vilken uppdatering som behövs och väntar på den.
- Frigör minne som samlats genom att läsa in kontrollpanelen på nytt utan att det syns medan skärmen är avstängd.
- Begränsar följderna av renderarkrascher och hur tätt de får inträffa. Om en sida fortsätter att krascha går panelen tillbaka till administratörens startskärm i stället för att starta om sidan hela natten.
- Visar ett meddelande direkt på panelen när Home Assistant meddelar att det stängs av eller tappar anslutningen. Meddelandet tas bort först när panelen har bekräftat att Home Assistant är tillbaka.

Med standardgesten sveper du nedåt från skärmens översta kant för att uppdatera, eller två gånger snabbt för en fullständig omladdning. Renderaren kan även gå tillbaka till startkontrollpanelen vid inaktivitet, spela upp kameraflöden automatiskt och använda HTTPS med en privat certifikatutfärdare som du har installerat. **Dölj Androids systemfält** visar kontrollpanelen från kant till kant. Svep från en skärmkant för att visa fälten igen. På paneler som använder appens navigeringsfält tar **Kontrollpanel** fram renderaren utan att ladda om den. **Läs in igen** är en separat återställningsåtgärd.

I Panel Assistant 1.1 med panelappen 1.1 väljer du på kortet **Gester** under **Alla paneler → Inställningar** vad varje gest gör på alla paneler. Du kan svepa ned från överkanten, svepa in från vänster eller höger kant, svepa med två fingrar åt valfritt håll, dubbeltrycka med två fingrar, hålla nere i ett hörn eller vinka. Du kan bland annat gå tillbaka, gå till nästa eller föregående vy, öppna en kontrollpanel, läsa in på nytt, väcka eller släcka skärmen, ändra ljusstyrkan och starta Assist. Andra åtgärder körs i Home Assistant: tända eller släcka lamporna i panelens område, köra ett skript eller en automation eller skicka en gesthändelse. Panel Assistant använder panelens namn och område, så samma val fungerar i alla rum. En gest som kör en sådan åtgärd visas även på panelens händelseentitet **Gest**, så att en automation kan reagera på den. Som standard har bara svepet ned från överkanten en åtgärd. På sidan **Konfigurera** kan du välja egna åtgärder under **Gester på den här panelen**. Övriga gester följer **Alla paneler**. Svep upp från nederkanten, sju tryck i det övre vänstra hörnet och beröring för att väcka skärmen fungerar likadant på alla paneler.

**Zoom (%)** ändrar storleken som renderaren visar kontrollpanelen i. Standardvärdet är 100 %. I Home Assistants sidofält lägger renderaren till **Appinställningar**, som öppnar panelens konfigurationssida. Första gången döljer renderaren det dockade sidofältet och håller anslutningen öppen när panelen är inaktiv. Du kan öppna sidofältet eller ändra dessa standardval senare. Det separata alternativet **Dölj navigeringen i Home Assistant (inbyggt)** ber Home Assistants gränssnitt att dölja sin navigering när det inbyggda kioskläget är aktivt. Om kontrollpanelen bara visas i fel storlek, se [Visningsstorlek](/sv/manage/display-sizing/).

<a id="requirements-and-compatibility"></a>

## Krav och kompatibilitet

Den inbyggda renderaren behöver båda följande:

- **Home Assistant 2026.4.2 eller senare**
- Android System WebView med stöd för en WebMessage-lyssnare och skript vid dokumentstart för Home Assistants inbyggda värdgränssnitt.

För de flesta räcker det att ha en aktuell Android System WebView. Panelappen kontrollerar att WebView har de funktioner som behövs och tar reda på Home Assistant-versionen innan kontrollpanelen läses in. Om Home Assistant tillfälligt inte går att nå kan appen återanvända en kompatibel version som den tidigare har verifierat på samma Home Assistant-adress.

Om panelen visar **Home Assistant måste uppdateras**, uppdatera Home Assistant och välj **Försök igen**. Den uppdateringen måste göras i Home Assistant.

Om panelen visar **<span lang="en">This panel’s web viewer is too old</span>**, följ guiden [Uppdatera WebView](/sv/hardware/guides/update-the-webview/). En uppdatering av panelappen som startas från Home Assistant kan också installera en verifierad kompatibel WebView när panelen tillåter det. Andra paneler behöver den metod som beskrivs i guiden. Välj **Försök igen** efter att WebView har uppdaterats.

Den inbyggda renderaren behåller samma isolerade brygga när en kompatibilitetskontroll misslyckas. En annan app för kontrollpanelen kan hjälpa om själva Home Assistant inte kan uppdateras. Appar som använder samma system-WebView är fortfarande beroende av dess funktioner.

<a id="setting-it-up"></a>

## Konfigurera renderaren

På en ny eller återställd panel väljer du **Kom igång** (**<span lang="en">Set up</span>** i version 1.0.7) på själva panelen. Du kan också öppna konfigurationssidan från en dator eller telefon, exempelvis på `http://<panel>:8888/setup` med standardporten. I guiden väljs renderaren och du loggar in på Home Assistant och väljer kontots standard, en viss kontrollpanel eller en viss flik. På paneler där entitetsfiltrering hanteras lokalt frågar guiden också om filtrering innan den första kontrollpanelen öppnas. Du godkänner åtkomsten i administratörens webbläsare, så du behöver inte ange inloggningsuppgifter på panelen.

Om panelen redan är konfigurerad väljer du **Besök** på panelens enhetssida i Home Assistant och öppnar **Konfigurera**. Under **Anslutning till Home Assistant** anger du Home Assistant-adressen och väljer **Logga in via webbläsaren**. Välj sedan **Inbyggd renderare (Panel Assistant)** under **Instrumentpanelens app**. I panelappens version 1.0.7 heter de här appvalen **<span lang="en">Configure</span>**, **<span lang="en">Home Assistant connection</span>**, **<span lang="en">Browser sign-in</span>**, **<span lang="en">Dashboard app</span>** och **<span lang="en">Built-in renderer (Panel Assistant)</span>**.

<a id="dashboard-appearance-and-the-android-lock"></a>

## Kontrollpanelens utseende och Android-låset

De avancerade inställningarna på sidan **Konfigurera** har tre oberoende reglage:

| Alternativ                                                         | Vad det ändrar                                                                                                                                                                                                                                                                                                                               | Vad det inte ändrar                                                                                                                                                                                |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dölj navigeringen i Home Assistant (inbyggt)** (av som standard) | När Home Assistant har anslutit ber renderaren dess gränssnitt att dölja sin navigering. Gäller bara den inbyggda renderaren.                                                                                                                                                                                                                | Låser inte Android, döljer inte Androids systemfält och lägger inte in eller ändrar CSS på kontrollpanelen. Om Home Assistant avvisar begäran eller saknar stöd lämnas kontrollpanelen oförändrad. |
| **Dölj Androids systemfält** (på som standard)                     | Döljer Androids status- och navigeringsfält så att kontrollpanelen visas från kant till kant. Svep från en kant för att visa fälten. Gäller bara den inbyggda renderaren.                                                                                                                                                                    | Hindrar ingen från att lämna appen och döljer inte Home Assistants egna menyer eller navigering.                                                                                                   |
| **Lås Android till instrumentpanelen** (av som standard)           | När rootåtkomst och nätverksfelsökning är tillgängliga döljs Androids systemfält. Panelen återgår till den valda kontrollpanelen inom ungefär tre sekunder när någon öppnar en annan app eller vyn med senaste appar. Det motverkar att någon lämnar appen av nyfikenhet, men ger inget skydd mot den som avsiktligt försöker kringgå låset. | Ändrar inte hur kontrollpanelen ser ut. Saknar effekt utan rootåtkomst. Efter en omstart finns 60 sekunder för återställning innan det sparade låset aktiveras igen.                               |

För en renare vy kan du slå på **Dölj navigeringen i Home Assistant (inbyggt)** när ingen längre behöver Home Assistants navigering på panelen. **Dölj Androids systemfält** är redan på. Använd bara **Lås Android till instrumentpanelen** om du vill motverka att någon lämnar appen av nyfikenhet. Testa först hur du kan komma ur låset via sidan **Konfigurera**, reglaget i Home Assistant, `adb`, sju snabba tryck i övre vänstra hörnet eller tidsfönstret utan lås efter en omstart.

Med både panelappen och integrationen i version 1.1 kan du ange gemensamma värden under **Alla paneler → Inställningar → Inbyggd renderare** i Panel Assistant. De gäller kontrollpanelens tema, återgång vid inaktivitet, Androids systemfält och Home Assistants navigering. En panel kan ha ett eget värde för var och en av inställningarna och återställa det till det gemensamma värdet. I Panel Assistant 1.1 finns **Dölj Androids systemfält** även som en konfigurationsentitet på panelens enhet i Home Assistant. Entiteten är inaktiverad när den skapas.

<a id="entity-filter"></a>

## Entitetsfilter

:::caution
Den automatiska inlärningen kan inte fastställa alla beroenden som ett anpassat kort eller en dynamisk mall har. Om entitetsuppsättningen är ofullständig kan kort försvinna eller visa gamla uppgifter. Granska vilka entiteter som har lärts in när du ändrar kontrollpanelen och se till att du vet hur du stänger av filtret.
:::

Filtret gäller bara den inbyggda renderaren. Det ändrar gränssnittets prenumeration på Home Assistant så att Home Assistant filtrerar tillstånden innan de serialiseras och skickas till panelen. Andra appar för kontrollpanelen påverkas inte. [Prestanda](/sv/manage/performance/) förklarar varför det här brukar ge störst förbättring på en långsam panel.

<a id="automatic-workflow"></a>

### Automatisk inlärning

Gör så här på paneler där entitetsfiltreringen hanteras lokalt.

1. Välj **Besök** på panelens enhetssida i Home Assistant. Öppna **Konfigurera** och sedan **Kontrollpanel**. Välj **Inbyggd renderare (Panel Assistant)** och slå på **Entitetsfiltrering**.
2. Öppna fliken **Entiteter** och välj **Genomsök instrumentpanelen nu**.
3. Besök varje flik på kontrollpanelen och använd dess reglage, popupfönster och villkorsstyrda innehåll. Då kan panelen se vad de är beroende av medan de körs.
4. Granska listorna över aktuella, föreslagna och uteslutna entiteter. Fäst dem som används indirekt i anpassade kort eller mallar och åtgärda eventuella anmärkningar från entitetsfiltrets kontroller ovanför tabellerna.
5. Välj **Använd policyns entitetsuppsättning** när förslaget är klart. Panelen visar antalet entiteter före och efter ändringen, ber dig bekräfta och läser sedan in kontrollpanelen på nytt med den filtrerade prenumerationen.

![Fliken Entiteter i panelens webbgränssnitt visar filtret för entitetsprenumerationen, de entiteter som ingår nu och de föreslagna entiteterna](/screenshots/ui-entities-dark.png)

Sidan **Entiteter** förklarar varför varje entitet hittades och sparar vilka du har fäst eller uteslutit manuellt. Breda eller dynamiska regler som panelen känner igen visas tills du rättar dem eller uttryckligen väljer hur du vill gå vidare. Det kan finnas beteenden som panelen inte känner igen, så testa varje flik på kontrollpanelen efter att du slagit på filtret. Om något saknas stänger du av **Entitetsfiltrering** på sidan **Konfigurera** och laddar om kontrollpanelen innan du ändrar förslaget.

<a id="when-the-panel-holds-the-dashboard"></a>

### När panelen väntar med att öppna kontrollpanelen

Om automatisk filtrering är på och filtret inte är klart kan den inbyggda renderaren visa en vänteskärm på panelen innan kontrollpanelen öppnas. Om vänteläget fortfarande är aktivt efter ungefär 90 sekunder kan renderaren öppna kontrollpanelen utan filter medan den fortsätter att kontrollera filtret i bakgrunden. Kraven på inloggning i Home Assistant och kompatibilitet gäller fortfarande. På paneler där entitetsfiltrering hanteras lokalt görs nya försök med allt längre väntetid om den första genomsökningen inte är klar eller har misslyckats. Om Home Assistant avvisar panelens inloggningsuppgifter visar panelen inloggningsinstruktioner. Om genomsökningen hittar en regel som den inte kan avgränsa, exempelvis en kontrollpanel som skapas av en strategi eller en väljare utan tydlig avgränsning, kan panelen be dig att ignorera regler som får hoppas över och fortsätta, stänga av filtret eller granska reglerna på sidan **Entiteter**. Du kan välja på panelen eller från en annan enhet i nätverket. Välj **Besök** på panelens enhetssida i Home Assistant och öppna **Entiteter**, exempelvis på `http://<panel>:8888/entities` med standardporten. Adressen visas också på vänteskärmen.

Medan genomsökningen väntar på ditt beslut undviker panelen att genomsöka katalogen om och om igen. Efter fem minuter kontrollerar den först om kontrollpanelen har ändrats. Därefter ökar intervallet upp till en timme. Panelen kan genomsöka på nytt om kontrollpanelens konfiguration eller kontots standardval ändras, om du fattar ett beslut eller om panelens Home Assistant-inställningar ändras.

En uppdatering av panelappen kan kräva en ny genomsökning av en kontrollpanel som redan använder ett filter. Om genomsökningen hittar regler som får ignoreras kan panelen registrera dem som ignorerade och fortsätta visa kontrollpanelen med filter, förutsatt att alla entiteter i den tidigare godkända uppsättningen kan behållas och att ingen blockerande regel finns kvar. De ignorerade reglerna visas fortfarande på sidan **Entiteter**, där de kan aktiveras igen. Den här återhämtningen gäller bara genomsökningar som krävs av uppdateringen. Regler som inte får ignoreras, till exempel en kontrollpanel som är för stor för att analyseras, kan fortfarande utlösa vänteläget.

<a id="templates-and-manual-pins"></a>

### Mallar och manuellt fästa entiteter

Panelappen kör inte de kontrollpanelmallar som Home Assistant bearbetar på servern. Den kan därför inte veta vilka entiteter en mall returnerar. Panelen gissar inte, utan skiljer på två typer av entiteter som en mall använder.

Om mallen bara **läser** en entitet, till exempel för att testa dess tillstånd i ett villkor, behöver du inte göra något. Home Assistant bearbetar själv mallen och skickar resultatet över en separat prenumeration som filtret inte påverkar. De entiteterna ska saknas i listorna på sidan **Entiteter**. Om du lägger till dem blir prenumerationen större utan att något blir bättre.

Entiteter som en mall **returnerar** blir däremot kort på kontrollpanelen. Korten läser deras tillstånd via den filtrerade prenumerationen, så entiteterna måste ingå i den. Panelen kan inte hitta dem utan att köra mallen. Om du väljer att fortsätta förbi en kontroll av hur entiteterna hittas läggs de inte heller till. Valet låter bara de automatiska uppdateringarna fortsätta utan dem.

Fäst en entitet genom att skriva en del av namnet eller ID:t i sökrutan överst på sidan **Entiteter**. Sökningen omfattar hela Home Assistant-katalogen som synkroniserats till panelen, även entiteter som genomsökningen inte har hittat. Antalet träffar visas för varje tabell. Välj **Fäst** för varje entitet du behöver. Manuella fästen finns kvar tills du tar bort dem, även efter ändringar och nya genomsökningar.

<a id="reset-learned-data"></a>

### Rensa inlärda data

Välj **Rensa inlärda data** på sidan **Entiteter** om gamla uppgifter om kontrollpanelen eller tidigare manuella beslut gör att förslaget blir missvisande. När du bekräftar rensas uppgifterna om vilka entiteter kontrollpanelen använder och underlaget för dem, manuella fästen och uteslutningar samt beslut om att ignorera säkerhetskontroller. Det aktiva filtret som redan fungerar och Home Assistant-katalogen där namn till förslaget hämtas behålls. Om inlärning är på startas en ny genomsökning. Det bygger upp ett nytt förslag utan att direkt göra prenumerationen lika bred som alla tillstånd i Home Assistant.

<a id="theming"></a>

## Tema

**Tema för instrumentpanelen** (under **Konfigurera** och sedan **Inbyggd renderare**) avgör vem som väljer mellan ljust och mörkt:

- **Följ Home Assistant** (standard) lämnar valet till Home Assistant. Panelen anger bara ett utgångsläge. På Android 13 och senare följer det systeminställningen direkt när den ändras. På Android 10 till 12 följer det systeminställningen vid inläsning. På Android 9 och tidigare bestäms det av **Mörkt läge** (under **Konfigurera** och sedan **Skärm**). Ett tema som väljs i Home Assistant har företräde.
- **Omgivningsljus** väljer ljust eller mörkt efter den rumsmodell som används för automatisk ljusstyrka. Automatisk ljusstyrka måste vara på. Innan användbara mätvärden finns följer renderaren Home Assistant. Läget ändras först när rummet har varit tillräckligt ljust eller mörkt i en hel minut.
- **Mörkt** och **Ljust** låter panelen bestämma. Det är användbart om du vill ha samma utseende hela tiden på en väggpanel.

När panelen tvingar fram ett läge ändras bara ljust eller mörkt. Det valda temats namn och anpassade färger behålls. Om du byter tillbaka till **Följ Home Assistant** återställs föregående läge, eller Automatiskt om inget läge var valt. Läget som tvingas fram av panelen sparas aldrig på Home Assistant-kontot.

Ett namngivet Home Assistant-tema som bara har ett läge kan fortfarande bestämma utseendet. Om Home Assistant åsidosätter det läge panelen begär visas det på kortet **Driftdiagnostik** i panelens webbgränssnitt och i rapporten `/diag` på raden `[renderer]` som `theme_overridden=true`.

Panelens webbgränssnitt har ett separat tema och följer alltid webbläsaren där det visas.

<a id="using-a-separate-dashboard-app-instead"></a>

## Använd en separat app för kontrollpanelen

Om panelen behöver en av funktionerna under [Begränsningar](#limits) öppnar du sidan **Konfigurera** och väljer den andra installerade appen under **Instrumentpanelens app**. Spara ändringen för att byta app. Välj den andra appen uttryckligen eftersom **automatiskt** (**<span lang="en">auto</span>** i version 1.0.7) använder den inbyggda renderaren när den är redo.

<a id="limits"></a>

## Begränsningar

- **En Home Assistant-server per kontrollpanel.** Den inbyggda renderaren tar inte emot Companion-appens Android-pushnotiser. Med både panelappen och integrationen i version 1.1 stöder den [notiskort på panelen](/sv/manage/notifications/), med en lokal notissignal på paneler som stöder det. För flera servrar eller pushnotiser från Companion behöver du en separat app med stöd för dessa funktioner. På en panel med mikrofon sköter panelens egen [röstassistent](/sv/manage/voice-assistant/) röststyrning med Assist oavsett vilken app som visar kontrollpanelen.
- **Ingen filväljare och ingen uppspelning via casting.** Den inbyggda renderaren kan visa videor på kontrollpanelen i helskärm.
- En **kompatibel system-WebView** behövs fortfarande för att visa Home Assistants gränssnitt. En föråldrad WebView ger en statusvarning i webbgränssnittet. Uppdatera enligt [metoden för din panel](/sv/hardware/guides/update-the-webview/).
- Både inloggning via webbläsaren och den avancerade icke-interaktiva installationen fungerar utan rootåtkomst.
