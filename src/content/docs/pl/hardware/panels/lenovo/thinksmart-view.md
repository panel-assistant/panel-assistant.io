---
title: Lenovo ThinkSmart View
description: Zgodność pulpitu zgłoszona przez właściciela oraz wyniki testów o ograniczonym zakresie dla Lenovo ThinkSmart View z LineageOS 8.1.
vendor: Lenovo
model: ThinkSmart View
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
      - Panel działa na społecznościowym obrazie LineageOS 8.1 z uprawnieniami root zamiast na oprogramowaniu układowym Lenovo. Panel Assistant nie obejmuje odblokowywania ani ponownego wgrywania oprogramowania układowego.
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

ThinkSmart View sprzedawano w wersjach Microsoft Teams i Zoom. Obie mają ten sam sprzęt i różne oprogramowanie do spotkań, dlatego opisano je na jednej stronie. Jeden właściciel zgłosił podstawową zgodność pulpitu na ThinkSmart View z wgranym LineageOS 8.1. Wyłączanie ekranu i wybudzanie wymagają importu [profilu społecznościowego](/pl/reference/profiles/community/lenovo-thinksmart-view/). Na jego stronie opisano kroki aktywacji i zamieszczono pełne wyniki. Raporty właściciela podają oddzielne wyniki dla poszczególnych elementów sterowania i czujników. Zakres ogranicza się do zgłoszonych testów i nie obejmuje niezależnych oględzin sprzętu ani oprogramowania układowego Lenovo.
