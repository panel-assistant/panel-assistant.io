---
title: Echo Show 5 Gen 2 (raportul unui proprietar despre LineageOS)
description: Ce a raportat un proprietar despre Echo Show 5 din 2021 cu LineageOS 18.1, ce rămâne neverificat și ce alte panouri merită luate în calcul pentru Home Assistant.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Un contributor a raportat că ha-paneld a funcționat bine pe dispozitivul său Echo Show 5 din 2021 (generația a 2-a, `cronos`), cu o imagine LineageOS 18.1 din comunitate. Panel Assistant încă nu a confirmat funcționarea pe un dispozitiv. Fire OS din fabrică nu este acceptat de proiect. Dacă vreți să cumpărați un panou pentru un tablou de bord Home Assistant, vă recomandăm să alegeți alt model. [Raportul contributorului](https://github.com/panel-assistant/android/issues/28).
:::

<a id="if-you-already-own-one"></a>

## Dacă aveți deja acest model

Raportul se referă la un singur dispozitiv care rula deja LineageOS 18.1 (Android 11). Rapoartele din iulie 2026 arată că ha-paneld a rulat cu profilul Generic și că un profil preliminar integrat în aplicație, apărut ulterior, a recunoscut dispozitivul. Conexiunea la Home Assistant, funcționarea tabloului de bord și a comenzilor tactile, reducerea luminozității, repausul și trezirea, valorile luminii ambientale și profilul provizoriu actual rămân neverificate. Raportul nu confirmă funcționarea altor modele Echo Show sau a ediției Kids. [Primul raport](https://github.com/panel-assistant/android/issues/28), [raportul de diagnostic ulterior](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919), [observațiile brute](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

Dacă panoul rulează deja LineageOS 18.1, puteți încerca [profilul YAML provizoriu](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) pentru `cronos`, urmând [procedura de import manual](/ro/reference/profiles/community/). Profilul `cronos` pentru 1.0 din link folosește deja `brightness-zero` pentru stingerea ecranului, dar precedă verificarea identității LineageOS și funcționarea fără root din 1.1.0. În 1.1.0 sau ulterior, trei profiluri disponibile numai prin import acoperă familia MT8163: `community-cronos-lineageos18.yaml` (revizia `1.2.0`, cu `setting_defaults.dashboard_zoom: 85` pentru zona de afișare `cronos` de 960×480), `community-amazon-echo-show-lineageos18.yaml` (revizia `1.1.0`, pentru cele trei modele Echo Show 5/8 cu Solteam `JSA1214`, `checkers`, `cronos` și `crown`) și `community-amazon-echo-spot-lineageos18.yaml` (revizia `1.0.0`, pentru Echo Spot din prima generație, `rook`, cu ecran circular de 2,5 inchi, 480×480, fără serviciu pentru obturatorul camerei și cu TI `OPT3001` doar pentru lumină ambientală, `sensors.proximity: false`). Toate trei cer `ro.product.system.device` împreună cu un identificator LineageOS corespunzător (`ro.build.display.id` sau `ro.lineage.device`), astfel încât versiunile Fire OS din fabrică să nu se potrivească. Rulează fără root (`platform.su_form: none`, `platform.app_can_su: false`) și folosesc serviciul Android `AccessibilityService` pentru atingeri de la distanță, capturi de ecran și controlul barei de navigare, fără `su` la nivelul aplicației. Sting implicit ecranul prin `brightness-zero` până când testele pe hardware vor stabili dacă `accessibility-lock` permite trezirea la atingere sau cere apăsarea unui buton de volum. Comutatorul fizic al obturatorului de confidențialitate al camerei de pe Show 5/8 rămâne strict numai pentru citire. Numele de cod `rook` desemnează Echo Spot din prima generație, nu Echo Show 8 din a doua generație. După repornire, verificați profilul activ, conexiunea la Home Assistant și fiecare funcție a ecranului de care aveți nevoie înainte de folosirea fără supraveghere.

Nodul de iluminare de fundal și valorile raportate nu confirmă nici existența unui driver de luminozitate compatibil, nici limite sigure pentru hardware.

Cu Fire OS din fabrică, folosiți dispozitivul ca Echo sau alegeți alt panou pentru Home Assistant. Proiectul nu oferă o metodă acceptată de trecere de la Fire OS din fabrică la LineageOS. Întreținerea ROM-urilor comunității și recuperarea dispozitivelor nu intră în sfera de asistență a proiectului.

<a id="amazons-platform"></a>

## Platforma Amazon

<a id="verified-facts"></a>

### Date verificate

Amazon indică actualizări de securitate pentru Echo Show 5 din 2021 până cel puțin la 31 decembrie 2029. Include și acest model printre cele care permit controlul locuinței inteligente prin Matter. Luați în calcul ecranul de 5,5 inchi și memoria RAM de 1 GB a dispozitivului raportat atunci când planificați un tablou de bord încărcat. [Lista actualizărilor de securitate Amazon](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ), [compatibilitatea Matter la Amazon](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support), [raportul despre dispozitiv](https://github.com/panel-assistant/android/issues/28).

Amazon vinde spații publicitare sponsorizate pe ecranele de pornire ale dispozitivelor Echo Show. Pagina sa de asistență precizează că proprietarii pot dezactiva personalizarea reclamelor, dar că reclamele sponsorizate pot apărea în continuare. [Anunțul Amazon Ads](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen), [setările pentru reclame Amazon](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8).

<a id="community-views"></a>

### Opinii din comunitate

Unii proprietari de Echo se opun afișării de reclame plătite pe dispozitive pe care le-au cumpărat deja și consideră că este o formă de monetizare continuă. Unii pasionați consideră că restricțiile privind reutilizarea dispozitivelor Echo îi țin captivi în ecosistemul producătorului. [Discuție între proprietarii de Echo](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/), [discuție între pasionați](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/).

<a id="panel-assistants-view"></a>

### Punctul de vedere al Panel Assistant

Preferăm dispozitivele care le oferă proprietarilor o metodă documentată de instalare și rulare a propriului software. Considerăm excesive schimbarea unilaterală a condițiilor după cumpărare și colectarea pe scară largă a datelor despre gospodărie. Pentru un tablou de bord Home Assistant, acordăm mai multă importanță unei metode de instalare documentate și unui comportament confirmat pe firmware-ul pe care îl puteți folosi efectiv.

<a id="better-options-for-a-home-assistant-dashboard"></a>

## Opțiuni mai bune pentru un tablou de bord Home Assistant

Folosiți [ghidul pentru panouri](/ro/install/supported-panels/) pentru a compara dovezile disponibile pentru fiecare model. Înainte de cumpărare, verificați modelul exact și firmware-ul. Echo este un ecran de pus pe masă. Panourile de perete pot necesita o doză de montaj potrivită, cablare la rețeaua electrică și un instalator. Includeți aceste costuri în comparație.

Ofertele din Regatul Unit au fost verificate la 22 noiembrie 2026. Un Echo Show 5 din 2021, folosit și în stare bună, costa **£44.98 cu livrare inclusă**. Un Echo Show 5 Gen 3 **nou** costa **£69.99**, cu livrare standard în funcție de codul poștal. Oferta pentru Gen 3 este un reper de preț separat și nu spune nimic despre compatibilitatea generației a 2-a. Niciunul dintre cele două panouri de perete noi pentru care tabelul indică un preț nu costa mai puțin decât modelul Echo folosit. [Oferta pentru Gen 2 folosit](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), [oferta pentru Gen 3 nou](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html).

| Panou                                                                                                                                | Când merită luat în calcul                                                                                                                                                                                                  | Preț verificat                                                                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/ro/hardware/panels/sonoff/nspanel-pro-86p/)                                                                | Panou de perete compact, potrivit pentru câteva comenzi. Verificați accesul pentru depanare pe firmware-ul respectiv și țineți cont de ecranul mai mic. Acesta este modelul 86P original.                                   | **£75 nou**, cu livrare standard inclusă în ofertă. [Magazinul SONOFF](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)                                                            |
| [Shelly Wall Display X2i](/ro/hardware/panels/shelly/wall-display-x2i/)                                                              | Panou de perete mai mare, cu o metodă fără root testată pe anumite versiuni de firmware. Verificați accesul inițial pentru depanare pe versiunea pe care o veți primi. În familia Shelly, modelul X2i are propriile dovezi. | **£159.99 nou**, cu TVA inclus, eligibil pentru livrare standard gratuită în Regatul Unit dacă sunt îndeplinite condițiile vânzătorului. [Magazinul Shelly](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/ro/hardware/panels/tuya/tpa10/)                                                                                        | Panou de perete de 10,1 inchi pentru un tablou de bord mai mare. Înainte de a comanda, verificați cerințele pentru firmware-ul cu root și WebView.                                                                          | Nu s-a verificat un preț pentru un produs în stoc, cu livrare în Regatul Unit inclusă.                                                                                                                                        |
| [Sonoff NSPanel Pro 120P](/ro/hardware/panels/sonoff/nspanel-pro-120p/) și [Electron WF1589T](/ro/hardware/panels/electron/wf1589t/) | Alte două modele pe care le-a testat proiectul. Comparați formatul și metoda de instalare în funcție de firmware, descrisă pe pagina fiecărui panou.                                                                        | Nu este indicat un preț.                                                                                                                                                                                                      |
