---
title: Echo Show 5 Gen 2 (raport właściciela o LineageOS)
description: Co zgłosił właściciel Echo Show 5 z 2021 r. z LineageOS 18.1, czego jeszcze nie zweryfikowano i jakie panele warto rozważyć do Home Assistant.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Jeden ze współtwórców zgłosił, że ha-paneld działał dobrze na jego Echo Show 5 z 2021 r. (2. generacja, `cronos`) ze społecznościowym obrazem LineageOS 18.1. Zespół Panel Assistant nie potwierdził jeszcze działania na urządzeniu. Fabryczny Fire OS nie jest obsługiwany. Jeśli kupujesz urządzenie na pulpit Home Assistant, zalecamy inny panel. [Raport współtwórcy](https://github.com/panel-assistant/android/issues/28).
:::

<a id="profile-scope"></a>
<a id="zakres-profilu"></a>
<a id="if-you-already-own-one"></a>

## Jeśli masz już to urządzenie

Raport dotyczy jednego egzemplarza z zainstalowanym LineageOS 18.1 (Android 11). Z raportów z lipca 2026 r. wynika, że ha-paneld działał z profilem Generic, a późniejszy, wstępny profil wbudowany rozpoznawał urządzenie. Nie zweryfikowano połączenia z Home Assistant, działania pulpitu i dotyku, przyciemniania, usypiania i wybudzania, odczytów oświetlenia otoczenia ani obecnego szkicu profilu. Raport nie potwierdza też działania innych modeli Echo Show ani edycji Kids. [Pierwszy raport](https://github.com/panel-assistant/android/issues/28), [późniejsza diagnostyka](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919), [surowe obserwacje](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

Jeśli na panelu działa już LineageOS 18.1, możesz wypróbować [szkic YAML](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) dla `cronos` zgodnie z [procedurą ręcznego importu](/pl/reference/profiles/community/). Podlinkowany szkic `cronos` dla 1.0 już używa `brightness-zero` do wyłączania ekranu i powstał przed dodaniem w 1.1.0 warunków identyfikacji LineageOS i obsługi bez roota. W wersji 1.1.0+ trzy profile dostępne wyłącznie przez import obejmują rodzinę MT8163: `community-cronos-lineageos18.yaml` (rewizja profilu `1.2.0`, z ustawieniem `setting_defaults.dashboard_zoom: 85` dla ekranu `cronos` o rozdzielczości 960×480), `community-amazon-echo-show-lineageos18.yaml` (rewizja profilu `1.1.0`, trzy modele Echo Show 5/8 z Solteam `JSA1214`: `checkers`, `cronos` i `crown`) oraz `community-amazon-echo-spot-lineageos18.yaml` (rewizja profilu `1.0.0`, Echo Spot 1. generacji `rook` z okrągłym ekranem 2,5 cala 480×480, bez usługi osłony kamery, z czujnikiem TI `OPT3001` tylko do pomiaru oświetlenia otoczenia i z `sensors.proximity: false`). Wszystkie trzy profile wymagają `ro.product.system.device` wraz z pasującą identyfikacją kompilacji LineageOS (`ro.build.display.id` lub `ro.lineage.device`), więc fabryczny Fire OS nigdy nie pasuje. Działają bez roota (`platform.su_form: none`, `platform.app_can_su: false`) i wykorzystują androidową usługę `AccessibilityService` do zdalnych dotknięć, zrzutów ekranu i sterowania paskiem nawigacji bez `su` na poziomie aplikacji. Domyślnie wyłączają ekran przez `brightness-zero`, dopóki test na działającym sprzęcie nie potwierdzi, czy `accessibility-lock` pozwala wybudzić go dotykiem, czy wymaga przycisku głośności. Fizyczny przełącznik osłony kamery na Show 5/8 pozostaje wyłącznie do odczytu. Kryptonim `rook` oznacza Echo Spot 1. generacji, a nie Echo Show 8 2. generacji. Po ponownym uruchomieniu sprawdź aktywny profil, połączenie z Home Assistant i każdą potrzebną funkcję ekranu, zanim pozostawisz panel bez nadzoru.

<a id="limitations"></a>
<a id="ograniczenia"></a>

Zgłoszony węzeł podświetlenia i podane wartości nie potwierdzają obsługi sterownika jasności ani bezpiecznych granic sprzętowych.

Na fabrycznym Fire OS używaj urządzenia jako Echo lub wybierz inny panel do Home Assistant. Projekt nie obsługuje żadnej metody przejścia z fabrycznego Fire OS na LineageOS, a utrzymanie społecznościowych obrazów ROM i odzyskiwanie urządzenia wykraczają poza jego zakres wsparcia.

<a id="amazons-platform"></a>

## Platforma Amazon

<a id="verified-facts"></a>

### Potwierdzone fakty

Według informacji Amazon Echo Show 5 z 2021 r. otrzymuje aktualizacje zabezpieczeń co najmniej do 31 grudnia 2029 r. Amazon wymienia też ten model jako urządzenie do sterowania inteligentnym domem przez Matter. Przy planowaniu gęsto rozplanowanego pulpitu warto uwzględnić ekran o przekątnej 5,5 cala i 1 GB RAM w opisanym egzemplarzu. [Lista aktualizacji zabezpieczeń Amazon](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ), [zgodność z Matter według Amazon](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support), [raport o urządzeniu](https://github.com/panel-assistant/android/issues/28).

Amazon sprzedaje miejsca reklamowe na ekranach głównych Echo Show. Według jego strony pomocy właściciele mogą wyłączyć personalizację reklam, ale reklamy sponsorowane mogą się nadal pojawiać. [Ogłoszenie Amazon Ads](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen), [ustawienia reklam Amazon](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8).

<a id="community-views"></a>

### Opinie społeczności

Niektórzy właściciele Echo sprzeciwiają się wyświetlaniu płatnych reklam na zakupionych już urządzeniach i określają to jako dalsze czerpanie z nich zysków. Niektórzy entuzjaści opisują ograniczanie możliwości ponownego wykorzystania sprzętu Echo jako uzależnianie od dostawcy. [Dyskusja właścicieli Echo](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/), [dyskusja entuzjastów](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/).

<a id="panel-assistants-view"></a>

### Stanowisko Panel Assistant

Preferujemy urządzenia, które zapewniają właścicielom udokumentowany sposób instalowania i uruchamiania własnego oprogramowania. Uważamy jednostronne zmiany warunków po zakupie i szerokie zbieranie danych o gospodarstwie domowym za przekroczenie granic. Przy wyborze pulpitu Home Assistant większe znaczenie przypisujemy udokumentowanej metodzie instalacji i potwierdzonemu działaniu na oprogramowaniu układowym, z którego rzeczywiście można korzystać.

<a id="better-options-for-a-home-assistant-dashboard"></a>

## Lepsze opcje na pulpit Home Assistant

Skorzystaj z [przewodnika po panelach](/pl/install/supported-panels/), aby porównać dowody dotyczące każdego modelu. Przed zakupem sprawdź dokładny model i oprogramowanie układowe. Echo to wyświetlacz ustawiany na blacie. Panele ścienne mogą wymagać odpowiedniej puszki montażowej, podłączenia do sieci elektrycznej i udziału instalatora. Uwzględnij te koszty w porównaniu.

Poniższe oferty w Wielkiej Brytanii sprawdzono 22 listopada 2026 r. Używany Echo Show 5 z 2021 r. w dobrym stanie kosztował **£44.98 z dostawą**. **Nowy** Echo Show 5 Gen 3 kosztował **£69.99**, a dostępność standardowej dostawy zależała od kodu pocztowego. Oferta Gen 3 stanowi odrębny punkt odniesienia dla ceny i nie ma związku ze zgodnością Gen 2. Żaden z dwóch nowych paneli ściennych z ceną podaną niżej nie był tańszy od używanego Echo. [Oferta używanego Gen 2](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), [oferta nowego Gen 3](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html).

| Panel                                                                                                                               | Kiedy go rozważyć                                                                                                                                                                                                                                 | Sprawdzona cena                                                                                                                                                                                                      |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/pl/hardware/panels/sonoff/nspanel-pro-86p/)                                                               | Kompaktowy panel ścienny na kilka elementów sterujących. Sprawdź dostęp do debugowania w oprogramowaniu układowym i weź pod uwagę mniejszy ekran. To oryginalny 86P.                                                                              | **£75 za nowy**, ze standardową dostawą w cenie według oferty. [Sklep SONOFF](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)                                            |
| [Shelly Wall Display X2i](/pl/hardware/panels/shelly/wall-display-x2i/)                                                             | Większy panel ścienny z przetestowaną metodą bez roota dla określonego oprogramowania układowego. Sprawdź możliwość uzyskania początkowego dostępu do debugowania w wersji, którą otrzymasz. W rodzinie Shelly model X2i ma własne wyniki testów. | **£159.99 za nowy**, z VAT i prawem do bezpłatnej standardowej dostawy na terenie Wielkiej Brytanii zgodnie z warunkami sprzedawcy. [Sklep Shelly](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/pl/hardware/panels/tuya/tpa10/)                                                                                       | Panel ścienny o przekątnej 10,1 cala na większy pulpit. Przed zamówieniem sprawdź wymagania dotyczące oprogramowania układowego z rootem i WebView.                                                                                               | Nie potwierdzono ceny z dostawą na terenie Wielkiej Brytanii dla egzemplarza dostępnego od ręki.                                                                                                                     |
| [Sonoff NSPanel Pro 120P](/pl/hardware/panels/sonoff/nspanel-pro-120p/) i [Electron WF1589T](/pl/hardware/panels/electron/wf1589t/) | Dwa kolejne modele przetestowane przez projekt. Na stronach sprzętu porównaj ich format i metodę instalacji właściwą dla oprogramowania układowego.                                                                                               | Brak podanej ceny.                                                                                                                                                                                                   |
