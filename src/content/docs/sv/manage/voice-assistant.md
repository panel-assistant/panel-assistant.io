---
title: Röstassistent
description: Slå på panelens röstassistent för Assist i Home Assistant, välj väckningsord och röstflöden och lös vanliga problem.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

En panel med mikrofon kan ta emot talade kommandon för [Assist](https://www.home-assistant.io/voice_control/) i Home Assistant och läsa upp svaren.

<a id="turn-it-on"></a>

## Slå på röstassistenten

Du behöver ett Assist-flöde med både tal till text och talsyntes. Home Assistant kallar ett flöde för en assistent, och den assistent som skapas åt dig kan sakna båda funktionerna. Följ [Home Assistants dokumentation för Assist](https://www.home-assistant.io/voice_control/) för att lägga till dem.

1. Välj **Besök** på panelens enhetssida i Home Assistant och öppna sedan **Konfigurera**.
2. Slå på **Röstassistent** på kortet **Röst**. Den kan redan vara på efter en ny installation.
3. Välj väckningsord:
   - **Om kortet Röst visar Ändra i Alla paneler**, öppna **Alla paneler → Inställningar** i sidofältet i Panel Assistant. Markera väckningsorden på kortet **Röstassistent**.
   - **Annars** markerar du dem under **Väckningsord** på panelens kort **Röst**.
4. Om du vill ge ett väckningsord ett eget röstflöde, till exempel för ett annat språk, öppnar du kortets avancerade inställningar. På panelens kort **Röst** väljer du **Röstflöden per väckningsord**.

Om reglaget **Röstassistent** saknas rapporterar panelen ingen mikrofon. Information om panelens mikrofon och högtalare kan finnas på dess [hårdvarusida](/sv/hardware/).

Stäng av **Röstassistent** om du vill att panelen ska sluta lyssna efter väckningsord. En annan funktion, till exempel kamerans rumsljud, kan fortfarande använda mikrofonen.

Använd [**Tysta mikrofonen**](#settings) för att stoppa all lyssning (Panel Assistant 1.1 med panelappen 1.1). Med panelappen 1.0 stänger du av **Röstassistent** och, om alternativet visas, **Kamera** på sidan **Konfigurera**.

<a id="wake-words-and-pipelines"></a>

## Väckningsord och röstflöden

Panelen har fyra väckningsord från början: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** och **Alexa**. Du kan använda flera samtidigt eller lägga till och [finjustera](/sv/manage/custom-wake-words/#testing-and-tuning) [egna väckningsord](/sv/manage/custom-wake-words/). Ett väckningsord använder Home Assistants föredragna röstflöde om du inte väljer ett annat.

- **Panel Assistant 1.1 med panelappen 1.1:** Paneler med mikrofon delar en lista med väckningsord och röstflöden. Från början innehåller listan de ord som panelerna redan använder, så en panel kan börja lyssna efter ett nytt ord. När listan har skapats går det inte längre att ändra väckningsorden i Assist-entitetens inställningar.
- **Panelappen 1.0:** Varje panel har kvar sina egna väckningsord och röstflöden på sidan Konfigurera.
- **Panel Assistant 1.0:** Du kan också ändra väckningsorden, men inte deras röstflöden, under **Inställningar > Röstassistenter**.

Panelen känner själv igen väckningsorden. Medan röstassistenten väntar på ett väckningsord skickar panelen inget ljud till Home Assistant.

Efter väckningen skickar panelen ljud tills ditt kommando är slut. Om [**Spara ljudklipp före väckning**](#wake-clips) är på skickar panelen också de 3 sekunderna med ljud före väckningen.

Från och med 1.1.0-rc2 får även **Nästa generations röstfunktioner** i Home Assistant Labs panelen att skicka de 3 sekunderna. Säg då väckningsordet och kommandot i ett andetag. Panelen spelar inte upp något väckningsljud.

Följdfrågor, samtal som startas av en automation och kontrollpanelens Assist-knapp kräver inget väckningsord. Inspelning på kontrollpanelen och kamerans rumsljud kan också använda mikrofonen.

<a id="during-a-conversation"></a>

## Under ett samtal

En kort ljudsignal och en ring som breder ut sig visar när panelen hör ett väckningsord. Skärmens kanter pulserar i en färg som visar vilket röstflöde som används. Om agenten ställer en följdfråga börjar panelen lyssna igen utan att du behöver upprepa väckningsordet. Ett fast orange sken längs skärmens kanter betyder att ett utrop spelas upp eller att det ringer på panelen.

I Panel Assistant 1.1 sänks eller stängs ljudet av på mediespelare som spelar i panelens område under samtalet. Därefter återställs ljudet. Om du vill förhindra detta öppnar du steget **Röst** i panelens inställningar i Home Assistant. Stäng av **Sänk volymen för andra spelare i området medan panelen lyssnar**.

Om två enheter rapporterar samma väckningsord inom två sekunder svarar bara en av dem, även om de tillhör olika områden. Bland paneler i samma område med panelappen 1.1.0-rc2 svarar den som hörde väckningsordet bäst.

Ge dem olika väckningsord för att välja vilken enhet som svarar. Om de delar listan **Alla paneler** stänger du av **Röstassistent** på den enhet som inte ska svara.

<a id="announcements-and-starting-a-conversation"></a>

## Gör ett utrop eller starta ett samtal

De här åtgärderna kräver att **Röstassistent** är på:

- **`assist_satellite.announce`** läser upp ett meddelande, med en valfri ljudsignal först.
- **`assist_satellite.start_conversation`** läser upp en uppmaning och lyssnar sedan efter svaret. Konversationsagenten måste ha stöd för detta. Home Assistants inbyggda agent har inget sådant stöd.

Om panelen saknar mikrofon eller röstassistenten är av kan du använda [talsyntes](/sv/manage/text-to-speech/#use-a-text-to-speech-voice).

Från och med 1.1.0-rc2 kan du använda kortet **Panel Assistant Utrop** för att göra utrop till dina paneler eller ringa upp dem. På en telefon eller dator måste du öppna Home Assistant via HTTPS för att göra det, även hemma. Panelens egen kontrollpanel behöver inte HTTPS.

<a id="the-dashboards-own-assist-button"></a>

## Kontrollpanelens egen Assist-knapp

Från och med panelappen 1.1 kan du starta panelens röstassistent via HTTP eller HTTPS med Home Assistants egen Assist-knapp. **Röstassistent** måste vara på och mikrofonen måste gå att använda. Annars öppnar Home Assistant sin egen Assist-dialog. Om mikrofonen är tystad säger panelen att den inte kan lyssna.

Från och med panelappen 1.1 kan en sida på kontrollpanelen spela in ljud om Home Assistant laddas via HTTPS. Lyssningen efter väckningsord pausas medan en sida spelar in. Stäng av **Kontrollpanelens mikrofon** under Konfigurera → Kontrollpanel för att förhindra inspelning på kontrollpanelen.

<a id="settings"></a>

## Inställningar

Öppna de avancerade inställningarna på kortet **Röst** för att se följande:

- **Känslighet för väckningsord:** Låg, Normal eller Hög. Med Hög vaknar panelen lättare, men också oftare av misstag.
- **Mikrofonförstärkning (dB):** Höj värdet om panelen vaknar men missuppfattar kommandon från andra sidan rummet.
- **Ljudkälla:** Behåll **Röstigenkänning** om du inte har fått andra instruktioner.

Panel Assistant 1.1 och panelappen 1.1 lägger till de här inställningarna på kortet Röst:

- **Tysta mikrofonen:** Stoppar all lyssning på panelen, inklusive väckningsord, Assist, kamerans rumsljud och sidor på kontrollpanelen. Inställningen finns också som ett reglage på panelens enhet i Home Assistant.
- **Sensor för ljudnivå i rummet** (av som standard): Sensorn Ljudnivå i rummet rapporterar ljudnivån i decibel över panelens egen nivå i ett tyst rum. Inget ljud spelas in eller skickas. Sensorn använder mikrofonen även när röstassistenten är av.
- **Adaptiv röstvolym** (av som standard): Spelar upp svar och utrop med lägre volym i ett tyst rum. Sensorn för ljudnivå i rummet måste vara på. **Adaptiv volym i ett tyst rum (%)** anger den lägre volymen. Standardvärdet är 70 % av panelens volym.

<a id="wake-clips"></a>

## Ljudklipp före väckning

Med **Spara ljudklipp före väckning** kan du höra vad panelen reagerade på. Vid varje väckning som startar ett samtal skickar funktionen ljudet från de 3 föregående sekunderna till Home Assistant.

Funktionen kräver Panel Assistant 1.1 och panelappen 1.1. Den visas bara medan panelen är ansluten till Panel Assistant.

1. Öppna de avancerade inställningarna på kortet **Röst** på själva panelen eller på panelens sida Konfigurera i Panel Assistant.
2. Välj att spara klipp i 1 timme, 1 dag eller 7 dagar. Därefter slutar insamlingen automatiskt.
3. På sidan Konfigurera i Panel Assistant kan du spela upp, ladda ned eller radera klippen.

Home Assistant raderar varje klipp cirka 30 dagar efter att ha tagit emot det. Klippen ingår inte i Home Assistants säkerhetskopior.

<a id="troubleshooting"></a>

## Felsökning

**Panelen vaknar aldrig.** Kontrollera att **Röstassistent** är på och att ditt väckningsord är markerat. Ställ sedan in [**Känslighet för väckningsord**](#settings) på Hög.

**Panelen vaknar men förstår inte kommandot eller visar Uppfattade inte det.** Kontrollera att väckningsordets röstflöde har både tal till text och talsyntes. Höj sedan [**Mikrofonförstärkning (dB)**](#settings) lite.

**Assist-entiteten är otillgänglig eller inaktiverad.** Kontrollera att panelen är ansluten till Home Assistant och att **Röstassistent** är på. Panel Assistant inaktiverar entiteten när en ansluten, kompatibel panel rapporterar att röstassistenten är av.
