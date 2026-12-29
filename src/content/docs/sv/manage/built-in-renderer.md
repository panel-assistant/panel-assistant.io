---
title: Den inbyggda renderaren
description: Konfigurera hur panelappen visar kontrollpanelen, filtrera entiteter och åtgärda fel.
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

Panelappen visar själv din Home Assistant-kontrollpanel, så du behöver ingen separat app för kontrollpanelen. Den guidade konfigurationen väljer den inbyggda renderaren åt dig.

<a id="setting-it-up"></a>

## Konfigurera renderaren

På en ny eller återställd panel:

1. Välj **Konfigurera** på panelen eller öppna konfigurationssidan från en dator eller telefon. Med standardporten är adressen `http://<panel>:8888/setup`.
2. Logga in på Home Assistant på panelens skärm eller i webbläsaren på datorn eller telefonen.
3. Välj kontots standardval, en kontrollpanel eller en viss flik på en kontrollpanel.
4. Om guiden frågar om entitetsfiltrering väljer du om du vill använda [entitetsfiltret](#entity-filter).

På en panel som redan är konfigurerad:

1. Välj **Besök** på panelens enhetssida i Home Assistant och öppna sedan **Konfigurera**.
2. Under **Anslutning till Home Assistant** anger du Home Assistant-adressen och väljer **Logga in via webbläsaren**. Det fungerar utan rootåtkomst.
3. Visa de avancerade inställningarna på kortet **Kontrollpanel**.
4. Under **App för kontrollpanelen** väljer du **Inbyggd renderare (Panel Assistant)**.

Om kontrollpanelen visas i fel storlek ändrar du **Zoom (%)**, en avancerad inställning med standardvärdet 100 %, eller läser om [visningsstorlek](/sv/manage/display-sizing/).

Om du vill att panelen ska återgå till startinstrumentpanelen när ingen rör vid skärmen ställer du in **Återgå till start vid inaktivitet (min)** på kortet **Inbyggd renderare**. `0` stänger av funktionen. Med **Startinstrumentpanel** på kortet **Kontrollpanel** väljer du vilken instrumentpanel den ska återgå till.

<a id="show-a-page-you-built-yourself"></a>

## Visa en sida du har byggt själv

Panelen kan visa din egen webbsida i en vanlig Home Assistant-instrumentpanel. Det gör du med Home Assistants inbyggda kort **Webbsida** utan att installera något extra.

1. Lägg sidan i mappen `www` i din Home Assistant-konfiguration, till exempel som `www/hallway.html`. Om du behövde skapa mappen startar du om Home Assistant.
2. Lägg till en vy på en instrumentpanel i Home Assistant och ställ in **Layout** på **Panel (ett enda kort)**.
3. Lägg till ett kort av typen **Webbsida** i vyn med adressen `/local/hallway.html`.
4. På panelens konfigurationssida väljer du instrumentpanelen under **Startinstrumentpanel**. Ange vid behov vilken vy som ska visas via alternativet för anpassad sökväg.

Sidan fyller instrumentpanelen under Home Assistants översta fält, och [panelaviseringar](/sv/manage/notifications/) visas fortfarande ovanpå sidan.

Alla som kan nå din Home Assistant-instans kan öppna filer i `www` utan att logga in. Lägg därför inte in lösenord eller åtkomsttoken på sidan. Om sidan läser Home Assistant-entiteter via instrumentpanelen och [entitetsfiltret](#entity-filter) är aktiverat ska du fästa de entiteterna.

<a id="entity-filter"></a>

## Entitetsfilter

Med filtret skickar Home Assistant bara de entiteter som kontrollpanelen använder till panelen. Det brukar ge [störst förbättring på en långsam panel](/sv/manage/performance/). Filtret fungerar bara med den inbyggda renderaren.

Filtret kan missa entiteter som anpassade kort eller mallar behöver. Då kan kort försvinna eller visa gamla uppgifter. För att få alla entiteter igen stänger du av **Entitetsfiltrering** på sidan Konfigurera om inställningen visas och läser in kontrollpanelen på nytt. Om Panel Assistant 1.1 hanterar filtret fäster du i stället den saknade entiteten.

<a id="automatic-workflow"></a>

### Automatiskt arbetsflöde

1. Välj **Besök** på panelens enhetssida och öppna sedan **Konfigurera**. Slå på **Entitetsfiltrering** på kortet **Inbyggd renderare**. Om inställningen saknas följer du anvisningarna för Panel Assistant 1.1 nedan.
2. Öppna fliken **Entiteter** och välj **Genomsök kontrollpanelen nu**. Om fliken saknas följer du samma anvisningar för 1.1.
3. Besök varje flik på kontrollpanelen och använd dess reglage, popupfönster och villkorsstyrda innehåll.
4. Granska listorna över aktuella och föreslagna entiteter samt entiteter som inte längre används eller ger många onödiga uppdateringar. Åtgärda eventuella anmärkningar från entitetsfiltrets kontroller ovanför tabellerna.
5. Sök efter varje entitet som anpassade kort eller mallar använder indirekt och välj **Fäst** för den.
6. Om knappen bredvid **Genomsök kontrollpanelen nu** heter **Aktivera automatiska uppdateringar** eller **Tillämpa regeluppsättningen** väljer du den och bekräftar. **Prenumerationen är aktuell** betyder att filtret redan används.
7. Testa varje flik på kontrollpanelen och fäst entiteten för det som saknas. Granska listorna igen varje gång du ändrar kontrollpanelen.

![Fliken Entiteter i panelens webbgränssnitt visar filtret för entitetsprenumerationen, de entiteter som ingår nu och de föreslagna entiteterna](/screenshots/ui-entities-dark.png)

Med Panel Assistant 1.1 och panelappen 1.1 kan Panel Assistant ta över när **Entitetsfiltrering** är på. Då försvinner fliken **Entiteter** och inställningen **Entitetsfiltrering**.

Öppna **Panel Assistant** i sidofältet, gå till **Alla paneler → Entitetsfilter** och välj kontrollpanelen. Om ett kort försvinner eller slutar uppdateras [fäster du dess entitet där](/sv/manage/performance/#if-panel-assistant-manages-the-filter).

<a id="templates-and-manual-pins"></a>

### Mallar och manuellt fästa entiteter

Fäst varje entitet som en mall returnerar som ett kort. Panelen kan inte hitta dem själv, och de läggs inte till om du väljer att fortsätta förbi en kontroll av entitetsfiltret. Entiteter som en mall bara läser behöver du inte fästa.

<a id="when-the-panel-holds-the-dashboard"></a>

### När panelen väntar med att öppna kontrollpanelen

Panelen kan visa en vänteskärm medan filtret inte är klart. Efter ungefär 90 sekunder kan den öppna kontrollpanelen utan filter och fortsätta kontrollera filtret i bakgrunden.

Panelen kan be dig att fatta ett beslut. Du kan ignorera de regler som får hoppas över och fortsätta, stänga av filtreringen eller granska reglerna. För att granska dem väljer du **Öppna entitetsinställningar** eller öppnar `http://<panel>:8888/entities` från en annan enhet.

Du kan aktivera ignorerade regler igen på sidan Entiteter. Efter en uppdatering av panelappen kan panelen själv ignorera vissa regler.

<a id="reset-learned-data"></a>

### Rensa inlärda data

Om förslagen är missvisande väljer du **Rensa inlärda data** på sidan Entiteter. Då tas alla manuella fästningar och uteslutningar, ignorerade säkerhetsbeslut och allt som panelen har lärt sig om kontrollpanelen bort. Det aktiva filtret behålls.

<a id="startup-and-recovery"></a>

## Start och återställning

Svep nedåt från skärmens översta kant för att läsa in kontrollpanelen på nytt. I panelappen 1.0 sveper du två gånger snabbt för en fullständig omladdning.

| Vad du ser                                                                                                                 | Vad du ska göra                                                                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Återansluter till Home Assistant…** eller ett meddelande om att Home Assistant håller på att stängas av eller är offline | Vänta. Panelen fortsätter att försöka ansluta.                                                                                                                                                   |
| Inloggningsinstruktioner                                                                                                   | Home Assistant avvisade inloggningen. Följ instruktionerna.                                                                                                                                      |
| **Home Assistant måste uppdateras**                                                                                        | Uppdatera Home Assistant till 2026.4.2 eller senare och välj sedan **Försök igen**.                                                                                                              |
| **Panelens webbvisare är för gammal**                                                                                      | [Uppdatera WebView](/sv/hardware/guides/update-the-webview/). Starta om panelen om meddelandet finns kvar. Det räcker inte att välja **Försök igen** för att panelen ska upptäcka en ny WebView. |
| Administratörens startskärm i stället för kontrollpanelen                                                                  | Kontrollpanelens sida kraschade upprepade gånger. Se [felsökning](/sv/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).                                       |

<a id="dashboard-appearance-and-the-android-lock"></a>

## Kontrollpanelens utseende och Android-låset

De här reglagen finns bland de avancerade inställningarna på sidan Konfigurera:

| Alternativ på sidan Konfigurera                                    | Vad det gör                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dölj navigeringen i Home Assistant (inbyggt)** (av som standard) | Ber Home Assistant att dölja sin navigering. Gäller bara den inbyggda renderaren. Låser inte Android.                                                                                                                                                                                                                                                                                               |
| **Dölj Androids systemfält** (på som standard)                     | Döljer Androids status- och navigeringsfält. Svep från en kant för att visa fälten. Gäller bara den inbyggda renderaren. Hindrar ingen från att lämna appen.                                                                                                                                                                                                                                        |
| **Lås Android till kontrollpanelen** (av som standard)             | Döljer Androids systemfält och återgår till kontrollpanelen inom ungefär tre sekunder när någon öppnar en annan app eller vyn med senaste appar. Kräver [rootåtkomst och nätverksfelsökning](/sv/hardware/guides/root-access/) och saknar effekt utan rootåtkomst. Avskräcker från tillfällig användning av andra appar men är ingen säkerhetsspärr mot den som är fast besluten att kringgå låset. |

Slå på **Dölj navigeringen i Home Assistant (inbyggt)** först när ingen längre behöver den navigeringen på panelen.

Innan du slår på **Lås Android till kontrollpanelen** testar du hur du kan komma ur låset:

- via sidan Konfigurera
- med reglaget **Android-lås för kontrollpanelen** på panelens enhet i Home Assistant, som du först behöver aktivera eftersom det är inaktiverat när det skapas
- med `adb`
- med sju snabba tryck i övre vänstra hörnet, som stänger av låset
- under de 60 sekunder efter en omstart då panelen är olåst innan låset aktiveras igen.

Med både panelappen och integrationen i version 1.1 kan du ange gemensamma värden under **Alla paneler → Inställningar → Inbyggd renderare**. De gäller kontrollpanelens tema, återgång vid inaktivitet, Androids systemfält och Home Assistants navigering. En panel kan behålla sitt eget värde.

<a id="gestures"></a>

## Gester

I Panel Assistant 1.1 med panelappen 1.1 använder du kortet **Gester** under **Alla paneler → Inställningar**. Där anger du vad varje gest gör på alla paneler. För att ändra en enskild panel väljer du **Ange för den här panelen** på kortet **Gester** på panelens sida Konfigurera.

Som standard har bara svepet ned från överkanten en åtgärd. Du kan ställa in följande gester:

- svep ned från överkanten eller in från vänster eller höger kant
- svep med två fingrar åt valfritt håll eller dubbeltryck med två fingrar
- tryck och håll kvar i valfritt hörn
- vinka.

En gest kan byta vy på kontrollpanelen, öppna en kontrollpanel eller läsa in den på nytt, styra skärmen eller ljusstyrkan eller starta Assist. Den kan också tända eller släcka lamporna i panelens område, köra ett skript eller en automation i Home Assistant eller skicka en gesthändelse.

Du kan inte ändra svep upp från nederkanten, sju tryck i övre vänstra hörnet eller beröring för att väcka skärmen.

<a id="theming"></a>

## Tema

Ställ in **Tema för kontrollpanelen** på sidan Konfigurera under **Inbyggd renderare**:

- **Följ Home Assistant** (standard) låter Home Assistant välja mellan ljust och mörkt.
- **Omgivningsljus** följer ljuset i rummet och kräver att automatisk ljusstyrka är på. Läget ändras först när rummet har varit ljust eller mörkt i en hel minut.
- **Mörkt** och **Ljust** ger ett fast utseende.

Med **Följ Home Assistant** beror utgångsläget på Android-versionen:

- **Android 13 och senare:** följer systeminställningen direkt när den ändras.
- **Android 10 till 12:** följer systeminställningen när kontrollpanelen läses in.
- **Android 9 och tidigare:** följer reglaget **Mörkt läge** på sidan Konfigurera under **Skärm**.

Home Assistant kan fortfarande åsidosätta panelens val, till exempel med ett tema som bara har ett läge.

<a id="limits"></a>

## Begränsningar

- Renderaren kräver **Home Assistant 2026.4.2 eller senare**.
- Den kräver en [aktuell version av Android System WebView](/sv/hardware/guides/update-the-webview/) med stöd för en WebMessage-lyssnare och skript vid dokumentstart.
- Den visar en Home Assistant-server per kontrollpanel.
- Den tar inte emot Companion-appens Android-pushnotiser. Med både panelappen och integrationen i version 1.1 stöder den [notiskort på panelen](/sv/manage/notifications/).
- Den saknar filväljare och stöd för uppspelning via casting. Videor på kontrollpanelen kan visas i helskärm.
- HTTPS med en privat certifikatutfärdare fungerar när du har installerat utfärdarens certifikat på panelen.

[Röststyrning med Assist](/sv/manage/voice-assistant/) fungerar med alla appar för kontrollpanelen på en panel med mikrofon.

<a id="using-a-separate-dashboard-app-instead"></a>

## Använd en separat app för kontrollpanelen

Använd en separat app om du behöver flera Home Assistant-servrar eller pushnotiser från Companion.

1. Öppna sidan Konfigurera och visa de avancerade inställningarna på kortet **Kontrollpanel**.
2. Under **App för kontrollpanelen** väljer du den andra installerade appen. Ändringen gäller direkt. Välj inte **Automatiskt**, som använder den inbyggda renderaren när den är redo.
