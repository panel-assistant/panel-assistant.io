---
title: Meta Portal (generația 1) și Portal+ (generația 1)
description: Date hardware pentru Facebook Portal și Portal+ din 2018, prima generație Portal pe platforma Android 9 a Meta, diferențele dintre modele și ce se știe despre rularea Panel Assistant pe ele.
vendor: Meta
model: Portal (generația 1), Portal+ (generația 1)
soc: Nepublicat
android: '9'
screen: 10,1 inchi, 1280 × 800; Portal+ 15,6 inchi, 1920 × 1080
support: Netestat
root: Nu este documentat acces root; Meta documentează un comutator ADB, iar instalarea nu a fost testată
webview_ships_with: 'Nu s-a stabilit pentru acest model'
webview_can_reach: 'Nu s-a stabilit — restricția din fabrică la furnizori Meta este verificată pe Portal de 10 inchi (generația a 2-a), nu pe acest model'
released: '2018'
sold_as_note: 'Ecran de 10,1 inchi, 1280×800, peisaj; două difuzoare de bandă largă'
covers:
  - name: 'Portal+ (generația 1)'
    note: 'Ecran de 15,6 inchi, 1920×1080, care se rotește între peisaj și portret; două tweetere și un woofer de 4 inchi'
evidence: [documented]
sidebar:
  label: Portal (generația 1)
  order: 5
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::note
**Netestat.** Niciun Portal din prima generație nu a rulat încă Panel Assistant. Proprietarii raportează că ambele modele se identifică drept `aloha`, platforma Android 9 a Meta. În Panel Assistant 1.1, fiecare model are un profil propriu, încă neconfirmat pe un exemplar. Aplicația panoului alege profilul Portal (prima generație) când Android raportează identificatorul hardware `ohana` sau profilul Portal+ (prima generație) când raportează `aloha` atât ca identificator al dispozitivului, cât și ca identificator hardware. Un Portal din prima generație care nu îndeplinește niciuna dintre aceste condiții primește profilul de familie Meta Portal. Instalarea și comenzile hardware încă trebuie testate pe aceste modele. [Portal de 10 inchi (generația a 2-a)](/ro/hardware/panels/meta/portal-10-gen2/) folosește o platformă diferită.
:::

Facebook a anunțat Portal și Portal+ împreună în octombrie 2018, ca primele sale ecrane inteligente pentru apeluri video. Au fost puse în vânzare în Statele Unite în noiembrie, la $199 și $349. Au aceeași cameră, aceleași microfoane și comenzi de confidențialitate și rulează același software Meta bazat pe Android. Ecranele și sunetul diferă. Vânzătorii numesc adesea orice generație simplu „Portal”, așa că verificați anul lansării și ecranul înainte de a cumpăra.

<span id="how-the-two-differ"></span>

## Diferențele dintre cele două modele

| Caracteristică    | Portal (generația 1)                                                          | Portal+ (generația 1)                                             |
| ----------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Ecran             | 10,1 inchi, 1280×800, peisaj                                                  | 15,6 inchi, 1920×1080 (1080p), se rotește între peisaj și portret |
| Difuzoare         | Două difuzoare de bandă largă, 10 W                                           | Două tweetere și un woofer de 4 inchi                             |
| Cameră            | 12 MP, câmp vizual de 140°, încadrare și zoom automate                        | La fel                                                            |
| Microfoane        | Patru                                                                         | La fel                                                            |
| Confidențialitate | Buton care deconectează camera și microfoanele și capac de obiectiv detașabil | La fel                                                            |
| Radio             | Wi-Fi și Bluetooth                                                            | La fel                                                            |
| Android           | 9                                                                             | 9                                                                 |
| Procesor          | Nepublicat                                                                    | Nepublicat                                                        |
| Preț la lansare   | $199                                                                          | $349                                                              |

<span id="what-this-means-for-a-panel"></span>

## Ce înseamnă aceasta pentru utilizarea ca panou

- **ADB.** Documentația Meta pentru dezvoltatori enumeră modelele din prima generație alături de cele ulterioare pentru comutatorul <span lang="en">**Settings › Debug › ADB Enabled**</span> (Setări › Depanare › ADB activat). Comutatorul este documentat pentru aceste modele, iar instalarea aplicației panoului pe ele rămâne netestată. Consultați [activarea ADB](/ro/hardware/panels/meta/portal-10-gen2/#enabling-adb) pentru pașii măsurați pe un dispozitiv din generația a 2-a.
- **Android 9** depășește versiunea minimă Android 8.0 cerută de Panel Assistant.
- **Senzori.** Proprietarii raportează un senzor de lumină ambientală și niciun senzor de mișcare, deci nu se așteaptă trezirea la mișcare, așa cum face software-ul Meta pe generația a 2-a.
- **Suportul Portal+.** Ecranul Portal+ pivotează pe o bază fixă, ceea ce îl face potrivit pentru birou sau raft, nu pentru perete.
- **Contul Meta, ADB după repornire și resetarea din fabrică.** Observațiile din [înainte de a cumpăra](/ro/hardware/panels/meta/portal-10-gen2/#before-you-buy) provin de la modelul de 10 inchi (generația a 2-a). Verificați separat aceste comportamente pe un dispozitiv din prima generație.

Dacă dețineți unul, numele de cod și versiunea Android raportate în diagnosticele aplicației panoului sunt cele mai utile informații de [trimis proiectului](https://github.com/panel-assistant/android/issues).

## Firmware

Cercetarea comunității raportează ambele modele din prima generație pe `aloha`, firmware `1041515800015050`, nucleu `4.4.153+`, ca ținte testate pentru CVE-2026-43499. Consultați [nota despre securitate și pregătirea dispozitivelor din această familie](/ro/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) pentru posibile avantaje, limite și sursă; Panel Assistant nu a testat independent acest exploit.

Fiecare model are un catalog firmware cu versiuni indexate, adresele originale de descărcare Meta și copii Internet Archive:

- [Firmware Portal (generația 1)](/ro/hardware/firmware/builds/meta-portal-10-gen1/).
- [Firmware Portal+ (generația 1)](/ro/hardware/firmware/builds/meta-portal-plus-gen1/).

<span id="sources"></span>

## Surse

- [TechCrunch, octombrie 2018](https://techcrunch.com/2018/10/08/facebook-portal/): lansare, prețuri, cameră, microfoane, ecranul rotativ și wooferul Portal+, butonul și capacul de confidențialitate și baza Android.
- [Recenzie GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html): dimensiunile și rezoluțiile ecranelor, camera, difuzoarele și Bluetooth.
- [Meta for Developers: configurarea Portal pentru aplicații Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): procedura ADB și versiunea Android a fiecărui model.
