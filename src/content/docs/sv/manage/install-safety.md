---
title: Säker installation
description: Det Panel Assistant kontrollerar innan en panel ändras, varför en avbruten installation kan köras igen och vad som säkerhetskopieras före en uppdatering.
---

Panel Assistant installerar och uppdaterar paneler från Home Assistant. En installation ger samma resultat om den körs en gång eller körs igen efter ett avbrott. Här beskrivs vilka kontroller som utförs och vilka uppgifter som sparas.

<a id="checked-before-anything-changes"></a>

## Kontroller före ändringar

Båda installationsprogrammen undersöker panelen innan de ändrar något. Nätverksinstallationen kontrollerar vad som redan finns på panelen och ber dig bekräfta installationen. En panel som redan kör panelappen tas över utan ominstallation. USB-installationen skriver inte över en annan befintlig installation. Om precis det valda bygget redan är installerat slutför installationsprogrammet konfigureringen av det. Om ett annat bygge är installerat återansluts det till Panel Assistant utan att någon uppdatering installeras.

Utgåvan kommer från din egen Home Assistant. Home Assistant verifierar den innan den lämnas till installationsprogrammet. Panelen får därför bara en utgåva som Home Assistant har verifierat. [Installera via USB](/sv/install/install-over-usb/) och [Lägg till en panel](/sv/install/installing-ha-paneld/) beskriver de båda sätten.

<a id="safe-to-run-again"></a>

## Kör en avbruten installation på nytt

En installation som avbryts kan köras igen. Vid USB-installation sparar installationsprogrammet förloppet i webbläsaren. När installationen återupptas kontrollerar det först steget som avbröts och fortsätter sedan därifrån. Vid nätverksinstallation kan du lägga till panelen igen med samma adress. Då kontrollerar Home Assistant panelen på nytt innan något ändras. Om panelappen redan finns ansluter Home Assistant den utan att installera något.

Om Home Assistant inte kan avgöra hur långt installationen kom, avbryter det och förklarar detta i sitt meddelande. [Felsökning](/sv/manage/troubleshooting/#a-network-install-stopped-partway) beskriver de olika meddelandena och vad du kan göra.

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Säkerhetskopiering före appuppdateringar

Innan panelappen uppdateras från Home Assistant verifierar Panel Assistant en säkerhetskopia av panelens inställningar. I Panel Assistant 1.0.3 sparas upp till fem säkerhetskopior per panel. I Panel Assistant 1.1 sparas säkerhetskopior efter ålder, och dessutom behålls upp till fem av de senaste ögonblicksbilderna som tagits före uppdateringar för varje panel. Efter appuppdateringen kontrollerar Panel Assistant att panelen fungerar som den ska igen.

Gör alltid en fullständig säkerhetskopia innan du tar bort appen eller rensar dess data, och även före en ändring som du känner dig osäker på. Öppna **Installera** (**Install**) i panelens webbgränssnitt, välj **Hämta säkerhetskopian** (**Download backup**) och kontrollera att den hämtade filen inte är tom. Med en lösenfras skapas en krypterad `.hpb`-fil. Om du uttryckligen väljer en okrypterad säkerhetskopia får du en `.zip`-fil. Säkerhetskopian innehåller inställningar, panelens beständiga tillstånd och profilkatalogen. Om **Med Home Assistant Companion-inloggning** (**Include Home Assistant Companion login**) visas och är markerat ingår även den inloggningen. Båda formaten kan innehålla inloggningsuppgifter, så förvara säkerhetskopian säkert. Panelen lär sig entitetskatalogen samt historiken för närhet och omgivningsljus på nytt. Återställ säkerhetskopian på samma sida under **Installera** (**Install**), **Återställning** (**Restore**).

<a id="what-panel-assistant-leaves-alone"></a>

## Vad Panel Assistant lämnar orört

Panel Assistant varken flashar om panelen eller ger den rootåtkomst. Panelens firmware ändras aldrig. På vissa rootade paneler går det att säkerhetskopiera och återställa firmware separat och för hand. Det beskrivs i [Säkerhetskopiera och återställ firmware](/sv/hardware/guides/firmware-backup-and-restore/). [Uppdateringar och återställning](/sv/manage/updates-and-recovery/) beskriver vad som går att återställa om något går fel.
