---
title: Echo Show 5 Gen 2 (ägarrapport om LineageOS)
description: Vad en ägare rapporterade om en Echo Show 5 från 2021 med LineageOS 18.1, vad som ännu inte har bekräftats och vilka paneler du kan överväga för Home Assistant.
sourceCommit: 2da74a1bb558f8bdc5bec7b83197ad54ac99a143
---

:::caution
En bidragsgivare rapporterade att ha-paneld fungerade bra på en Echo Show 5 från 2021 (andra generationen, `cronos`) med en LineageOS 18.1-avbild från gemenskapen. Panel Assistant har ännu inte bekräftat detta på någon enhet. Fire OS i originalutförande stöds inte. Vi rekommenderar en annan panel om du ska köpa en för att visa din Home Assistant-kontrollpanel. [Bidragsgivarens rapport](https://github.com/panel-assistant/android/issues/28).
:::

<a id="if-you-already-own-one"></a>

## Om du redan äger en

Rapporten gäller en enda enhet som redan körde LineageOS 18.1 (Android 11). Rapporterna från juli 2026 visar att ha-paneld kördes med Generic-profilen och att en senare, preliminär inbyggd profil kände igen enheten. Anslutning till Home Assistant, kontrollpanel och pekstyrning, dimning, vila och väckning, avläsning av omgivningsljus och det aktuella profilutkastet är fortfarande obekräftade. Rapporten bekräftar inte heller andra Echo Show-modeller eller Kids-utgåvan. [Första rapporten](https://github.com/panel-assistant/android/issues/28), [uppföljande diagnostik](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919), [råa observationer](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

Om panelen redan kör LineageOS 18.1 kan du prova [YAML-utkastet](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) för `cronos` genom att följa [anvisningarna för manuell import](/sv/reference/profiles/community/). Det länkade 1.0-utkastet för `cronos` använder redan `brightness-zero` för att släcka skärmen men togs fram före LineageOS-kontrollerna och stödet för drift utan root i 1.1.0. Från och med 1.1.0 kommer tre profiler för MT8163-serien att kunna importeras manuellt: `community-cronos-lineageos18.yaml` (profilrevision `1.2.0`, med `setting_defaults.dashboard_zoom: 85` för `cronos`-skärmen på 960×480), `community-amazon-echo-show-lineageos18.yaml` (profilrevision `1.1.0`, för de tre Echo Show 5/8-modellerna med Solteam `JSA1214`, `checkers`, `cronos` och `crown`) och `community-amazon-echo-spot-lineageos18.yaml` (profilrevision `1.0.0`, för första generationens Echo Spot `rook` med en rund 2,5-tumsskärm på 480×480, utan tjänst för kameraluckan och med en TI `OPT3001` som enbart mäter omgivningsljus, `sensors.proximity: false`). Alla tre kommer att kräva `ro.product.system.device` och en matchande LineageOS-byggidentitet (`ro.build.display.id` eller `ro.lineage.device`), så fabrikens Fire OS matchar aldrig. Profilerna kommer att köras utan root (`platform.su_form: none`, `platform.app_can_su: false`) och använda Androids `AccessibilityService` för fjärrstyrda tryck, skärmbilder och styrning av navigeringsfältet utan `su` för appen. `brightness-zero` kommer att vara standard tills tester på fysisk hårdvara visar om `accessibility-lock` låter dig väcka skärmen genom att trycka på den eller kräver en volymknapp. Profilerna kommer enbart att ha läsåtkomst till brytaren för den fysiska kameraluckan på Show 5/8. Kodnamnet `rook` avser första generationens Echo Spot. Echo Show 8 (andra generationen) omfattas inte av den profilen. Kontrollera aktiv profil, anslutningen till Home Assistant och alla skärmfunktioner du behöver efter omstart, innan du lämnar panelen utan tillsyn.

Den rapporterade noden för bakgrundsbelysning och dess värden visar inte att det finns någon drivrutin för ljusstyrka som stöds eller vilka gränsvärden som är säkra för hårdvaran.

Om enheten kör Fire OS i originalutförande kan du använda den som en Echo eller välja en annan panel för Home Assistant. Projektet har ingen installationsmetod som stöds för att gå från Fire OS i originalutförande till LineageOS. Underhåll av ROM-avbilder från gemenskapen och återställning av enheten ligger utanför projektets support.

<a id="amazons-platform"></a>

## Amazons plattform

<a id="verified-facts"></a>

### Bekräftade uppgifter

Amazon anger säkerhetsuppdateringar för Echo Show 5 från 2021 till åtminstone den 31 december 2029. Amazon listar också modellen för styrning av smarta hem via Matter. Ta hänsyn till skärmen på 5,5 tum och 1 GB RAM på den rapporterade enheten om du planerar en kontrollpanel med mycket innehåll. [Amazons lista över säkerhetsuppdateringar](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ), [Amazons Matter-kompatibilitet](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support), [rapporten om enheten](https://github.com/panel-assistant/android/issues/28).

Amazon säljer sponsrade annonsplatser på Echo Shows startskärmar. Enligt Amazons hjälpsida kan ägaren stänga av annonsanpassningen, men sponsrade annonser kan fortfarande visas. [Meddelande från Amazon Ads](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen), [Amazons annonsinställningar](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8).

<a id="community-views"></a>

### Synpunkter från gemenskapen

En del Echo-ägare invänder mot att betalda annonser visas på enheter som de redan har köpt och beskriver det som ett sätt att fortsätta tjäna pengar på dem. En del hobbyanvändare beskriver begränsningarna för att återanvända Echo-hårdvara som inlåsning. [Diskussion bland Echo-ägare](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/), [diskussion bland hobbyanvändare](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/).

<a id="panel-assistants-view"></a>

### Panel Assistants syn

Vi föredrar enheter med en dokumenterad metod för ägare att installera och köra egen programvara. Vi anser att ensidiga villkorsändringar efter köpet och omfattande insamling av uppgifter om hushållet går för långt. För en Home Assistant-kontrollpanel väger vi dokumenterade installationsmetoder och bekräftad funktion med den firmware du faktiskt kan använda tyngre.

<a id="better-options-for-a-home-assistant-dashboard"></a>

## Bättre alternativ för en Home Assistant-kontrollpanel

Använd [guiden för panelval](/sv/install/supported-panels/) för att jämföra underlaget för varje modell. Kontrollera exakt modell och firmware innan du köper. Echo är en bordsmodell. Väggpaneler kan behöva en lämplig monteringsdosa, anslutning till elnätet och en installatör. Räkna med de kostnaderna när du jämför.

De här brittiska annonserna kontrollerades den 22 november 2026. En begagnad Echo Show 5 från 2021 i gott skick kostade **44,98 £ inklusive frakt**. En **ny** Echo Show 5 Gen 3 kostade **69,99 £**, med standardfrakt beroende på postnummer. Annonsen för Gen 3 är en separat prisuppgift och säger inget om kompatibiliteten för Gen 2. Ingen av de två nya väggpanelerna med pris i tabellen kostade mindre än den begagnade Echo-enheten. [Annons för begagnad Gen 2](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), [annons för ny Gen 3](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html).

| Panel                                                                                                                                 | När den passar                                                                                                                                                                                                                    | Kontrollerat pris                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/sv/hardware/panels/sonoff/nspanel-pro-86p/)                                                                 | En kompakt väggpanel för några få reglage. Kontrollera vilken åtkomst till felsökning firmwaren erbjuder och ta hänsyn till den mindre skärmen. Det här är den ursprungliga 86P.                                                  | **75 £ ny**, med standardfrakt enligt annonsen. [SONOFF:s butik](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)                                                    |
| [Shelly Wall Display X2i](/sv/hardware/panels/shelly/wall-display-x2i/)                                                               | En större väggpanel med en testad metod utan root på vissa firmwareversioner. Kontrollera hur du får åtkomst till felsökning första gången på den version som levereras. Det finns separat underlag för X2i inom Shelly-familjen. | **159,99 £ ny**, inklusive moms och med möjlighet till kostnadsfri standardfrakt inom Storbritannien enligt säljarens villkor. [Shelly Store](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/sv/hardware/panels/tuya/tpa10/)                                                                                         | En väggpanel på 10,1 tum för en större kontrollpanel. Kontrollera kraven på rootad firmware och WebView före beställning.                                                                                                         | Inget pris inklusive frakt har kunnat bekräftas för en enhet i lager i Storbritannien.                                                                                                                          |
| [Sonoff NSPanel Pro 120P](/sv/hardware/panels/sonoff/nspanel-pro-120p/) och [Electron WF1589T](/sv/hardware/panels/electron/wf1589t/) | Ytterligare två modeller som projektet har testat. Jämför formatet och installationsmetoden för respektive firmware på panelernas hårdvarusidor.                                                                                  | Inget pris anges.                                                                                                                                                                                               |
