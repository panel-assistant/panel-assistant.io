---
title: Panelprofiler från användare
description: Profiler från användare för paneler som appen saknar en medföljande profil för, säker import och hur du aktiverar en kamera som profilen inte deklarerar.
sidebar:
  label: Översikt
  order: 0
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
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

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (och `community-amazon-echo-show-lineageos18.yaml` på 1.1.0+ för `checkers`, `cronos`, `crown` och `rook`): utkast för LineageOS 18.1 installerat av ägaren på MT8163-enheter av Echo Show 5 / 8 och Echo Spot. Fire OS i originalutförande stöds inte. Det länkade 1.0-utkastet för `cronos` använder `brightness-zero` för skärmavstängning och är äldre än LineageOS-villkoren i 1.1.0. På 1.1.0+ kräver båda utkasten `ro.product.system.device` tillsammans med en LineageOS-byggidentitet (så Fire OS i originalutförande matchar aldrig), byter skärmavstängning till `KEYCODE_SLEEP` eftersom MediaTeks bakgrundsbelysning i LED-klassen saknar `bl_power` och håller kamerans integritetsbrytare skrivskyddad. Upplåsning, flashning och ROM-underhåll ligger utanför projektets omfattning. Se [profilens underlag](/sv/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): ett utkast för LineageOS 15.1 (Android 8.1) installerat av ägaren på Lenovo ThinkSmart View. Det länkade `0.3.0`-utkastet matchar `lenovo starview` / `starfire` och väljer Androids viloläge med `KEYCODE_SLEEP` eftersom ljusstyrka noll fortfarande lämnar skärmen synligt belyst. Profilrevision `0.4.0` (för panelappen 1.1.0+) lägger till villkoret `ro.lineage.device=starfire`, så Lenovos originalfirmware matchar aldrig. Utkastet noterar att beröring inte väcker panelen men att en volymknapp gör det, och att bidragsgivaren bekräftat att Home Assistant kan dimma den, stänga av den helt och väcka den igen. Se [profilens underlag](/sv/reference/profiles/community/lenovo-thinksmart-view/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml): ett utkast för en bidragsgivares 5,5-tums Sunworld YC-SM55P på kortet Portworld P76S01. Profilen dokumenterar identiteten RK3576S med stöd i den fasta programvaran och försiktiga sätt att styra panelen via Android. Tillvalssensorer och kamerahårdvara förblir inaktiverade tills de har testats fysiskt. Den generiska byggidentiteten för Rockchip kan inte användas säkert för automatiskt val. Se [underlaget för profilen](/sv/reference/profiles/community/sunworld-yc-sm55p/) (på engelska).

Se [guiden till panelprofiler vid körning](/sv/reference/profiles/), [formatreferensen](/sv/reference/profiles/format/), [checklistan för testning](/sv/reference/profiles/testing/) och [guiden för delning](/sv/reference/profiles/sharing/) för profilformat, tillitsgräns och villkor för bidrag.
