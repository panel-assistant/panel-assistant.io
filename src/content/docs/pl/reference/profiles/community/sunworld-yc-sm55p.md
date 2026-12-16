---
title: Sunworld YC-SM55P
description: Notatki z ustaleń dotyczących profilu społecznościowego dla 5,5-calowego panelu Sunworld YC-SM55P jednego ze współtwórców z płytą Portworld P76S01.
sourceCommit: 9ed23605515042202889b6c00a0373444df17a42
---

:::caution
To profil społecznościowy dostępny wyłącznie przez import, oparty na raporcie diagnostycznym jednego ze współtwórców i obrazie oprogramowania układowego dostawcy przekazanym przez GitHub [#129](https://github.com/panel-assistant/android/issues/129). Projekt nie dołącza go do dystrybucji, nie wybiera go automatycznie ani go nie weryfikuje.
:::

Zgłoszony panel jest sprzedawany jako 5,5-calowy Sunworld YC-SM55P i korzysta z płyty Portworld YC-P76S01. Działa na nim Android 14 na układzie Rockchip RK3576S, a jego właściciel uzyskał uprawnienia root za pomocą Magisk. Przekazany obraz oprogramowania dostawcy potwierdza zastosowaną płytę oraz sprzęt wyświetlacza, obsługi dotyku i przycisków bez polegania wyłącznie na uruchomionym systemie Android. Ta sama rodzina płyt P76S01 jest używana w 8-calowym **YC-SM08P** (`P76S01-…-SM08P-…`, sprzedawanym także jako Wiren Board „Wall panel 8 inches Portworld”, ALLNET „Touch Display Tablet 8 Zoll” i herry-24 „Android Panel 8 Zoll POR-Serie”). Ma on tę samą identyfikację kompilacji `rk3576s_u`, wyłącznie 64-bitową przestrzeń użytkownika `arm64-v8a`, dopuszcza tylko WebView `com.google.android.webview` i ma wejście wykrywania ruchu `/sys/ex_ctl/human` aktywne w stanie niskim.

|                                       |                                                                                                                                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Sygnatura profilu                     | model `rk3576s_u`, urządzenie `rk3576s_u` i wersja produktu `1.0.0` (w Panel Assistant 1.1 dołączony profil `sunworld-p76s01` dopasowuje `P76S01-*`)                                             |
| Warianty                              | 5,5-calowy `YC-SM55P` (`P76S01-…-55P-…`) i 8-calowy `YC-SM08P` (`P76S01-…-SM08P-…`)                                                                                                              |
| SoC                                   | Rockchip RK3576S, cztery rdzenie Cortex-A72 oraz cztery rdzenie Cortex-A53                                                                                                                       |
| Android                               | Android 14 (API 34), userdebug                                                                                                                                                                   |
| Zgłoszone oprogramowanie układowe     | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                                                                |
| Zbadany obraz oprogramowania dostawcy | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                                                    |
| Wyświetlacz                           | 720×1280, 5,5 cala; logiczna gęstość 240 dpi na zgłoszonym panelu                                                                                                                                |
| RAM / pamięć masowa                   | 3,8 GB / 62,5 GB na zgłoszonym panelu                                                                                                                                                            |
| Root                                  | Magisk zainstalowany przez właściciela; według raportu dostępne dla aplikacji `su` w stylu systemu Android i pomocnik uprawnień root ha-paneld były aktywne                                      |
| Dotyk / przyciski                     | Pojemnościowa obsługa dotyku CHSC i standardowe przyciski głośności systemu Android                                                                                                              |
| Wejście wykrywania ruchu              | `/sys/ex_ctl/human` (aktywne w stanie niskim: `"0"` = wykryto ruch, `"1"` = brak ruchu. Surowe odczyty kończą się na `\n\0`, w tym bajtem NUL, który należy usunąć wraz z białymi znakami ASCII) |
| LED                                   | Brak diody RGB LED panelu. Dioda LED aktywności eMMC obsługiwana przez oprogramowanie układowe nie jest oświetleniem panelu przeznaczonym dla użytkownika i pozostaje bez zmian                  |
| Wyłączanie ekranu                     | `brightness-zero`; potwierdzono podświetlenie sterowane PWM, ale nie przetestowano sposobu rzeczywistego wyłączania zasilania panelu                                                             |

## Dlaczego jest dostępny wyłącznie przez import

Oprogramowanie układowe identyfikuje się jako `rk3576s_u` z wersją produktu `1.0.0`. Są to ogólne wartości kompilacji Rockchip, a nie unikatowa sygnatura produktu detalicznego, więc dołączenie tego profilu do dystrybucji groziłoby jego wybraniem na innym panelu P76S01. Ręczny import pozostawia ten wybór właścicielowi, który może potwierdzić, jaki produkt ma przed sobą. W Panel Assistant 1.1 dołączony profil `sunworld-p76s01` dopasowuje zarówno `YC-SM55P`, jak i `YC-SM08P` do prefiksu nazwy kompilacji `P76S01-` właściwego dla płyty.

Profil celowo nie deklaruje fizycznej gęstości pikseli wyświetlacza. Oferta detaliczna podaje przekątną 5,5 cala, ale wymiary panelu zapisane w oprogramowaniu układowym wydają się ogólnymi danymi płyty, a nie wiarygodnym pomiarem gotowego produktu.

## Sprzęt wymagający jeszcze potwierdzenia

Obraz oprogramowania dostawcy zawiera wpisy drzewa urządzeń dla czujnika temperatury i wilgotności AHT20, czujnika światła i zbliżenia EM3071x oraz kamery GC2145. Odpowiadające im wpisy pojawiają się również na działających magistralach I2C, ale węzeł drzewa urządzeń nie dowodzi, że dany komponent jest zamontowany, udostępniony systemowi Android lub możliwy do wykorzystania przez ha-paneld. Zgłaszający twierdzi, że gotowy produkt nie ma kamery ani czujnika zbliżenia, dlatego ten szkic nie deklaruje żadnego z tych opcjonalnych urządzeń.

Firmware zawiera też narzędzie Portworld `com.portworld.humansensor` (`BodyInductionService`), które odczytuje `/sys/ex_ctl/human` co 2 sekundy i usypia ekran 30 sekund po ustaniu ruchu, jeśli `persist.sys.humansensor.switch=true`. Test na działającym sprzęcie `YC-SM08P` potwierdza, że `/sys/ex_ctl/human`, aktywne w stanie niskim, zwraca `"0\n\0"` (wykryto ruch) lub `"1\n\0"` (brak ruchu), z końcowym bajtem NUL (`0x00`). W Panel Assistant 1.1 aplikacja panelu usuwa ten bajt wraz z białymi znakami ASCII. Pozostaw `persist.sys.humansensor.switch=false` albo wyłącz `com.portworld.humansensor`, gdy za wybudzanie i usypianie ekranu odpowiada Panel Assistant.

## Pierwsza aktywacja

Postępuj zgodnie z [procedurą katalogu społecznościowego](/pl/reference/profiles/community/) dla zainstalowanej wersji, aby sprawdzić i wypróbować [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml). Przy panelu musi być ktoś, kto może go widzieć i dotykać. Po powrocie aplikacji panelu:

1. Potwierdź, że uruchomiony profil to `Unofficial Sunworld YC-SM55P (P76S01)` w wypróbowanej rewizji. Sprawdź, czy aplikacja nie przywróciła poprzedniego profilu.
2. Sprawdź jasność, wyłączanie ekranu i wybudzanie dotykiem zarówno z interfejsu panelu, jak i z Home Assistant.
3. Sprawdź przyciski głośności, odtwarzanie dźwięku i mikrofon, jeśli egzemplarz detaliczny jest w niego wyposażony.
4. Zapisz, czy dane o oświetleniu otoczenia, zbliżeniu, temperaturze, wilgotności lub dane z kamery są fizycznie dostępne. Wpis urządzenia na magistrali I2C nie dowodzi, że jest ono zamontowane.
5. Gdy ktoś nadal jest przy panelu, sprawdź i przetestuj odzyskiwanie, zanim zaczniesz polegać na profilu bez nadzoru. W wydanej aplikacji panelu 1.0 użyj **<span lang="en">Rollback</span>** na karcie **<span lang="en">Profile</span>**, gdy ta opcja jest dostępna. W kompilacjach rozwojowych Panel Assistant 1.1 ze zgodną aplikacją panelu wybierz panel testowy w **<span lang="en">Panel tools</span>** i sprawdź **<span lang="en">Recovery</span>**. Centralne przypisanie lub zasada profilu domyślnego może nadpisać odzyskiwanie lub je uniemożliwić.

Dodaj kompilację firmware do `tested_firmware` dopiero po przetestowaniu dokładnej rewizji na tej kompilacji i zapisaniu wyniku. Deklaruj opcjonalne urządzenie tylko wtedy, gdy test na żywo potwierdzi, że jest zamontowane i użyteczne.
