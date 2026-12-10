---
title: Så fungerar det
description: Vad Panel Assistant installerar på panelen, vad som finns kvar i Home Assistant och varför hela lösningen kan ha öppen källkod.
---

Panel Assistant består av två delar. Den ena finns i Home Assistant och är den du ser och använder. Den andra körs på varje panel och gör att panelen reagerar snabbt.

<a id="in-home-assistant-the-integration"></a>

## Integrationen i Home Assistant

Integrationen är den del du installerar från Marketplace. Där lägger du till paneler. Varje panel visas som en enhet med egen status och diagnostik. Administratörer kan välja en panel i Panel Assistants sidofält och använda panelens webbgränssnitt direkt i Home Assistant.

Integrationen sköter också installationen. Ange den nya panelens adress eller anslut panelen till din bärbara dator. Installationsprogrammet kontrollerar vad som redan finns på panelen, installerar och startar panelappen och skapar enheten först därefter. <span lang="en">If a panel is already running the app, it adopts it instead.</span>

<a id="on-the-panel-the-app"></a>

## Appen på panelen

En väggpanel är en liten Android-dator. Att de flesta känns tröga beror på programvaran de levererades med. Panel Assistant ersätter de centrala delarna av den programvaran med en egen app som gör tre saker.

- **Visar din kontrollpanel.** Appen läser själv in din befintliga kontrollpanel i Home Assistant. Om entitetsfiltrering är aktiverad lär den sig vilka entiteter kontrollpanelen använder och begär bara dem från Home Assistant. På en billig panel står det för det mesta av skillnaden mellan trög och snabb respons.
- **Styr panelens hårdvara.** Appen styr direkt skärmen och dess ljusstyrka och viloläge samt lysdioder, knappar, reläer, närhets- och ljussensorer och annan utrustning som modellen har. Funktionerna visas som entiteter på panelens enhet i Home Assistant. En hårdvaruprofil beskriver varje modell i vanlig text. Du kan läsa, ändra och validera profilen i panelens webbgränssnitt utan utvecklingsverktyg. En kompatibel Android-panel med ARM-processor som projektet ännu inte känner till börjar med den försiktiga profilen Generic. Den ger tillgång till kontrollpanelen och de sensorer samt den styrning av ljusstyrka, ljud och navigering som Android kan erbjuda. Fler funktioner tillkommer när profilen kompletteras. När panelappen körs kontrollerar den varje angiven funktion innan den används. Funktioner som saknas visas som låsta med en förklaring. Om en profil inte fungerar vid start återgår appen till den senaste fungerande profilen.
- **Fungerar som en dedikerad enhet.** Appen ersätter tillverkarens app som panelens startskärm, ger paneler utan fysiska knappar navigering på skärmen, tillhandahåller en egen statussida på ditt nätverk och <span lang="en">recovers on its own when something goes wrong, so a panel can be fitted once and left alone.</span>

Appen heter ha-paneld. Namnet kommer från en tid då appen var en bakgrundstjänst som andra program för kontrollpaneler använde. Sedan dess har den vuxit till hela den del av Panel Assistant som körs på panelen. Du hittar namnet i referensdokumentationen och på panelens statussida. Det är bra att känna igen namnet när du ser det. För att använda Panel Assistant behöver du aldrig skriva in det eller tänka på det.

<a id="why-it-can-be-open-source"></a>

## Därför kan källkoden vara öppen

De flesta paneltillverkare levererar hårdvarustöd som slutna bibliotek som bara tillverkarens egen app får använda. ha-paneld använder egna modellspecifika profiler för att styra hårdvaran direkt. Tack vare arbetet med profilerna har projektet stöd för panelernas hårdvara. Hela lösningen kan därför också distribueras kostnadsfritt. Den innehåller ingen kod från tillverkarna, så projektet kan vara kostnadsfritt och ha öppen källkod med tillåtande licenser, oavsett fabrikat.

Av samma skäl är hårdvarustödet den del av projektet där hjälp behövs mest. Varje rapport från en panel hjälper till att förbättra nästa profil, även när något inte fungerar. På sidan [Välj en panel](/sv/install/supported-panels/) ser du vad som stöds i dag.

<a id="where-the-pieces-live"></a>

## Var delarna finns

| Del                   | Vad det är                                                                                                           | Var du hittar den                                                                   |
| --------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Panel Assistant       | Integrationen i Home Assistant med installationsprogram och enheter, <span lang="en">and the all-panels page.</span> | [panel-assistant/ha-integration](https://github.com/panel-assistant/ha-integration) |
| ha-paneld             | Appen på panelen med kontrollpanel, hårdvarustyrning, startskärm och statussida.                                     | [panel-assistant/android](https://github.com/panel-assistant/android)               |
| Hårdvaruprofiler      | Modellspecifika beskrivningar av panelens utrustning och hur appen ska styra den.                                    | [Hårdvarudokumentation](/sv/hardware/)                                              |
| Referensdokumentation | En närmare beskrivning av API:et, hårdvaruprofilerna och säkerhetsmodellen.                                          | [Referens](/sv/reference/api/)                                                      |

<a id="what-it-is-not"></a>

## Användningsområde

Panel Assistant är avsett för dedikerade väggpaneler. Det kan köras på surfplattor och telefoner, men enheter med batteri behöver strömkabel. Utformningen utgår från en panel med nätström som konfigureras en gång och sedan kan lämnas i fred. Appens uppgift är att visa de kontrollpaneler du redan har. De skapas utanför appen. Projektet utvecklas fortfarande med målet att stödja all panelhårdvara och sköta varje panel utan handpåläggning.
