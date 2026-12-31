---
title: Felsökning
description: Vanliga problem med väggpaneler och var du börjar felsöka.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Om inget av avsnitten nedan stämmer med ditt problem öppnar du panelens egen rapport:

1. Öppna **Inställningar → Enheter och tjänster → Panel Assistant** i Home Assistant. Öppna panelens enhetssida och kontrollera dess statussensor.
2. Välj **Besök**.
3. Öppna **Diagnostikrapport** (`/diag`) på kortet **Funktioner**.

Om Home Assistant inte kan nå panelen kontrollerar du panelens strömförsörjning och nätverksanslutning. Öppna sedan `http://<panel-address>:8888/diag` i en webbläsare.

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Kontrollpanelen är tom, visas bara delvis eller ger många skriptfel

1. Kontrollera systemets WebView, som visar kontrollpanelen. En föråldrad WebView är den vanligaste orsaken. I [Uppdatera systemets WebView](/sv/hardware/guides/update-the-webview/) ser du hur WebView uppdateras på din panel.
2. Tryck på **Läs in kontrollpanelen igen** på panelens enhetssida.
3. I Panel Assistant 1.1 [aktiverar du och trycker på **Starta om kontrollpanelsappen**](/sv/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app) om den inbyggda kontrollpanelen har hängt sig och inte kommer igång igen. Knappen finns bara på paneler som stöds.

Om WebView är uppdaterad, se [start och återställning](/sv/manage/built-in-renderer/#startup-and-recovery).

<a id="the-dashboard-is-slow"></a>

## Kontrollpanelen är långsam

I [Prestanda](/sv/manage/performance/) ser du vad du bör mäta och vad som brukar hjälpa.

<a id="the-installer-cannot-reach-the-panel"></a>

## Installationsprogrammet kan inte nå panelen

Via nätverket:

1. Kontrollera panelens adress i routerns enhetslista.
2. Kontrollera i panelens inställningar att nätverksfelsökning (nätverks-ADB på TCP-port 5555) fortfarande är aktiverad. Vissa paneler stänger av den efter en omstart.
3. Om panelen ber dig godkänna anslutningen gör du det.

Via USB:

1. Använd Chrome, Edge eller en annan Chromium-baserad webbläsare på datorn som kabeln är ansluten till.
2. Kontrollera att USB-felsökning är aktiverad och prova sedan en annan kabel.

I [Förbered panelen](/sv/install/prepare-a-panel/) och på [hårdvarusidorna](/sv/hardware/) ser du hur du aktiverar felsökning. Om panelen inte tar emot anslutningar över nätverket kan du [installera via USB](/sv/install/install-over-usb/).

<a id="a-network-install-stopped-partway"></a>

## En nätverksinstallation avbröts

Avinstallera inte Panel Assistant, rensa inte appens data och återställ inte panelen.

Leta upp ditt meddelande nedan och följ anvisningarna.

Har du redan lagt till panelen och höll du på att tillåta uppdateringar via **Konfigurera** eller i en reparation? Försök då igen där. Lägg inte till integrationen på nytt, även om det står så i något av stegen.

<a id="no-apk-was-installed"></a>

### Ingen APK installerades

I meddelandet står det att ingenting installerades eller att appen eller APK-filen (appens installationsfil) inte installerades. Det kan också stå att inga ändringar gjordes på panelen.

1. Kontrollera att panelen är påslagen och ansluten till ditt nätverk med samma adress som tidigare.
2. Lägg till integrationen Panel Assistant igen och ange den adressen.
3. Om installationen stannar på samma ställe igen och Panel Assistant finns på panelen följer du nästa avsnitt. Annars [ber du om hjälp](#the-install-may-have-changed-the-panel).

<a id="installed-but-not-started-or-checked"></a>

### Appen är installerad men har inte startats eller kontrollerats

I meddelandet står det att Panel Assistant är installerat men att Home Assistant inte kunde starta appen, nå den eller slutföra kontrollen av den.

1. Öppna Panel Assistant från panelens applista och vänta tills konfigurationsskärmen eller kontrollpanelen visas. Om ingen av dem visas ska du inte försöka installera automatiskt igen. [Be om hjälp](#the-install-may-have-changed-the-panel).
2. Lägg till integrationen Panel Assistant igen med samma adress. När appen svarar installerar Home Assistant ingenting.
3. Om du ser ”Slutför konfigurationen av den här panelen” väljer du **Öppna konfigurationsguiden** och följer guiden till slutet.
4. Om du ser ”Panel Assistant är installerat men inte anslutet” väljer du **Anslut till Home Assistant**.

Home Assistant kan meddela att panelen redan har en annan byggversion. Öppna i så fall appen på panelen, stäng dialogrutan och lägg till panelen igen.

<a id="the-install-may-have-changed-the-panel"></a>

### Installationen kan ha ändrat panelen

I meddelandet står det att installationen avbröts innan den var klar, att den kanske inte slutfördes eller att det inte gick att bekräfta att den slutfördes. I äldre versioner står det att installationsprogrammet ”stannade med ett okänt resultat” eller att det inte kan fastställa att det är säkert att fortsätta.

Vänta med att försöka installera automatiskt igen. Välj **Försök igen** i en reparation först när du har kontrollerat panelen och [supportrapporten](/sv/home-assistant/support-report/). Titta på panelen:

- **Panel Assistant visas eller går att öppna från applistan:** följ [avsnittet ovan](#installed-but-not-started-or-checked) för att ansluta appen.
- **Panel Assistant finns inte på panelen:** be om hjälp i [integrationens ärenden](https://github.com/panel-assistant/ha-integration/issues). Ange panelmodell, den version du valde, hela meddelandet och de loggrader i Home Assistant som innehåller `panel_assistant`.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Panelens hårdvara visas inte i Home Assistant

På [hårdvarusidorna](/sv/hardware/) ser du vilka funktioner varje panel gör tillgängliga.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Panelen visar bara en svart skärm eller så har appen hängt sig

Följ anvisningarna i [Få igång en panel som har fastnat](/sv/hardware/guides/rescue-a-stuck-panel/). Läs råden om elsäkerhet först. Om panelen inte går att få igång, se [Byt ut en trasig panel](/sv/manage/replace-a-panel/).

<a id="https-and-lets-encrypt-certificate-errors"></a>

## Certifikatfel med HTTPS och Let's Encrypt

Det här gäller om bara panelen rapporterar att certifikatet inte är betrott. Kontrollera om din omvända proxy skickar en ren ECDSA-kedja till `ISRG Root X2` utan korssignaturen från `ISRG Root X1`. Ställ i så fall in proxyn eller ACME-klienten så att den skickar standardcertifikatet med kedja till `ISRG Root X1`.

Följande rotcertifikat finns på de väggpaneler som vi har arkiverat fullständiga ROM-avbildningar för:

- **ISRG Root X1 (`6187b673.0`):** finns på alla panelerna.
- **ISRG Root X2 (`8794b4e3.0`):** finns på paneler med Android 14, till exempel Sunworld P76S01 och ZHICAI SMT1019. Finns även på Shelly Wall Display med firmware 2.8.5 eller senare. Saknas på alla övriga arkiverade paneler med Android 8.1, 9, 10 och 11.

I Panel Assistant 1.1 visar raden `[tls-trust]` i panelens `/diag`-rapport vilka av dem panelen litar på.

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## Panelens klocka eller tidszon är fel

Om du använder Panel Assistant 1.1 med panelappen 1.1 kontrollerar du att **Använd tid och tidszon från Home Assistant** är aktiverat. Var femte minut kontrollerar panelen tiden i Home Assistant.

Om klockan går så fel att panelen inte kan upprätta en säker anslutning kan du behöva ställa den manuellt.

<a id="see-the-panels-live-log"></a>

## Visa panelens logg i realtid

- **Panel Assistant 1.1:** öppna **Alla paneler** i sidofältet för Panel Assistant och välj **Loggar**.
- **Panel Assistant 1.0:** använd fliken **Loggar** på panelens egen sida.

I 1.1 ska du hålla fliken öppen. Om du inte har angett något loggmål visar fliken bara loggrader medan den är öppen. Loggen på fliken töms när Home Assistant startas om.

<a id="something-else"></a>

## Andra problem

Fråga i [integrationens ärenden](https://github.com/panel-assistant/ha-integration/issues) eller i [ha-panelds ärenden](https://github.com/panel-assistant/android/issues) om det gäller själva panelappen. Ange panelmodell och versionsnumret som visas på panelens enhetssida och bifoga diagnostiken som du laddar ned därifrån.

Läs igenom diagnostiken innan du publicerar den. Ta bort allt som kan identifiera din panel, ditt nätverk eller din Home Assistant-installation.
