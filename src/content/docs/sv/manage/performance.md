---
title: Prestanda
description: Gör en långsam väggpanel snabbare genom att filtrera entiteterna och ta sedan reda på vad som fortfarande går långsamt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Om panelen är långsam, börja med att slå på **Entitetsfiltrering**. Då skickar Home Assistant bara de entiteter som det har lärt sig att kontrollpanelen använder till panelen. Vill du mäta först, gå till [Ta reda på vad som fortfarande går långsamt](#find-what-is-still-slow).

<a id="1-filter-the-entities"></a>

## 1. Filtrera entiteterna

Filtret fungerar bara med den [inbyggda renderaren](/sv/manage/built-in-renderer/). Behåll din andra app för kontrollpanelen om du behöver pushnotiser från Companion för Android.

Den automatiska inlärningen kan missa en entitet som ett anpassat kort eller en dynamisk mall behöver. Om kortet då slutar uppdateras eller visas som otillgängligt, [fäst entiteten](#if-a-card-stops-updating). Om du har flera paneler, börja med en som du inte är beroende av.

Välj **Besök** på panelens enhetssida i Home Assistant och leta efter fliken **Entiteter**. Om fliken saknas [hanterar Panel Assistant 1.1 filtret](#if-panel-assistant-manages-the-filter).

Följ stegen nedan om fliken finns. Om fliken försvinner under tiden har Panel Assistant 1.1 tagit över och du kan hoppa över resten.

1. Om panelen använder en annan app för kontrollpanelen, öppna **Konfigurera** och visa de avancerade inställningarna på kortet **Kontrollpanel**. Välj **Inbyggd renderare (Panel Assistant)** under **App för kontrollpanelen**.
2. Slå på **Entitetsfiltrering** på kortet **Inbyggd renderare** på sidan **Konfigurera** och låt den vara på.
3. Öppna fliken **Entiteter** och välj **Genomsök kontrollpanelen nu**. Om det står **Genomsöker…** på knappen, vänta tills genomsökningen är klar.
4. Besök alla kontrollpanelens flikar och använd deras reglage, popupfönster och villkorsstyrda innehåll.
5. Granska listorna över aktuella, föreslagna samt inaktuella eller alltför ofta uppdaterade entiteter. Välj **Fäst** för varje entitet som [ett anpassat kort eller en mall behöver](/sv/manage/built-in-renderer/#templates-and-manual-pins) men som saknas i listorna.
6. Åtgärda eventuella anmärkningar från entitetsfiltret ovanför listorna. Begränsa en bred eller dynamisk regel för kontrollpanelen eller gör ett uttryckligt val och godkänn varningen.
7. Om det står **Tillämpa regeluppsättningen** eller **Aktivera automatiska uppdateringar** på knappen bredvid **Genomsök kontrollpanelen nu**, välj den och bekräfta. Om det står **Prenumerationen är aktuell** används filtret redan.

<a id="if-a-card-stops-updating"></a>

### Om ett kort slutar uppdateras

Låt filtret vara på. Sök efter kortets entitet på fliken **Entiteter** och välj **Fäst**. Om fliken saknas, [fäst entiteten i Panel Assistant](#if-panel-assistant-manages-the-filter).

För att ta emot alla entiteter igen, stäng av **Entitetsfiltrering** på sidan **Konfigurera** om inställningen visas och läs in kontrollpanelen på nytt. Om Panel Assistant 1.1 hanterar filtret, fäst den saknade entiteten i stället.

Om listorna inte längre stämmer med kontrollpanelen, [rensa inlärda data](/sv/manage/built-in-renderer/#reset-learned-data). Då tas även alla markeringar som **Fäst** bort.

<a id="if-panel-assistant-manages-the-filter"></a>

### Om Panel Assistant hanterar filtret

Det här kräver Panel Assistant 1.1 och version 1.1 av panelappen. Panel Assistant tar över först när **Entitetsfiltrering** är på. Då försvinner panelens egen flik **Entiteter** och inställningen **Entitetsfiltrering**.

1. Om **Entitetsfiltrering** fortfarande visas som avstängd på panelens sida **Konfigurera**, slå på den.
2. Öppna **Panel Assistant** i sidofältet i Home Assistant, gå till **Alla paneler → Entitetsfilter** och välj kontrollpanelen.
3. Om ett kort slutar uppdateras, fäst dess entitet där. Ändringen gäller alla paneler som använder den kontrollpanelen. Det kan ta några minuter innan den slår igenom.

<a id="2-lighten-the-dashboard"></a>

## 2. Gör kontrollpanelen lättare

- Dela upp en innehållsrik kontrollpanel i vyer med tydligt fokus och ta bort kort som panelen aldrig behöver.
- Föredra inbyggda kort framför anpassade kort som ständigt visar animationer eller kör mycket JavaScript.
- Testa kamera- och diagramkort för sig. De kan vara långsamma även när filtret fungerar.
- Förenkla vyer som är mycket långsammare än övriga. **Läs in kontrollpanelen på nytt** på panelens enhetssida ger tillfällig hjälp.

<a id="3-slow-down-noisy-entities"></a>

## 3. Sänk uppdateringsfrekvensen för entiteter som uppdateras ofta

Filtret sänker inte uppdateringsfrekvensen för entiteter som kontrollpanelen visar. Effektmätare, Bluetooth-avståndssensorer och mallar som ändras snabbt kan uppdateras mycket ofta.

Sänk uppdateringsfrekvensen där integrationen tillåter det. Använd ESPHomes throttle- och deltafilter, rapporteringsintervall för Zigbee, `scan_interval` eller mindre täta malluppdateringar. Kontrollera att dina automationer och historikvyer fortfarande fungerar innan du gör fler ändringar.

<a id="4-match-the-dashboard-to-the-hardware"></a>

## 4. Anpassa kontrollpanelen till hårdvaran

Paneler med PX30 och RK3566 kan köra en väl avgränsad kontrollpanel utan problem, men har vanligtvis bara 2 GB RAM. Undvik stora kameraströmmar, komplicerade animationer och mycket stora historikdiagram. [Hårdvarusidorna](/sv/hardware/) jämför de paneler som stöds.

<a id="find-what-is-still-slow"></a>

## Ta reda på vad som fortfarande går långsamt

Välj **Besök** och öppna sedan panelappens flik **Kontrollpanel**. Använd samma kontrollpanelsvy under ungefär lika lång tid före och efter varje ändring. Jämför sedan mätvärdena.

Använd alltid **Besök** när Panel Assistant 1.1 har tagit över hanteringen av panelen. På panelens egen adress visas inga realtidsvärden för de tre första posterna nedan om inte **REST API** är på.

- **Kontrollpanelens svarstid**: inläsningstid, oväntade omladdningar och fördröjning vid tryck när WebView-mätvärden är tillgängliga.
- **Tillståndsflöde från Home Assistant**: uppdateringar per sekund och antal entiteter. Här kan även upp till tre entiteter med mest trafik visas.
- **Prestanda** och **Processer med högst belastning**: CPU, RAM, temperatur och de mest belastade processerna, i den mån uppgifterna finns.
- **Kameraström**, på en panel som erbjuder en kamera: tittare, bithastighet och bildfrekvens.

Med en separat app för kontrollpanelen kan panelappen inte mäta fördröjningen vid tryck. Den visar renderarens CPU-användning och Androids renderingsvärden bara med rootåtkomst eller hjälpprogrammet.

Med den inbyggda renderaren visar **Trolig orsak** under **Kontrollpanelens svarstid** vilken orsak som är mest sannolik och hur säker bedömningen är, om någon orsak tydligt utmärker sig.

| Vad du ser                                                                                                                 | Trolig orsak                                                           |
| -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Fördröjda tryck eller hackig rullning vid många uppdateringar per sekund                                                   | Ett stort entitetsflöde, ibland i kombination med tunga kort           |
| Fördröjda tryck eller hackig rullning vid få uppdateringar                                                                 | Tunga kort                                                             |
| En vy fungerar mycket sämre än övriga                                                                                      | Tunga kort, kameror eller historikdiagram                              |
| Vyn blir tom eller renderaren laddas om gång på gång                                                                       | Minnesbrist i WebView eller renderarfel                                |
| Entiteter slutar uppdateras och sedan kommer många uppdateringar på en gång                                                | Ett anslutningsavbrott eller en renderare som inte hinner med          |
| En NSPanel Pro med originalfirmware blir långsam cirka tio timmar efter start och `guard_process.sh` använder en hel kärna | [Felet i Zigbee-övervakningen](#nspanel-pro-check-the-zigbee-watchdog) |

Om mätvärdena slutar ändras för att kontrollpanelen är överbelastad, [mät från en dator](/sv/reference/development-environment/#measuring-dashboard-performance-from-a-computer). Om orsaken fortfarande är oklar, kopiera **Diagnostikrapport** (`/diag`) från kortet **Funktioner** till en felanmälan.

<a id="nspanel-pro-check-the-zigbee-watchdog"></a>

## NSPanel Pro: kontrollera Zigbee-övervakningen

Äldre originalfirmware för Sonoff NSPanel Pro kan ha ett fel i tillverkarens skript `guard_process.sh`. Leta efter följande tecken när panelen i övrigt är inaktiv:

- `guard_process.sh` ligger nära 100 % av en CPU-kärna. Processens storlek växer långt över det normala värdet på omkring 9 MB.
- `zgateway` saknas eller återhämtar sig inte längre, så Zigbee är otillgängligt.
- En omstart hjälper, men belastningen återkommer omkring tio timmar senare.

Det felaktiga skriptet kör `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` var femte sekund.

En [undersökning från användargemenskapen](https://github.com/panel-assistant/android/issues/34) bekräftade felet på en NSPanel Pro 120 med originalfirmware 3.8.0.

Andra firmwareversioner från 1.x till 3.x kan vara drabbade, men det har inte verifierats. Användargemenskapen hittade inte felet vid granskningen av firmware 4.0.12 och 4.6.0.

Panelens [Zigbee-statussensor](/sv/hardware/panels/sonoff/#zigbee-gateway) varnar för just den här raden.

:::caution
Det länkade ärendet innehåller en tillfällig lösning från rapportören som använder rootåtkomst och ADB för att ändra tillverkarens skript. Projektet har inte gjort någon oberoende verifiering av lösningen. Använd den bara om den exakta raden förekommer en enda gång i skriptet.
:::

Om du reparerar skriptet:

1. Verifiera först säkerhetskopian och kontrollera att den inte är tom. Avbryt innan du ändrar något om träffen ser annorlunda ut än väntat.
2. Bevara filens ägare, filrättigheter och SELinux-metadata.
3. Ångra ändringen om omstarten eller verifieringen misslyckas.
4. Återställ `/vendor` till skrivskyddat läge.
5. Kontrollera både `zgateway` och att den är tillgänglig i Home Assistant.

En firmwareuppdatering som skriver över `/vendor` tar bort rättningen. Felet återkommer bara om den nya firmwaren fortfarande innehåller raden.

<a id="remote-webview-debugging"></a>

## Fjärrfelsökning av WebView

Använd kortet **Fjärrfelsökning av WebView** bara för att granska sidans källkod. Nätverksreläet kräver rootåtkomst. Oavsett vilken typ av kontrollpanel du använder, tryck på **Stopp** på kortet när du är klar.

Om du använder en separat app för kontrollpanelen, slå först på appens egen inställning för fjärrfelsökning av WebView och starta sedan om kontrollpanelen.

Med den inbyggda renderaren kräver reläet **ADB via nätverket**. När inställningen är på finns det risk att vem som helst i ditt nätverk kan styra panelen.

1. Slå på **ADB via nätverket** på panelens sida **Konfigurera**. Det är en avancerad inställning under **System**.
2. Starta om panelen.
3. Stäng av **ADB via nätverket** igen när du är klar.
