---
title: Kom igång
description: Från en tom Android-panel på väggen till din kontrollpanel i Home Assistant på några minuter. Home Assistant guidar dig genom varje steg.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Du behöver Home Assistant 2026.8.3 eller senare och en väggpanel med ARM-processor, Android 8.0 eller senare och åtkomst till felsökning. Kontrollera först din modell i [panelguiden](/sv/install/supported-panels/).

<a id="1-install-the-integration"></a>

## 1. Installera integrationen

- **2026.11 eller senare:** öppna **Inställningar**, välj **Marknadsplats** och installera Panel Assistant. Starta om när du uppmanas till det.
- **2026.8.3 till och med 2026.10:** [installera via HACS](/sv/home-assistant/custom-integration/) och starta sedan om Home Assistant.

<a id="2-switch-on-debugging"></a>

## 2. Aktivera felsökning

1. På de flesta paneler öppnar du **Inställningar**, sedan **Om** och trycker sju gånger på **Versionsnummer**.
2. Öppna **Utvecklaralternativ** i **Inställningar**.
3. För USB aktiverar du **USB-felsökning**. För installation via nätverket aktiverar du i stället **ADB via nätverket på TCP-port 5555**.
4. På en ny Sonoff NSPanel Pro öppnar du den inbyggda eWeLink-appen på panelen minst en gång före installationen.

Alla paneler har inte ett reglage för ADB via nätverket. Se modellens [hårdvarusida](/sv/hardware/) för andra sätt att aktivera ADB. Om nätverksåtkomst saknas använder du USB när du har kontrollerat att din modell har stöd för USB-felsökning och en USB-port för dataöverföring. Se [Förbered panelen](/sv/install/prepare-a-panel/).

<a id="3-add-the-panel"></a>

## 3. Lägg till panelen

Öppna **Inställningar** i Home Assistant, välj **Enheter och tjänster** och sedan **Lägg till integration**. Välj **Panel Assistant**.

<a id="over-usb"></a>

### Via USB

Du kan konfigurera en ny panel innan den monteras på väggen. Om panelen är fast ansluten till elnätet ska du slå av säkringen innan du tar ner panelen från väggen. Låt säkringen vara avstängd så länge panelen är ansluten till en dator.

Använd en dator med Chrome, Edge eller en annan Chromium-baserad webbläsare och en USB-kabel för dataöverföring. På en Sonoff NSPanel Pro 120P kan USB-anslutningen radera panelens appar och inställningar, så [prova via nätverket först](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access).

Anslut panelen till wifi i appen Inställningar på panelen före eller efter installationen. Se [Installera via USB](/sv/install/install-over-usb/) om du behöver hjälp.

Välj **Installera via USB på den här datorn** och sedan **Öppna USB-installationsprogrammet**. Behåll den rekommenderade versionen och tryck på **Fortsätt**.

<div class="pa-steps" role="region" aria-label="Installation via USB steg för steg" tabindex="0">
<figure>
<figcaption><span>1</span> Välj Installera via USB</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Konfigurera en panel i Home Assistant med alternativen Lägg till en panel i nätverket och Installera via USB på den här datorn">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Konfigurera en panel i Home Assistant med alternativen Lägg till en panel i nätverket och Installera via USB på den här datorn">
</figure>
<figure>
<figcaption><span>2</span> Anslut panelen, klicka på Hitta min panel och välj panelen i webbläsarens lista</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="USB-installationsprogrammet ber dig ansluta panelen och klicka på Hitta min panel">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="USB-installationsprogrammet ber dig ansluta panelen och klicka på Hitta min panel">
</figure>
<figure>
<figcaption><span>3</span> Tillåt felsökning på panelen om du får frågan</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="USB-installationsprogrammet väntar på att du trycker på Tillåt på panelens skärm">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="USB-installationsprogrammet väntar på att du trycker på Tillåt på panelens skärm">
</figure>
<figure>
<figcaption><span>4</span> Klicka på Installera</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="USB-installationsprogrammet är redo och visar en enda knapp med texten Installera">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="USB-installationsprogrammet är redo och visar en enda knapp med texten Installera">
</figure>
<figure>
<figcaption><span>5</span> Klart</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="USB-installationsprogrammet bekräftar installationen och öppnar panelens konfiguration">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="USB-installationsprogrammet bekräftar installationen och öppnar panelens konfiguration">
</figure>
</div>

<a id="on-your-network"></a>

### I nätverket

Använd det här alternativet om panelen redan sitter på väggen. Anslut den till ditt nätverk i appen Inställningar på panelen. Leta efter panelens adress där om den visas, eller i routerns lista över anslutna enheter.

<div class="pa-steps" role="region" aria-label="Lägg till en panel i nätverket steg för steg" tabindex="0">
<figure>
<figcaption><span>1</span> Välj Lägg till en panel i nätverket</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Konfigurera en panel i Home Assistant med alternativen Lägg till en panel i nätverket och Installera via USB på den här datorn">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Konfigurera en panel i Home Assistant med alternativen Lägg till en panel i nätverket och Installera via USB på den här datorn">
</figure>
<figure>
<figcaption><span>2</span> Ange panelens adress</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Steget Lägg till en panel med panelens IP-adress ifylld">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Steget Lägg till en panel med panelens IP-adress ifylld">
</figure>
<figure>
<figcaption><span>3</span> Välj en version om du får frågan</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Steget Välj en version med den rekommenderade utgåvan högst upp i listan">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Steget Välj en version med den rekommenderade utgåvan högst upp i listan">
</figure>
<figure>
<figcaption><span>4</span> Tillåt felsökning om du får frågan</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant väntar på att du markerar Tillåt alltid från den här datorn och trycker på Tillåt på panelen. Sedan fortsätter Home Assistant automatiskt.">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant väntar på att du markerar Tillåt alltid från den här datorn och trycker på Tillåt på panelen. Sedan fortsätter Home Assistant automatiskt.">
</figure>
</div>

Om panelen frågar om felsökning ska tillåtas, markera **Tillåt alltid från den här datorn** och tryck på **Tillåt**. Bekräfta sedan installationen.

<a id="4-finish-the-setup-wizard"></a>

## 4. Slutför konfigureringen i panelens guide

Efter en nätverksinstallation slutför du konfigureringen på panelen eller öppnar konfigurationslänken som Home Assistant visar. Öppna länken i en webbläsare på samma nätverk som panelen. Om Home Assistant ber dig göra en ny kontroll slutför du konfigureringen och väljer sedan **Skicka** i Home Assistant.

Efter en USB-installation följer du anvisningarna i installationsfönstret.

Panelen ansluter med det Home Assistant-konto du loggar in med. Om webbläsaren är inloggad med ditt konto kan panelen därför ansluta med det kontot. Vill du ha ett eget konto för panelen loggar du in med det i stället.

<div class="pa-steps pa-steps--panel" role="region" aria-label="Panelens konfigurationsguide steg för steg" tabindex="0">
<figure>
<figcaption><span>1</span> Ge panelen ett namn</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="702" alt="Steget Ge panelen ett namn, med fälten Panel-ID och Visningsnamn samt exempel på entitets-ID:n">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="702" alt="Steget Ge panelen ett namn, med fälten Panel-ID och Visningsnamn samt exempel på entitets-ID:n">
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
<figcaption><span>5</span> Klart</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="Guiden bekräftar att panelen har konfigurerats och visar kontrollpanelen">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="Guiden bekräftar att panelen har konfigurerats och visar kontrollpanelen">
</figure>
</div>

Om guiden varnar för panelens webbläsarmotor följer du [WebView-guiden](/sv/hardware/guides/update-the-webview/). Konfigureringen kan slutföras även om webbläsarmotorn är för gammal för att visa din kontrollpanel.
