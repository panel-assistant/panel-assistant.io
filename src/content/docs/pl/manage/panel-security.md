---
title: Konto panelu i bezpieczeństwo sieci
description: Wybierz konto Home Assistant używane przez panel i zaplanuj jego dostęp do sieci.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

## Którego konta Home Assistant używa panel?

Gdy dodajesz nowy panel przez Panel Assistant, logowanie w przeglądarce zwykle rozpoczyna się od konta Home Assistant, na którym jesteś już zalogowany na komputerze. To konto może wczytywać pulpity i komunikować się z Home Assistant w granicach swoich uprawnień.

Podczas nowej instalacji przez sieć, z Panel Assistant 1.1 i zgodną aplikacją panelu, panel może przełączyć się na wspólne konto Panel Assistant działające tylko lokalnie, jeśli konfigurujesz go jako administrator Home Assistant, a panel łączy się z Home Assistant przez HTTPS z zaufanym certyfikatem. Panel Assistant tworzy w razie potrzeby tego użytkownika bez uprawnień administratora. Panele instalowane przez USB oraz panele korzystające z HTTP zachowują dane logowania użyte przy konfiguracji. Istniejące panele korzystają z bieżącego logowania, dopóki go nie zmienisz. Możesz użyć osobnego, istniejącego użytkownika bez uprawnień administratora, jeśli chcesz mieć dostęp do pulpitów bez dostępu do ustawień Home Assistant.

Home Assistant zapisuje też domyślny pulpit i motyw dla każdego użytkownika. Użytkownik panelu może mieć własny pulpit i wygląd na panelu ściennym, bez zmieniania ustawień na telefonie lub komputerze. Wbudowany renderer używa domyślnego pulpitu, gdy **Pulpit główny** jest ustawiony na **Auto**. Pulpit wybrany w ustawieniach panelu ma pierwszeństwo. Ustawienie **Motyw pulpitu** pozwala wybrać dla tego panelu opcję **Zgodnie z Home Assistant**, **Jasny** lub **Ciemny**, bez zmieniania trybu jasnego lub ciemnego zapisanego w profilu Home Assistant. Motyw Home Assistant o określonej nazwie, który ma tylko jeden tryb, nadal go używa.

W **Home Assistant → Profil użytkownika → Ogólne** możesz nadać użytkownikowi panelu własne elementy paska bocznego i ich kolejność, język, strefę czasową oraz formaty liczb, daty i czasu. Preferencje paska bocznego mają znaczenie, gdy jest on widoczny; wbudowany renderer przy pierwszym uruchomieniu ukrywa zadokowany pasek boczny. Ukrycie elementu paska bocznego nie ogranicza dostępu do niego. Te ustawienia konta opisuje [przewodnik po profilu użytkownika Home Assistant](https://www.home-assistant.io/docs/configuration/user-configuration/).

### Zmiana logowania panelu

W Home Assistant otwórz **Panel Assistant**, wybierz panel, a następnie otwórz jego kartę **Konfiguracja**. W sekcji **Logowanie przez przeglądarkę** wybierz **Połącz się ponownie** i **Skopiuj link**. Otwórz ten link w prywatnym oknie przeglądarki, zaloguj się do Home Assistant jako istniejący użytkownik, którego ma używać panel, i pozwól przeglądarce wrócić do panelu. Prywatne okno pomaga, gdy zwykła przeglądarka jest już zalogowana jako administrator. Możesz też otworzyć **Konfiguracja** bezpośrednio na panelu i tam rozpocząć logowanie w przeglądarce. Jeśli Home Assistant zgłosi następnie niezgodność użytkownika panelu w **Ustawienia → Naprawy**, potwierdź, że wskazany nowy użytkownik jest tym, którego wybrano.

Aby ukończyć logowanie, przeglądarka musi mieć dostęp zarówno do Home Assistant, jak i do lokalnego adresu panelu. Panel także musi mieć dostęp do Home Assistant. Jeśli otwarto Konfiguracja zdalnie przez Home Assistant, ale przeglądarka nie może połączyć się z lokalnym adresem panelu, dokończ logowanie po połączeniu z siecią panelu lub bezpośrednio na panelu.

## Umieszczenie panelu w osobnej sieci

Panel może korzystać z sieci VLAN bez dostępu do internetu, jeśli zapora nadal pozwala panelowi i Home Assistant komunikować się ze sobą, a przeglądarka w twojej sieci może dotrzeć do panelu, gdy ktoś musi się zalogować. Panel używa lokalnego adresu Home Assistant do logowania i wyświetlania pulpitu. Home Assistant także musi mieć dostęp do panelu w celu zarządzania i aktualizacji.

Panel Assistant może pobrać zweryfikowaną aktualizację aplikacji panelu na maszynę, na której działa Home Assistant, i wysłać ją do panelu przez sieć lokalną. Home Assistant nadal potrzebuje dostępu do źródła aktualizacji. Na obsługiwanych panelach Panel Assistant może też pobrać zweryfikowaną aktualizację WebView i wysłać ją przez uwierzytelnione połączenie z panelem, również w trakcie aktualizacji aplikacji panelu. Ten sposób aktualizacji działa, nawet gdy sam panel nie ma dostępu do internetu. Jeśli Home Assistant nie może dostarczyć pliku WebView, panel próbuje pobrać go bezpośrednio. Podczas pierwszej instalacji przez sieć etap zarządzanej instalacji WebView również pobiera plik bezpośrednio na panel. Bezpośrednie pobieranie wymaga dostępu panelu do internetu. Uwzględnij też [sposób aktualizacji WebView](/pl/hardware/guides/update-the-webview/) obsługiwany przez twój panel.

Oddzielenie sieci ogranicza urządzenia, które mogą dotrzeć do interfejsu internetowego i API panelu. Nie ogranicza uprawnień konta Home Assistant już zalogowanego na panelu. Jeśli panel używa konta administratora, ta sesja pozostaje sesją administratora nawet w odizolowanej sieci VLAN. Wybierz konto i reguły zapory zgodnie z poziomem zaufania do urządzenia na ścianie i sieci lokalnej.

Interfejs internetowy panelu i zwykłe sterowanie zakładają zaufaną sieć lokalną. Model zaufania opisuje [dokumentacja bezpieczeństwa](/pl/reference/security/).
