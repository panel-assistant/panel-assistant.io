---
title: Installera via USB
description: Installera panelappen från webbläsaren med en USB-kabel innan du monterar panelen på väggen.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Installera panelappen från webbläsaren med en USB-kabel. Du behöver inte aktivera nätverksfelsökning (ADB) på panelen.

Om panelen är fast ansluten till elnätet ska du slå av säkringen innan du tar ned panelen från väggen. Låt säkringen vara avstängd så länge panelen är ansluten till en dator.

På en Sonoff NSPanel Pro 120P kan USB-installationen radera panelens appar och inställningar, så [prova via nätverket först](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access).

<a id="what-you-need"></a>

## Det här behöver du

- [Integrationen Panel Assistant](/sv/home-assistant/custom-integration/) och ett administratörskonto i Home Assistant.
- Chrome, Edge eller en annan Chromium-baserad webbläsare. Firefox och Safari fungerar inte.
- En USB-kabel som kan överföra data. Vissa kablar ger bara ström.
- [**USB-felsökning** aktiverad](/sv/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) i panelens utvecklaralternativ.
- Åtkomst till USB-porten, som kan sitta inuti höljet. Titta på [hårdvarusidan](/sv/hardware/) för din modell eller fråga säljaren. Om det står på sidan att USB-åtkomsten inte är verifierad ska du be leverantören om anvisningar innan du installerar appen.

<a id="it-starts-inside-home-assistant"></a>

## Starta i Home Assistant

1. Om panelen är fast ansluten till elnätet ska du kontrollera att säkringen är avstängd. Anslut panelen till datorn där webbläsaren körs, inte till Home Assistant-servern.
2. Gå till **Inställningar**, **Enheter och tjänster**, **Lägg till integration** i Home Assistant och välj **Panel Assistant**.
3. Välj **Installera via USB på den här datorn** och sedan **Öppna USB-installationsprogrammet**.
4. Behåll den rekommenderade versionen och tryck på **Fortsätt**.
5. Ett nytt fönster öppnas. Låt fönstret vara öppet och kabeln sitta kvar. Se till att Home Assistant går att nå tills installationsprogrammet visar att installationen är klar.
6. Tryck på **Hitta min panel** och välj panelen i listan.
7. Om panelen frågar om USB-felsökning ska tillåtas markerar du **Tillåt alltid från den här datorn** och godkänner.
8. Bekräfta installationen när du uppmanas att göra det.
9. Om panelen inte är ansluten till Wi-Fi väljer du ditt nätverk i installationsprogrammet. Om installationsprogrammet i stället öppnar panelens Wi-Fi-inställningar ansluter du där. Du kan hoppa över det här och ansluta senare, men anslutningen behövs för konfigureringen.

När datorn och panelen är anslutna till samma nätverk öppnar installationsprogrammet automatiskt panelens konfigurationsguide. Om installationsprogrammet stannar eller säger att panelen är inloggad i en annan Home Assistant-instans följer du anvisningarna som visas. Slutför konfigurationen på panelens skärm om installationsprogrammet ber dig att göra det.

<a id="if-something-goes-wrong"></a>

## Om något går fel

- **Panelen visas inte i listan:** Kontrollera att USB-felsökning är aktiverad och prova sedan en annan kabel. Tryck på **Hitta min panel** igen.
  - I Windows kan även en saknad USB-drivrutin göra att panelen inte visas i listan. Mac- och Linux-datorer behöver normalt ingen sådan drivrutin.
- **Kabeln lossnade:** Anslut den igen och vänta på att panelen ska starta. Om du uppmanas att försöka igen trycker du på **Försök igen** och sedan på **Hitta min panel**.
- **Installationsfönstret stängdes:** Öppna det igen från Home Assistant i samma webbläsare och välj samma version. Om kontrollerna lyckas fortsätter installationsprogrammet där det slutade.

<a id="afterwards"></a>

## Efter installationen

Om du hoppade över Wi-Fi öppnar du **Nätverksinställningar** på panelens skärm eller panelens egen app Inställningar. Anslut till ditt nätverk där.

Om panelen inte visas i Home Assistant när konfigurationen är klar väljer du **Lägg till integration** och **Panel Assistant** igen. Välj sedan **Lägg till en panel i ditt nätverk** och ange [panelens adress](/sv/install/installing-ha-paneld/#over-the-network).

Du kan köra USB-installationsprogrammet igen på en panel som redan har appen, men det uppdaterar inte appen. Läs [Uppdateringar och återställning](/sv/manage/updates-and-recovery/) om du vill uppdatera den.
