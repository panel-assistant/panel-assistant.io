---
title: Pierwsze kroki
description: W kilka minut skonfigurujesz panel ścienny z Androidem od podstaw, by wyświetlał twój pulpit nawigacyjny Home Assistant. Home Assistant poprowadzi cię krok po kroku.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Potrzebujesz Home Assistant w wersji 2026.8.3 lub nowszej oraz panelu ściennego z procesorem ARM, Androidem 8.0 lub nowszym i dostępem do debugowania. Najpierw sprawdź swój model w [poradniku wyboru panelu](/pl/install/supported-panels/).

<a id="1-install-the-integration"></a>

## 1. Zainstaluj integrację

- **2026.11 lub nowsza:** otwórz **Ustawienia**, następnie **Marketplace** i zainstaluj Panel Assistant. Jeśli pojawi się prośba o ponowne uruchomienie, uruchom ponownie Home Assistant.
- **Od 2026.8.3 do 2026.10:** [zainstaluj integrację przez HACS](/pl/home-assistant/custom-integration/), a następnie uruchom ponownie Home Assistant.

<a id="2-switch-on-debugging"></a>

## 2. Włącz debugowanie

1. Na większości paneli otwórz **Ustawienia**, następnie **Informacje** i siedem razy dotknij pozycji **Numer kompilacji**.
2. W **Ustawieniach** otwórz **Opcje programisty**.
3. Jeśli korzystasz z USB, włącz **Debugowanie USB**. Jeśli instalujesz przez sieć, włącz zamiast tego **sieciowe ADB na porcie TCP 5555**.
4. Na nowym panelu Sonoff NSPanel Pro przed instalacją otwórz co najmniej raz wbudowaną aplikację eWeLink.

Nie każdy panel ma przełącznik sieciowego ADB, więc sprawdź na [stronie swojego modelu w sekcji sprzętu](/pl/hardware/), czy jest inny sposób. Jeśli dostęp przez sieć jest niemożliwy, użyj USB po upewnieniu się, że twój model obsługuje debugowanie USB i ma port USB do przesyłania danych. Zobacz [Przygotowanie panelu](/pl/install/prepare-a-panel/).

<a id="3-add-the-panel"></a>

## 3. Dodaj panel

W Home Assistant wybierz kolejno **Ustawienia**, **Urządzenia i usługi**, **Dodaj integrację**, a następnie **Panel Assistant**.

<a id="over-usb"></a>

### Przez USB

Nowy panel możesz skonfigurować, zanim zawiśnie na ścianie. Jeśli panel jest podłączony na stałe do sieci elektrycznej, przed zdjęciem go ze ściany wyłącz wyłącznik nadprądowy w rozdzielnicy. Nie włączaj go, dopóki panel jest podłączony do komputera.

Użyj komputera z przeglądarką Chrome, Edge lub inną opartą na Chromium oraz kabla USB do przesyłania danych. W przypadku Sonoff NSPanel Pro 120P instalacja przez USB może usunąć aplikacje i ustawienia panelu, więc [najpierw spróbuj instalacji przez sieć](/pl/hardware/panels/sonoff/#gaining-adb-and-root-access).

Przed instalacją lub po niej połącz panel z Wi-Fi w aplikacji Ustawienia na panelu. Wskazówki znajdziesz na stronie [Instalacja przez USB](/pl/install/install-over-usb/).

Wybierz **Zainstaluj przez USB na tym komputerze**, a następnie **Otwórz instalator USB**. Pozostaw zalecaną wersję i naciśnij **Dalej**.

<div class="pa-steps" role="region" aria-label="Instalacja przez USB – krok po kroku" tabindex="0">
<figure>
<figcaption><span>1</span> Wybierz Zainstaluj przez USB</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Krok Skonfiguruj panel w Home Assistant z opcjami Dodaj panel w swojej sieci i Zainstaluj przez USB na tym komputerze">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Krok Skonfiguruj panel w Home Assistant z opcjami Dodaj panel w swojej sieci i Zainstaluj przez USB na tym komputerze">
</figure>
<figure>
<figcaption><span>2</span> Podłącz panel, naciśnij Znajdź mój panel i wybierz panel z listy w przeglądarce</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="Instalator USB prosi o podłączenie panelu i naciśnięcie Znajdź mój panel">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="Instalator USB prosi o podłączenie panelu i naciśnięcie Znajdź mój panel">
</figure>
<figure>
<figcaption><span>3</span> Zezwól na debugowanie na panelu, jeśli o to poprosi</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="Instalator USB czeka, aż dotkniesz Zezwól na ekranie panelu">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="Instalator USB czeka, aż dotkniesz Zezwól na ekranie panelu">
</figure>
<figure>
<figcaption><span>4</span> Naciśnij Zainstaluj</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="Instalator USB gotowy do instalacji, z jednym przyciskiem Zainstaluj">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="Instalator USB gotowy do instalacji, z jednym przyciskiem Zainstaluj">
</figure>
<figure>
<figcaption><span>5</span> Gotowe</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="Instalator USB potwierdza instalację i otwiera konfigurację panelu">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="Instalator USB potwierdza instalację i otwiera konfigurację panelu">
</figure>
</div>

<a id="on-your-network"></a>

### W twojej sieci

Wybierz tę opcję, jeśli panel wisi już na ścianie. Połącz go ze swoją siecią w aplikacji Ustawienia na panelu. Sprawdź tam jego adres, jeśli jest widoczny, lub znajdź go na liście podłączonych urządzeń w routerze.

<div class="pa-steps" role="region" aria-label="Dodawanie panelu w swojej sieci – krok po kroku" tabindex="0">
<figure>
<figcaption><span>1</span> Wybierz Dodaj panel w swojej sieci</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Krok Skonfiguruj panel w Home Assistant z opcjami Dodaj panel w swojej sieci i Zainstaluj przez USB na tym komputerze">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Krok Skonfiguruj panel w Home Assistant z opcjami Dodaj panel w swojej sieci i Zainstaluj przez USB na tym komputerze">
</figure>
<figure>
<figcaption><span>2</span> Podaj adres panelu</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Krok Dodaj panel z wpisanym adresem IP panelu">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Krok Dodaj panel z wpisanym adresem IP panelu">
</figure>
<figure>
<figcaption><span>3</span> Wybierz wersję, jeśli pojawi się taka prośba</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Krok Wybierz wersję z zalecanym wydaniem na górze listy">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Krok Wybierz wersję z zalecanym wydaniem na górze listy">
</figure>
<figure>
<figcaption><span>4</span> Zezwól na debugowanie, jeśli pojawi się taka prośba</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant czeka, aż zaznaczysz Zawsze zezwalaj z tego komputera i dotkniesz Zezwól na panelu. Potem automatycznie przejdzie dalej">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant czeka, aż zaznaczysz Zawsze zezwalaj z tego komputera i dotkniesz Zezwól na panelu. Potem automatycznie przejdzie dalej">
</figure>
</div>

Jeśli panel zapyta, czy zezwolić na debugowanie, zaznacz **Zawsze zezwalaj z tego komputera** i dotknij **Zezwól**. Następnie potwierdź instalację.

<a id="4-finish-the-setup-wizard"></a>

## 4. Dokończ konfigurację w kreatorze

Po instalacji przez sieć dokończ konfigurację na panelu lub otwórz link do konfiguracji podany przez Home Assistant. Otwórz go w przeglądarce na urządzeniu w tej samej sieci co panel. Jeśli Home Assistant poprosi o ponowne sprawdzenie, dokończ konfigurację, a następnie wybierz w nim **Zatwierdź**.

Po instalacji przez USB postępuj zgodnie z instrukcjami w oknie instalatora.

Panel łączy się z Home Assistant przy użyciu konta, na które się zalogujesz. Jeśli w przeglądarce jesteś zalogowany na swoje konto, panel również może użyć tego konta. Aby panel korzystał z własnego konta, zaloguj się na konto panelu.

<div class="pa-steps pa-steps--panel" role="region" aria-label="Kreator konfiguracji panelu – krok po kroku" tabindex="0">
<figure>
<figcaption><span>1</span> Nazwij panel</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="702" alt="Krok „Nazwij ten panel” z polami identyfikatora panelu i przyjaznej nazwy oraz przykładami identyfikatorów encji">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="702" alt="Krok „Nazwij ten panel” z polami identyfikatora panelu i przyjaznej nazwy oraz przykładami identyfikatorów encji">
</figure>
<figure>
<figcaption><span>2</span> Zaloguj się do Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="Kreator umożliwia zalogowanie się w tej przeglądarce lub na panelu na konto Home Assistant, z którego ma korzystać panel">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="Kreator umożliwia zalogowanie się w tej przeglądarce lub na panelu na konto Home Assistant, z którego ma korzystać panel">
</figure>
<figure>
<figcaption><span>3</span> Wybierz pulpit nawigacyjny i obszar</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="Kreator z wybranym dla panelu pulpitem nawigacyjnym i obszarem Home Assistant">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="Kreator z wybranym dla panelu pulpitem nawigacyjnym i obszarem Home Assistant">
</figure>
<figure>
<figcaption><span>4</span> Włącz filtr encji, jeśli pojawi się taka prośba</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="Kreator zaleca filtr encji dla tego panelu i pokazuje liczbę encji w Home Assistant">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="Kreator zaleca filtr encji dla tego panelu i pokazuje liczbę encji w Home Assistant">
</figure>
<figure>
<figcaption><span>5</span> Wszystko gotowe</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="Kreator potwierdza, że panel jest skonfigurowany, i pokazuje pulpit nawigacyjny">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="Kreator potwierdza, że panel jest skonfigurowany, i pokazuje pulpit nawigacyjny">
</figure>
</div>

Jeśli kreator wyświetli ostrzeżenie dotyczące silnika przeglądarki panelu, postępuj zgodnie z instrukcjami w [przewodniku WebView](/pl/hardware/guides/update-the-webview/). Konfiguracja może się zakończyć nawet wtedy, gdy silnik jest za stary, aby wyświetlić twój pulpit nawigacyjny.
