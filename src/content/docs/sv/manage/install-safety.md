---
title: Säker installation
description: Så säkerhetskopierar du en panel, vad som säkerhetskopieras före en uppdatering och vad du kan göra om en installation avbryts.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Säkerhetskopiering före appuppdateringar

Gör alltid en fullständig säkerhetskopia innan du tar bort appen eller rensar dess data. Gör det även före en appuppdatering, eftersom den automatiska säkerhetskopieringen kan misslyckas.

1. I Home Assistant väljer du panelen i sidofältet i Panel Assistant.
2. Öppna **Installera**. Under **Säkerhetskopiering och återställning** väljer du **Hämta säkerhetskopian**.
3. Ange en lösenfras för att få en krypterad `.hpb`-fil. En förlorad lösenfras går inte att återställa. En okrypterad säkerhetskopia är en `.zip`-fil.
4. Kontrollera att den hämtade filen inte är tom och förvara den säkert. Båda formaten kan innehålla inloggningsuppgifter.

För att återställa säkerhetskopian öppnar du **Installera** och sedan **Återställ**. Resultatet visas i samma kort.

I Panel Assistant 1.1 kan du även återställa en automatisk säkerhetskopia från **Alla paneler → Säkerhetskopior** i sidofältet.

Säkerhetskopian innehåller inställningar, panelens sparade tillstånd och profilkatalogen. Om alternativet **Inkludera inloggning till Home Assistant Companion** visas och är markerat ingår även inloggningen till Home Assistant Companion. Efter en återställning bygger panelen upp sin entitetskatalog och sin historik för närhet och omgivningsljus på nytt.

Panel Assistant försöker säkerhetskopiera inställningarna före varje appuppdatering från Home Assistant. Om säkerhetskopieringen misslyckas gäller följande:

- **Panel Assistant 1.0** avbryter uppdateringen. Upp till fem säkerhetskopior sparas per panel.
- **Panel Assistant 1.1** avbryter uppdateringen om panelen förblir upptagen. I de flesta andra fall fortsätter uppdateringen utan en ny säkerhetskopia och meddelandet **Säkerhetskopieringen före uppdateringen misslyckades** visas. Säkerhetskopior sparas efter ålder. Dessutom behålls upp till fem av de senaste ögonblicksbilderna som tagits före uppdateringar för varje panel.

<a id="if-an-install-stops-part-way"></a>

## Om en installation avbryts

Du kan köra installationen igen, men kontrollera först om det finns ett meddelande.

- **Via nätverket:** Om Home Assistant visar ett meddelande, [leta upp det i Felsökning](/sv/manage/troubleshooting/#a-network-install-stopped-partway) och följ anvisningarna. Lägg annars till panelen igen med samma adress. Home Assistant kontrollerar panelen innan något ändras.
- **Via USB:** Följ de anvisningar som installationsprogrammet visar. Om du har stängt det öppnar du det igen från Home Assistant i samma webbläsare. Installationsprogrammet kontrollerar steget som avbröts och fortsätter sedan därifrån.

<a id="if-the-panel-app-is-already-installed"></a>

## Om panelappen redan är installerad

- **Via nätverket:** Home Assistant ansluter panelen utan att installera något.
- **Via USB:** Om panelen har exakt den version du valde slutför installationsprogrammet konfigureringen. Om panelen har en annan version återansluter installationsprogrammet den utan att [uppdatera den](/sv/manage/updates-and-recovery/).

<a id="what-panel-assistant-leaves-alone"></a>

## Vad Panel Assistant lämnar orört

Vid installationen blir appen panelens startskärm och vissa Android-inställningar ändras. Läs [vad som ändras vid konfigureringen](/sv/install/installing-ha-paneld/#on-the-panel) innan du börjar.

Panel Assistant rootar aldrig en panel och ändrar aldrig dess firmware. På vissa rootade paneler kan du [själv säkerhetskopiera panelens firmware](/sv/hardware/guides/firmware-backup-and-restore/).
