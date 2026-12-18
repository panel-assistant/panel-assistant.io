---
title: Röstassistent
description: Använd panelens mikrofon som röstassistent för Assist i Home Assistant. Väckningsord, röstflöden, utrop och felsökning.
---

En panel med mikrofon kan fungera som röstassistent för [Assist](https://www.home-assistant.io/voice_control/) i Home Assistant. Den lyssnar efter ett väckningsord, strömmar ditt kommando till Home Assistant och läser upp svaret i panelens högtalare. Du behöver inte lägga till en separat enhet. Röstassistenten är en `assist_satellite.<panel>`-entitet på panelens befintliga enhet i Home Assistant och använder samma anslutning för ljudet.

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

När röstassistenten är av släpper den sina reservationer av mikrofonen. När en ansluten, kompatibel panel rapporterar att röstassistenten är av inaktiverar Panel Assistant-integrationen panelens Assist-entitet i Home Assistant. En annan aktiv funktion, till exempel rumsljudet från en kamera, kan fortfarande använda mikrofonen.

<a id="wake-words-and-pipelines"></a>

## Väckningsord och röstflöden

Panelen har fyra väckningsord från början: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** och **Alexa**. Flera kan vara aktiva samtidigt. Du kan koppla dem till olika Assist-flöden, så att panelen till exempel svarar på olika språk eller använder olika konversationsagenter beroende på ordet. Med standardvalet används det flöde som Home Assistant för närvarande föredrar. Om ett valt flöde senare tas bort återgår ordet också till det föredragna flödet.

Du kan även ändra aktiva väckningsord i Home Assistant. Assist-entitetens egna inställningar, under **Inställningar → Röstassistenter** eller på panelens enhetssida, visar samma lista och sparar ändringar på panelen. Välj vilket flöde varje väckningsord ska använda på panelens konfigurationssida.

Panelen känner själv igen väckningsorden, utan hjälp från molnet eller Home Assistant-servern. Den börjar skicka ljud till Home Assistant först när den hör ett väckningsord och fortsätter bara medan taligenkänningen tar emot ditt kommando. Överföringen upphör så snart Home Assistant meddelar att kommandot är slut. Undantaget är **Spara ljudklipp före väckning**. Med funktionen på skickar panelen också de 3 sekunderna med ljud före varje väckning som startar ett samtal, så att du kan höra vad panelen reagerade på ([Ljudklipp före väckning](#ljudklipp-före-väckning)).

Vill du använda ett annat väckningsord? Se [egna väckningsord](/sv/manage/custom-wake-words/).

<a id="what-the-panel-shows"></a>

## Det här visar panelen

En kort ljudsignal och en ring som breder ut sig visar när panelen hör ett väckningsord. Medan panelen lyssnar, tänker eller svarar får skärmens kanter en svag färg som pulserar långsamt. Färgen visar vilket röstflöde som svarar. Panel Assistant tilldelar varje flöde en färg första gången någon panel använder det och behåller den, så att samma flöde har samma färg på alla paneler i hemmet. Du behöver inte ställa in något.

Om flödets konversationsagent ställer en följdfråga börjar panelen lyssna igen automatiskt. Du behöver inte upprepa väckningsordet.

I Panel Assistant 1.1 kan panelen börja läsa upp svaret så fort det första ljudet kommer, när Home Assistant strömmar det. Om konversationsagenten ställer en följdfråga börjar panelen lyssna igen när svaret har spelats upp.

<a id="announcements-and-starting-a-conversation"></a>

## Gör ett utrop eller starta ett samtal

När röstassistenten är på läser `assist_satellite.announce` upp ett meddelande på panelen från valfri automation eller valfritt skript, vid behov med en kort ljudsignal först. `assist_satellite.start_conversation` läser upp en fråga och lyssnar sedan efter svaret. Home Assistant tillåter det bara med en konversationsagent som själv kan starta ett samtal. Den inbyggda Home Assistant-agenten har inget sådant stöd. Båda åtgärderna kräver att röstassistenten är på. På paneler utan mikrofon, eller när röstassistenten är av, kan du använda panelens mediaspelare med valfri talsyntesröst. Se [talsyntes](/sv/manage/text-to-speech/#use-a-text-to-speech-voice).

## Andra spelare i rummet

I Panel Assistant 1.1 finns **Sänk volymen för andra spelare i området medan panelen lyssnar** i steget **Röst** i panelens inställningar i Home Assistant. Inställningen är på som standard. Mediaspelare från alla integreringar som spelar i panelens område får sänkt volym eller tystas under samtalet. Därefter återställs ljudet. Bara panelen som vann väckningen sänker ljudet för de andra spelarna.

<a id="several-assistants-in-one-room"></a>

## Flera assistenter i samma rum

Om två enheter rapporterar samma väckningsord till Assist på samma Home Assistant-instans inom två sekunder ignorerar Assist den andra rapporten. Det gäller även om enheterna tillhör olika områden. Ge dem olika väckningsord för att välja vilken enhet som svarar.

<a id="the-dashboards-own-assist-button"></a>

## Kontrollpanelens egen Assist-knapp

Från och med panelappen 1.1 kan du starta panelens röstassistent via antingen HTTP eller HTTPS med Home Assistants egen Assist-knapp, när **Röstassistent** är på och mikrofonen går att använda. Om panelen saknar inbyggt stöd för Assist visar Home Assistant sin egen Assist-dialog.

Inspelning i webbläsaren kräver att Home Assistant laddas via HTTPS. Endast sidor från samma webbursprung som Home Assistant får använda mikrofonen. Sidor från andra ursprung kan inte spela in ljud ens om de är inbäddade i kontrollpanelen. Lyssningen efter väckningsord pausas medan en sida spelar in och återupptas när den slutar.

Stäng av **Instrumentpanelens mikrofon** under **Konfigurera → Kontrollpanel** för att stoppa inspelning i webbläsaren. Inställningen styr bara webbläsarens inspelning.

<a id="settings"></a>

## Inställningar

Kortet **Röst** har fler inställningar än listan med väckningsord.

- **Känslighet för väckningsord:** Låg, Normal eller Hög. Hög sänker modellens tröskel, så att panelen reagerar lättare men också oftare kan väckas av misstag. Låg kräver en tydligare träff.
- **Mikrofonförstärkning (dB):** Förstärker bara ljudet som skickas till Home Assistant för transkribering. Ljudet som analyseras för väckningsord påverkas inte. Höj värdet om väckningsordet fungerar men panelen missar eller missuppfattar kommandon från andra sidan rummet.
- **Ljudkälla:** Den ljudkälla i Android som används för mikrofoninspelningen. Behåll standardvärdet `voice_recognition` om du inte har fått andra instruktioner.

Panel Assistant 1.1 och panelappen 1.1 lägger till de här inställningarna på kortet **Röst**:

- **Tysta mikrofonen** stoppar all lyssning på panelen, inklusive väckningsord, Assist, kamerans rumsljud och sidor på kontrollpanelen. Ett pågående samtal på kontrollpanelen, till exempel via ett porttelefonkort, förblir anslutet men skickar bara tystnad. Android kan därför fortfarande visa att mikrofonen används. Inställningen finns också som ett reglage på panelens enhet i Home Assistant, så att en automation kan tysta mikrofonen. På paneler med egen mikrofonavstängning i Android fungerar den separat.
- **Sensor för ljudnivå i rummet** är av som standard. Sensorn **Ljudnivå i rummet** rapporterar ljudnivån till Home Assistant i decibel över panelens nivå i ett tyst rum. Bara mätvärdet lämnar panelen. Funktionen spelar inte in eller skickar ljud. När röstassistenten är av aktiverar den här inställningen mikrofonen enbart för mätningen.
- **Anpassad röstvolym** är av som standard. Den använder ljudnivån för att spela upp svar och utrop svagare i ett tyst rum och upp till panelens volym i ett bullrigt rum. Sensorn för ljudnivå i rummet måste vara på. Musik och andra medier behåller panelens volym. **Adaptiv volym i ett tyst rum (%)** anger den lägre volymen. Standardvärdet är 40 % av panelens volym.

## Ljudklipp före väckning

**Spara ljudklipp före väckning** sparar de 3 sekunderna med ljud före varje väckning som startar ett samtal och skickar klippet till Home Assistant. Du kan höra vad panelen reagerade på, till exempel om den vaknade av misstag eller om du [tränar ett väckningsord](/sv/manage/custom-wake-words/#testing-and-tuning). Funktionen kräver Panel Assistant 1.1 och panelappen 1.1 och är bara tillgänglig medan panelen är ansluten till Panel Assistant.

På kortet **Röst** anger du en sluttid för insamlingen genom att välja 1 timme, 1 dag eller 7 dagar. Insamlingen slutar automatiskt när tiden är ute. Home Assistant raderar varje klipp 30 dagar efter inspelningen. Klippen ingår inte i Home Assistants säkerhetskopior. På panelens sida **Konfigurera** i Panel Assistant kan du spela upp eller radera enskilda klipp och ladda ned eller radera alla klipp på en gång. Varje klipp visar väckningsordet, dess poäng och om ett kommando följde. Bara panelens ägare kan slå på funktionen. Varken Panel Assistant, profiler eller importerade inställningar kan aktivera den.

<a id="troubleshooting"></a>

## Felsökning

**Panelen vaknar aldrig.** Kontrollera att **Röstassistent** är på och att ordet du säger är markerat under **Väckningsord**. Prova **Hög** under **Känslighet för väckningsord** och tala från platsen där du normalt använder panelen, på normalt avstånd från mikrofonen.

**Panelen vaknar men förstår inte kommandot.** Höj **Mikrofonförstärkning (dB)** lite och försök igen. Det påverkar bara ljudet som skickas för transkribering och gör inte i sig att panelen vaknar lättare. När du tränar ett eget väckningsord kan du också se nära träffar och deras poäng i panelloggen. På så sätt ser du hur nära ett missat väckningsord var att utlösa panelen. Se [egna väckningsord](/sv/manage/custom-wake-words/#testing-and-tuning).

**Assist-entiteten är otillgänglig eller inaktiverad.** Kontrollera att panelen är ansluten till Home Assistant och att **Röstassistent** är på. Från och med version 1.0.0 av både panelappen och integrationen kan du slå på röstassistenten på en ansluten, kompatibel panel genom att aktivera Assist-entiteten igen i Home Assistant. Det fungerar när integrationen inaktiverade entiteten för att röstassistenten var av. Du kan också slå på **Röstassistent** på panelens sida **Konfigurera** om alternativet finns där.
