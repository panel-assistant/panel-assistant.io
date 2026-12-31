---
title: Panelens konto och nätverkssäkerhet
description: Välj vilket Home Assistant-konto panelen ska använda och planera panelens nätverksåtkomst.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Om du vill ge panelen tillgång till instrumentpaneler utan åtkomst till inställningarna i Home Assistant loggar du in på panelen som en användare utan administratörsbehörighet. [Skapa användaren först](https://www.home-assistant.io/docs/configuration/user-configuration/) om det behövs. Om du döljer ett objekt i sidofältet begränsas inte åtkomsten till objektet.

<a id="change-the-panels-sign-in"></a>

## Byt konto för panelens inloggning

1. Öppna **Panel Assistant** i Home Assistant, välj panelen och öppna fliken **Konfigurera**.
2. Under **Anslutning till Home Assistant** väljer du **Anslut igen** och **Kopiera länk**.
3. Öppna länken i ett privat webbläsarfönster.
4. Logga in som den befintliga Home Assistant-användare som panelen ska använda. Låt webbläsaren återgå till panelen.
5. Om **Bekräfta Home Assistant-användaren för &lt;panel&gt;** visas under **Inställningar → System → Reparationer** väljer du **Granska och bekräfta**. Skicka bara in bekräftelsen om den angivna användaren är den du valde.

Om webbläsaren inte når panelen ansluter du till panelens nätverk. Om panelen inte är ansluten till Home Assistant loggar du in på panelens egen skärm. Öppna **Konfigurera** och sedan **Anslutning till Home Assistant**.

<a id="which-account-a-new-panel-uses"></a>

## Vilket konto en ny panel använder

En ny panel börjar normalt med det Home Assistant-konto som du är inloggad med på datorn och får samma behörigheter som kontot. USB-installationer och paneler som använder HTTP förblir inloggade med det konto som användes vid konfigurationen. Befintliga paneler behåller sitt konto tills du byter det.

En ny panel kan byta till det delade Panel Assistant-kontot, som bara får användas lokalt och saknar administratörsbehörighet, om alla dessa villkor är uppfyllda:

- du installerar via nätverket med Panel Assistant 1.1 och en kompatibel panelapp;
- du är administratör i Home Assistant när du konfigurerar panelen;
- panelen ansluter till Home Assistant över betrodd HTTPS.

<a id="give-the-panel-its-own-dashboard"></a>

## Ge panelen en egen instrumentpanel

Home Assistant sparar en standardinstrumentpanel och ett tema för varje användare. Om panelen har en egen användare kan du ändra dessa inställningar utan att det påverkar din telefon.

Med den [inbyggda renderaren](/sv/manage/built-in-renderer/) kan du också göra dessa inställningar för just den här panelen på fliken **Konfigurera**:

- **Startinstrumentpanel**: välj en instrumentpanel eller välj **Automatiskt** för att använda panelanvändarens standardinstrumentpanel.
- **Tema för instrumentpanelen**: välj **Ljust**, **Mörkt** eller **Följ Home Assistant**. Ett tema med bara ett läge [behåller det läget](/sv/manage/built-in-renderer/#theming).

<a id="put-the-panel-on-a-separate-network"></a>

## Anslut panelen till ett separat nätverk

En panel kan använda ett VLAN utan internetåtkomst om brandväggen fortfarande låter:

- panelen och Home Assistant nå varandra;
- en webbläsare i ditt nätverk nå panelen för inloggning;
- Home Assistant nå uppdateringskällan.

I säkerhetsreferensen finns en lista över [vilka portar panelen kan öppna](/sv/reference/security/#what-the-panel-opens).

Med den här åtkomsten kan Panel Assistant skicka uppdateringar av panelappen och, på paneler som stöds, även uppdateringar av WebView.

Panelen behöver internetåtkomst för att hämta WebView vid en första nätverksinstallation eller när Home Assistant [inte kan leverera WebView](/sv/hardware/guides/update-the-webview/).

Ett separat nätverk begränsar inte behörigheterna för panelens konto. Panelens webbgränssnitt och vanliga kontroller förutsätter ett [betrott lokalt nätverk](/sv/reference/security/).
