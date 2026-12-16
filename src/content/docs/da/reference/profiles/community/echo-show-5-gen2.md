---
title: Echo Show 5 Gen 2 (ejerrapport om LineageOS)
description: Hvad én ejer rapporterede om en Echo Show 5 fra 2021 med LineageOS 18.1, hvad der endnu ikke er bekræftet, og hvilke paneler du kan overveje til Home Assistant.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
En bidragyder rapporterede, at ha-paneld kørte godt på ejerens Echo Show 5 fra 2021 (2. generation, `cronos`) med et LineageOS 18.1-systemimage fra fællesskabet. Panel Assistant har endnu ikke bekræftet det på en enhed. Fabriksudgaven af Fire OS understøttes ikke. Vi anbefaler et andet panel, hvis du skal købe et betjeningspanel til Home Assistant. [Bidragyderens rapport](https://github.com/panel-assistant/android/issues/28).
:::

<a id="if-you-already-own-one"></a>

## Hvis du allerede har en

Rapporten dækker én enhed, der allerede kørte LineageOS 18.1 (Android 11). Rapporterne fra juli 2026 viser, at ha-paneld kørte med profilen Generic, og at en senere, foreløbig indbygget profil genkendte enheden. Rapporterne bekræfter hverken forbindelsen til Home Assistant, betjeningspanelets eller berøringens funktion, dæmpning, dvale og vækning, målinger af omgivelseslys eller det aktuelle profiludkast. De bekræfter heller ikke andre Echo Show-modeller eller Kids-udgaven. [Første rapport](https://github.com/panel-assistant/android/issues/28), [opfølgende diagnosticering](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919), [rå observationer](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

Hvis dit panel allerede kører LineageOS 18.1, kan du afprøve [YAML-udkastet](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) til `cronos` med [fremgangsmåden til manuel import](/da/reference/profiles/community/). Det linkede 1.0-udkast til `cronos` bruger allerede `brightness-zero` til skærmslukning og er fra før LineageOS-identitetskontrollerne og skiftet til drift uden rootadgang. I Panel Assistant 1.1 kan tre profiler til MT8163-familien importeres manuelt. `community-cronos-lineageos18.yaml` (profilrevision `1.2.0`) tilføjer `setting_defaults.dashboard_zoom: 85` til `cronos` med visningsområde på 960×480. `community-amazon-echo-show-lineageos18.yaml` (profilrevision `1.1.0`) dækker Echo Show 5/8-modellerne `checkers`, `cronos` og `crown` med Solteam `JSA1214`. `community-amazon-echo-spot-lineageos18.yaml` (profilrevision `1.0.0`) dækker Echo Spot af 1. generation (`rook`) med en 2,5-tommers rund skærm på 480×480, ingen tjeneste til kameraskodde og en TI `OPT3001`-sensor kun til omgivelseslys (`sensors.proximity: false`). Alle tre kræver `ro.product.system.device` sammen med en tilsvarende LineageOS-buildidentitet (`ro.build.display.id` eller `ro.lineage.device`), så fabriksudgaven af Fire OS aldrig matcher. De kører uden rootadgang (`platform.su_form: none`, `platform.app_can_su: false`) og bruger Androids `AccessibilityService` til fjerntryk, skærmbilleder og styring af navigationslinjen uden `su` på appniveau. De bruger som standard `brightness-zero` til skærmslukning, indtil test på fysisk hardware viser, om `accessibility-lock` tillader vækning ved berøring eller kræver tryk på en lydstyrkeknap. Den fysiske kontakt til kameraskodden på Show 5/8 kan kun læses. Kodenavnet `rook` betegner Echo Spot af 1. generation, ikke Echo Show 8 af 2. generation. Efter genstart skal du kontrollere den aktive profil, forbindelsen til Home Assistant og alle de skærmfunktioner, du har brug for, før du bruger panelet uden opsyn.

Den rapporterede bagbelysningsnode og de rapporterede værdier dokumenterer hverken en understøttet lysstyrkedriver eller sikre grænser for hardwaren.

Hvis enheden stadig kører fabriksudgaven af Fire OS, kan du bruge den som Echo eller vælge et andet panel til Home Assistant. Projektet understøtter ingen fremgangsmåde til at skifte fra fabriksudgaven af Fire OS til LineageOS. Vedligeholdelse af fællesskabets ROM'er og gendannelse af enheden ligger uden for projektets support.

## Amazons platform

<a id="verified-facts"></a>

### Bekræftede oplysninger

Amazon angiver sikkerhedsopdateringer til Echo Show 5 fra 2021 frem til mindst 31. december 2029. Amazon angiver også, at modellen kan styre smarthjemenheder via Matter. Skærmen på 5,5 tommer og 1 GB RAM på den rapporterede enhed er værd at tage med i overvejelserne, hvis du planlægger et betjeningspanel med mange elementer. [Amazons liste over sikkerhedsopdateringer](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ), [Amazons Matter-kompatibilitet](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support), [enhedsrapport](https://github.com/panel-assistant/android/issues/28).

Amazon sælger sponsorerede placeringer på startskærmen på Echo Show. På sin hjælpeside skriver Amazon, at ejere kan slå annoncetilpasning fra, og at sponsorerede annoncer stadig kan blive vist. [Meddelelse fra Amazon Ads](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen), [Amazons annonceindstillinger](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8).

<a id="community-views"></a>

### Synspunkter fra fællesskabet

Nogle Echo-ejere protesterer mod at se betalte placeringer på enheder, de allerede har købt, og beskriver det som løbende indtjening på de solgte enheder. Nogle hobbybrugere beskriver begrænsningerne for at genbruge Echo-hardware som en fastlåsning til producenten. [Diskussion blandt Echo-ejere](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/), [diskussion blandt hobbybrugere](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/).

<a id="panel-assistants-view"></a>

### Panel Assistants synspunkt

Vi foretrækker enheder, hvor ejeren har en dokumenteret måde at installere og køre egen software på. Vi mener, at ensidige ændringer af vilkårene efter købet og omfattende indsamling af data om husstanden går for vidt. Til et betjeningspanel til Home Assistant lægger vi større vægt på en dokumenteret installationsmetode og funktioner, som er bekræftet på den firmware, du faktisk kan bruge.

<a id="better-options-for-a-home-assistant-dashboard"></a>

## Bedre valg til et Home Assistant-betjeningspanel

Brug [panelguiden](/da/install/supported-panels/) til at sammenligne dokumentationen for hver model. Kontrollér den præcise model og firmware, før du køber. Echo er en skærm til at stille på et bord. Vægpaneler kan kræve en passende monteringsdåse, tilslutning til elnettet og en installatør. Regn de udgifter med i sammenligningen.

De britiske annoncer blev kontrolleret 22. november 2026. Den brugte Echo Show 5 fra 2021 var i god stand og kostede **£44.98 inklusive levering**. En **ny** Echo Show 5 Gen 3 kostede **£69.99**, og standardlevering afhang af postnummeret. Gen 3-annoncen er et selvstændigt priseksempel og siger intet om kompatibiliteten med Gen 2. Ingen af de to nye vægpaneler med pris nedenfor var billigere end den brugte Echo. [Annonce for brugt Gen 2](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), [annonce for ny Gen 3](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html).

| Panel                                                                                                                                | Hvornår det er værd at overveje                                                                                                                                                                                                                          | Kontrolleret pris                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/da/hardware/panels/sonoff/nspanel-pro-86p/)                                                                | Kompakt vægpanel til nogle få betjeningselementer. Kontrollér adgangen til fejlfinding på firmwaren, og tag højde for den mindre skærm. Det er den oprindelige 86P.                                                                                      | **£75 ny**, inklusive standardlevering ifølge annoncen. [SONOFFs butik](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)                       |
| [Shelly Wall Display X2i](/da/hardware/panels/shelly/wall-display-x2i/)                                                              | Større vægpanel med en afprøvet installationsmetode uden root på bestemte firmwareversioner. Kontrollér, hvordan fejlfinding aktiveres første gang på den firmwareversion, panelet leveres med. Der er særskilt dokumentation for X2i i Shelly-familien. | **£159.99 ny**, inklusive moms og med mulighed for gratis britisk standardlevering på sælgerens vilkår. [Shellys butik](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/da/hardware/panels/tuya/tpa10/)                                                                                        | Vægpanel på 10,1 tommer til et større betjeningspanel. Kontrollér kravene til firmware med rootadgang og til WebView, før du bestiller.                                                                                                                  | Ingen bekræftet pris inklusive levering i Storbritannien for en enhed på lager.                                                                                                           |
| [Sonoff NSPanel Pro 120P](/da/hardware/panels/sonoff/nspanel-pro-120p/) og [Electron WF1589T](/da/hardware/panels/electron/wf1589t/) | To andre modeller, som projektet har afprøvet. Sammenlign formaterne og installationsmetoden for den specifikke firmware på de respektive hardwaresider.                                                                                                 | Ingen oplyst pris.                                                                                                                                                                        |
