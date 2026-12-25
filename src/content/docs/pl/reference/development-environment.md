---
title: Środowisko programistyczne
description: Narzędzia do kompilacji aplikacji panelu, kompilacja w Dockerze i devcontainerze oraz informacje o podpisywaniu potrzebne autorom forków.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Kompiluj ha-paneld samodzielnie tylko wtedy, gdy chcesz współtworzyć projekt lub korzystać z forka. Aby poznać kod źródłowy, zobacz [przewodnik po kodzie w DeepWiki](https://deepwiki.com/panel-assistant/android).

Jeśli na panelu masz oficjalną aplikację, [przejdź na własną kompilację](#switch-between-the-official-app-and-your-own-build).

<a id="toolchain"></a>

## Zestaw narzędzi

W systemie macOS lub Windows użyj [Dockera](#docker) lub [devcontainera](#devcontainer). Aby kompilować bez nich, użyj komputera z systemem Linux i 64-bitowym procesorem Intel lub AMD. Zainstaluj:

- **JDK 17**
- Python 3
- Android SDK z **platformą 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 i CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Jeśli masz zainstalowanego Dockera, skrypt z katalogu [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) uruchamia kompilację w kontenerze.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Jeśli uruchamiasz skrypt wewnątrz kontenera korzystającego z zewnętrznego demona Dockera, najpierw przeczytaj uwagę o `HOST_WORKDIR` w `build.sh`.

Na komputerze z procesorem ARM, np. na Macu z układem Apple silicon, użyj devcontainera. Oprogramowanie do obsługi kontenerów musi umożliwiać uruchamianie programów dla procesorów Intel (x86-64), np. przez Rosettę.

## Devcontainer

Otwórz repozytorium w VS Code, wybierz **Otwórz ponownie w kontenerze**, a następnie wykonaj polecenia z sekcji [Zestaw narzędzi](#toolchain).

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Pomiar wydajności pulpitu z komputera

Informacje o codziennym użytkowaniu znajdziesz w sekcji [Wydajność](/pl/manage/performance/). Aby porównać wydajność pulpitu z filtrem encji i bez niego, użyj lokalnej kopii [repozytorium ha-paneld](https://github.com/panel-assistant/android).

Nie możesz wykonać tego porównania, jeśli na stronie **Konfiguruj** panelu brakuje opcji **Filtrowanie encji**. W takim przypadku filtrem zarządza Panel Assistant 1.1 i nie można go wyłączyć.

Jeśli panelem z aplikacją w wersji 1.1 zarządza Panel Assistant 1.1, na panelu musi być włączone **REST API**. W przeciwnym razie skrypt otrzyma błąd HTTP 403. Gdy **REST API** jest włączone, każdy w twojej sieci może korzystać z API bez hasła.

1. Jeśli panel wymaga **REST API**, włącz je w sekcji **Konfiguruj**, **System**. Zrób to bezpośrednio na panelu lub w Panel Assistant. Nie używaj strony internetowej panelu na innym komputerze.
2. Włącz **Filtrowanie encji** na stronie **Konfiguruj** i poczekaj, aż pulpit załaduje się ponownie. Otwórz widok, którego wydajność chcesz zmierzyć, a następnie wykonaj poniższe polecenie, podając adres swojego panelu:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Wyłącz **Filtrowanie encji** i poczekaj, aż pulpit załaduje się ponownie. Skrypt nie wykrywa zmiany widoku, więc zachowaj ten sam widok i obciążenie, a następnie wykonaj polecenie:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Porównaj oba wyniki:

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Przywróć poprzednie ustawienie opcji **Filtrowanie encji**. Jeśli na potrzeby pomiaru włączono **REST API**, wyłącz je ponownie.

Każdy pomiar domyślnie trwa trzy minuty, z 30-sekundową rozgrzewką i odpytywaniem co 10 sekund. Skrypt nigdy nie nadpisuje istniejącego pliku wynikowego. Pierwsze żądanie może utworzyć prywatny klucz instalacji w aplikacji panelu.

Skrypt odrzuca pomiar, jeśli:

- oczekiwany tryb filtrowania nie jest aktywny lub filtrowanie przechodzi w tryb awaryjny;
- podczas pomiaru zmienia się rewizja filtra, generacja renderera, kompilacja lub konfiguracja;
- po odrzuceniu nieważnych próbek pozostają mniej niż trzy próbki ogółem, mniej niż trzy próbki użycia CPU przez cały panel lub mniej niż trzy próbki użycia CPU przez natywny renderer.

Plik wynikowy zawiera dokładne powody odrzucenia. Skrypt może też odrzucić porównanie, jeśli różnią się panel, instancja Home Assistant, pulpit lub ustawienie istotne dla pomiaru.

Pomiary przeglądarki starsze niż 15 sekund są oznaczane jako zatrzymane i pomijane w podsumowaniach.

Liczba encji bez filtrowania pochodzi z ostatniej synchronizacji, a nie z odczytu na żywo.

Plik JSON pomija adresy URL panelu i Home Assistant, identyfikator panelu, ścieżkę pulpitu i identyfikatory encji.

<a id="signing"></a>

## Podpisywanie

Kompilacje debugowe nie wymagają konfiguracji podpisywania. Używają pliku `debug.keystore` z repozytorium lub twojego klucza, jeśli wskazano go w `keystore.properties`. Oficjalne wydania są podpisywane prywatnym kluczem projektu.

<a id="switch-between-the-official-app-and-your-own-build"></a>

### Przechodzenie między oficjalną aplikacją a własną kompilacją

Android odmawia instalacji aktualizacji podpisanej innym kluczem. Przejście między oficjalnym wydaniem, wydaniem podpisanym własnym kluczem a kompilacją debugową wymaga wcześniejszego odinstalowania aplikacji.

1. Utwórz pełną zaszyfrowaną kopię zapasową `.hpb`, wybierając **Pobierz kopię zapasową** w sekcji **Instalacja → Kopia zapasowa i przywracanie**. Sprawdź, czy plik został zapisany. Odinstalowanie usuwa profile, wyuczony stan i historię.
2. Przeczytaj sekcję dotyczącą twojego panelu na stronie [Zanim usuniesz ha-paneld](/pl/manage/removal-risks/).

   Na niektórych panelach po usunięciu aplikacji nie można już wrócić do ustawień Androida ani debugowania przez sieć. Ponowna instalacja może wtedy wymagać użycia metody odzyskiwania.

3. W Home Assistant wybierz **Konfiguruj → Usuń z tego panelu**. Nie uruchamiaj panelu ponownie, dopóki nie zainstalujesz drugiej kompilacji.

   Jeśli wolisz odinstalować aplikację przez ADB, wykonaj oba polecenia:

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   Pierwsze polecenie odbiera uprawnienia administratora urządzenia, które blokują odinstalowanie. Pomiń je, jeśli aplikacja nie jest aktywnym administratorem urządzenia. Jeśli `pm uninstall` zwróci błąd `DELETE_FAILED_DEVICE_POLICY_MANAGER`, wykonaj pierwsze polecenie, odczekaj sekundę i spróbuj ponownie.

4. Zainstaluj drugą kompilację, a następnie [przywróć kopię zapasową](/pl/manage/updates-and-recovery/) w sekcji **Instalacja → Przywróć**. Panel ponownie tworzy katalog encji i gromadzi historię zbliżeń oraz warunków otoczenia.

Aby wrócić do poprzedniej wersji, powtórz te kroki z nową kopią zapasową. W przypadku oficjalnej aplikacji zobacz [Ponowna instalacja na tym panelu](/pl/manage/removal-risks/#reinstalling-this-panel).

<a id="sign-your-own-builds"></a>

### Podpisywanie własnych kompilacji

1. Utwórz klucz:

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Skopiuj [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) do `keystore.properties` i uzupełnij plik. Od tej chwili `assembleRelease` podpisuje kompilację kluczem wydaniowym.

Jeśli publikujesz oznaczone tagami wydania forka przez GitHub Actions, musisz też:

- podać ten sam klucz w sekretach repozytorium zamiast w `keystore.properties`: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` i `ANDROID_KEY_PASSWORD`;
- zastąpić odcisk SHA-256 oficjalnego certyfikatu podpisującego odciskiem własnego certyfikatu we wszystkich miejscach w repozytorium (wyszukaj `ac619330`);
- zmienić wartość `RELEASE_REPOSITORY` w `.github/workflows/release.yml` tak, aby wskazywała twoje repozytorium.

Proces publikacji wydania odrzuca pliki APK podpisane jakimkolwiek innym kluczem.

:::danger
Nigdy nie dodawaj do repozytorium pliku `keystore.properties` ani pliku `.jks` (Git ignoruje oba pliki). Utwórz kopię zapasową magazynu kluczy i jego hasła. Bez nich nigdy więcej nie zaktualizujesz własnych kompilacji bez wcześniejszego odinstalowania aplikacji.
:::
