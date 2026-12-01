---
title: Echo Show 5 Gen 2 (LineageOS)
description: 'Notatki o profilu społeczności opartym na danych z urządzenia Amazon Echo Show 5 Gen 2 jednego ze współtwórców, w którym fabryczny system zastąpiono LineageOS 18.1.'
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

:::caution
To profil społeczności przeznaczony wyłącznie do importu. Opiera się na raporcie diagnostycznym jednego ze współtwórców w zgłoszeniu GitHub [#28](https://github.com/panel-assistant/android/issues/28). Opis dotyczy urządzenia tego użytkownika po wymianie fabrycznego oprogramowania na LineageOS 18.1, a nie egzemplarza w stanie fabrycznym. Na fabrycznym systemie Fire OS nie można uruchomić ha-paneld. Projekt nie dołącza tego profilu, nie wybiera go automatycznie ani go nie weryfikuje.
:::

Opisywane urządzenie z 2021 roku to inteligentny wyświetlacz o przekątnej 5,5 cala. Wgrany w miejsce fabrycznego oprogramowania system podaje nazwę kodową urządzenia `cronos` oraz model `Amzn Echo Show 5 (2nd Generation)`. Profil społeczności wymaga obu tych wartości w tej samej grupie dopasowania. Zakres profilu można rozszerzyć dopiero wtedy, gdy kolejny raport diagnostyczny potwierdzi rzeczywisty wariant oprogramowania układowego.

|                            |                                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| Sygnatura profilu          | urządzenie `cronos` oraz model `Amzn Echo Show 5 (2nd Generation)`                                  |
| SoC                        | MediaTek MT8163, cztery rdzenie                                                                     |
| Android                    | LineageOS 18.1 / Android 11 (API 30), userdebug                                                     |
| ABI                        | armeabi-v7a (32-bitowa przestrzeń użytkownika)                                                      |
| Wyświetlacz                | 960×480 przy 195 dpi, 5,5 cala                                                                      |
| RAM / pamięć masowa        | 1 GB / 8 GB                                                                                         |
| Root                       | `su` w postaci typowej dla Androida, dostępne dla aplikacji w jedynej opisanej kompilacji LineageOS |
| Czujniki                   | zgłoszono czujnik oświetlenia otoczenia; nie zgłoszono czujnika zbliżeniowego systemu Android       |
| LED / przekaźniki / Zigbee | nie zgłoszono żadnych                                                                               |
| Systemowy WebView          | zgłoszono LineageOS WebView 146                                                                     |

## Zakres profilu

Profil [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) wybiera wyłącznie mechanizmy już wbudowane w wersję aplikacji na Androida: standardowe wygaszanie ekranu przez regulację jasności, wykrywanie oświetlenia otoczenia przez Androida oraz opisaną w raporcie postać `su` typową dla Androida. Nie deklaruje żadnych działań dotyczących diod RGB, przekaźników, modułu radiowego, przycisków sprzętowych, regulatora częstotliwości procesora ani gęstości ekranu.

Deklaracja dostępu root dokumentuje obserwacje z jednego obrazu systemu i nie nadaje uprawnień. Po aktywacji i ponownym uruchomieniu sterownik musi sprawdzić, czy ścieżka dostępu jest faktycznie dostępna. Jeśli jej brakuje lub jest zablokowana, pozostaje niedostępna. Nie świadczy to o zgodności systemu wgranego z innego obrazu.

## Ograniczenia

- Odblokowywanie, ponowne wgrywanie systemu, odzyskiwanie i utrzymywanie społecznościowego obrazu LineageOS wykraczają poza zakres projektu ha-paneld. Nie udostępniamy tu instrukcji instalacji ani obrazów odzyskiwania.
- Profil nie opisuje urządzenia Echo Show 5 pierwszej generacji ani żadnej generacji Echo Show 8.
- Zgłoszony węzeł `/sys/class/leds/lcd-backlight` nie stanowi dowodu na istnienie obsługiwanego mechanizmu zapisu sterującego sprzętowym podświetleniem. Sterowanie ekranem nadal korzysta ze zwykłej ścieżki regulacji jasności systemu Android.
- Zgłoszona minimalna jasność 10 odpowiada ogólnemu dolnemu progowi jasności, którego ha-paneld używa, by obraz pozostał widoczny. Ta wartość nie wyznacza ograniczenia sprzętowego.

Skorzystaj z [procedury katalogu społeczności](/pl/reference/profiles/community/), aby zaimportować i zweryfikować YAML. Przejrzyj świeży raport diagnostyczny z panelu i po ponownym uruchomieniu potwierdź każdą oczekiwaną funkcję, zanim zaczniesz polegać na jego działaniu bez nadzoru.
