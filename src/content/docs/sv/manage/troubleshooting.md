---
title: Felsökning
description: Vanliga problem med väggpaneler och var du börjar felsöka.
---

Börja på panelens enhetssida i Home Assistant. Där finns en statussensor och möjlighet att ladda ned diagnostik. Välj **Besök** på enhetssidan för att öppna panelens egen statussida. Rapporten på `/diag` ger svar på de flesta frågorna nedan.

Om du vill se vad panelen gör i realtid kan du öppna fliken **Logs** på statussidan. Den visar panelappens egen logg direkt, med token och lösenord maskerade. I Panel Assistant 1.1 kan du se loggrader från alla anslutna paneler i samma lista genom att öppna **Alla paneler** i sidofältet för Panel Assistant och välja fliken **Loggar**. Du kan filtrera listan efter panel, källa (App, System eller Webbläsarens konsol) och lägsta loggnivå. När loggmålet under **Inställningar** på samma sida är Av visar fliken nya rader i realtid bara medan den är öppen. Fliken behåller raderna bara i minnet, så de försvinner när Home Assistant startas om. Ett loggmål som du väljer kan behålla en egen kopia.

![Loggfliken i panelens webbgränssnitt visar panelappens logg i realtid, med ett filterfält och knappar för att följa och pausa loggen](/screenshots/ui-logs-dark.png)

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Kontrollpanelen är tom, visas bara delvis eller ger skriptfel

Kontrollera systemets WebView först. En föråldrad WebView är den klart vanligaste orsaken till problem vid första starten och kan ge just de här symptomen, även om det ser ut som ett fel i panelappen. I [Uppdatera systemets WebView](/sv/hardware/guides/update-the-webview/) ser du hur WebView uppdateras på din panel.

Om WebView är uppdaterad beskriver avsnittet om [start och återställning](/sv/manage/built-in-renderer/#startup-and-recovery) vad panelen gör när en kontrollpanel inte går att läsa in och hur du tar reda på orsaken.

<a id="the-dashboard-is-slow"></a>

## Kontrollpanelen är långsam

Det kan bero både på panelen och på kontrollpanelen. I [Prestanda](/sv/manage/performance/) beskrivs vad panelens statussida kan mäta och vad som brukar hjälpa. [Hårdvarureferensen](/sv/hardware/) rangordnar de paneler som stöds så att du kan avgöra om kontrollpanelen kräver mer än hårdvaran klarar.

<a id="https-and-lets-encrypt-certificate-errors"></a>

## Certifikatfel med HTTPS och Let's Encrypt

Om Home Assistant öppnas via HTTPS i datorns webbläsare men väggpanelen rapporterar att certifikatet inte är betrott, kontrollera vilken Let's Encrypt-rotkedja den omvända proxyn skickar och jämför med rotcertifikaten nedan. I Panel Assistant 1.1 visar raden `[tls-trust]` i panelens `/diag`-rapport vilka av dem panelen litar på.

- **ISRG Root X1 (`6187b673.0`)** finns i Androids systemlager för betrodda certifikatutfärdare på alla väggpaneler som vi har arkiverat fullständiga ROM-avbildningar för. Vanliga Let's Encrypt RSA-kedjor och standardcertifikat för ECDSA med kedja till X1 valideras på alla dessa paneler utan extra inställningar.
- **ISRG Root X2 (`8794b4e3.0`)** finns bland de arkiverade fullständiga ROM-avbildningarna bara i systemlagret på paneler med Android 14 (till exempel Sunworld P76S01 och ZHICAI SMT1019) och Shelly Wall Display med firmware 2.8.5 eller senare. Det saknas på alla övriga arkiverade paneler med Android 8.1, 9, 10 och 11.

Om en panel som saknar `ISRG Root X2` inte kan validera TLS mot en omvänd proxy med Let's Encrypt-certifikat medan datorns webbläsare lyckas, kontrollera om proxyn skickar en ren ECDSA-kedja till `ISRG Root X2` utan korssignaturen från `ISRG Root X1`. Ställ in den omvända proxyn eller ACME-klienten så att den levererar standardcertifikatet med kedja till `ISRG Root X1`. Då kan alla paneler validera kedjan med bibehållen TLS-verifiering.

<a id="the-installer-cannot-reach-the-panel"></a>

## Installationsprogrammet kan inte nå panelen

Vid nätverksinstallation ska du kontrollera panelens adress och att nätverksfelsökning (nätverks-ADB på TCP-port 5555) fortfarande är aktiverad i panelens egna inställningar. Vissa paneler stänger av den igen efter en omstart. Om panelen ber om godkännande ger du det på panelens skärm. Vid USB-installation behöver du en Chromium-baserad webbläsare. Kontrollera att USB-kabeln går till datorn där webbläsaren körs och att USB-felsökning är aktiverad. Hur du hittar utvecklaralternativen och aktiverar felsökning varierar mellan olika modeller. Se [Förbered panelen](/sv/install/prepare-a-panel/) och [hårdvarusidorna](/sv/hardware/). Om panelen inte tar emot anslutningar över nätverket kan du [installera via USB](/sv/install/install-over-usb/). Då behöver panelen inget nätverks-ADB, men webbläsaren behöver fortfarande vara ansluten till Home Assistant för att få den verifierade versionen.

<a id="a-network-install-stopped-partway"></a>

## En nätverksinstallation avbröts

Om Home Assistant avbryter en nätverksinstallation anger meddelandet hur långt installationen hann. Leta upp det som stämmer med ditt meddelande nedan. Avinstallera inte Panel Assistant, rensa inte appens data och återställ inte panelen. Panelens tillstånd visar var installationen avbröts.

Om panelen redan har lagts till och meddelandet visades när du tillät uppdateringar via **Konfigurera** eller i en lagning ska du försöka igen där i stället för att lägga till integrationen på nytt.

<a id="no-apk-was-installed"></a>

### Ingen APK installerades

<span lang="en">If the message says that no APK was installed or that no panel change was made, the install stopped before it changed anything. Check that the panel is switched on and on your network at the same address, then add the Panel Assistant integration again and enter the same address.</span> Home Assistant kontrollerar panelen igen innan något ändras. Om installationen stannar på samma ställe en gång till, kontrollera panelen och följ nästa avsnitt om Panel Assistant finns på den.

<a id="installed-but-not-started-or-checked"></a>

### Appen är installerad men har inte startats eller kontrollerats

Om meddelandet säger att APK-filen är installerad men att Panel Assistant inte startade eller inte klarade statuskontrollen finns appen på panelen och bara sista steget återstår. Öppna Panel Assistant från panelens applista och vänta tills konfigurationsskärmen visas. Lägg sedan till integrationen Panel Assistant igen med samma adress. När appen svarar erbjuder Home Assistant att ansluta den (”Panel Assistant är installerat men inte anslutet”) utan att installera något. <span lang="en">If Home Assistant says the installed app is not the release you chose, choose the version that is installed, which the panel's Android Settings show under Apps › Panel Assistant.</span> Om Panel Assistant inte går att öppna eller om konfigurationsskärmen aldrig visas ska du inte försöka installera automatiskt igen. Be om hjälp enligt nästa avsnitt.

<a id="the-install-may-have-changed-the-panel"></a>

### Installationen kan ha ändrat panelen

Om det står att installationsprogrammet ”stannade med ett okänt resultat”, att installationen kan ha ändrat panelen eller att Home Assistant inte kunde verifiera resultatet eller fastställa att det är säkert att fortsätta, har Home Assistant inte kunnat avgöra hur långt installationen hann och har därför stannat. Försök inte installera automatiskt igen än. Titta på panelen först. Om Panel Assistants konfigurationsskärm eller kontrollpanel visas, eller om appen går att öppna från panelens applista, följer du föregående avsnitt för att ansluta appen. Om Panel Assistant saknas på panelen ber du om hjälp i [integrationens ärenden](https://github.com/panel-assistant/ha-integration/issues). Ange panelmodell, den version du valde, hela meddelandet och loggraderna från installationen i Home Assistant (sök efter `panel_assistant` i loggen).

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Panelens hårdvara visas inte i Home Assistant

Om vissa entiteter visas men andra saknas beror det oftast på modellens hårdvaruprofil. På [hårdvarusidorna](/sv/hardware/) ser du vilka funktioner varje panel gör tillgängliga.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Panelen har fastnat på en svart skärm eller i en låst app

De flesta väggpaneler har inga fysiska volymknappar eller strömknappar. Vanliga råd om Android-återställning gäller därför inte. [Få igång en panel som har fastnat](/sv/hardware/guides/rescue-a-stuck-panel/) börjar med elsäkerhet och åtgärder som bevarar data och visar sedan tillverkarens återställningsmetod för varje panel.

## Panelens klocka eller tidszon är fel

I Panel Assistant 1.1 med panelappen 1.1 är **Använd tid och tidszon från Home Assistant** på som standard. Var femte minut kontrollerar panelen tiden i Home Assistant via den befintliga anslutningen och rättar tiden och tidszonen där panelen tillåter det. En varning visas om klockan går mycket fel eller om tidszonen avviker och panelen inte kan rätta den. Androids inställningar för automatisk tid och eventuell NTP-server behålls. Stäng av inställningen om du vill låta Android sköta tiden. Om klockan går så fel att panelen inte kan upprätta en säker anslutning kan du behöva ställa den manuellt.

<a id="something-else"></a>

## Andra problem

Om du inte hittar svaret här eller i referensdokumentationen som webbplatsen länkar till kan du fråga i [integrationens ärenden](https://github.com/panel-assistant/ha-integration/issues). För frågor om själva panelappen använder du [ha-panelds ärenden](https://github.com/panel-assistant/android/issues). Ange panelmodell och versionsnumret som visas på panelens enhetssida och bifoga den nedladdade diagnostiken. Det är den information som behövs för att kunna börja felsöka. Känsliga uppgifter har redan maskerats i diagnostiken. Läs ändå igenom den innan du publicerar den och ta bort uppgifter som kan identifiera din panel, ditt nätverk eller din Home Assistant-installation.
