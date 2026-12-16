---
title: Sunworld YC-SM55P
description: Compatibilitatea tabloului de bord, raportată de un proprietar de Sunworld YC-SM55P, și limitele probelor disponibile.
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
        notes: Proprietarul a raportat că panoul funcționează cu profilul Generic. Motorul de randare integrat a indicat că a afișat conținutul. Interacțiunea prin atingere nu a fost confirmată separat.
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
---

Un proprietar raportează compatibilitatea de bază a tabloului de bord cu profilul Generic. Comenzile și senzorii au rezultate separate, prezentate mai jos. Raportul nu se bazează pe o inspecție pe banc și nu stabilește compatibilitatea pentru toate versiunile de firmware.

## Accesul inițial pentru depanare

Versiunea Android 14 examinată (`P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`) include Android 14 standard (`Launcher3QuickStep` și aplicația Setări standard, fără blocarea în modul chioșc de către producător), cu **depanarea prin USB și ADB prin rețea pe portul TCP 5555 active din fabrică**. Conectează panoul la Wi-Fi sau Ethernet, află adresa IP din Setări și indică adresa `<ip>:5555` în Panel Assistant sau conectează un cablu USB de date și folosește [programul de instalare USB](/ro/install/install-over-usb/). Este disponibilă și calea standard din Android 14 **Setări → Despre tabletă → Numărul versiunii** (apasă de șapte ori) → **Sistem → Opțiuni pentru dezvoltatori**.

Vânzătorii listează și variante cu Android 11 sau 13, care nu au fost verificate prin examinarea firmware-ului. Verifică ce versiune de Android cumperi înainte de a comanda. Dacă panoul se blochează, vezi [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/).

<a id="published-specifications"></a>

## Specificații publicate

O ofertă de pe AliExpress care indică marca Sunworld descrie un ecran IPS de 5,5 inchi la 1280 × 720, două microfoane, un difuzor de 1 W, fără cameră, cu RJ45 și alimentare la 12 V c.c. sau prin Ethernet. Titlul ofertei menționează și RS485. Vânzătorii listează panoul cu Android 11 sau 13. Raportul proprietarului de mai sus se referă la un exemplar cu Android 14. Acestea sunt specificații declarate de vânzător, consultate în noiembrie 2026, fără măsurători proprii. [Oferta de pe AliExpress](https://www.aliexpress.com/item/1005012430488902.html).
