---
title: Röstassistent
description: Använd panelens mikrofon som en Assist-satellit i Home Assistant. Väckningsord, röstflöden, utrop och felsökning.
---

En panel med mikrofon kan fungera som en [Assist-satellit](https://www.home-assistant.io/voice_control/) för Home Assistant. Den lyssnar efter ett väckningsord, strömmar ditt kommando till Home Assistant och läser upp svaret i panelens högtalare. Du behöver inte lägga till en separat enhet. Satelliten är en `assist_satellite.<panel>`-entitet på panelens befintliga enhet i Home Assistant och använder samma anslutning för ljudet.

:::note
Kortet **Röst** visas om enhetsprofilen anger att det finns en mikrofon. Det visas också om Android rapporterar en inbyggd mikrofon och profilen inte anger något om den. En mikrofon som inte har verifierats måste klara panelens inspelningstest innan den börjar lyssna. Om profilen uttryckligen anger att mikrofon saknas visas inte kortet.
:::

<a id="turn-it-on"></a>

## Slå på röstassistenten

Röstassistenten är på som standard vid en ny installation om enhetsprofilen anger att panelen har en mikrofon. Sparade inställningar behålls. Om kortet **Röst** visas på en annan panel kan du slå på **Röstassistent** där. Stäng av inställningen om du vill att panelen ska sluta lyssna efter väckningsord.

1. Välj **Besök** på panelens enhetssida i Home Assistant och öppna sedan **Konfigurera** (till exempel från `http://<panel>:8888/` med standardporten).
2. Slå på **Röstassistent** på kortet **Röst**.
3. Markera de väckningsord som panelen ska lyssna efter under **Väckningsord**.
4. Välj vilket Assist-flöde varje markerat väckningsord ska använda under **Röstflöden per väckningsord**.

När röstassistenten är av släpper den sina reservationer av mikrofonen. När en ansluten, kompatibel panel rapporterar att röstassistenten är av inaktiverar Panel Assistant-integrationen panelens Assist-satellitentitet i Home Assistant. En annan aktiv funktion, till exempel rumsljudet från en kamera, kan fortfarande använda mikrofonen.

<a id="wake-words-and-pipelines"></a>

## Väckningsord och röstflöden

Panelen har fyra väckningsord från början: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** och **Alexa**. Flera kan vara aktiva samtidigt. Du kan koppla dem till olika Assist-flöden, så att panelen till exempel svarar på olika språk eller använder olika konversationsagenter beroende på ordet. Med standardvalet används det flöde som Home Assistant för närvarande föredrar. Om ett valt flöde senare tas bort återgår ordet också till det föredragna flödet.

Du kan även ändra aktiva väckningsord i Home Assistant. Satellitens egna inställningar, under **Inställningar → Röstassistenter** eller på panelens enhetssida, visar samma lista och sparar ändringar på panelen. Välj vilket flöde varje väckningsord ska använda på panelens konfigurationssida.

Panelen känner själv igen väckningsorden, utan hjälp från molnet eller Home Assistant-servern. Den börjar skicka ljud till Home Assistant först när den hör ett väckningsord och fortsätter bara medan taligenkänningen tar emot ditt kommando. Överföringen upphör så snart Home Assistant meddelar att kommandot är slut.

Vill du använda ett annat väckningsord? Se [egna väckningsord](/sv/manage/custom-wake-words/).

<a id="what-the-panel-shows"></a>

## Det här visar panelen

En kort ljudsignal och en ring som breder ut sig visar när panelen hör ett väckningsord. Medan panelen lyssnar, tänker eller svarar får skärmens kanter en svag färg som pulserar långsamt. Färgen visar vilket röstflöde som svarar. Panel Assistant tilldelar varje flöde en färg första gången någon panel använder det och behåller den, så att samma flöde har samma färg på alla paneler i hemmet. Du behöver inte ställa in något.

Om flödets konversationsagent ställer en följdfråga börjar panelen lyssna igen automatiskt. Du behöver inte upprepa väckningsordet.

<a id="announcements-and-starting-a-conversation"></a>

## Gör ett utrop eller starta ett samtal

När röstassistenten är på läser `assist_satellite.announce` upp ett meddelande på panelen från valfri automation eller valfritt skript, vid behov med en kort ljudsignal först. `assist_satellite.start_conversation` läser upp en fråga och lyssnar sedan efter svaret. Home Assistant tillåter det bara med en konversationsagent som själv kan starta ett samtal. Den inbyggda Home Assistant-agenten har inget sådant stöd. Båda åtgärderna kräver att röstassistenten är på. Se [talsyntes](/sv/manage/text-to-speech/#play-an-announcement-with-the-voice-assistant-on) för det enklare REST-alternativet på paneler utan mikrofon.

<a id="several-assistants-in-one-room"></a>

## Flera assistenter i samma rum

Om två satelliter på samma Home Assistant-instans hör samma väckningsfras inom två sekunder filtrerar Home Assistant bort dubbletten så att bara en svarar. Det gäller alla satelliter på instansen och oavsett vilket område de tillhör, även en panel och en annan typ av satellit som du redan har. Ge enheterna olika väckningsord om du vill välja vilken som svarar i ett delat rum.

<a id="the-dashboards-own-assist-button"></a>

## Kontrollpanelens egen Assist-knapp

Från och med panelappen 1.1.0 kan du starta panelens röstassistent via antingen HTTP eller HTTPS med Home Assistants egen Assist-knapp, när **Röstassistent** är på och mikrofonen går att använda. Om panelen saknar inbyggt stöd för Assist visar Home Assistant sin egen Assist-dialog.

Inspelning i webbläsaren kräver att Home Assistant laddas via HTTPS. Endast sidor från samma webbursprung som Home Assistant får använda mikrofonen. Sidor från andra ursprung kan inte spela in ljud ens om de är inbäddade i kontrollpanelen. Lyssningen efter väckningsord pausas medan en sida spelar in och återupptas när den slutar.

Stäng av **Instrumentpanelens mikrofon** under **Konfigurera → Kontrollpanel** för att stoppa inspelning i webbläsaren. Inställningen styr bara webbläsarens inspelning.

<a id="settings"></a>

## Inställningar

Kortet **Röst** har fler inställningar än listan med väckningsord.

- **Känslighet för väckningsord:** Låg, Normal eller Hög. Hög sänker modellens tröskel, så att panelen reagerar lättare men också oftare kan väckas av misstag. Låg kräver en tydligare träff.
- **Mikrofonförstärkning (dB):** Förstärker bara ljudet som skickas till Home Assistant för transkribering. Ljudet som analyseras för väckningsord påverkas inte. Höj värdet om väckningsordet fungerar men panelen missar eller missuppfattar kommandon från andra sidan rummet.
- **Ljudkälla:** Den ljudkälla i Android som används för mikrofoninspelningen. Behåll standardvärdet `voice_recognition` om du inte har fått andra instruktioner.

<a id="troubleshooting"></a>

## Felsökning

**Panelen vaknar aldrig.** Kontrollera att **Röstassistent** är på och att ordet du säger är markerat under **Väckningsord**. Prova **Hög** under **Känslighet för väckningsord** och tala från platsen där du normalt använder panelen, på normalt avstånd från mikrofonen.

**Panelen vaknar men förstår inte kommandot.** Höj **Mikrofonförstärkning (dB)** lite och försök igen. Det påverkar bara ljudet som skickas för transkribering och gör inte i sig att panelen vaknar lättare. När du tränar ett eget väckningsord kan du också se nära träffar och deras poäng i panelloggen. På så sätt ser du hur nära ett missat väckningsord var att utlösa panelen. Se [egna väckningsord](/sv/manage/custom-wake-words/#testing-and-tuning).

**Satellitentiteten är otillgänglig eller inaktiverad.** Kontrollera att panelen är ansluten till Home Assistant och att **Röstassistent** är på. Från och med version 1.0.0 av både panelappen och integrationen kan du slå på röstassistenten på en ansluten, kompatibel panel genom att aktivera Assist-satellitentiteten igen i Home Assistant. Det fungerar när integrationen inaktiverade entiteten för att röstassistenten var av. Du kan också slå på **Röstassistent** på panelens sida **Konfigurera** om alternativet finns där.
