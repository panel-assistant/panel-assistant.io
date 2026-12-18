---
title: Rodzina Meta Portal
description: Które modele Meta Portal współpracują z Panel Assistant i w jakim zakresie, jak rozpoznaje je aplikacja panelu i co warto wiedzieć przed zakupem używanego lub fabrycznie zapakowanego urządzenia Portal na panel ścienny Home Assistant.
vendor: Meta
panelIndex: true
sidebar:
  label: Przegląd
  order: 0
sourceCommit: 08db8a47ec8dc9404eb3d23533cd5779916c3d63
---

Nie znaleźliśmy informacji producenta o wydaniach oprogramowania układowego odpowiadających numerom kompilacji Portal ujętym w katalogu. Katalog zawiera metadane pakietów i zarchiwizowane pliki do pobrania. Komunikaty produktowe Meta nie mówią, co zmieniło się w konkretnej kompilacji.

:::note
**Na fizycznym urządzeniu sprawdziliśmy jeden model, [Portal 10" (2. generacja)](/pl/hardware/panels/meta/portal-10-gen2/).** Na stronie tego modelu znajdziesz wyniki pomiarów, informacje o tym, co działa i co nie działa, oraz istotne kroki konfiguracji. Aplikacja panelu obsługuje urządzenia Portal, w tym oba profile Portal, od wersji 1.0. Starsze wersje używają profilu Generic. Panel Assistant 1.1 dodaje osobne profile dla Portal i Portal+ pierwszej generacji oraz dla Portal Go. Informacje na tej stronie o pozostałych modelach pochodzą z dokumentacji dla deweloperów Meta i publicznych relacji właścicieli. Nie sprawdziliśmy ich na tych urządzeniach.
:::

Meta (wcześniej Facebook) sprzedawała urządzenia Portal jako inteligentne ekrany do rozmów wideo od 2018 roku, a w 2022 roku zakończyła sprzedaż modeli konsumenckich ([MobileSyrup, czerwiec 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)). Każdy Portal działa na Androidzie z własnym interfejsem Meta. Według [dokumentacji Meta dotyczącej konfiguracji Portal do obsługi aplikacji na Androida](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) każdy model ma w menu **Settings › Debug** przełącznik **ADB Enabled**. Dzięki niemu Panel Assistant może zainstalować aplikację panelu. Portal jest jednym z niewielu niedrogich i łatwo dostępnych inteligentnych ekranów, które mogą działać jako panel Home Assistant bez uprawnień roota.

Na rynku wtórnym często za niewielką kwotę można dostać solidnie wykonany 10-calowy ekran z kamerą, mikrofonami, głośnikiem i suwakiem prywatności. Portal ma też ograniczenia, których nie ma panel zaprojektowany z myślą o montażu na ścianie. Przede wszystkim trzeba pozostać zalogowanym na koncie Meta, a połączenie do debugowania zanika po restarcie. Przed zakupem przeczytaj [stronę modelu 10" (2. generacja)](/pl/hardware/panels/meta/portal-10-gen2/#przed-zakupem).

<a id="also-sold-as"></a>

## Inne nazwy handlowe

Facebook Portal, Meta Portal, Portal (2nd gen), Portal 10", Portal Mini, Portal+, Portal Plus, Portal Go. Model 10" drugiej generacji nosi oznaczenie WD50JM. Nazwy kodowe urządzeń obejmują `omni`, `aloha`, `ohana`, `cipher` i `terry`, a pakiety oprogramowania Meta mają prefiks `com.facebook.aloha`.

<a id="models-and-support"></a>

## Modele i zakres obsługi

| Model                                                                | Rok premiery | Ekran                                        | Android | Nazwa kodowa urządzenia              | Obsługa w Panel Assistant                                                                                                                                                                                      |
| -------------------------------------------------------------------- | ------------ | -------------------------------------------- | ------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Portal (2. generacja)**                                            | 2019         | 10,1 cala, 1280×800, poziomy                 | 10      | `omni` (potwierdzona w pomiarach)    | **[Wstępna](/pl/hardware/panels/meta/portal-10-gen2/)**. Przetestowano jeden egzemplarz, dla modelu dostępny jest osobny profil sprzętowy                                                                      |
| [Portal Mini](/pl/hardware/panels/meta/portal-mini/)                 | 2019         | 8 cali, 1280×800                             | 10      | `omni` (relacja jednego właściciela) | Profil rodziny. Model nieprzetestowany                                                                                                                                                                         |
| [Portal+ (2. generacja)](/pl/hardware/panels/meta/portal-plus-gen2/) | 2021         | 14 cali, 2160×1440                           | 10      | `cipher` (zgłoszenie społeczności)   | Model nieprzetestowany. Profil rodziny                                                                                                                                                                         |
| [Portal Go](/pl/hardware/panels/meta/portal-go/)                     | 2021         | 10,1 cala, 1280×800, zasilanie akumulatorowe | 10      | `terry` (zgłoszenie społeczności)    | Model nieprzetestowany. Osobny profil w Panel Assistant 1.1 czeka na potwierdzenie na urządzeniu                                                                                                               |
| [Portal (1. generacja)](/pl/hardware/panels/meta/portal-gen1/)       | 2018         | 10,1 cala, 1280×800                          | 9       | `aloha` (relacje właścicieli)        | Model nieprzetestowany. Osobny profil w Panel Assistant 1.1 czeka na potwierdzenie na urządzeniu. Starsza platforma ma mniej czujników. Według relacji ma czujnik światła otoczenia, ale nie ma czujnika ruchu |
| [Portal+ (1. generacja)](/pl/hardware/panels/meta/portal-gen1/)      | 2018         | 15,6 cala, 1920×1080, obrotowy               | 9       | `aloha` (relacje właścicieli)        | Model nieprzetestowany. Osobny profil w Panel Assistant 1.1 czeka na potwierdzenie na urządzeniu                                                                                                               |
| Portal TV                                                            | 2019         | Bez ekranu, podłączany do telewizora         | 9       | `ripley` (relacje właścicieli)       | **Brak obsługi** ze względu na brak własnego ekranu i obsługi dotyku                                                                                                                                           |

Wersje Androida podajemy za dokumentacją Meta dla deweloperów. Według niej rodzina drugiej generacji oraz modele Mini i Go działają na Androidzie 10, a modele pierwszej generacji na Androidzie 9. Obie wersje przewyższają minimum wymagane przez Panel Assistant, czyli Androida 8.0.

<a id="how-to-tell-which-model-you-have"></a>

## Jak ustalić model

Na etykiecie modelu **10" (2. generacja)** widnieje numer **WD50JM**. W ogłoszeniach o sprzedaży używanych urządzeń szukaj tego numeru. Sprzedawcy często opisują wszystkie generacje jako „Portal”, choć pierwsza generacja działa na innej, starszej platformie.

Przy automatycznym wyborze profilu aplikacja panelu rozpoznaje Portal na podstawie danych urządzenia zgłaszanych przez Androida. Nazwa na opakowaniu Meta nie ma wpływu na wybór.

- Gdy Android zgłasza model **Portal** i nazwę kodową **`omni`**, aplikacja rozpoznaje model 10" drugiej generacji i wybiera jego [własny profil](/pl/hardware/panels/meta/portal-10-gen2/). Profil ma włączoną kamerę, mikrofony i czujnik światła zgodnie z pomiarami.
- W Panel Assistant 1.1 urządzenie zgłaszające **`terry`** otrzymuje osobny profil Portal Go. Urządzenie pierwszej generacji zgłaszające sprzęt **`ohana`** otrzymuje profil Portal (1. generacja), a urządzenie zgłaszające **`aloha`** zarówno jako urządzenie, jak i sprzęt otrzymuje profil Portal+ (1. generacja). Tych trzech profili jeszcze nie potwierdzono na urządzeniach.
- Każdy inny Portal zgłaszający **`omni`** (platforma z Androidem 10, z której według relacji korzysta również Mini), **`aloha`** lub **`ohana`** (platforma z Androidem 9 dla Portal i Portal+ pierwszej generacji) albo **`cipher`** (zgłaszany dla Portal+ drugiej generacji) otrzymuje **profil rodziny Meta Portal**. Zachowuje on rzeczywiste wyłączanie ekranu i obsługę launchera Meta. Kamera i mikrofon zależą od wyniku sprawdzenia przez panel, a profil nie deklaruje czujnika światła ani gęstości ekranu, gdyż tych cech nie sprawdzono na tych modelach.
- Portal zgłaszający inne dane identyfikacyjne, w tym Portal TV z nazwą kodową `ripley`, korzysta z [profilu Generic](/pl/install/supported-panels/#każdy-inny-panel-z-androidem).

Dane diagnostyczne aplikacji panelu pokazują wybrany profil. Jeśli masz Portal Mini, Portal+ lub Portal Go, możesz [przesłać nam](https://github.com/panel-assistant/android/issues) nazwę kodową urządzenia i wybrany profil. Pomoże to zweryfikować informacje o tym modelu na [liście paneli](/pl/install/supported-panels/).

<a id="what-applies-to-the-whole-family"></a>

## Cechy wspólne rodziny

Poniższe informacje pochodzą z dokumentacji Meta lub dotyczą oprogramowania wspólnego dla tych modeli. Potwierdziliśmy je na modelu 10" drugiej generacji. Powinny dotyczyć także pozostałych modeli, ale na nich nie zostały sprawdzone.

- **ADB włącza się w ustawieniach Meta.** Przełącznik **Settings › Debug › ADB Enabled** znajduje się poza opcjami programistycznymi Androida. Dokumentacja Meta wskazuje, by na żądanie wpisać PIN. Na testowanym urządzeniu był to PIN ustawiony dla konta Meta podczas konfiguracji.
- **Podczas konfiguracji trzeba zalogować się na konto Meta**, aby móc otworzyć ustawienia. Meta oferuje logowanie przez Facebook lub WhatsApp. W naszych próbach zadziałał tylko Facebook. Nie wylogowuj się z tego konta, dopóki korzystasz z urządzenia jako panelu. Powód wyjaśniamy na [stronie modelu 10" (2. generacja)](/pl/hardware/panels/meta/portal-10-gen2/#przed-zakupem).
- **Fabryczne oprogramowanie układowe nie daje dostępu do roota.** Urządzenia Portal ze sprzedaży detalicznej mają zablokowaną wersję produkcyjną bez `su`. Nie jest znany sposób odblokowania bootloadera. Badania społeczności wskazują, że na niektórych kompilacjach możliwa jest konfiguracja z tymczasowo podwyższonymi uprawnieniami. Zobacz [CVE-2026-43499](#cve-2026-43499-and-community-provisioning). Panel Assistant nie potrzebuje roota na urządzeniach Portal. Funkcje wymagające roota, takie jak samodzielna aktualizacja aplikacji i zdalne sterowanie oparte na zrzutach ekranu, są niedostępne. Testowany Portal działa na Androidzie 10, a wykonywanie zrzutów ekranu bez roota za pośrednictwem usług ułatwień dostępu wymaga Androida 11.
- **Podczas konfiguracji Panel Assistant próbuje wyłączyć weryfikator pakietów na urządzeniach Portal zgłaszających `omni` lub `aloha`.** Gdy weryfikator jest wyłączony, instalator Androida pomija sprawdzanie, czy aplikacje i aktualizacje są podpisane przez Meta. Dotyczy to również aktualizacji aplikacji panelu. Podczas konfiguracji zapisywane jest ustawienie weryfikatora do przywrócenia. Jeśli przy pierwszym zapisie weryfikator jest już wyłączony, zapisywane jest fabryczne ustawienie, w którym weryfikator jest włączony. Opcja **Usuń z tego panelu** w Panel Assistant próbuje przywrócić zapisane ustawienie przez sieciowe ADB. Odinstalowanie aplikacji może być kontynuowane, jeśli przywrócenie ustawienia się nie powiedzie.
- **Własny WebView Meta.** Sprawdzone fabryczne oprogramowanie układowe akceptuje tylko dostawcę WebView od Meta, więc tylko Meta może go zaktualizować. Testowany Portal 10" (2. generacja) miał fabrycznie Chromium **131**. W listopadzie 2026 r. mechanizm aktualizacji Meta zainstalował WebView 16.0.1, oparty na Chromium **138**. Chromium 138 nie otrzymuje już poprawek bezpieczeństwa Chromium, choć nie przypisano mu żadnej awarii pulpitu. Opisane niżej badania społeczności nie wskazały zweryfikowanej metody aktualizacji WebView. Wersje i możliwości aktualizacji na innych modelach Portal nadal nie zostały zweryfikowane.
- **Meta wygasza Portal.** Meta zakończyła sprzedaż urządzeń Portal w 2022 roku i od tego czasu usuwa funkcje. Z czasem kolejne usługi Meta, a być może też metody logowania, mogą przestać działać. Aplikacja panelu nie korzysta z tych usług. Tylko Meta ma jednak kontrolę nad kontem i nad przełącznikiem ADB, do którego konto daje dostęp.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 i badania społeczności nad konfiguracją

**Stan na 29 października 2026 r.** [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499), opublikowana 21 maja 2026 r., to luka w mechanizmie blokad rtmutex/futex jądra Linuksa. Kod już uruchomiony lokalnie może dzięki niej uzyskać wyższe uprawnienia. W [oficjalnym wpisie CVE](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) luka ma wysoką wagę i ocenę **7,8** według CVSS 3.1. Niezaufany kod działający lokalnie, na przykład złośliwa aplikacja, mógłby wykorzystać lukę do przejęcia kontroli nad urządzeniem. Właścicielom luka daje też możliwość zmiany ustawień, do których normalnie nie mają dostępu.

Badania społeczności opisują tymczasowe uzyskanie podwyższonych uprawnień na niektórych wersjach oprogramowania układowego Portal. Te relacje nie stanowią niezależnej weryfikacji przez Panel Assistant ani potwierdzenia obsługi innych kompilacji oprogramowania układowego. Badania wymieniają także Portal TV, który nadal nie jest obsługiwany przez Panel Assistant.

Panel Assistant nadal korzysta z istniejącej [procedury instalacji przez USB na fabrycznym oprogramowaniu](/pl/hardware/panels/meta/portal-10-gen2/#instalacja-panel-assistant) i nie jest zintegrowany z exploitem. Próby wykorzystania luki mogą zawiesić lub ponownie uruchomić urządzenie, a trwałe zmiany konfiguracji nie usuwają luki. Wyniki pomiarów na fabrycznym oprogramowaniu układowym i podane na tych stronach poziomy obsługi poszczególnych modeli pozostają aktualne.

Więcej informacji o tych badaniach znajdziesz w [angielskiej wersji tej sekcji](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

## Firmware

Katalogi zawierają zindeksowane kompilacje, oryginalne adresy pobierania z serwerów Meta i kopie w Internet Archive. Oryginalne linki CDN są podpisane i mogą wygasnąć.

- [Portal (1. generacja)](/pl/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1. generacja)](/pl/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2. generacja)](/pl/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/pl/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2. generacja)](/pl/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/pl/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/pl/hardware/firmware/builds/meta-portal-tv/), nieobsługiwany jako panel Panel Assistant.

<a id="sources"></a>

## Źródła

- [Meta dla deweloperów, konfiguracja Portal do obsługi aplikacji na Androida](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/). Procedura **Settings › Debug › ADB Enabled**, lista obsługiwanych modeli i wersja Androida na każdym z nich.
- [MobileSyrup, czerwiec 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Wycofanie modeli konsumenckich Portal przez Meta.
