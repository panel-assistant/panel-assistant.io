---
title: Kom igång
description: Från en tom Android-panel till din kontrollpanel på väggen på några minuter. Home Assistant guidar dig genom varje steg.
---

Om du har konfigurerat en väggpanel eller kiosk förut känner du säkert igen arbetet. Du installerade appar manuellt, letade efter en webbläsarmotor som kunde visa en kontrollpanel, försökte gissa vilka inställningar som behövdes och hoppades att allt skulle fungera efter nästa omstart. Med Panel Assistant går det lättare. Du kan vara klar på några minuter även om panelen redan sitter på väggen, utan att behöva resa dig. Okej, kanske en gång ;-)

Den första timmen med en panel är den svåraste. Panel Assistant sköter det jobbet åt dig i Home Assistant. Om panelen redan finns på nätverket anger du dess adress i integrationen, så sköter den resten. Om panelen fortfarande ligger i kartongen ansluter du den till den bärbara datorn med en USB-kabel och installerar direkt i webbläsaren innan panelen hamnar på väggen. Om panelen ber dig godkänna felsökning, godkänn det på panelens skärm och låt installationen slutföras.

## 1. Installera integrationen

I Home Assistant **2026.11 eller senare** installerar du Panel Assistant från **Inställningar**, **Marketplace**. I de äldre versioner som stöds, **2026.8.3 till och med 2026.10**, installerar du via HACS och startar sedan om Home Assistant. Marketplace kan låta dig börja konfigurera direkt. Om du uppmanas att starta om gör du det först. Det här är det enda du behöver installera för hand. Se [Installera integrationen](/sv/home-assistant/custom-integration/) för båda sätten och för uppdateringar.

## 2. Aktivera felsökning på panelen

Öppna utvecklaralternativen på panelen. På de flesta paneler öppnar du **Inställningar** (Settings), sedan **Om** (About), och trycker sju gånger på **Versionsnummer** (Build number). Aktivera sedan **USB-felsökning** om du ska ansluta panelen med kabel eller **ADB via nätverket på TCP-port 5555** om du ska installera via nätverket. Alla paneler har inte ett reglage för ADB via nätverket. På [hårdvarusidorna](/sv/hardware/) finns kända vägar och information om när den första åtkomsten är obekräftad. Om nätverksåtkomst saknas kan du använda USB när USB-felsökning och en USB-port med dataöverföring har bekräftats för din modell. Läs mer i [Förbered panelen](/sv/install/prepare-a-panel/).

## 3. Lägg till panelen

Öppna **Inställningar** i Home Assistant, välj **Enheter och tjänster** och sedan **Lägg till integration**. Välj **Panel Assistant** och välj sedan hur panelen är ansluten.

### Ansluten till datorn

Du kan konfigurera en helt ny panel innan den monteras på väggen. Anslut den till datorn med en USB-kabel och installera direkt i webbläsaren. Det här kräver Chrome eller Edge. När du har valt **Installera via USB på den här datorn** (Install using USB on this computer), välj **Öppna USB-installationsprogrammet** (Open the USB installer), behåll den rekommenderade versionen och tryck på **Fortsätt** (Continue). Installationsprogrammet öppnas i ett nytt fönster. Panelen behöver fortfarande wifi för att slutföra konfigureringen. Anslut den till nätverket i panelens egen inställningsapp före eller efter installationen.

<div class="pa-steps" role="region" aria-label="Installation via USB steg för steg" tabindex="0">
<figure>
<figcaption><span>1</span> Välj Installera via USB på den här datorn (Install using USB on this computer)</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Konfigurera en panel i Home Assistant med alternativen Lägg till en panel i nätverket och Installera via USB på den här datorn">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Konfigurera en panel i Home Assistant med alternativen Lägg till en panel i nätverket och Installera via USB på den här datorn">
</figure>
<figure>
<figcaption><span>2</span> Anslut panelen, klicka på Hitta min panel (Find my panel) och välj panelen i webbläsarens lista</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="USB-installationsprogrammet ber dig ansluta panelen och klicka på Hitta min panel">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="USB-installationsprogrammet ber dig ansluta panelen och klicka på Hitta min panel">
</figure>
<figure>
<figcaption><span>3</span> Tillåt felsökning på panelen om du får frågan</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="USB-installationsprogrammet väntar på att du trycker på Allow på panelens skärm">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="USB-installationsprogrammet väntar på att du trycker på Allow på panelens skärm">
</figure>
<figure>
<figcaption><span>4</span> Klicka på Installera (Install)</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="USB-installationsprogrammet är redo och visar en enda knapp för att installera">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="USB-installationsprogrammet är redo och visar en enda knapp för att installera">
</figure>
<figure>
<figcaption><span>5</span> Följ installationen</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-progress-dark.png" width="520" height="309" alt="Förloppsindikatorn i USB-installationsprogrammet medan appen installeras">
<img class="dark:sl-hidden" src="/screenshots/usb-progress-light.png" width="520" height="309" alt="Förloppsindikatorn i USB-installationsprogrammet medan appen installeras">
</figure>
<figure>
<figcaption><span>6</span> Klart</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="USB-installationsprogrammet bekräftar installationen och öppnar panelens konfiguration">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="USB-installationsprogrammet bekräftar installationen och öppnar panelens konfiguration">
</figure>
</div>

### I nätverket

Om panelen redan sitter på väggen behöver Home Assistant bara panelens adress.

<div class="pa-steps" role="region" aria-label="Lägg till en panel i nätverket steg för steg" tabindex="0">
<figure>
<figcaption><span>1</span> Välj Lägg till en panel i nätverket (Add a panel on your network)</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Konfigurera en panel i Home Assistant med alternativen Lägg till en panel i nätverket och Installera via USB på den här datorn">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Konfigurera en panel i Home Assistant med alternativen Lägg till en panel i nätverket och Installera via USB på den här datorn">
</figure>
<figure>
<figcaption><span>2</span> Ange panelens adress</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Steget Lägg till en panel med panelens IP-adress ifylld">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Steget Lägg till en panel med panelens IP-adress ifylld">
</figure>
<figure>
<figcaption><span>3</span> Välj en version om det finns flera att välja på</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Steget Välj en version med den rekommenderade utgåvan högst upp i listan">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Steget Välj en version med den rekommenderade utgåvan högst upp i listan">
</figure>
<figure>
<figcaption><span>4</span> Tillåt felsökning på panelen om du får frågan</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant väntar på att du markerar Always allow from this computer och trycker på Allow på panelen. Sedan fortsätter det automatiskt.">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant väntar på att du markerar Always allow from this computer och trycker på Allow på panelen. Sedan fortsätter det automatiskt.">
</figure>
</div>

Om panelen frågar om felsökning ska tillåtas, markera **Always allow from this computer** och tryck på **Allow** på panelen. Home Assistant fortsätter automatiskt. Bekräfta sedan installationen.

Båda installationsprogrammen kontrollerar vad som redan finns på panelen. Vid en ny installation installerar programmet den valda versionen, startar appen och kontrollerar att den svarar. Installationsprogrammet för nätverksinstallation kan ansluta en panel som redan kör appen utan att installera om den. När appen känner igen modellen kan den läsa in en matchande hårdvaruprofil. Se [Lägg till en panel](/sv/install/installing-ha-paneld/).

## 4. Slutför konfigureringen i panelens guide

Om panelen fortfarande behöver konfigureras slutför du konfigurationen på panelens skärm eller öppnar konfigurationssidan i en webbläsare på samma nätverk som panelen. Efter en nätverksinstallation visar Home Assistant en länk till konfigurationen och fortsätter vanligtvis när panelen rapporterar att den är klar. Om Home Assistant ber dig göra en ny kontroll väljer du **Bekräfta** där när du är klar. Efter en USB-installation följer du konfigurationsanvisningarna i installationsfönstret.

Guiden ber dig namnge panelen, logga in panelen i Home Assistant och välja vilken kontrollpanel som ska visas och i vilket område panelen finns. Panelen använder det Home Assistant-konto du loggar in med. Om webbläsaren är inloggad med ditt konto kan panelen därför ansluta med det kontot. Vill du ha ett eget konto för panelen loggar du in med det i stället. Med entitetsfiltret aktiverat läser panelen bara in de entiteter kontrollpanelen använder. Det gör den snabb. Se [Anslut en panel](/sv/home-assistant/connect-a-panel/).

Konfigureringen kan slutföras även om panelens webbläsarmotor är för gammal för att visa en aktuell kontrollpanel i Home Assistant med den inbyggda visningen. Guiden varnar när det behöver åtgärdas. Följ [WebView-guiden](/sv/hardware/guides/update-the-webview/) innan du förlitar dig på kontrollpanelen. Att konfigureringen är klar är ingen bekräftelse på att kontrollpanelen kan läsas in.

<div class="pa-steps pa-steps--panel" role="region" aria-label="Panelens konfigurationsguide steg för steg" tabindex="0">
<figure>
<figcaption><span>1</span> Ge panelen ett namn</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="702" alt="Steget Ge panelen ett namn, med fälten Panel ID och Friendly Name samt exempel på entitets-ID:n">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="702" alt="Steget Ge panelen ett namn, med fälten Panel ID och Friendly Name samt exempel på entitets-ID:n">
</figure>
<figure>
<figcaption><span>2</span> Logga in i Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="Guiden erbjuder inloggning i den här webbläsaren eller på panelen. Använd det Home Assistant-konto som panelen ska ansluta med.">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="Guiden erbjuder inloggning i den här webbläsaren eller på panelen. Använd det Home Assistant-konto som panelen ska ansluta med.">
</figure>
<figure>
<figcaption><span>3</span> Välj kontrollpanel och område</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="Guiden med en kontrollpanel och ett område i Home Assistant valda för panelen">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="Guiden med en kontrollpanel och ett område i Home Assistant valda för panelen">
</figure>
<figure>
<figcaption><span>4</span> Aktivera entitetsfiltret om du får frågan</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="Guiden rekommenderar entitetsfiltret för den här panelen och visar antalet entiteter i Home Assistant">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="Guiden rekommenderar entitetsfiltret för den här panelen och visar antalet entiteter i Home Assistant">
</figure>
<figure>
<figcaption><span>5</span> Snart klart</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-almost-there-dark.png" width="524" height="339" alt="Guiden väntar medan panelen tar fram sin filtrerade lista över entiteter och läser in kontrollpanelen">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-almost-there-light.png" width="524" height="339" alt="Guiden väntar medan panelen tar fram sin filtrerade lista över entiteter och läser in kontrollpanelen">
</figure>
<figure>
<figcaption><span>6</span> Klart</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="Guiden bekräftar att panelen har konfigurerats och visar kontrollpanelen">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="Guiden bekräftar att panelen har konfigurerats och visar kontrollpanelen">
</figure>
</div>

## Det här behöver du

- Home Assistant 2026.8.3 eller senare. Använd inbyggda Marketplace i 2026.11 eller senare, eller HACS i äldre versioner som stöds.
- En väggpanel med ARM-processor, Android 8.0 eller senare och åtkomst till felsökning. I [panelguiden](/sv/install/supported-panels/) står det vilka firmwarekrav som gäller för varje modell och vad som har kunnat bekräftas.
- För installation via USB behöver du en Chromium-baserad webbläsare som Chrome eller Edge.

## Här finns fler detaljer

På sidorna under **Drift och underhåll** kan du läsa mer om varje funktion i panelappen. I referensavsnittet finns dokumentation om [API:et](/sv/reference/api/), [hårdvaruprofilerna](/sv/reference/profiles/) och [säkerhetsmodellen](/sv/reference/security/). På [hårdvarusidorna](/sv/hardware/) beskrivs varje panel som stöds.
