---
title: Leverantörspaket
description: Hindra en störande leverantörsapp från att starta vid uppstart och lägga sig över kontrollpanelen. Du väljer vilka paket som berörs och kan ångra ändringen.
---

Efter en firmwareuppdatering kan en leverantörsapp börja starta automatiskt och lägga en flytande widget över kontrollpanelen. På Sonoff NSPanel Pro 120 har till exempel en firmwareuppdatering fått `com.eWeLinkControlPanel` att starta vid uppstart och lägga en styrwidget ovanpå det som panelen visade. Panelappen kan begränsa sådana paket, men bara de som du själv anger.

<a id="what-it-does"></a>

## Så fungerar det

Panelappen utför tre åtgärder med förhöjd behörighet i bakgrunden. Den väntar med att tillämpa dina val tills den första konfigurationen är klar. När appen startar tillämpar den de sparade valen igen för paket som får begränsas, om rootåtkomst eller root-hjälpprogrammet är tillgängligt.

| Åtgärd                      | Kommando                                    | Effekt                                                                          |
| --------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------- |
| Tvångsstoppa                | `am force-stop <pkg>`                       | Stoppar appen och tar bort eventuella flytande widgetar som den visade.         |
| Inaktivera automatisk start | `pm disable-user --user 0 <pkg>`            | Hindrar appen från att starta vid nästa uppstart. Ångras med `pm enable <pkg>`. |
| Blockera överlagringar      | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Tar bort appens behörighet att visa ett flytande fönster över kontrollpanelen.  |

Alla tre åtgärder kräver förhöjd behörighet, så funktionen behöver **rootåtkomst eller [root-hjälpprogrammet](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. På paneler som [Tuya TPA10](/sv/hardware/panels/tuya/tpa10/), där appen inte har direkt rootåtkomst, kör ett fungerande hjälpprogram kommandona `STOP`, `DISABLE` och `OVERLAY`.

<a id="using-it"></a>

## Hantera leverantörspaket

Hantera leverantörspaketen på fliken **Installera** i panelens eget webbgränssnitt. Du kan behöva det när du konfigurerar en panel eller efter en firmwareuppdatering.

Öppna panelens adress direkt, till exempel `http://<panel-ip>:8888/install` med standardporten. **Besök** på panelens enhetssida i Home Assistant kan öppna panelens webbgränssnitt eller dess sida i Panel Assistant-sidofältet. Öppna **Installera** i panelens webbgränssnitt och leta upp kortet **Leverantörspaket**. I panelappens version 1.0.7 heter de **<span lang="en">Install</span>** och **<span lang="en">Vendor packages</span>**.

Tryck på **Sök efter ett paket …** för att öppna en lista över appar som du kan vilja hantera. I version 1.0.7 heter knappen **<span lang="en">Find a package…</span>**. Apparna visas i grupper:

- **Rekommenderas för den här panelen**: firmwareappar som har markerats i hårdvaruprofilen. I NSPanel Pro-profilen ingår `com.eWeLinkControlPanel`. Paketet visas om det är installerat och kan begränsas. Varje post har **taggar**, till exempel `vendor` (**tillverkare**) för paneltillverkarens appar, `chipset` för chiptillverkarens fabriks- och testappar, `overlay` (**överlagring**) eller `boot`. En kort **anteckning** från profilen förklarar varför paketet visas.
- **Andra appar**: panelappar som inte ingår i Androids kärna. På en panel utan känd profil kan du här leta efter leverantörstillägg som har en post i appstartaren eller behörighet att visa överlagringar. Om paketet inte finns i listan kan du skriva in paketnamnet direkt.
- **Använder mest CPU**: paketen som för tillfället använder mest processortid. Skyddade paket visas som jämförelse och har ingen åtgärdsknapp. Begränsa bara paket som du känner igen.

Välj **Begränsa** för ett paket som får begränsas, eller skriv paketnamnet om du känner till det. Om **Begränsa alla rekommenderade appar** visas väljer den knappen de rekommenderade paketen som är installerade och får begränsas. Valet sparas direkt. Kortet listar de valda paketen, vart och ett med knappen **Återaktivera**. I paketväljaren finns **Återaktivera** även för redan inaktiverade paket som får hanteras.

Inga paket är valda efter en ny konfiguration. Utan rootåtkomst eller hjälpprogrammet visas kortet fortfarande, men det är låst och förklarar vilken åtkomst som saknas. Om panelappens version 1.0.7 körs i läget <span lang="en">Hardened</span> och du öppnar panelens webbadress från en annan enhet behöver du godkänna **<span lang="en">Tame</span>**, **<span lang="en">Tame all recommended</span>** eller **<span lang="en">Re-enable</span>** på själva panelen.

<a id="safety"></a>

## Säkerhet

- **Du kan ångra ändringen.** Välj **Återaktivera**. Paketet förblir installerat och appdata bevaras när du begränsar det. App- eller firmwareuppdateringar kan ändra vilka paket som finns. Om panelappens inställningar finns kvar behålls även dina val.
- **Kritiska paket kan inte begränsas.** Appen skyddar systemgränssnittet, Inställningar, telefonifunktionerna, Androids ramverk och Panel Assistant. Root-hjälpprogrammet vägrar också att stoppa eller inaktivera de paketen.
- **Återaktivering försöker återställa sparad behörighet.** När du återaktiverar ett paket som panelappen begränsat försöker panelappen återställa den behörighet att visa överlagringar som den sparade före begränsningen. Om återställningen misslyckas behålls den sparade uppgiften så att appen kan försöka igen. Om paketet inaktiverades utanför panelappen och ingen sådan behörighet har sparats försöker **Återaktivera** bara aktivera paketet.

:::caution
Du väljer paket som ska inaktiveras. Håll dig till leverantörsappar som du känner igen. Om du inaktiverar en appstartare som du använder kan panelen bli svår att använda direkt från skärmen. Om du fortfarande når panelens webbgränssnitt väljer du **Återaktivera** på kortet **Leverantörspaket**. Låt paketet vara om du är osäker.
:::
