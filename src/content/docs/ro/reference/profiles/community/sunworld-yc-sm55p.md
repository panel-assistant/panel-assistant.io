---
title: Sunworld YC-SM55P
description: Dovezi pentru profilul comunității care acoperă panoul Sunworld YC-SM55P de 5,5 inchi al unui contributor, cu placa Portworld P76S01.
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::caution
Acesta este un profil al comunității disponibil numai prin import, bazat pe raportul de diagnostic al unui contributor și pe o imagine de firmware a producătorului furnizată prin GitHub [#129](https://github.com/panel-assistant/android/issues/129). Proiectul nu îl include în aplicație, nu îl selectează automat și nu l-a validat.
:::

Panoul raportat se vinde ca Sunworld YC-SM55P de 5,5 inchi și folosește placa Portworld YC-P76S01. Rulează Android 14 pe un Rockchip RK3576S, iar proprietarul a obținut acces root cu Magisk. Imaginea producătorului trimisă confirmă placa, ecranul, componentele tactile și tastele, fără a se baza doar pe sistemul Android care rulează.

| Caracteristică                      | Detalii                                                                                                                                       |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificatorii profilului          | model `rk3576s_u`, dispozitiv `rk3576s_u` și versiune de produs `1.0.0`                                                                       |
| SoC                                 | Rockchip RK3576S, patru nuclee Cortex-A72 și patru Cortex-A53                                                                                 |
| Android                             | Android 14 (API 34), userdebug                                                                                                                |
| Firmware raportat                   | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                             |
| Imagine a producătorului inspectată | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                 |
| Ecran                               | 720×1280, 5,5 inchi; densitate logică de 240 dpi pe panoul raportat                                                                           |
| RAM / stocare                       | 3,8 GB / 62,5 GB pe panoul raportat                                                                                                           |
| Root                                | Magisk instalat de proprietar; accesul `su` în stil Android disponibil aplicației și utilitarul auxiliar root ha-paneld erau active în raport |
| Atingere / taste                    | Controler tactil capacitiv CHSC și taste de volum Android standard                                                                            |
| LED                                 | Fără LED RGB pentru panou. LED-ul de activitate eMMC din firmware nu este o lumină de panou pentru utilizator și nu este modificat            |
| Stingerea ecranului                 | `brightness-zero`; iluminarea de fundal PWM este confirmată, dar o cale de oprire reală a alimentării ecranului nu a fost testată             |

<span id="why-it-is-import-only"></span>

## De ce este disponibil numai prin import

Firmware-ul se identifică drept `rk3576s_u` cu versiunea de produs `1.0.0`. Acestea sunt valori generice ale unei versiuni Rockchip, nu o amprentă unică a produsului comercial, deci includerea profilului în aplicație ar risca să îl selecteze pe un alt panou P76S01. Importul manual lasă această alegere proprietarului care poate confirma produsul din fața sa.

Profilul nu declară în mod deliberat o densitate fizică a ecranului. Oferta comercială indică o diagonală de 5,5 inchi, dar dimensiunile panoului din firmware par să fie date generice ale plăcii, nu o măsurătoare fiabilă a produsului finit.

<span id="hardware-still-to-confirm"></span>

## Componente hardware care încă trebuie confirmate

Imaginea producătorului conține intrări în arborele de dispozitive pentru temperatură și umiditate AHT20, lumină și proximitate EM3071x și o cameră GC2145. Intrări corespunzătoare apar și pe magistralele I2C active, dar un nod în arborele de dispozitive nu dovedește că o componentă este montată, expusă către Android sau utilizabilă de ha-paneld. Contributorul spune că produsul finit nu are cameră sau senzor de proximitate, astfel că acest profil provizoriu nu declară niciunul dintre acele dispozitive opționale.

Firmware-ul include și utilitare Portworld pentru pornire la inițializare și detectarea persoanelor. Nu sunt dezactivate de această revizie, deoarece scopul și efectul lor asupra acestui produs exact nu au fost încă verificate.

<span id="first-activation"></span>

## Prima activare

Urmați [procedura din catalogul comunității](/ro/reference/profiles/community/) pentru versiunea instalată, ca să verificați și să încercați [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml). Asigurați prezența unei persoane care poate vedea și atinge panoul. Când aplicația panoului revine:

1. Confirmați că profilul care rulează este `Unofficial Sunworld YC-SM55P (P76S01)` la revizia încercată. Verificați că aplicația nu a restaurat profilul anterior.
2. Verificați luminozitatea, stingerea ecranului și trezirea prin atingere atât din interfața panoului, cât și din Home Assistant.
3. Verificați tastele de volum, redarea audio și microfonul, dacă dispozitivul comercial include unul.
4. Consemnați dacă datele de lumină ambientală, proximitate, temperatură, umiditate sau cameră sunt disponibile fizic. O intrare de dispozitiv pe magistrala I2C nu stabilește că acesta este montat.
5. Cât timp cineva se află încă lângă panou, verificați și testați recuperarea înainte de a vă baza pe profil fără supraveghere. În aplicația panoului 1.0 publicată, folosiți <span lang="en">**Rollback**</span> (Revenire) din fila <span lang="en">**Profile**</span> (Profil), când este disponibil. În versiunile de dezvoltare Panel Assistant 1.1 cu o aplicație de panou compatibilă, alegeți panoul de test în <span lang="en">**Panel tools**</span> (Instrumente pentru panou) și verificați <span lang="en">**Recovery**</span> (Recuperare). O atribuire centrală sau politica profilului implicit poate avea prioritate sau poate împiedica recuperarea.

Adăugați o versiune de firmware în `tested_firmware` numai după ce testați revizia exactă pe acea versiune și consemnați rezultatul. Declarați un dispozitiv opțional numai dacă un test real confirmă că este montat și utilizabil.
