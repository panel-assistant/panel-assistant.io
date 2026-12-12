---
title: Panelens konto och nätverkssäkerhet
description: Välj vilket Home Assistant-konto panelen ska använda och planera panelens nätverksåtkomst.
---

<a id="which-home-assistant-account-does-the-panel-use"></a>

## Vilket Home Assistant-konto använder panelen?

När du lägger till en ny panel från Panel Assistant börjar inloggningen via webbläsaren normalt med det Home Assistant-konto som redan är inloggat på datorn. Kontot kan läsa in kontrollpaneler och kommunicera med Home Assistant enligt sina behörigheter.

Vid en ny nätverksinstallation med Panel Assistant 1.1 och en kompatibel panelapp kan panelen byta till det delade Panel Assistant-kontot, som bara får användas lokalt. Det kräver att du konfigurerar panelen som administratör i Home Assistant och att panelen ansluter till Home Assistant över betrodd HTTPS. Panel Assistant skapar vid behov användaren, som saknar administratörsbehörighet. USB-installationer och paneler som använder HTTP behåller inloggningen från konfigurationen. Befintliga paneler behåller sin nuvarande inloggning tills du väljer att ändra den. Du kan använda en separat, befintlig användare utan administratörsbehörighet om du vill ha tillgång till kontrollpaneler utan åtkomst till inställningarna i Home Assistant.

Home Assistant sparar också en standardkontrollpanel och ett tema för varje användare. Panelens användare kan ha en egen kontrollpanel och ett eget utseende på väggen utan att valen på din telefon eller dator ändras. Den inbyggda renderaren använder standardkontrollpanelen när **Startinstrumentpanel** (**Home dashboard**) är inställd på **Automatiskt** (**Auto**). En kontrollpanel som valts i panelens inställningar har företräde. Under **Tema för instrumentpanelen** (**Dashboard theme**) kan du välja **Följ Home Assistant** (**Follow Home Assistant**), **Ljust** (**Light**) eller **Mörkt** (**Dark**) för den här panelen utan att ändra valet av ljust eller mörkt läge i Home Assistant-profilen. Ett namngivet Home Assistant-tema med bara ett läge använder fortfarande sitt eget läge.

Under **Home Assistant → Användarprofil → Allmänt** kan du välja vilka objekt som visas i panelanvändarens sidofält och i vilken ordning, samt ställa in språk, tidszon och format för tal, datum och tid. Inställningarna för sidofältet gäller när det visas. Den inbyggda renderaren döljer det dockade sidofältet vid första starten. Om du döljer ett objekt i sidofältet begränsas inte åtkomsten till objektet. Läs mer om kontoinställningarna i [Home Assistants guide till användarprofilen](https://www.home-assistant.io/docs/configuration/user-configuration/).

<a id="change-the-panels-sign-in"></a>

### Byt konto för panelens inloggning

Öppna **Panel Assistant** i Home Assistant, välj panelen och öppna fliken **Konfigurera** (**Configure**). Under **Logga in via webbläsaren** (**Browser sign-in**) väljer du **Anslut igen** (**Reconnect**) och **Kopiera länk** (**Copy link**). Öppna länken i ett privat webbläsarfönster, logga in i Home Assistant som den befintliga användare du vill att panelen ska använda och låt webbläsaren återgå till panelen. Ett privat fönster är praktiskt om din vanliga webbläsare redan är inloggad som administratör. Du kan också öppna **Konfigurera** (**Configure**) direkt på panelen och starta inloggningen via webbläsaren där. Om Home Assistant sedan visar en lagning under **Inställningar → Lagningar** om att panelens användare har ändrats, bekräfta att den nya användaren som anges är den du valde.

Webbläsaren måste kunna nå både Home Assistant och panelens lokala adress för att slutföra inloggningen. Panelen måste också kunna nå Home Assistant. Om du har öppnat Konfigurera på distans via Home Assistant och webbläsaren inte når panelens lokala adress, slutför inloggningen när du är ansluten till panelens nätverk eller gör det direkt på panelen.

<a id="put-the-panel-on-a-separate-network"></a>

## Anslut panelen till ett separat nätverk

En panel kan använda ett VLAN utan internetåtkomst om brandväggen fortfarande låter panelen och Home Assistant nå varandra, och en webbläsare i ditt nätverk kan nå panelen när någon behöver logga in. Panelen använder Home Assistants lokala adress för inloggningen och kontrollpanelen. Home Assistant behöver också kunna nå panelen för hantering och uppdateringar.

Panel Assistant kan hämta en verifierad uppdatering av panelappen på datorn där Home Assistant körs och skicka den till panelen över det lokala nätverket. Home Assistant behöver fortfarande kunna nå uppdateringskällan. På paneler som stöds kan Panel Assistant också hämta en verifierad WebView-uppdatering och skicka den via panelens autentiserade anslutning, även vid en uppdatering av panelappen. Den vägen fungerar utan internetåtkomst på själva panelen. Om Home Assistant inte kan leverera WebView-filen försöker panelen hämta den direkt. Vid en första nätverksinstallation hämtar även det hanterade WebView-steget filen direkt på panelen. Sådana direkta hämtningar kräver internetåtkomst på panelen. Planera även för den [uppdateringsväg för WebView](/sv/hardware/guides/update-the-webview/) som din panel stöder.

Nätverksseparering begränsar vilka enheter som kan nå panelens webbgränssnitt och API. Den begränsar inte behörigheten för ett Home Assistant-konto som redan är inloggat på panelen. Om panelen använder ett administratörskonto har den fortfarande administratörsbehörighet även på ett isolerat VLAN. Välj konto och brandväggsregler utifrån vad du litar på när det gäller panelen på väggen och enheterna i det lokala nätverket.

Panelens webbgränssnitt och vanliga kontroller är avsedda för ett betrott lokalt nätverk. Se [säkerhetsreferensen](/sv/reference/security/) för detaljer om nätverksåtkomst och vilka enheter och anslutningar panelen förutsätter att du litar på.
