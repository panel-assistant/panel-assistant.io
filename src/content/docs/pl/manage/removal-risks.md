---
title: Zanim usuniesz ha-paneld
description: Skutki usunięcia ha-paneld z panelu, panele i firmware mogące utracić drogę powrotu do ustawień Androida oraz co najpierw sprawdzić.
sourceCommit: 8fecd1a461bf69f6e831d11b1f9f01993c603b1f
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Twój panel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

Aby usunąć ha-paneld, otwórz menu **Konfiguruj** panelu w Home Assistant, wybierz **Usuń z tego panelu** i przeczytaj ostrzeżenie przed zatwierdzeniem formularza. W Panel Assistant 0.9 ta opcja nazywa się **Usuń ha-paneld z tego panelu**. Na niektórych panelach po usunięciu nie można wrócić z ekranu głównego panelu do Ustawień Androida ani do debugowania sieciowego. Przed ponowną instalacją Panel Assistant może być konieczne skorzystanie z metody odzyskiwania dostępu przewidzianej przez producenta, na przykład zalogowanie się na konto producenta lub podłączenie komputera przez USB.

Po pomyślnym usunięciu panel znika także z Home Assistant. Na stronie urządzenia panelu znajduje się także przycisk **Usuń z tego panelu**. Jego naciśnięcie tworzy oczekujące żądanie usunięcia w sekcji **Ustawienia → System → Problemy** i pozostawia panel w dotychczasowym stanie. W Panel Assistant 1.0.7 zgłoszenie ma tytuł **Usuń Panel Assistant z panelu &lt;panel&gt;**. W wersji przedpremierowej 1.1 jego tytuł to **Potwierdź usunięcie Panel Assistant z panelu &lt;panel&gt;**. Aby wycofać żądanie, wybierz **Zachowaj Panel Assistant** w menu zgłoszenia. Aby kontynuować, wybierz **Usuń Panel Assistant**, przeczytaj ostrzeżenie i wybierz **Zatwierdź**. Jeśli zgłoszenie poprosi, aby na panelu zezwolić Home Assistant na połączenie, postępuj zgodnie z instrukcjami i ponownie potwierdź usunięcie, gdy formularz potwierdzenia znów się pojawi.

Usunięcie wpisu panelu w Home Assistant pozostawia ha-paneld zainstalowane. Przed usunięciem wpisu użyj opisanej powyżej opcji usuwania, aby usunąć aplikację.

Jeśli wpis został już usunięty, dodaj panel ponownie w Home Assistant, a następnie użyj opisanej powyżej opcji usuwania.

Przed potwierdzeniem przeczytaj sekcję dla swojego panelu.

## Co robi usuwanie

1. Panel Assistant próbuje oddać ekran główny własnemu programowi uruchamiającemu panelu i ponownie włączyć aplikacje producenta, które wyłączył.
2. Przed odinstalowaniem ha-paneld Panel Assistant sprawdza, czy ekran główny obsługuje inny program uruchamiający. Jeśli przekazanie ekranu się nie powiedzie, Panel Assistant zatrzymuje się przed odinstalowaniem. Niektóre aplikacje lub ustawienia producenta mogły już ulec zmianie.
3. Panel Assistant próbuje przywrócić ustawienia producenta i ekranu, które zastosował podczas instalacji. Jeśli nie może ich przywrócić, zapisuje ostrzeżenie w logach i nadal może odinstalować ha-paneld. Bezpośrednio przed odinstalowaniem ponownie sprawdza, czy ekran główny obsługuje inny program uruchamiający. Odinstalowanie usuwa ustawienia ha-paneld z panelu.
4. Pomyślne usunięcie usuwa również wpis panelu z Home Assistant.

Panel Assistant pozostawia bez zmian debugowanie przez sieć i ewentualne aktualizacje silnika przeglądarki. Oprogramowanie układowe panelu może jednak później wyłączyć debugowanie. Aby usunąć również Panel Assistant z Home Assistant, zobacz sekcję [Usuwanie integracji](#usuwanie-integracji).

Jeśli usuwanie zatrzyma się w trakcie, przed ponowną próbą postępuj zgodnie z instrukcjami w komunikacie o błędzie. Przy następnej próbie Panel Assistant sprawdza bieżący stan panelu.

## Ponowna instalacja na tym panelu

Najpierw przywróć debugowanie, korzystając z poniższej sekcji dotyczącej twojego panelu oraz instrukcji [Przygotuj panel](/pl/install/prepare-a-panel/#1-opcje-programisty-i-debugowanie-są-włączone). Następnie postępuj zgodnie z instrukcją [Dodaj panel](/pl/install/installing-ha-paneld/), aby ponownie zainstalować Panel Assistant. Usunięcie aplikacji kasuje jej ustawienia. Sama ponowna instalacja ich nie przywraca. Przed usunięciem aplikacji [pobierz samodzielnie kopię zapasową](/pl/manage/install-safety/#backed-up-before-app-updates).

Panel Assistant 1.1 przechowuje też istniejące kopie zapasowe panelu przez 30 dni po jego usunięciu. Po ponownym dodaniu panelu administrator może otworzyć **Wszystkie panele** → **Kopie zapasowe** na pasku bocznym Panel Assistant i wybrać kopię w sekcji **Przywróć z kopii innego panelu**. Panel Assistant 1.0 kasuje swoje kopie zapasowe przy usuwaniu panelu.

## Dlaczego panel może utknąć

Jeśli utrwalanie sieciowego ADB jest włączone i obsługiwane, ha-paneld może przywrócić je po restarcie. Po usunięciu ta pomoc znika, a firmware producenta może wyłączyć debugowanie, także po restarcie.

Jeśli debugowanie sieciowe zostanie wyłączone, sposób jego przywrócenia zależy od panelu i oprogramowania układowego. Może to wymagać otwarcia Ustawień Androida. Niektóre panele wymagają aplikacji producenta lub połączenia USB.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Ekran główny eWeLink nie pozwala wejść do Ustawień Androida, więc wersja firmware decyduje o trudności przywrócenia debugowania.

- **Firmware 4.0.0 i nowsze:** Sonoff dodał pozycję F-Droid do menu panelu, a zainstalowane z niego aplikacje otwierają się z tego menu. Przed usunięciem ha-paneld zainstaluj z F-Droid program uruchamiający aplikacje. To aplikacja wyświetlająca listę pozostałych aplikacji na panelu. Otwórz ją i sprawdź, czy można z niej otworzyć Ustawienia Androida, aby później ponownie włączyć debugowanie. Jeśli to niemożliwe, przed usunięciem ha-paneld wypróbuj inny program uruchamiający.
- **Firmware poniżej 4.0.0:** nie ma sklepu aplikacji ani dostępu do Ustawień Androida z panelu. Jeśli panel jest już powiązany z kontem eWeLink, debugowanie włącza się ponownie z aplikacji eWeLink w telefonie: dotykaj _Identyfikator urządzenia_ w ustawieniach urządzenia panelu aż pojawi się _Tryb programisty_, a następnie włącz tam ADB. Późniejsze powiązanie panelu z kontem może nie działać: na jednym panelu kod parowania pozostawał wyszarzony w oczekiwaniu. Jeśli panel nie jest powiązany z kontem lub _Tryb programisty_ w ogóle się nie pojawia, pozostaje tylko uruchomienie panelu w trybie odzyskiwania z komputerem podłączonym przez USB. **Spowoduje to usunięcie aplikacji i ustawień panelu** oraz ponowne zainstalowanie oprogramowania układowego z partycji odzyskiwania panelu. Często jest to starsza wersja, z którą dostarczono panel. Zobacz [Uzyskiwanie dostępu adb i root](/pl/hardware/panels/sonoff/#uzyskiwanie-dostępu-adb-i-root). Jeśli panel jest powiązany z eWeLink, przed usunięciem ha-paneld zaktualizuj go tam do 4.0.0 lub nowszej.

Porównuj numer firmware pokazywany przez aplikację eWeLink i Panel Assistant, na przykład 4.0.12, a nie wewnętrzny `ro.product.version`. Zobacz [osobliwości firmware według wersji](/pl/hardware/panels/sonoff/#osobliwości-firmware-według-wersji).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Ekran główny Shelly nie pozwala wejść do Ustawień Androida. Na X2i opcje programisty odblokowuje się z aplikacji Ustawienia Shelly: zobacz [odblokowanie trybu programisty](/pl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Na pozostałych modelach Wall Display nie potwierdzono takiej drogi, więc traktuj usunięcie jako nieodwracalne, chyba że wiesz, jak ponownie włączyć debugowanie.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Opcje programisty otwierają się z aplikacji Ustawienia panelu (dotknij numeru wersji siedem razy), a debugowanie przez USB działa przez aplikację diagnostyczną: zobacz [Uzyskiwanie dostępu adb i root](/pl/hardware/panels/tuya/tpa10/#uzyskiwanie-dostępu-adb-i-root). Debugowanie sieciowe wymaga ponownego wykonania tego kroku USB, jeśli zostało wyłączone.

</div>

## Inne panele

<div class="removal-make" data-make="other">

Przed usunięciem ha-paneld sprawdź, jak ponownie włączyć debugowanie na swoim panelu z daną wersją oprogramowania układowego. Jeśli ta metoda wymaga Ustawień Androida, upewnij się, że nadal otworzysz je z własnego ekranu głównego panelu lub za pomocą innego programu uruchamiającego.

</div>

## Sprawdź przed usunięciem

- **Znajdź wersję firmware.** Panel Assistant pokazuje ją u góry tej strony, gdy kieruje tutaj linkiem. Użyj **Odwiedź** na stronie urządzenia panelu w Home Assistant, aby otworzyć stronę ha-paneld (na przykład `http://<panel>:8888` przy domyślnym porcie), która pokazuje ją jako _Firmware_.
- **Znaj drogę powrotu do debugowania** dla twojego panelu i firmware z powyższej sekcji.
- **Zachowaj program uruchamiający otwierający Ustawienia Androida**, jeśli ekran główny producenta nie ma tej możliwości.
- **Nie uruchamiaj ponownie panelu** między usunięciem ha-paneld a czynnościami, do których nadal potrzebujesz debugowania.

## Usuwanie integracji

1. Najpierw usuń ha-paneld ze wszystkich paneli zgodnie z opisem na początku strony. Odinstalowanie integracji nie usuwa aplikacji z paneli.
2. W Panel Assistant 1.1 otwórz **Kopie zapasowe** na pasku bocznym Panel Assistant i usuń kopie, których nie chcesz zachować. Zrób to przed ponownym uruchomieniem Home Assistant. Jeśli nie ma już żadnych paneli, po ponownym uruchomieniu pozycja na pasku bocznym już się nie pojawi. Po odinstalowaniu integracja nie może już usuwać starych kopii za Ciebie.
3. W Home Assistant 2026.11 lub nowszym otwórz Panel Assistant w sekcji **Ustawienia** → **Marketplace** i wybierz **Odinstaluj** z menu z trzema kropkami. W starszych wersjach otwórz HACS i wybierz **Usuń** z menu z trzema kropkami przy Panel Assistant.
4. Uruchom ponownie Home Assistant.

Niektóre pliki ustawień Panel Assistant pozostają w folderze konfiguracji Home Assistant wraz z zachowanymi kopiami zapasowymi. Panel Assistant 1.1 mógł również utworzyć w Home Assistant użytkownika o nazwie **Panel Assistant**. To konto pozostaje i możesz je usunąć.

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
      fw ? `${name}, firmware ${fw}` : name;
    let verdict = 'Zobacz poniżej sekcję dotyczącą twojego panelu.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'W menu tej wersji oprogramowania jest F-Droid. Przed usunięciem ha-paneld zainstaluj z niego program uruchamiający aplikacje i sprawdź, czy można za jego pomocą otworzyć Ustawienia Androida.'
          : 'To firmware nie pozwala wejść do Ustawień Androida z panelu. Przywrócenie debugowania wymaga aplikacji eWeLink w telefonie z panelem już powiązanym z kontem albo uruchomienia odzyskiwania z komputerem. Uruchomienie w trybie odzyskiwania usuwa aplikacje i ustawienia panelu. Jeśli panel jest powiązany, najpierw zaktualizuj go do 4.0.0 lub nowszej.';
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
