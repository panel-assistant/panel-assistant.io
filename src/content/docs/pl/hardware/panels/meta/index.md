---
title: Rodzina Meta Portal
description: Które modele Meta Portal współpracują z Panel Assistant, jak je odróżnić i co warto wiedzieć przed zakupem używanego urządzenia.
vendor: Meta
panelIndex: true
sidebar:
  label: Przegląd
  order: 0
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Jeśli planujesz zakup, szukaj modelu **Portal 10" (2. generacja)** o oznaczeniu **WD50JM**. To jedyny Portal, który przetestowaliśmy. Musisz pozostać zalogowany na koncie Meta. Najpierw przeczytaj sekcję [Przed zakupem](/pl/hardware/panels/meta/portal-10-gen2/#before-you-buy), bo domyślnie po ponownym uruchomieniu urządzenia znika połączenie do debugowania (ADB) używane podczas konfiguracji.

<a id="models-and-support"></a>

## Modele i zakres obsługi

| Model                                                                     | Rok premiery | Ekran                                        | Android | Nazwa kodowa urządzenia              | Obsługa w Panel Assistant                                                            |
| ------------------------------------------------------------------------- | ------------ | -------------------------------------------- | ------- | ------------------------------------ | ------------------------------------------------------------------------------------ |
| **[Portal 10" (2. generacja)](/pl/hardware/panels/meta/portal-10-gen2/)** | 2019         | 10,1 cala, 1280×800                          | 10      | `omni` (potwierdzona w pomiarach)    | **Wstępna**. Przetestowano jeden egzemplarz                                          |
| [Portal Mini](/pl/hardware/panels/meta/portal-mini/)                      | 2019         | 8 cali, 1280×800                             | 10      | `omni` (relacja jednego właściciela) | Model nieprzetestowany. Profil rodziny                                               |
| [Portal+ (2. generacja)](/pl/hardware/panels/meta/portal-plus-gen2/)      | 2021         | 14 cali, 2160×1440                           | 10      | `cipher` (zgłoszenie społeczności)   | Model nieprzetestowany. Profil rodziny                                               |
| [Portal Go](/pl/hardware/panels/meta/portal-go/)                          | 2021         | 10,1 cala, 1280×800, zasilanie akumulatorowe | 10      | `terry` (zgłoszenie społeczności)    | Model nieprzetestowany                                                               |
| [Portal (1. generacja)](/pl/hardware/panels/meta/portal-gen1/)            | 2018         | 10,1 cala, 1280×800                          | 9       | `aloha` (relacje właścicieli)        | Model nieprzetestowany. Według relacji ma czujnik światła, ale nie ma czujnika ruchu |
| [Portal+ (1. generacja)](/pl/hardware/panels/meta/portal-gen1/)           | 2018         | 15,6 cala, 1920×1080, obrotowy               | 9       | `aloha` (relacje właścicieli)        | Model nieprzetestowany                                                               |
| Portal TV                                                                 | 2019         | Bez ekranu, podłączany do telewizora         | 9       | `ripley` (relacje właścicieli)       | **Brak obsługi** ze względu na brak własnego ekranu i obsługi dotyku                 |

Profile urządzeń Portal wymagają aplikacji panelu w wersji 1.0 lub nowszej. Działania profili z wersji 1.1 nie potwierdzono jeszcze na żadnym urządzeniu. Informacje o nieprzetestowanych modelach pochodzą od Meta i z publicznie dostępnych relacji.

<a id="set-up-a-portal"></a>

## Konfiguracja urządzenia Portal

:::caution
**Nie wylogowuj się z konta Meta ani nie wyłączaj aplikacji konfiguracyjnej Meta.** Po usunięciu konta i wyłączeniu tej aplikacji na testowanym urządzeniu Portal zniknął przełącznik ADB. Przywrócił go dopiero [reset sprzętowy](/pl/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset), który usuwa wszystkie dane.
:::

Te kroki zadziałały na modelu 10" (2. generacja). Na pozostałych modelach ich nie sprawdziliśmy. [Meta opisuje przełącznik ADB](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) dla każdego modelu.

W kroku 3 Panel Assistant próbuje wyłączyć weryfikator pakietów Androida na urządzeniach Portal zgłaszających `omni` lub `aloha`. Od wersji 1.1.0-rc2 robi to również na urządzeniach `cipher` i `terry`. We wcześniejszych wersjach te modele mogą odrzucać aktualizacje aplikacji. Po wyłączeniu weryfikatora Android pomija sprawdzanie, czy aplikacje i aktualizacje są podpisane przez Meta.

Opcja **Usuń z tego panelu** próbuje przywrócić to ustawienie przez ADB w sieci. Jeśli się to nie uda, usuwanie może być kontynuowane.

1. Podczas konfiguracji zaloguj się na konto Meta przez Facebook, bo w naszych próbach WhatsApp nie zadziałał. Jeśli możesz, odrzuć propozycję pobrania oprogramowania układowego, bo Meta nie podaje sposobu powrotu do poprzedniej wersji.
2. Otwórz **Ustawienia › Debugowanie** i dotknij [**ADB włączone**](/pl/hardware/panels/meta/portal-10-gen2/#enabling-adb). Jeśli pojawi się prośba o PIN, wpisz ten ustawiony dla konta Meta podczas konfiguracji.
3. Zainstaluj aplikację panelu z poziomu Home Assistant za pomocą [instalatora USB](/pl/install/install-over-usb/).

<a id="how-to-tell-which-model-you-have"></a>

## Jak ustalić model

Na etykiecie modelu 10" (2. generacja) szukaj oznaczenia **WD50JM**. Sprzedawcy często opisują wszystkie generacje jako „Portal”. Starszy Portal (1. generacja) ma ekran tej samej wielkości, ale nie ma trójpozycyjnego suwaka prywatności.

W przypadku innych modeli porównaj ekran z danymi w [powyższej tabeli](#models-and-support).

Po instalacji w [danych diagnostycznych](/pl/manage/troubleshooting/) aplikacji panelu zobaczysz, który profil wybrała. Nazwa kodowa znajduje się w nawiasach na końcu wiersza `Device=`. Według właścicieli oba modele pierwszej generacji mają nazwę kodową `aloha`, więc aplikacja sprawdza też nazwę sprzętu.

| Dane zgłaszane przez Androida                                      | Profil                                                                |
| ------------------------------------------------------------------ | --------------------------------------------------------------------- |
| Model **Portal** i urządzenie `omni`                               | [Portal 10" (2. generacja)](/pl/hardware/panels/meta/portal-10-gen2/) |
| `terry`                                                            | Portal Go, od wersji 1.1                                              |
| Sprzęt `ohana`                                                     | Portal (1. generacja), od wersji 1.1                                  |
| Urządzenie i sprzęt `aloha`                                        | Portal+ (1. generacja), od wersji 1.1                                 |
| Każdy inny przypadek `omni`, `aloha` lub `ohana`, a także `cipher` | Rodzina Meta Portal                                                   |
| Wszystkie inne przypadki, w tym `ripley`                           | [Ogólny](/pl/install/supported-panels/#every-other-android-panel)     |

Profil rodziny umożliwia całkowite wyłączenie ekranu. Aplikacja panelu sama sprawdza, czy urządzenie ma kamerę, mikrofon i czujnik światła.

Jeśli masz nieprzetestowany model, [prześlij nam](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) jego nazwę kodową i profil.

<a id="limits-to-expect"></a>

## Jakich ograniczeń się spodziewać

- **Uprawnienia roota nie są potrzebne.** Urządzenia Portal z fabrycznym oprogramowaniem ich nie mają. Jeśli podczas [aktualizacji](/pl/hardware/panels/meta/portal-10-gen2/#updates) aplikacji panelu na ekranie pozostanie monit Androida o instalację, dotknij **Zainstaluj**.
- **Podgląd zdalny:** od wersji 1.1 możesz z poziomu Home Assistant oglądać wbudowany pulpit i dotykać jego elementów, gdy jest wyświetlany na panelu. Inne ekrany wymagają uprawnień roota lub Androida 11. Testowany Portal nie ma ani jednego, ani drugiego.
- **Tylko Meta może zaktualizować WebView** w sprawdzonym przez nas fabrycznym oprogramowaniu układowym. Testowany Portal miał fabrycznie Chromium **131**. W listopadzie 2026 r. Meta zaktualizowała go do wersji **138**.
- **Projekt Chromium nie udostępnia już poprawek bezpieczeństwa dla wersji 138.** Nie znamy żadnego przypadku awarii pulpitu spowodowanej przez tę wersję. Nie zweryfikowaliśmy wersji WebView na innych modelach.
- [Meta zakończyła sprzedaż urządzeń Portal w 2022 roku](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Z czasem należy się spodziewać, że kolejne usługi Meta, a być może także logowanie, przestaną działać. Aplikacja panelu nie zależy od tych usług.
- **Tylko Meta ma kontrolę nad kontem**, a od niego zależy dostęp do przełącznika ADB. Konto jest też potrzebne do konfiguracji po przywróceniu ustawień fabrycznych.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 i metoda konfiguracji opracowana przez społeczność

Panel Assistant nie potrzebuje tej metody ani z niej nie korzysta. Próby jej użycia mogą spowodować zawieszenie lub ponowne uruchomienie urządzenia.

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) to luka w jądrze Linuksa, która może umożliwić złośliwej aplikacji przejęcie kontroli nad urządzeniem. [Wagę luki oceniono jako wysoką](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json). Ocena według CVSS 3.1 wynosi **7,8**.

W ramach [badań społeczności](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) wykorzystano tę lukę do uzyskania tymczasowych podwyższonych uprawnień na urządzeniach Portal. Według informacji z 29 października 2026 r. autor [przetestował następujące kompilacje](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models):

| Model                                  | Kompilacja oprogramowania układowego |
| -------------------------------------- | ------------------------------------ |
| Portal i Portal+ (1. generacja)        | `1041515800015050`                   |
| Portal 10" (2. generacja), Portal Mini | `3051355900018050`                   |
| Portal+ (2. generacja)                 | `4051355900018050`                   |
| Portal Go                              | `5051355900018050`                   |

Nie przetestowaliśmy tych kompilacji. Na innych kompilacjach ta metoda może nie działać.

- **Zalecany przez autora wariant konfiguracji `kiosk` zastępuje Panel Assistant.** Instaluje inną aplikację jako ekran główny i właściciela urządzenia (Device Owner), usuwa konta Meta i wyłącza usługi.
- **Ta metoda nie usuwa luki.** W ramach badań nie ustalono, jak zaktualizować WebView.

<a id="firmware"></a>

## Oprogramowanie układowe

Kompilacje, pliki do pobrania z serwerów Meta i kopie w Internet Archive. Linki do serwerów Meta mogą wygasnąć.

- [Portal (1. generacja)](/pl/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1. generacja)](/pl/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2. generacja)](/pl/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/pl/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2. generacja)](/pl/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/pl/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/pl/hardware/firmware/builds/meta-portal-tv/).

<a id="also-sold-as"></a>

## Inne nazwy handlowe

Facebook Portal, Portal Plus.
