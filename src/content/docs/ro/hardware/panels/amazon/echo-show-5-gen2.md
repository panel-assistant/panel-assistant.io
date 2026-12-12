---
title: Amazon Echo Show 5 (generația a 2-a, doar un raport despre utilizarea cu LineageOS)
description: Raportul unui proprietar despre LineageOS 18.1 pe Echo Show 5 din 2021. Panel Assistant nu a verificat funcționarea pe un dispozitiv, iar Fire OS din fabrică nu este acceptat de proiect.
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Doar raportul unui proprietar
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-28-generic
    source: https://github.com/panel-assistant/android/issues/28
    observed: '2026-07-10'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.0
      appBuild: '158'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: untested
        notes: Proprietarul a spus că aplicația a funcționat bine cu profilul Generic. Raportul nu descrie teste ale tabloului de bord, ale comenzilor tactile sau ale conexiunii la Home Assistant.
    limitations:
      - Raportul se referă la o singură imagine LineageOS 18.1 din comunitate. Panel Assistant nu oferă nicio metodă de instalare acceptată pe Fire OS din fabrică.
  - schemaVersion: 1
    id: android-28-profile
    source: https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989
    observed: '2026-07-15'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.2-rc1
      appBuild: '200'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: echo-show-5-gen2
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: Proprietarul a raportat un interval de la 10 la 255 pentru iluminarea de fundal în Android. Reducerea luminozității din Home Assistant nu a fost raportată separat.
      - behavior: light
        outcome: untested
        notes: Android raportează o intrare pentru lumina ambientală. Nu s-a stabilit dacă aceasta răspunde la schimbările reale de lumină.
      - behavior: proximity
        outcome: untested
        notes: Nu a fost raportat niciun senzor de proximitate.
      - behavior: leds
        outcome: untested
        notes: Nu a fost raportat niciun LED.
      - behavior: relays
        outcome: untested
        notes: Nu a fost raportat niciun releu.
    limitations:
      - Raportul de diagnostic al proprietarului din 12 iulie a arătat că profilul preliminar a identificat dispozitivul când încă era inclus în aplicație. Începând cu v0.9.5, profilul provizoriu este disponibil pentru import manual. Raportul este anterior acestui profil provizoriu.
      - Ambele rapoarte provin de la același proprietar, de pe același dispozitiv din generația a 2-a, din 2021, și cu aceeași imagine LineageOS.
---

Un proprietar a raportat că a rulat ha-paneld pe un Echo Show 5 (generația a 2-a, 2021, `cronos`) cu LineageOS 18.1. Proiectul încă nu a confirmat funcționarea pe un dispozitiv. Fire OS din fabrică nu este acceptat de proiect, iar raportul nu stabilește compatibilitatea ediției Kids sau a altor modele Echo Show.

Pentru un tablou de bord Home Assistant, recomandăm să alegeți alt panou. Dacă aveți deja acest Echo, consultați [profilul comunității și ghidul de cumpărare](/ro/reference/profiles/community/echo-show-5-gen2/) pentru observațiile proprietarului, limitele profilului provizoriu și opțiunile cu suport mai bine documentat.
