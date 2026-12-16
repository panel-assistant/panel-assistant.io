---
title: Echo Show 5 Gen 2 (eierrapport om LineageOS)
description: Dette rapporterte én eier av en Echo Show 5 fra 2021 med LineageOS 18.1, hva som fortsatt er ubekreftet, og hvilke andre paneler du kan vurdere til Home Assistant.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Én bidragsyter rapporterte at ha-paneld fungerte godt på en Echo Show 5 fra 2021 (2. generasjon, `cronos`) med et LineageOS 18.1-systembilde fra fellesskapet. Panel Assistant har ennå ikke bekreftet dette på en enhet. Fire OS fra fabrikken støttes ikke. Vi anbefaler å velge et annet panel hvis du skal kjøpe en skjerm til Home Assistant-dashbordet. [Bidragsyterens rapport](https://github.com/panel-assistant/android/issues/28).
:::

<a id="if-you-already-own-one"></a>

## Hvis du allerede har en

Rapporten gjelder én enhet som allerede kjører LineageOS 18.1 (Android 11). Rapportene fra juli 2026 viser at ha-paneld kjørte med Generic-profilen, og at en senere, foreløpig innebygd profil gjenkjente enheten. Tilkoblingen til Home Assistant, dashbordet, berøring, dimming, hvilemodus og vekking, målinger av omgivelseslys og det nåværende profilutkastet er fortsatt ubekreftet. Rapporten bekrefter heller ingenting om andre Echo Show-modeller eller Kids-utgaven. [Første rapport](https://github.com/panel-assistant/android/issues/28), [oppfølgende diagnostikk](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919), [rå observasjoner](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

Hvis panelet allerede kjører LineageOS 18.1, kan du prøve [YAML-utkastet](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) for `cronos` ved å følge [fremgangsmåten for manuell import](/nb/reference/profiles/community/). Det lenkede 1.0-utkastet for `cronos` bruker allerede `brightness-zero` til å slå av skjermen, men kom før LineageOS-identitetssjekkene og driften uten root. I Panel Assistant 1.1 finnes tre profiler for MT8163-familien som bare kan importeres manuelt: `community-cronos-lineageos18.yaml` (profilrevisjon `1.2.0`, med `setting_defaults.dashboard_zoom: 85` for visningsflaten på 960×480 på `cronos`), `community-amazon-echo-show-lineageos18.yaml` (profilrevisjon `1.1.0`, for de tre Echo Show 5/8-modellene med Solteam `JSA1214`, `checkers`, `cronos` og `crown`) og `community-amazon-echo-spot-lineageos18.yaml` (profilrevisjon `1.0.0`, for første generasjon Echo Spot `rook` med rund 2,5-tommers skjerm på 480×480, uten kameradekseltjeneste og med TI `OPT3001` som bare måler omgivelseslys, `sensors.proximity: false`). Alle tre krever `ro.product.system.device` sammen med en samsvarende LineageOS-byggidentitet (`ro.build.display.id` eller `ro.lineage.device`), slik at original Fire OS aldri samsvarer. De kjører uten root (`platform.su_form: none`, `platform.app_can_su: false`), med Androids `AccessibilityService` for fjernstyrte trykk, skjermbilder og styring av navigasjonsfeltet uten `su` for appen. `brightness-zero` er standard til testing på fysisk maskinvare bekrefter om `accessibility-lock` tillater vekking ved berøring eller krever en volumknapp. Profilene har bare lesetilgang til bryteren for det fysiske kameradekselet på Show 5/8. Kodenavnet `rook` gjelder første generasjon Echo Spot. Echo Show 8 (2. generasjon) dekkes ikke av denne profilen. Etter omstart bør du kontrollere aktiv profil, tilkoblingen til Home Assistant og hver skjermfunksjon du trenger før du lar panelet stå uten tilsyn.

Noden for bakgrunnsbelysning og de rapporterte verdiene bekrefter verken en støttet lysstyrkedriver eller trygge grenser for maskinvaren.

Bruk enheten som en Echo hvis den kjører Fire OS fra fabrikken, eller velg et annet panel til Home Assistant. Prosjektet tilbyr ingen støttet fremgangsmåte fra Fire OS fra fabrikken til LineageOS, og vedlikehold av ROM-er fra fellesskapet og gjenoppretting av enheten ligger utenfor prosjektets støtteområde.

<a id="amazons-platform"></a>

## Amazons plattform

<a id="verified-facts"></a>

### Bekreftede fakta

Amazon oppgir sikkerhetsoppdateringer for Echo Show 5 fra 2021 til minst 31. desember 2029. Amazon fører også opp modellen for Matter-styring av smarthjem. Ta med i vurderingen at enheten i rapporten har en skjerm på 5,5 tommer og 1 GB RAM, særlig hvis du planlegger et dashbord med mye innhold. [Amazons liste over sikkerhetsoppdateringer](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ), [Amazons Matter-kompatibilitet](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support), [rapporten om enheten](https://github.com/panel-assistant/android/issues/28).

Amazon selger sponsede plasseringer på startskjermen til Echo Show. Hjelpesiden sier at eiere kan slå av personlig tilpasset reklame, og at sponsede annonser likevel kan vises. [Kunngjøring fra Amazon Ads](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen), [Amazons annonseinnstillinger](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8).

<a id="community-views"></a>

### Synspunkter fra fellesskapet

Noen Echo-eiere protesterer mot betalte plasseringer på enheter de allerede har kjøpt, og beskriver det som en måte å fortsette å tjene penger på dem. Noen hobbybrukere beskriver begrensningene på gjenbruk av Echo-maskinvaren som innlåsing. [Diskusjon blant Echo-eiere](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/), [diskusjon blant hobbybrukere](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/).

<a id="panel-assistants-view"></a>

### Panel Assistants syn

Vi foretrekker enheter der eierne har en dokumentert måte å installere og kjøre sin egen programvare på. Vi mener at ensidige endringer i vilkårene etter kjøp og omfattende innsamling av data fra hjemmet går for langt. Til et Home Assistant-dashbord legger vi mer vekt på en dokumentert installasjonsmåte og bekreftet funksjon på fastvaren du faktisk kan bruke.

<a id="better-options-for-a-home-assistant-dashboard"></a>

## Bedre alternativer til et Home Assistant-dashbord

Bruk [panelveiledningen](/nb/install/supported-panels/) til å sammenligne hva som er dokumentert for hver modell. Sjekk nøyaktig modell og fastvare før du kjøper. Echo er en bordskjerm. Veggpaneler kan kreve en egnet monteringsboks, tilkobling til strømnettet og en installatør. Ta med disse kostnadene i sammenligningen.

Disse britiske oppføringene ble sjekket 22. november 2026. En brukt Echo Show 5 fra 2021 i god stand kostet **£44.98 inkludert levering**. En **ny** Echo Show 5 Gen 3 kostet **£69.99**, med standardlevering avhengig av postnummer. Gen 3-oppføringen er en egen prisreferanse og sier ikke noe om kompatibiliteten til Gen 2. Ingen av de to nye veggpanelene med pris nedenfor var billigere enn den brukte Echo-enheten. [Oppføring for brukt Gen 2](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), [oppføring for ny Gen 3](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html).

| Panel                                                                                                                                | Når det passer                                                                                                                                                                                                      | Kontrollert pris                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/nb/hardware/panels/sonoff/nspanel-pro-86p/)                                                                | Et kompakt veggpanel for noen få kontroller. Sjekk om fastvaren gir tilgang til feilsøking, og ta hensyn til den mindre skjermen. Dette er den opprinnelige 86P-modellen.                                           | **£75 ny**, med standardlevering inkludert i oppføringen. [SONOFFs butikk](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)                         |
| [Shelly Wall Display X2i](/nb/hardware/panels/shelly/wall-display-x2i/)                                                              | Et større veggpanel med en testet installasjonsmåte uten root på bestemte fastvareversjoner. Sjekk tilgangen til feilsøking første gang på fastvarebygget du får. X2i har egen dokumentasjon innen Shelly-familien. | **£159.99 ny**, inkludert mva., med mulighet for gratis standardlevering i Storbritannia på selgerens vilkår. [Shelly Store](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/nb/hardware/panels/tuya/tpa10/)                                                                                        | Et veggpanel på 10,1 tommer til et større dashbord. Sjekk kravene til fastvare med root og WebView før du bestiller.                                                                                                | Ingen bekreftet britisk pris med varen på lager og levering inkludert.                                                                                                                         |
| [Sonoff NSPanel Pro 120P](/nb/hardware/panels/sonoff/nspanel-pro-120p/) og [Electron WF1589T](/nb/hardware/panels/electron/wf1589t/) | To andre modeller som prosjektet har testet. Sammenlign formatet og den fastvarespesifikke installasjonsmåten på hver maskinvareside.                                                                               | Ingen pris oppgitt.                                                                                                                                                                            |
