---
title: Panelprofiler från användare
description: Profiler från användare för paneler som appen saknar en medföljande profil för, säker import och hur du aktiverar en kamera som profilen inte deklarerar.
sidebar:
  label: Översikt
  order: 0
sourceCommit: 814368add00a54ab63d18dfcf97df8e22c2680d7
---

Här finns profiler från användare som inte följer med ha-paneld. Att en profil finns med innebär inte att ha-paneld fungerar på den namngivna produkten i det skick den säljs. En profil kan beskriva en specifik ominstallation, modifiering av fast programvara eller en enskild rapporterad installation i stället för tillverkarens originalprogramvara.

Profiler från användare deltar inte i panelappens automatiska matchning av medföljande profiler. Hämta den enskilda YAML-filen och granska källan, vilken fast programvara som testats och vilka begränsningar som finns. Följ stegen för din version nedan.

Kräv före sparandet att kontrollen eller förhandsvisningen visar att varje villkor i en hel matchningsgrupp stämmer med panelens oföränderliga enhetsuppgifter. Det räcker inte att namnet stämmer. Vid lokal aktivering måste identiteten stämma och osäker exklusiv åtkomst till pekskärmen avvisas, men alla vägar för privilegierad åtkomst kontrolleras inte i förväg. Efter den kontrollerade omstarten kontrollerar de drivrutiner som körs sina gränssnitt och behörigheter när de startas eller används. Otillgängliga funktioner förblir otillgängliga och startkontrollen avgör om kandidaten behålls eller återställs. En lyckad kontroll, import eller aktivering är aldrig i sig ett bevis på att alla deklarerade funktioner fungerar.

<a id="trying-a-community-profile-safely"></a>

## Prova en profil från en användare på ett säkert sätt

**Utgiven panelapp 1.0**

1. Öppna panelens enhetssida i Home Assistant, välj **Besök** och öppna sedan <span lang="en">**Profile**</span> (profil). Exportera den aktiva revisionen och ta en aktuell fullständig säkerhetskopia av panelen. Om du ansluter direkt använder du panelens rapporterade HTTP-port (`http://<panel-ip>:8888/profiles` med standardporten).
2. Hämta och granska YAML-filen. Bekräfta att dess exakta förutsättningar om fast programvara och modifieringar stämmer med panelen framför dig.
3. Använd <span lang="en">**Import**</span> (importera) och <span lang="en">**Validate YAML**</span> (validera YAML) på sidan <span lang="en">**Profile**</span>. Fortsätt inte om identiteten inte matchar helt, en nödvändig kompilerad drivrutin saknas eller en osäker mappning för inmatning rapporteras. Valideringen bevisar inte att det finns behörighet till hårdvaran vid körning.
4. Använd <span lang="en">**Save revision**</span> (spara revision) för att lagra en inaktiv lokal revision. Den aktiva profilen förblir densamma.
5. Testa och använd <span lang="en">**Activate**</span> (aktivera) bara när någon kan se och röra panelen. Följ [checklistan för att testa profiler](/sv/reference/profiles/testing/). Aktiveringen är knuten till exakt profil-ID, revision och innehållshash.
6. Efter omstart granskar du vilka funktioner som faktiskt är tillgängliga och bekräftar den aktiva revisionen, förväntade reglage och entiteter i Home Assistant. En otillgänglig väg måste förbli otillgänglig och får inte räknas som fungerande. Prova <span lang="en">**Rollback**</span> (återställ revision) innan du förlitar dig på profilen utan tillsyn. Om startkontrollen misslyckas kan panelen automatiskt återgå till den senast fungerande revisionen.

I det fristående arbetsflödet för 1.0 återgår panelen till medföljande matchning eller Generic med <span lang="en">**Use automatic**</span> (använd automatiskt val).

**Utvecklingsversioner av Panel Assistant 1.1 med en kompatibel panelapp**

1. Ta en aktuell fullständig säkerhetskopia av panelen och behåll exakt YAML för den aktiva profilen och kandidaten. Öppna **Alla paneler** → **Profiler** i Home Assistant. Välj målpanelen under **Kontrollera på**, klistra in den granskade YAML-filen i redigeraren och välj **Kontrollera**. Gör samma kontroller av identitet, kompatibilitet och inmatning innan du sparar.
2. Välj **Spara profil** för att lagra en fristående profil i biblioteket. Om du i stället redigerar en delad profil kan sparandet uppdatera de paneler som är tilldelade den.
3. Med någon på plats använder du knappen **Prova på …**, där namnet på testpanelen står efter ”på”. Bekräfta revisionen som körs, funktionerna och entiteterna när appen är igång igen.
4. Välj panelen under **Panelverktyg** och öppna sedan **Återställning**. Centrala tilldelningar eller standardprinciper kan åsidosätta eller hindra återställning. Kontrollera medan någon fortfarande är på plats att en väg tillbaka finns. Testa den innan du förlitar dig på profilen utan tillsyn.

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Aktivera kameran när profilen saknar kamerauppgift

Kameran erbjuds på paneler som har en: antingen har profilen deklarerat en kamera med `hardware.camera` eller så har Android listat en kamera och profilen lämnar uppgiften öppen. Ett kort med fungerande kamera kräver därför normalt ingen profiluppgift. Gruppen för kameran visas under **Konfigurera** i utvecklingsversion 1.1 (<span lang="en">**Configure**</span> i den utgivna panelappen 1.0) utan att någon behöver redigera YAML.

Tre omständigheter kan ändå göra kameran otillgänglig. Kamerakortet på samma sida visar då vilken som gäller:

- **Profilen döljer kameran.** `hardware.camera: false` är ett avsiktligt tredje läge som skiljer sig från att utelämna nyckeln. Det anger att den listade enheten inte är en användbar rumskamera, till exempel om den är en HDMI-ingång för bildtagning. Ta bort raden eller sätt värdet till `true` för att erbjuda kameran.
- **Android listade ingen kamera.** Om det finns en kamera på panelen deklarerar du `hardware.camera: true` i profilen. En deklaration har företräde framför en tom lista. Det löser också problemet när kameratjänsten finns men listningen är opålitlig.
- **Listningen har ännu inte svarat.** Det säger inget om hårdvaran. Vänta några sekunder och läs in sidan igen. Inget behöver redigeras.

Det skadar inte panelen att deklarera en kamera som kortet inte exponerar. Vid körning läser en enkel kontroll listan över Androids kameraidentifierare för att rapportera funktionen. En deklarerad kamera erbjuds fortfarande. Ett kort utan kamera avvisar öppningsförsöket med det klassificerade felet `no_camera_id` och ett åtgärdsförslag om att profilen är fel. Panelen förblir stabil.

En förutsättning följer med flaggan. Kameran kan bara användas om panelen kan visa personer i rummet att kameran är öppen. När skärmen är av kräver det en väg som inte använder skärmen. Se till att en fungerande LED-indikering finns för bildtagning med skärmen avstängd. När skärmen är tänd kan indikatorn på skärmen uppfylla kravet utan en LED. Ange `hardware.camera_lens_offset_px` så att indikatorn hamnar under linsen i stället för bredvid.

Flaggan ändrar inget annat för kameran. Den förblir avstängd tills den aktiveras, reglaget föreslås aldrig som standard och aktivering via kameraentiteten i Home Assistant kräver godkännande på panelens egen skärm. Kamerainställningen på samma sida är en separat väg för ägarens konfiguration.

<a id="catalogue"></a>

## Katalog

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (tillsammans med `community-amazon-echo-show-lineageos18.yaml` för `checkers`, `cronos` och `crown`, och `community-amazon-echo-spot-lineageos18.yaml` för Echo Spot `rook` med enbart ljussensor, båda i Panel Assistant 1.1): Utkast för MT8163-enheterna i Echo Show 5/8- och Echo Spot-serierna med LineageOS 18.1 som ägaren har installerat. Fabrikens Fire OS stöds inte. Det länkade 1.0-utkastet för `cronos` använder `brightness-zero` för att släcka skärmen, men togs fram före LineageOS-kontrollerna och stödet för drift utan root. I Panel Assistant 1.1 kräver alla tre utkasten `ro.product.system.device` och LineageOS-byggidentitet, så fabrikens Fire OS aldrig matchar. De körs utan root och använder Androids `AccessibilityService` utan `su` för appen, väljer `brightness-zero` som standard tills fysiska tester visar om `accessibility-lock` låter dig väcka skärmen genom att trycka på den eller kräver en volymknapp, anger `dashboard_zoom: 85` på `cronos`, avstår från att söka efter närhetssensorer på `rook` (TI `OPT3001` mäter enbart omgivningsljus) och har enbart läsåtkomst till kameraluckans brytare på Show 5/8. Projektet hanterar inte upplåsning, omskrivning av fast programvara eller ROM-underhåll. Se [profilanteckningarna](/sv/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): ett utkast för LineageOS 15.1 (Android 8.1) installerat av ägaren på Lenovo ThinkSmart View. Det länkade `0.3.0`-utkastet matchar `lenovo starview` / `starfire` och väljer Androids viloläge med `KEYCODE_SLEEP` eftersom ljusstyrka noll fortfarande lämnar skärmen synligt belyst. Profilrevision `0.4.0` (för panelappen 1.1.0+) lägger till villkoret `ro.lineage.device=starfire`, så Lenovos originalfirmware matchar aldrig. Utkastet noterar att beröring inte väcker panelen men att en volymknapp gör det, och att bidragsgivaren bekräftat att Home Assistant kan dimma den, stänga av den helt och väcka den igen. Se [profilens underlag](/sv/reference/profiles/community/lenovo-thinksmart-view/).
- `community-jbl-link-view.yaml` (i Panel Assistant 1.1): Utkast för en JBL Link View (`opal`) med Android Things 8.1 (`OIMK.211005.001`) som ägaren har förberett. Skiljer enheter med `iot_msm8x53_som` åt med `ro.oem.product.brand=JBL`, så Lenovo Smart Display 8/10 aldrig får profilen. Använder `brightness-zero` för att släcka skärmen. Beskriver varför `com.google.android.things.sparrow.oem` måste behållas och hur mikrofonförstärkningen anges i `mixer_paths.xml`. Projektet hanterar inte upplåsning, EDL eller omskrivning av fast programvara. Se [profilanteckningarna](/sv/reference/profiles/community/jbl-link-view/).
- `community-lenovo-smart-clock-2.yaml` (i Panel Assistant 1.1): Utkast för Lenovo Smart Clock 2 (`CD-24502F`, `Helios`) med fabrikens Android 10 Go som ägaren har förberett. Avsett för en 32-bitars `armeabi-v7a`-installation med startapp och kioskläge utan root. Beskriver den begränsade minnesmängden, tillverkarpaket och WebView på API 29. Projektet hanterar inte upplåsning, BROM/EDL eller omskrivning av fast programvara. Se [profilanteckningarna](/sv/reference/profiles/community/lenovo-smart-clock-2/).
- `community-lenovo-smart-display-8-10.yaml` och `community-lenovo-smart-display-7.yaml` (i Panel Assistant 1.1, under [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)): Utkast för Lenovo Smart Display 8/10 (`amber`/`blueberry`, Android Things `OIMK`) och 7 (`ivy`, `OIMC` / `ivy-aosp81`) som ägaren har förberett. Enbart 32-bitars `armeabi-v7a`, `brightness-zero` för att släcka skärmen och krav på att behålla `com.google.android.things.sparrow.oem`. Panel Assistant tillhandahåller inga verktyg för att låsa upp eller skriva om fast programvara. Se [profilanteckningarna](/sv/reference/profiles/community/lenovo-smart-display/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml): Ett utkast för en bidragsgivares 5,5-tums Sunworld YC-SM55P med Portworld P76S01-kortet, som även används i 8-tums YC-SM08P och varianterna som säljs under namnen Wiren Board, ALLNET och herry-24. Profilen använder den fasta programvarans RK3576S-identitet och försiktiga Android-metoder för styrning. Valfria sensorer och kameran förblir inaktiverade tills de har testats på fysisk hårdvara. Rockchips generiska byggidentitet är osäker för automatiskt profilval. Från Panel Assistant 1.1 matchar den medföljande profilen `sunworld-p76s01` bygg-ID:n med prefixet `P76S01-` för både YC-SM55P och YC-SM08P och tar bort avslutande NUL-byte från avläsningar av `/sys/ex_ctl/human`. Se [profilanteckningarna](/sv/reference/profiles/community/sunworld-yc-sm55p/).
- `community-aqara-magicpad-s1.yaml` och `community-aqara-magicpad-s1-pro.yaml` (i Panel Assistant 1.1, under `docs/profiles/unofficial/`): Separata utkast för enheter som ägaren har förberett, Aqara MagicPad S1 (`lumi.controller.a4acn1`, Allwinner R311, Android 8.1, enbart `armeabi-v7a`, inverterad `Si1151` `TYPE_PROXIMITY`, UART `EFR32MG21` på `/dev/ttyS2`, inga reläer) och MagicPad S1 Pro (`lumi.controller.acn002` / `AIP10A`, MediaTek MT8788, Android 9, `arm64-v8a` och `armeabi-v7a`, inverterad `STK3x1x`/`EPL2219` `TYPE_PROXIMITY`, ingen Zigbee-radio och inga reläer). Fabrikssystemen saknar ADB-reglage för användaren. Ägaren förbereder enheterna via FEL (S1) eller MediaTek BROM/fastboot (S1 Pro) utanför Panel Assistant.

Se [guiden till panelprofiler vid körning](/sv/reference/profiles/), [formatreferensen](/sv/reference/profiles/format/), [checklistan för testning](/sv/reference/profiles/testing/) och [guiden för delning](/sv/reference/profiles/sharing/) för profilformat, tillitsgräns och villkor för bidrag.
