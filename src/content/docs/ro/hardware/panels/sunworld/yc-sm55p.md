---
title: Sunworld YC-SM55P
description: Conectează un Sunworld YC-SM55P la Panel Assistant și află ce a confirmat un proprietar că funcționează.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 inchi, 1280 × 720
support: Testat de comunitate
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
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
        notes: Proprietarul a raportat că tabloul de bord funcționează cu profilul Generic. Motorul de randare integrat a raportat starea rendered. Interacțiunea prin atingere nu a fost confirmată separat.
      - behavior: proximity
        outcome: not-fitted
        notes: Proprietarul a confirmat că panoul nu are senzor de proximitate.
      - behavior: leds
        outcome: not-fitted
        notes: Proprietarul a raportat că panoul nu are LED-uri colorate.
    limitations:
      - Raportul se referă la profilul Generic. Publicarea ulterioară a unui profil al comunității nu dovedește că acesta a fost activat sau că acceptă componentele panoului.
      - Vândut sub numele Sunworld YC-SM55P, cu placă Portworld P76S01. Identificatorul brut al modelului din Android este rk3576s_u.
      - Proprietarul a confirmat că panoul nu are cameră. Prezența componentelor fizice nu poate fi stabilită doar din declarațiile firmware-ului.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Accesul inițial pentru depanare

1. Conectează panoul la Wi-Fi sau Ethernet și află adresa IP din Setări.
2. În Panel Assistant, alege **Adaugă un panou din rețeaua ta** și introdu adresa fără port. Aplicația încearcă automat portul 5555.

Sau folosește un cablu USB de date și [programul de instalare USB](/ro/install/install-over-usb/). Poziția portului USB pe carcasă nu este documentată aici.

Versiunea examinată rulează Android 14: `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`. Depanarea prin USB și ADB prin rețea pe portul TCP 5555 sunt activate din fabrică.

Dacă depanarea este dezactivată pe panoul tău, apasă de șapte ori pe **Setări → Despre tabletă → Numărul versiunii**. Apoi deschide **Sistem → Opțiuni pentru dezvoltatori** și [activează depanarea](/ro/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Dacă panoul se blochează, vezi [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Ce funcționează

Un proprietar a raportat că tabloul de bord funcționează pe Android 14 cu profilul Generic. Comenzile și senzorii sunt enumerați în raportul proprietarului de mai sus. Rezultatele pot diferi la alte versiuni de firmware.

<a id="before-you-buy"></a>

## Înainte de a cumpăra

Întreabă vânzătorul ce versiune de Android vei primi. Unele oferte includ Android 11 sau 13, versiuni care nu au fost verificate.

[O ofertă de pe AliExpress](https://www.aliexpress.com/item/1005012430488902.html), consultată în noiembrie 2026, indică următoarele:

- ecran IPS, fără cameră
- două microfoane, difuzor de 1 W
- mufă de rețea RJ45; doar titlul menționează RS485
- alimentare la 12 V c.c. sau prin Ethernet
