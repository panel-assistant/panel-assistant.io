---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Informacje o sprzęcie i konfiguracji profilu społecznościowego dostępnego tylko przez import dla Lenovo Smart Clock 2 (CD-24502F, Helios) z fabrycznym Androidem 10 Go.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Ten profil społecznościowy jest dostępny tylko przez import. Powstał na podstawie analizy statycznej fabrycznego firmware Lenovo Smart Clock 2 (`CD-24502F`, `Helios`, `1.2.2`). Projekt nie dołącza profilu do aplikacji, nie wybiera go automatycznie i nie zweryfikował go na sprzęcie. Panel Assistant nie dostarcza narzędzi do odblokowywania bootloadera, BROM/EDL ani flashowania.
:::

Lenovo Smart Clock 2 (`LenovoCD-24502F`, płyta `Helios`) to 4-calowy inteligentny zegar na blat z fabrycznym Androidem 10 Go (`QP1A.190711.020`, `ro.config.low_ram=true`), 1 GB RAM i wyłącznie 32-bitową przestrzenią użytkownika `armeabi-v7a`. Obudowa nie ma portu USB, a dane USB są przesyłane przez sprężynowe styki magnetycznej stacji dokującej z tyłu. Fabryczny firmware `user/release-keys` nie udostępnia `su`. Profil jest więc przeznaczony wyłącznie dla przygotowanej przez właściciela konfiguracji programu uruchamiającego i trybu kiosku bez roota.

|                              |                                                                                                                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sygnatura profilu            | model `lenovocd-24502f`                                                                                                                                             |
| SoC                          | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                    |
| Android                      | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                            |
| ABI przestrzeni użytkownika  | Wyłącznie 32-bitowy `armeabi-v7a` (`ro.product.cpu.abilist64` jest puste)                                                                                           |
| Wyświetlacz                  | 480×800 WVGA, 4 cale, `ro.sf.lcd_density=240`                                                                                                                       |
| RAM                          | 1 GB (`low_ram`)                                                                                                                                                    |
| Root                         | Brak (`su_form: none`, `app_can_su: false`)                                                                                                                         |
| Czujniki                     | Pomiar oświetlenia i zbliżenia w Androidzie z dwóch możliwych źródeł (`stk3x1x` / `ltr559`) oraz akcelerometr do włączania drzemki dotknięciem (`mc3416` / `da213`) |
| Fizyczne elementy sterujące  | Zwiększanie i zmniejszanie głośności oraz tylny suwak wyciszania mikrofonu aktywny w stanie niskim (`KEY_MICMUTE`, kod klawisza 248)                                |
| Kamera / przekaźniki / radia | Brak przedniej kamery (`camera: false`), wbudowanych przekaźników oraz radia Zigbee lub Thread                                                                      |
| Wyłączanie ekranu            | `brightness-zero` (zachowawcze ustawienie domyślne; fabryczny Android 10 Go obsługuje także standardowe usypianie Androida)                                         |

<a id="memory-webview-and-tls-trust"></a>

## Pamięć, WebView i zaufanie TLS

Przy 1 GB RAM i ograniczeniach pamięci Androida 10 Go rozbudowane pulpity Home Assistant lub jednoczesne użycie WebView i transmisji obrazu z kamery mogą spowodować zakończenie procesów z powodu braku pamięci. Korzystaj z lekkiego pulpitu, na przykład zegara nocnego lub kompaktowych kart kafelkowych dopasowanych do ekranu 480×800.

Wszystkie pliki APK, pakiety wbudowanego renderera i natywne programy pomocnicze muszą zawierać pliki wykonywalne `armeabi-v7a`, ponieważ 64-bitowe pliki `arm64-v8a` się nie uruchomią. Fabryczny AOSP `com.android.webview` na API 29 jest przestarzały. Systemowy magazyn CA zawiera `ISRG Root X1` (`6187b673.0`), ale nie `ISRG Root X2` (`8794b4e3.0`). Zaktualizuj `com.android.webview` dla `armeabi-v7a` (unikaj starszych kompilacji Bromite z regresjami obsługi odwrotnego proxy) lub użyj wbudowanego renderera dla `armeabi-v7a`.

<a id="vendor-packages"></a>

## Pakiety producenta

Jeżeli właściciel wybrał Panel Assistant jako program uruchamiający, następujące pakiety fabryczne można bezpiecznie wyłączyć lub ograniczyć ich działanie:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (odbiornik Cast)
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` i `AsseccoryOTA` (aktualizacje OTA stacji dokującej)

Pozostaw `com.google.oem` włączony, chyba że sprawdzisz, że dany egzemplarz go nie używa.

<a id="first-activation"></a>

## Pierwsza aktywacja

Użyj [procedury z katalogu społecznościowego](/pl/reference/profiles/community/), aby zaimportować, zweryfikować i aktywować `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` (w Panel Assistant 1.1), gdy ktoś może zobaczyć i dotknąć zegara. Po ponownym uruchomieniu:

1. Potwierdź, że strona profili pokazuje `Unofficial Lenovo Smart Clock 2 (CD-24502F)` jako aktywny profil i że aplikacja nie wraca do profilu Generic.
2. Sprawdź przyciemnianie, wyłączanie ekranu i wybudzanie w interfejsie panelu oraz w Home Assistant.
3. Potwierdź, że odczyty oświetlenia otoczenia i zbliżenia reagują na rzeczywiste zmiany. Sprawdź też przyciski głośności i tylny suwak wyciszania mikrofonu.
4. Przetestuj **Cofnij**, zanim pozostawisz profil bez nadzoru.
