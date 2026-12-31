---
title: Konto panelu i bezpieczeństwo sieci
description: Wybierz konto Home Assistant używane przez panel i zaplanuj jego dostęp do sieci.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Aby panel miał dostęp do pulpitów bez dostępu do ustawień Home Assistant, zaloguj się na nim jako użytkownik bez uprawnień administratora. W razie potrzeby [najpierw utwórz tego użytkownika](https://www.home-assistant.io/docs/configuration/user-configuration/). Ukrycie elementu paska bocznego nie ogranicza dostępu do niego.

<a id="change-the-panels-sign-in"></a>

## Zmiana logowania panelu

1. W Home Assistant otwórz **Panel Assistant**, wybierz panel, a następnie otwórz jego kartę **Konfiguracja**.
2. W sekcji **Połączenie z Home Assistant** wybierz **Połącz się ponownie** i **Skopiuj link**.
3. Otwórz link w prywatnym oknie przeglądarki.
4. Zaloguj się na istniejące konto użytkownika Home Assistant, z którego ma korzystać panel. Pozwól przeglądarce wrócić do panelu.
5. Jeśli w sekcji **Ustawienia → System → Naprawy** pojawi się komunikat **Potwierdź użytkownika Home Assistant dla panelu &lt;panel&gt;**, wybierz **Sprawdź i potwierdź**. Zatwierdź tylko wtedy, gdy widnieje tam wybrany przez Ciebie użytkownik.

Jeśli przeglądarka nie może połączyć się z panelem, połącz się z siecią panelu. Jeśli panel nie jest połączony z Home Assistant, zaloguj się bezpośrednio na jego ekranie. Otwórz kartę **Konfiguracja**, a następnie sekcję **Połączenie z Home Assistant**.

<a id="which-account-a-new-panel-uses"></a>

## Z którego konta korzysta nowy panel

Nowy panel zwykle zaczyna korzystać z konta Home Assistant, na którym jesteś zalogowany na komputerze, i ma uprawnienia tego konta. Panele instalowane przez USB oraz panele korzystające z HTTP pozostają zalogowane na koncie użytym podczas konfiguracji. Istniejące panele zachowują swoje konta, dopóki ich nie zmienisz.

Nowy panel może przełączyć się na wspólne konto Panel Assistant, które działa tylko lokalnie i nie ma uprawnień administratora, jeśli spełnione są wszystkie poniższe warunki:

- instalujesz panel przez sieć przy użyciu Panel Assistant 1.1 i zgodnej aplikacji panelu;
- konfigurujesz go jako administrator Home Assistant;
- panel łączy się z Home Assistant przez HTTPS z zaufanym certyfikatem.

<a id="give-the-panel-its-own-dashboard"></a>

## Ustawienie własnego pulpitu panelu

Home Assistant zapisuje domyślny pulpit i motyw dla każdego użytkownika. Jeśli panel ma własne konto użytkownika, możesz zmienić te ustawienia bez wpływu na telefon.

Jeśli korzystasz z [wbudowanego renderera](/pl/manage/built-in-renderer/), możesz też ustawić pulpit i motyw dla tego panelu na jego karcie **Konfiguracja**:

- **Pulpit główny**: wybierz pulpit lub opcję **Auto**, aby użyć domyślnego pulpitu użytkownika panelu.
- **Motyw pulpitu**: wybierz **Jasny**, **Ciemny** lub **Zgodnie z Home Assistant**. Motyw, który ma tylko jeden tryb, [zachowuje ten tryb](/pl/manage/built-in-renderer/#theming).

<a id="put-the-panel-on-a-separate-network"></a>

## Umieszczenie panelu w osobnej sieci

Panel może korzystać z sieci VLAN bez dostępu do internetu, jeśli zapora nadal pozwala:

- panelowi i Home Assistant komunikować się ze sobą;
- przeglądarce w Twojej sieci łączyć się z panelem w celu zalogowania;
- Home Assistant łączyć się ze źródłem aktualizacji.

Dokumentacja bezpieczeństwa zawiera listę [portów, które panel może otwierać](/pl/reference/security/#what-the-panel-opens).

Przy takim dostępie Panel Assistant może wysyłać aktualizacje aplikacji panelu, a na obsługiwanych panelach także aktualizacje WebView.

Panel potrzebuje dostępu do internetu, aby pobrać WebView podczas pierwszej instalacji przez sieć lub gdy Home Assistant [nie może dostarczyć WebView](/pl/hardware/guides/update-the-webview/).

Osobna sieć nie ogranicza uprawnień konta panelu. Interfejs internetowy panelu i zwykłe sterowanie zakładają korzystanie z [zaufanej sieci lokalnej](/pl/reference/security/).
