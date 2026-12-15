---
title: Lenovo ThinkSmart View
description: Zgodność pulpitu zgłoszona przez właściciela oraz wyniki testów o ograniczonym zakresie dla Lenovo ThinkSmart View z LineageOS 15.1 (Android 8.1).
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 cali 1280×800
root: Brak w fabrycznym firmware Lenovo (wersja Teams lub Zoom); LineageOS 15.1 userdebug zainstalowany przez właściciela zapewnia root i sieciowe ADB
webview_ships_with: 'Przestarzały AOSP System WebView w LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Maksymalnie Chromium 138 na Androidzie 8.1 (com.android.webview, wyłącznie 32-bitowy armeabi-v7a)'
requires_custom_os: true
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-130-generic
    source: https://github.com/panel-assistant/android/issues/130
    observed: '2026-08-29'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Właściciel zgłosił, że wszystko działało poza wyłączaniem ekranu. Nie potwierdzono osobno działania obsługi dotykowej.
      - behavior: brightness
        outcome: works
        notes: Przyciemnianie działało po przyznaniu uprawnienia do modyfikowania ustawień systemowych.
      - behavior: sleep-wake
        outcome: fails
        notes: W profilu Generic przy jasności ustawionej na zero pulpit pozostawał widoczny i podświetlony. To oprogramowanie układowe nie umożliwia sterowania podświetleniem w celu wyłączenia ekranu.
    limitations:
      - Panel działa na społecznościowym obrazie LineageOS 15.1 (Android 8.1) z uprawnieniami root zamiast na oprogramowaniu układowym Lenovo. Panel Assistant nie obejmuje odblokowywania ani ponownego wgrywania oprogramowania układowego.
  - schemaVersion: 1
    id: android-130-community-profile
    source: https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655
    observed: '2026-09-09'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: unknown
      appBuild: unknown
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.lenovo-thinksmart-view-lineageos
      revision: unknown
    results:
      - behavior: sleep-wake
        outcome: works
        notes: Z profilem społecznościowym Home Assistant mógł przyciemnić panel, całkowicie wyłączyć ekran, a następnie go wybudzić. Dotyk nie wybudza panelu. Wybudza go dowolny z dwóch przycisków głośności.
      - behavior: light
        outcome: untested
        notes: Android zgłasza czujnik światła otoczenia. Brak informacji o reakcji na rzeczywistą zmianę oświetlenia.
      - behavior: proximity
        outcome: untested
        notes: Android zgłasza czujnik zbliżeniowy. Brak informacji o jego reakcji.
      - behavior: microphone
        outcome: untested
        notes: Działania nie potwierdzono na tym oprogramowaniu układowym. Profil pozostawia mikrofon wyłączony.
    limitations:
      - Wyniki dotyczą panelu i kompilacji oprogramowania układowego jednego właściciela. Profil wymaga importu i nie jest wybierany automatycznie.
      - Nie ustawiaj na panelu kodu PIN, wzoru ani hasła. Na zabezpieczonym panelu funkcja wyłączania ekranu przyciemnia go bez przechodzenia w tryb uśpienia.
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

ThinkSmart View sprzedawano w wersjach Microsoft Teams i Zoom. Obie mają ten sam sprzęt i różne oprogramowanie do spotkań, dlatego opisano je na jednej stronie. Jeden właściciel zgłosił podstawową zgodność pulpitu na ThinkSmart View z wgranym LineageOS 15.1 (Android 8.1). Wyłączanie ekranu i wybudzanie wymagają importu [profilu społecznościowego](/pl/reference/profiles/community/lenovo-thinksmart-view/). Na jego stronie opisano kroki aktywacji i zamieszczono pełne wyniki. Raporty właściciela podają oddzielne wyniki dla poszczególnych elementów sterowania i czujników. Zakres ogranicza się do zgłoszonych testów i nie obejmuje niezależnych oględzin sprzętu ani oprogramowania układowego Lenovo.

<a id="stock-firmware-limits"></a>

## Ograniczenia fabrycznego oprogramowania

Fabryczny firmware Lenovo ThinkSmart View jest ograniczony do dedykowanego klienta spotkań (Microsoft Teams w wersji Teams lub Zoom w wersji Zoom) i nie udostępnia zwykłej metody instalacji aplikacji Android. Fabryczny firmware nie jest obsługiwany w obu wersjach. Panel Assistant nie udostępnia instrukcji odblokowania programu rozruchowego, flashowania ani instalowania niestandardowego systemu operacyjnego. Rewizja profilu `0.4.0` (dla aplikacji panelu 1.1.0+) dodaje warunek `ro.lineage.device=starfire`, więc fabryczny firmware Lenovo nigdy nie pasuje (podlinkowany szkic `0.3.0` w `main` dopasowuje model i urządzenie bez tego warunku LineageOS).

<a id="models-and-board-identity"></a>

## Modele i identyfikacja płyty

- **Nazwy handlowe i identyfikator modelu:** Lenovo ThinkSmart View (`CD-18781Y`, sprzedawany w wersjach Microsoft Teams i Zoom).
- **Identyfikacja płyty w LineageOS:** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Zbadany społecznościowy firmware:** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

<a id="owner-provisioned-tier-hardware-reference"></a>

## Informacje o sprzęcie dla urządzeń przygotowanych przez właściciela

Poniższe szczegóły sprzętowe pochodzą z analizy statycznej społecznościowego obrazu LineageOS 15.1 oraz powyższego raportu jednego właściciela; elementów nieoznaczonych w raportach jako działające nie zweryfikowano na działającym sprzęcie.

- **SoC i ABI:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, SELinux w trybie permissive), **wyłącznie 32-bitowa przestrzeń użytkownika `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a`; `abilist64` jest puste). Pliki binarne 64-bitowe (`arm64-v8a`) nie mogą działać.
- **Limit środowiska WebView:** Konfiguracja platformy Android 8.1 dopuszcza tylko `com.android.webview` (`com.google.android.webview` jest odrzucane przez systemową listę dozwolonych pakietów); limit dla API 27 to Chromium 138.
- **Ekran, podświetlenie i wyłączanie ekranu:** Pojemnościowy ekran dotykowy Goodix (`gt9xx-i2c@14`), 8,0 cali, 1280×800 (`ro.sf.lcd_density=260`). Jasność używa standardowego `Settings.System.screen_brightness` (`0`–`255`) z uprawnieniem **Modyfikowanie ustawień systemu**. Ponieważ przy zerowej jasności Androida ekran nadal widocznie świeci, rzeczywiste wyłączenie ekranu używa `KEYCODE_SLEEP` przez metodę `keyevent` profilu społecznościowego; dotyk nie wybudza lokalnie, a fizyczny przycisk głośności tak. Nie ustawiaj kodu PIN, wzoru ani hasła blokady ekranu.
- **Czujniki:** Czujniki oświetlenia otoczenia, zbliżeniowy i IMU są udostępniane przez Android `SensorManager` (`sensors.qcom` i `/sys/devices/iio:device*`), lecz odczyty na działającym urządzeniu nie zostały scharakteryzowane w raportach właścicieli.
- **Przyciski, kamera i dźwięk:** Fizyczne przyciski są mapowane przez standardowe układy klawiszy (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`); przednia kamera 5 MP z fizyczną przesuwną osłoną przez Android `Camera2`; macierz dwóch mikrofonów ze sprzętowym wyciszeniem i głośnik 10 W przez standardowe interfejsy audio Android (przechwytywanie kamery i mikrofonu pozostaje niezweryfikowane w społecznościowej kompilacji).
- **Temperatura i debugowanie:** Standardowe linuksowe strefy termiczne w `/sys/class/thermal/thermal_zone*/temp` (tysięczne stopnia C); LineageOS 15.1 zawiera sieciowe ADB (`service.adb.tcp.port=5555`), gdy właściciel włączy je w opcjach programisty.
- **Niedostępne:** Instalacja na fabrycznym systemie, wykonywanie plików 64-bitowych (`arm64-v8a`), wbudowane przekaźniki oraz sprzęt radiowy Zigbee lub Thread.
