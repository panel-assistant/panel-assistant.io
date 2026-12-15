---
title: Lenovo ThinkSmart View (LineageOS)
description: Notatki z ustaleń dotyczących profilu społecznościowego dla urządzenia Lenovo ThinkSmart View jednego ze współtwórców, na którym wgrano LineageOS 15.1 (Android 8.1).
sourceCommit: cb91a53b7fe4ae129274b56dae846d3dcc4a9eff
---

:::caution
To profil społecznościowy dostępny wyłącznie do importu, oparty na raporcie diagnostycznym jednego ze współtwórców i testach ekranu przeprowadzonych w obecności osoby przy urządzeniu, opisanych w zgłoszeniu GitHub [#130](https://github.com/panel-assistant/android/issues/130). Opisuje urządzenie Lenovo ThinkSmart View z wgranym LineageOS 15.1 (Android 8.1), a nie fabryczne oprogramowanie Lenovo. Nie jest dołączony do projektu, automatycznie wybierany ani zweryfikowany przez projekt.
:::

Opisany panel to Lenovo ThinkSmart View identyfikowany w systemie Android jako `lenovo starview` / `starfire`, działający na społecznościowym obrazie LineageOS 15.1 (Android 8.1) z dostępem root. Profil Generic może go przyciemniać po przyznaniu uprawnienia **Modyfikowanie ustawień systemu**, ale przy jasności ustawionej na zero w systemie Android ekran nadal widocznie świeci, ponieważ to oprogramowanie układowe nie udostępnia żadnego urządzenia linuksowej klasy backlight. Test przeprowadzony w obecności osoby przy urządzeniu potwierdził, że `KEYCODE_SLEEP` w pełni usypia system Android.

|                                   |                                                                                                                                                                                                                                  |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sygnatura profilu                 | model `lenovo starview` i urządzenie `starfire` w podlinkowanym szkicu `0.3.0`; rewizja profilu `0.4.0` (dla aplikacji panelu 1.1.0+) wymaga także `ro.lineage.device=starfire`, więc fabryczny firmware Lenovo nigdy nie pasuje |
| SoC                               | Qualcomm Snapdragon 624 / MSM8953, osiem rdzeni Cortex-A53 (wyłącznie 32-bitowa przestrzeń użytkownika `armeabi-v7a`)                                                                                                            |
| Android                           | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux w trybie permissive                                                                                                                                                     |
| Zgłoszone oprogramowanie układowe | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                                          |
| Wyświetlacz                       | 1280×800, 8,0 cali (`ro.sf.lcd_density=260`), około 189 ppi                                                                                                                                                                      |
| RAM / pamięć masowa               | 1,8 GB / 7,8 GB na opisanym panelu                                                                                                                                                                                               |
| Root                              | Według raportu aktywne były dostępne dla aplikacji `su` w stylu systemu Android oraz pomocnik root ha-paneld                                                                                                                     |
| Czujniki                          | Czujniki oświetlenia otoczenia i zbliżeniowy systemu Android występują w wyeksportowanej wersji roboczej profilu; Lenovo wymienia oba dla tego produktu                                                                          |
| LED                               | Brak obsługiwanej diody RGB LED panelu. Wpisy linuksowych diod LED w raporcie diagnostycznym nie są zadeklarowane jako światło dostępne dla użytkownika                                                                          |
| Wyłączanie ekranu                 | `keyevent`; potwierdzono, że `KEYCODE_SLEEP` wprowadza system Android w rzeczywisty stan uśpienia                                                                                                                                |

## Działanie ekranu i wybudzania

Profil [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) zmienia sposób wyłączania ekranu z `brightness-zero` na `keyevent`. Dzięki temu element sterujący **Ekran** w Home Assistant żąda uśpienia systemu Android zamiast ustawiania jasności na minimum oprogramowania układowego, przy którym ekran nadal widocznie świeci. Podlinkowany szkic `0.3.0` dopasowuje `lenovo starview` / `starfire` bez warunku właściwości LineageOS; rewizja profilu `0.4.0` (dla aplikacji panelu 1.1.0+) dodaje `ro.lineage.device=starfire`, więc fabryczny firmware Lenovo nigdy nie pasuje.

Test sprzętu ustalił lokalne zachowanie: dotyk nie wybudza uśpionego panelu, natomiast robi to każdy z fizycznych przycisków głośności. Następnie, przy użyciu profilu, współtwórca potwierdził, że Home Assistant może przyciemnić panel, całkowicie go wyłączyć i ponownie wybudzić ([#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)). Bezpośrednie polecenie `KEYCODE_WAKEUP` nie wybudziło urządzenia z tym oprogramowaniem układowym, ale mechanizm wybudzania keyevent w ha-paneld nie polega wyłącznie na tym poleceniu; korzysta też z krótkotrwałej blokady wakelock niewymagającej podwyższonych uprawnień.

Nie wolno konfigurować kodu PIN, wzoru ani hasła. Mechanizm keyevent odmawia uśpienia zabezpieczonego panelu i zamiast tego go przyciemnia, ponieważ wybudzenie do ekranu wymagającego danych uwierzytelniających może pozostawić urządzenie zamontowane na ścianie bez możliwości dalszej obsługi.

## Czujniki i pozostały sprzęt

Wyeksportowana wersja robocza opisu urządzenia zawierała informacje o wykryciu przez Android czujników oświetlenia otoczenia i zbliżenia, a specyfikacja produktu Lenovo wymienia te same czujniki. Profil deklaruje więc standardowy sterownik czujników systemu Android, bez progów ani kalibracji właściwych dla tego urządzenia. Po aktywacji potwierdź, że obie wartości reagują na rzeczywiste zmiany.

Lenovo wymienia kamerę i mikrofon w konfiguracjach ThinkSmart View, ale w tym społecznościowym oprogramowaniu układowym nie potwierdzono działania żadnej z tych dwóch ścieżek przechwytywania. W tej rewizji pozostają wyłączone. Nazwy GPIO i linuksowych diod LED w raporcie diagnostycznym również pozostawiono bez zmian, ponieważ nie ustalono żadnego obsługiwanego sposobu sterowania diodą LED dostępnego dla użytkownika.

## Pierwsza aktywacja

Postępuj zgodnie z [procedurą katalogu społecznościowego](/pl/reference/profiles/community/), aby zaimportować [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (podlinkowany szkic `0.3.0` nie ma warunku `ro.lineage.device=starfire` dodanego w rewizji profilu `0.4.0` dla aplikacji panelu 1.1.0+), zweryfikować go i aktywować, gdy ktoś znajduje się przed panelem. Po ponownym uruchomieniu:

1. Potwierdź, że aktywny profil to `Unofficial Lenovo ThinkSmart View (LineageOS)` i że panel nie wrócił do profilu Generic.
2. Wyłącz **Ekran** z poziomu Home Assistant i potwierdź, że system Android w pełni się usypia.
3. Włącz **Ekran** z poziomu Home Assistant i potwierdź, że pulpit powraca bez ekranu blokady. Jeśli to się nie powiedzie, użyj fizycznego przycisku głośności, aby przywrócić działanie.
4. Potwierdź, że sam dotyk nie wybudza panelu, zgodnie z pierwotnym testem sprzętu.
5. Sprawdź, czy wartości oświetlenia otoczenia i zbliżenia reagują na fizyczne zmiany.
6. Gdy ktoś nadal znajduje się przy panelu, przetestuj ścieżkę odzyskiwania opisaną w procedurze katalogu społecznościowego, zanim pozostawisz profil bez nadzoru.

Raport współtwórcy obejmuje kroki 2 i 3 na opisanym oprogramowaniu układowym — właśnie to odnotowuje `tested_firmware`.
