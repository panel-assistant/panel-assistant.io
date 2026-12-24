---
title: Installera via USB
description: Kom igång med en helt ny panel via webbläsaren och en USB-kabel innan du monterar panelen på väggen.
---

USB-installation passar en panel som fortfarande ligger i kartongen eller en panel där tillverkarens programvara gör det svårt att komma åt den över nätverket. Anslut panelen till datorn där du sitter. Webbläsaren installerar panelappen direkt via kabeln. Panelen behöver inte ha nätverks-ADB aktiverat. Webbläsaren måste hela tiden vara ansluten till Home Assistant, som tillhandahåller den verifierade versionen. De flesta gör det här en enda gång, innan panelen monteras.

<a id="it-starts-inside-home-assistant"></a>

## Starta i Home Assistant

En administratör startar USB-installationen i Home Assistant. Gå till **Inställningar**, **Enheter och tjänster**, **Lägg till integration**. Välj **Panel Assistant** och sedan **Installera via USB på den här datorn**. Länken **Lägg till panel** på sidan Panel Assistant i sidofältet öppnar samma val. Home Assistant kontrollerar versionen och lämnar över den till installationsprogrammet, som öppnas i ett eget säkert fönster. Därför finns det ingen installationsknapp på den här webbplatsen. Installationssidan tar bara emot en version från din egen Home Assistant-installation, så inget som Home Assistant inte har verifierat hamnar på panelen.

## Det här behöver du

- [Integrationen](/sv/home-assistant/custom-integration/) installerad och ett administratörskonto.
- En Chromium-baserad webbläsare som Chrome eller Edge. Firefox och Safari kan inte kommunicera med USB-enheter.
- En USB-kabel som kan överföra data mellan panelen och datorn där webbläsaren körs. Anslut inte kabeln till Home Assistant-servern.
- Åtkomst till panelens USB-port. På en väggpanel kan porten sitta på baksidan eller inuti höljet. Titta först på [hårdvarusidan](/sv/hardware/) för din modell. Fråga säljaren om det inte står på sidan var porten sitter. Om panelen är fast ansluten till elnätet ska du slå av säkringen innan du tar ned panelen från väggen. Låt säkringen vara avstängd så länge panelen är ansluten till en dator.
- USB-felsökning aktiverad i panelens utvecklaralternativ. Om panelen ber om tillstånd när du ansluter den måste någon vid panelen godkänna det. Vissa paneler frågar aldrig. [Hårdvarusidorna](/sv/hardware/) beskriver kända sätt att aktivera felsökning och anger vilka modeller där den första USB-åtkomsten ännu inte är verifierad.

## Så går installationen till

1. Välj **Öppna USB-installationsprogrammet**. Behåll den rekommenderade versionen på sidan som öppnas och välj **Fortsätt**. Home Assistant erbjuder de senaste kompatibla versionerna som den kan verifiera. Testversioner är markerade och visas när den integration som körs tillåter dem.
2. Installationsprogrammet öppnas i ett nytt fönster och verifierar versionen. Välj **Hitta min panel** och välj panelen i webbläsarens lista.
3. Om panelen frågar om USB-felsökning ska tillåtas markerar du **Always allow from this computer** och godkänner på panelens skärm. Vissa paneler frågar inte, och då fortsätter installationen direkt.
4. Vid en ny installation behöver du bekräfta innan appen kopieras eller installeras. Om exakt det valda bygget redan är installerat slutför du konfigurationen genom att välja Fortsätt. Om ett annat bygge redan är installerat återansluter installationsprogrammet det till Panel Assistant genom att vid behov aktivera nätverks-ADB. Det installerar ingen uppdatering.
5. Låt kabeln sitta kvar och håll installationsfönstret öppet tills installationsprogrammet visar att installationen är klar. Om panelen inte är ansluten till Wi-Fi än öppnar installationsprogrammet Wi-Fi-inställningarna på panelen via USB och väntar medan du ansluter den där, och fortsätter sedan in i konfigurationen i samma flik så snart panelen får en adress på nätverket. Du kan också hoppa över det steget och ansluta till Wi-Fi senare från panelens skärm. När datorn är på samma nätverk öppnar installationsprogrammet panelens konfigurationsguide automatiskt; om det ber dig att slutföra konfigurationen på panelens skärm eller säger att panelen är inloggad i ett annat Home Assistant följer du anvisningarna som visas.

Om panelen inte visas i webbläsarens lista kontrollerar du att USB-felsökning är aktiverad och provar sedan en annan kabel. Vissa kablar ger panelen ström men överför inga data. I Windows kan även en saknad USB-drivrutin göra att panelen inte visas i listan. Mac- och Linux-datorer behöver normalt ingen extra drivrutin.

Om kabeln lossnar under installationen ansluter du den igen och väntar på att panelen ska starta. Om felmeddelandet uppmanar dig att försöka igen väljer du **Försök igen** och sedan **Hitta min panel**. Om installationsfönstret har stängts öppnar du det igen från Home Assistant i samma webbläsare och väljer samma version. USB-installationsprogrammet kan använda sparade uppgifter för att fortsätta installationen för samma panel och version om kontrollerna lyckas. Följ anvisningarna på skärmen om installationsprogrammet stannar.

## Efter installationen

Panelen kör nu appen. Om du hoppade över att ansluta till Wi-Fi under installationen använder du **Nätverksinställningar** på panelens skärm (eller panelens egen app Inställningar) för att ansluta till ditt nätverk: både konfigurationsguiden och anslutningen till Home Assistant behöver nätverket. Om panelen inte visas i Home Assistant när konfigurationen är klar går du till **Inställningar**, **Enheter och tjänster**, **Lägg till integration**. Välj **Panel Assistant**, sedan **Lägg till en panel i nätverket**, och ange panelens adress. USB-installationsprogrammet uppdaterar inte en panel som redan har appen. Läs [Uppdateringar och återställning](/sv/manage/updates-and-recovery/) för det.
