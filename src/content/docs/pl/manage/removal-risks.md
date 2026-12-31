---
title: Zanim usuniesz ha-paneld
description: Co się stanie po usunięciu ha-paneld z panelu, na których panelach i wersjach oprogramowania układowego możesz stracić dostęp do Ustawień Androida i co najpierw sprawdzić.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Panel nie działa? Ta metoda usuwania wymaga działającego panelu. Zanim usuniesz jego wpis, zobacz [Wymiana uszkodzonego panelu](/pl/manage/replace-a-panel/).

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Twój panel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
Na niektórych panelach po usunięciu ha-paneld nie można wrócić z ekranu głównego panelu do Ustawień Androida ani do debugowania sieciowego. Ponowna instalacja może wtedy wymagać odzyskania dostępu, na przykład za pomocą konta producenta lub komputera podłączonego przez USB.
:::

1. Przeczytaj sekcję dotyczącą swojego panelu: [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) lub [Inne panele](#other-panels).
2. [Pobierz kopię zapasową](/pl/manage/install-safety/#backed-up-before-app-updates). Odinstalowanie usuwa ustawienia ha-paneld z panelu.
3. W Home Assistant otwórz **Ustawienia → Urządzenia i usługi → Panel Assistant** i wybierz **Konfiguruj** przy swoim panelu. Wybierz **Usuń z tego panelu** (**Usuń ha-paneld z tego panelu** w wersji 0.9).
4. Przeczytaj ostrzeżenie, a następnie zatwierdź formularz.

Po pomyślnym usunięciu panel znika także z Home Assistant. Aby usunąć również Panel Assistant, zobacz sekcję [Usuwanie integracji](#removing-the-integration).

Po usunięciu ha-paneld nie uruchamiaj ponownie panelu, dopóki potrzebujesz debugowania, na przykład do ponownej instalacji. Oprogramowanie układowe panelu może je wyłączyć.

Na stronie panelu w Home Assistant znajduje się także przycisk **Usuń z tego panelu**. Nic się nie zmieni, dopóki nie [potwierdzisz naprawy](/pl/home-assistant/repairs/#usuń-panel-assistant-z-panelu-panel) w sekcji **Ustawienia → System → Naprawy**.

W wersji 1.0.7 naprawa ma tytuł **Usuń Panel Assistant z panelu &lt;panel&gt;**. W wersji przedpremierowej 1.1 jej tytuł to **Potwierdź usunięcie Panel Assistant z panelu &lt;panel&gt;**.

Usunięcie wpisu panelu w Home Assistant nie odinstalowuje ha-paneld. Zanim usuniesz wpis, odinstaluj aplikację za pomocą opisanej powyżej opcji.

Jeśli wpis został już usunięty, dodaj panel ponownie w Home Assistant, a następnie użyj opisanej powyżej opcji usuwania.

<a id="find-your-firmware-version"></a>

## Sprawdź wersję oprogramowania układowego

Na stronie panelu w Home Assistant wybierz **Odwiedź**, a następnie otwórz **Pulpit** i znajdź pole _Oprogramowanie układowe_. Na panelu Sonoff użyj numeru z tego pola, na przykład 4.0.12, a nie z pola _Wersja produktu_.

Na panelu Shelly Wall Display od wersji 1.1.0-rc2 aplikacji panelu pole _Oprogramowanie układowe_ podaje numer wersji Shelly. W starszych wersjach go nie podaje. Na X2i w aplikacji Ustawienia firmy Shelly otwórz **Ustawienia → Ogólne → Informacje o urządzeniu** i odczytaj wartość pola **Wersja FW**.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Ekran główny eWeLink nie pozwala wejść do Ustawień Androida. Dalsze kroki zależą od [wersji oprogramowania układowego](/pl/hardware/panels/sonoff/#firmware-quirks-by-version).

**Oprogramowanie układowe w wersji 4.0.0 lub nowszej**

1. Otwórz F-Droid z menu panelu i zainstaluj program uruchamiający aplikacje. To aplikacja wyświetlająca listę pozostałych aplikacji na panelu.
2. Otwórz program uruchamiający z tego samego menu i sprawdź, czy pozwala otworzyć Ustawienia Androida. Jeśli nie, przed usunięciem ha-paneld wypróbuj inny.

**Oprogramowanie układowe w wersji starszej niż 4.0.0**

Na panelu nie ma sklepu z aplikacjami ani dostępu do Ustawień Androida.

- **Panel powiązany z eWeLink:** przed usunięciem ha-paneld zaktualizuj panel w eWeLink do wersji 4.0.0 lub nowszej, a następnie wykonaj powyższe kroki. Jeśli ha-paneld został usunięty bez aktualizacji, użyj aplikacji eWeLink na telefonie, aby ponownie włączyć debugowanie. W ustawieniach panelu w aplikacji eWeLink dotykaj pozycji _Identyfikator urządzenia_, aż pojawi się _Tryb programisty_, a następnie włącz tam ADB.
- **Panel nie jest powiązany lub _Tryb programisty_ w ogóle się nie pojawia:** pozostaje tylko uruchomienie panelu w trybie odzyskiwania z komputerem podłączonym przez USB. **Spowoduje to usunięcie aplikacji i ustawień panelu.** Przywróci też oprogramowanie układowe z partycji odzyskiwania, często w starszej wersji.

Późniejsze powiązanie panelu z kontem może się nie udać. Instrukcje odzyskiwania znajdziesz w sekcji [Uzyskiwanie dostępu przez adb i uprawnień root](/pl/hardware/panels/sonoff/#gaining-adb-and-root-access).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Ekran główny Shelly nie pozwala wejść do Ustawień Androida.

- **X2i:** we wcześniejszych wersjach oprogramowania układowego można było odblokować opcje programisty w aplikacji Ustawienia firmy Shelly. Według jednego z właścicieli ta metoda nie działa już w wersji 2.8.4. Zobacz [Odblokowanie trybu programisty](/pl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).
- **Pozostałe modele Wall Display:** nie potwierdzono takiej możliwości. Traktuj usunięcie jako nieodwracalne, chyba że wiesz, jak ponownie włączyć debugowanie.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Aby otworzyć opcje programisty, w aplikacji Ustawienia panelu dotknij numeru wersji siedem razy. Debugowanie przez USB działa za pośrednictwem aplikacji diagnostycznej. Zobacz [Uzyskiwanie dostępu przez adb i uprawnień root](/pl/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Aby ponownie włączyć debugowanie sieciowe po jego wyłączeniu, trzeba powtórzyć ten krok z użyciem USB.

</div>

<a id="other-panels"></a>

## Inne panele

<div class="removal-make" data-make="other">

Przed usunięciem ha-paneld sprawdź, jak ponownie włączyć debugowanie. Jeśli wymaga to Ustawień Androida, upewnij się, że możesz je otworzyć z własnego ekranu głównego panelu lub za pomocą innego programu uruchamiającego.

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## Otwieranie Ustawień Androida z ha-paneld

Dopóki ha-paneld jest zainstalowany, możesz z niego otworzyć Ustawienia Androida, nawet jeśli ekran główny producenta na to nie pozwala. Po usunięciu ha-paneld ta możliwość znika.

1. Jeśli pasek nawigacyjny ha-paneld jest ukryty, przesuń palcem w górę od dolnej krawędzi ekranu, aby go wyświetlić.
2. Jeśli nie ma paska lub przycisku **Program uruchamiający**, otwórz **Konfiguruj** na stronie ha-paneld. Ustaw **Tryb paska nawigacyjnego** na **Zawsze włączony**.
3. Dotknij przycisku **Program uruchamiający** z robotem Androida.
4. Dotknij pozycji **Ustawienia**. Jeśli otworzył się inny program uruchamiający, poszukaj w nim Ustawień.

Jeśli otworzy się ekran główny producenta, w sekcji **Konfiguruj** przywróć automatyczny wybór w polu **Aplikacja uruchamiająca**.

Jeśli pulpit sam się ponownie otwiera, w sekcji **Konfiguruj** otwórz ustawienia zaawansowane. Wyłącz opcję **Zablokuj Androida na pulpicie** (**Blokada trybu kiosku** w wersjach starszych niż 0.9.6).

Na panelu Shelly Wall Display wymaga to ha-paneld w wersji 0.9.9 lub nowszej. Sprawdzono to tylko na X2i.

Jeśli nie możesz w ten sposób otworzyć Ustawień Androida, nie odinstalowuj ha-paneld ręcznie.

<a id="what-removal-does"></a>

## Co się dzieje podczas usuwania

1. Panel Assistant próbuje przywrócić oryginalny program uruchamiający panelu i ponownie włączyć aplikacje producenta, które wyłączył.
2. Jeśli inny program uruchamiający nie przejął obsługi ekranu głównego, Panel Assistant zatrzymuje się przed odinstalowaniem. Niektóre aplikacje lub ustawienia producenta mogły już ulec zmianie.
3. Panel Assistant próbuje przywrócić ustawienia producenta i ekranu, które zmienił podczas instalacji. Jeśli to się nie uda, nadal może odinstalować ha-paneld.
4. Ponownie sprawdza ekran główny, a następnie odinstalowuje ha-paneld.

Od wersji 1.1.0-rc2 usunięcie aplikacji cofa też aktualizację silnika przeglądarki zainstalowaną za pomocą aplikacji panelu w wersji 1.1.0-rc2 lub nowszej. Pozostałe aktualizacje pozostają na panelu. Oprogramowanie układowe panelu może później wyłączyć debugowanie sieciowe, także po ponownym uruchomieniu.

Jeśli usuwanie zatrzyma się w trakcie, przed ponowną próbą postępuj zgodnie z instrukcjami w komunikacie o błędzie.

<a id="reinstalling-this-panel"></a>

## Ponowna instalacja na tym panelu

1. Przywróć debugowanie. Zobacz powyższą sekcję dotyczącą swojego panelu oraz instrukcję [Przygotuj panel](/pl/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
2. Postępuj zgodnie z instrukcją [Dodaj panel](/pl/install/installing-ha-paneld/).
3. [Przywróć ustawienia](/pl/manage/install-safety/#backed-up-before-app-updates) z pobranej kopii zapasowej.

Panel Assistant 1.0 kasuje swoje kopie zapasowe przy usuwaniu panelu. Panel Assistant 1.1 przechowuje kopie zapasowe usuniętego panelu przez 30 dni.

W wersji 1.1 administrator może przywrócić jedną z nich po ponownym dodaniu panelu. Na pasku bocznym Panel Assistant otwórz kolejno **Wszystkie panele**, **Kopie zapasowe**, **Przywróć z kopii innego panelu**.

<a id="removing-the-integration"></a>

## Usuwanie integracji

1. Najpierw usuń ha-paneld ze wszystkich paneli. Odinstalowanie integracji nie usuwa aplikacji z paneli.
2. W Panel Assistant 1.1 otwórz **Kopie zapasowe** na pasku bocznym Panel Assistant i usuń kopie, których nie chcesz zachować. Jeśli nie ma już żadnych paneli, po ponownym uruchomieniu ta pozycja zniknie z paska bocznego.
3. W Home Assistant 2026.11 lub nowszym otwórz Panel Assistant w sekcji **Ustawienia**, **Marketplace** i wybierz **Odinstaluj** z menu z trzema kropkami. W starszych wersjach otwórz Panel Assistant w HACS i wybierz **Usuń** z tego menu.
4. Uruchom ponownie Home Assistant.

Niektóre pliki ustawień i wszystkie zachowane kopie zapasowe pozostają w folderze konfiguracji Home Assistant. Możesz usunąć użytkownika **Panel Assistant**, którego mogła utworzyć wersja 1.1.

<script>
  // Panel Assistant links here with the panel's make, model and firmware
  // (make, model, fw). Each is optional; an unrecognised value is ignored.
  (() => {
    const query = new URLSearchParams(location.search);
    const clean = (value) =>
      value && /^[0-9A-Za-z][0-9A-Za-z ._+-]{0,79}$/.test(value) ? value : null;
    const make = clean(query.get('make'));
    const model = clean(query.get('model'));
    const fw = clean(query.get('fw'));
    const lower = (make || '').toLowerCase();
    const key = ['sonoff', 'shelly', 'tuya'].find((name) => lower.includes(name));
    if (!make && !fw) return;
    const box = document.getElementById('removal-this-panel');
    const name = [make, model].filter(Boolean).join(' ') || 'Nieznany panel';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, oprogramowanie układowe ${fw}` : name;
    let verdict = 'Zobacz poniżej sekcję dotyczącą twojego panelu.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'W menu tej wersji oprogramowania jest F-Droid. Przed usunięciem ha-paneld zainstaluj z niego program uruchamiający aplikacje i sprawdź, czy można za jego pomocą otworzyć Ustawienia Androida.'
          : 'Ta wersja oprogramowania układowego nie pozwala otworzyć Ustawień Androida z panelu. Przywrócenie debugowania wymaga aplikacji eWeLink na telefonie i wcześniejszego powiązania panelu z kontem albo uruchomienia panelu w trybie odzyskiwania za pomocą komputera, co usuwa wszystkie dane z panelu. Jeśli panel jest powiązany z kontem, najpierw zaktualizuj go do wersji 4.0.0 lub nowszej.';
    }
    document.getElementById('removal-this-panel-verdict').textContent = verdict;
    box.hidden = false;
    const section = document.querySelector(`.removal-make[data-make="${key || 'other'}"]`);
    if (section) section.classList.add('removal-make-match');
  })();
</script>

<style>
  .removal-this-panel {
    border: 2px solid var(--sl-color-accent);
    border-radius: 0.5rem;
    padding: 0.5rem 1rem;
  }
  .removal-make-match {
    border-inline-start: 4px solid var(--sl-color-accent);
    padding-inline-start: 1rem;
  }
</style>
