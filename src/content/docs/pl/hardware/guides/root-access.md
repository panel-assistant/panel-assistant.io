---
title: Uzyskiwanie dostępu do adb i uprawnień roota
description: Jak uzyskać dostęp do adb i uprawnienia roota na każdym z opisanych paneli ściennych i do czego aplikacja panelu używa tych uprawnień.
sidebar:
  label: Dostęp do adb i uprawnienia roota
  order: 1
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

Aplikacja panelu instaluje się i działa bez roota, czyli pełnej kontroli nad systemem Android, której nie mają zwykłe aplikacje. Jeśli chcesz korzystać z [dodatkowych funkcji wymagających roota](#what-root-is-for), zapoznaj się z poniższymi wskazówkami, a następnie postępuj zgodnie z instrukcjami na [stronie swojego panelu](#routes-by-panel).

<a id="before-you-change-anything"></a>

## Zanim cokolwiek zmienisz

:::caution
Zanim wyłączysz ekran główny (program uruchamiający), ustawienia lub inną aplikację producenta, upewnij się, że adb działa niezawodnie. W przeciwnym razie możesz stracić dostęp do panelu.
:::

- **Autoryzuj klucz adb swojego komputera**, najlepiej korzystając z adb przez sieć.
- **Zachowaj możliwość nawigacji.** Jeśli panel nie ma przycisków, używaj akcji nawigacyjnych Wstecz i Ostatnie w aplikacji panelu.
- **Przed modyfikacją firmware utwórz kopię zapasową.** Po uzyskaniu roota na panelu Tuya TPA10 lub Electron WF1589T [utwórz kopię zapasową jego firmware](/pl/hardware/guides/firmware-backup-and-restore/). W przypadku NSPanel Pro, Smatek S9E lub Shelly zapoznaj się zamiast tego z [uwagami dla poszczególnych paneli](/pl/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
- **Dowiedz się, jak przywrócić działanie panelu.** Jeśli panel się zawiesi, postępuj zgodnie z poradnikiem [Jak przywrócić działanie zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/).
- **Jeśli panel jest chroniony kodem PIN, bądź przy nim.** Niektóre metody wymagają użycia `adb disable-verity`, co powoduje ponowne uruchomienie panelu. Aplikacje nie mogą się uruchomić, dopóki ktoś nie wpisze kodu PIN.
- **Sprawdź, co zmieniają [aktualizacje producenta](/pl/hardware/firmware/#firmware-updates-and-capabilities), zanim je zainstalujesz lub [wstrzymasz](/pl/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** Mogą cofnąć zmiany w dostępie, ale także naprawić luki w zabezpieczeniach.

<a id="routes-by-panel"></a>

## Metody uzyskiwania dostępu dla poszczególnych paneli

- **[Sonoff NSPanel Pro](/pl/hardware/panels/sonoff/#gaining-adb-and-root-access)**: adb nie wymaga hasła. Kompilacja `userdebug` pozwala na użycie `adb root`. Dostęp do trybu programisty zależy od firmware eWeLink.
- **[Tuya TPA10](/pl/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: dostęp do adb jest chroniony hasłem. W testowanej wersji `2.6.8-beta.33` użyj wbudowanej aplikacji diagnostycznej panelu przez USB. Root (`su`) jest już dostępny. Właściciele zgłaszają brak `su` w wersjach `2.9.604`, `3.0.605` i `3.6.023`.
- **[Electron WF1589T](/pl/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**: Kompilacja `userdebug` pozwala na użycie `adb root`. Aplikacja steruje diodą LED bez roota.
- **[Electron WF2489T (ZHICAI SMT1019)](/pl/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**: Kompilacja produkcyjna dostępna w sprzedaży detalicznej nie ma roota. Kompilacja `userdebug` od dostawcy ma roota.
- **[SMT156](/pl/hardware/panels/electron/smt156/)**: W zgłoszonej instalacji brak `su` dostępnego dla aplikacji. Nie przetestowano `adb root` przez USB, trybu inżynierskiego producenta ani trwałego odblokowania.
- **[Smatek S9E](/pl/hardware/panels/smatek/s9e/)**: Niektóre egzemplarze mają fabrycznie odblokowany tryb programisty. Zgłaszano, że w wersji firmware 1.1.0 aplikacje mają dostęp do `su`, ale zależy to od egzemplarza i wersji firmware.
- **[Shelly Wall Display X2i](/pl/hardware/panels/shelly/wall-display-x2i/)**: W przetestowanym fabrycznym firmware 2.5.4 debugowanie USB odblokowuje się w aplikacji Ustawienia. Root jest niedostępny. Całkowite wyłączenie ekranu i obsługa przekaźników nie wymagają roota.
- **[Pozostałe modele Shelly Wall Display](/pl/hardware/panels/shelly/)**: Nieprzetestowane. Jeśli uda się nawiązać połączenie adb, `adb root` może działać w starszym firmware, które jest przeznaczone dla bazowej kompilacji `userdebug`.

<a id="what-root-is-for"></a>

## Do czego służy root

Pulpit, standardowe czujniki, regulacja jasności i obsługiwane funkcje nawigacji działają bez roota. W zależności od panelu root może dodatkowo umożliwić:

- **Obsługę diody LED, podświetlenia przycisków i czujników klimatu**, gdy Android nie udostępnia ich zwykłym aplikacjom.
- **Całkowite wyłączenie podświetlenia.** Bez roota na niektórych panelach można tylko zmniejszyć jasność do zera.
- **Ponowne uruchamianie panelu z aplikacji i zmianę algorytmu sterowania częstotliwością CPU.** Żadna z tych funkcji nie działa bez roota.
- **Zablokowanie systemu Android na pulpicie**, dostępne w sekcji Konfiguruj.
- **Obsługę przekaźników i linii GPIO**, gdy panel udostępnia je tylko użytkownikowi root.

Bez roota niektóre z tych elementów sterujących mogą być nadal widoczne, ale nie działać.

<a id="potential-routes-on-other-firmware"></a>

## Możliwe metody uzyskania dostępu w innych wersjach firmware

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) to luka w jądrze Linuksa, której wykorzystanie na razie rozważa się wyłącznie w ramach badań. Panel Assistant jej nie wykorzystuje.

Sama wersja jądra nie potwierdza, że lukę można wykorzystać w Twoim firmware. W [opisie badań nad Meta Portal](/pl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) wymieniono zgłoszone kompilacje i ograniczenia. Nie potwierdzono możliwości wykorzystania luki na panelach Shelly ani w kompilacjach producentów z poprawkami.
