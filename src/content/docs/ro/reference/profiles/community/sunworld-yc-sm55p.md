---
title: Sunworld YC-SM55P
description: Cum să alegeți un profil pentru Sunworld YC-SM55P de 5,5 inchi cu placa Portworld P76S01 și ce rămâne de confirmat.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Pe panou, deschideți **Setări → Despre tabletă** și consultați **Numărul versiunii**. Dacă începe cu `P76S01-`, aplicația de pe panou (versiunea 1.0.10 sau o versiune ulterioară) recunoaște panoul fără a necesita vreun import. Profilul inclus este `sunworld-p76s01` și acoperă modelul YC-SM55P și modelul YC-SM08P de 8 inchi.

Profilul comunității de mai jos se importă manual și nu a fost validat de proiect. Se bazează pe raportul unui proprietar și pe o imagine de firmware a producătorului de pe GitHub [#129](https://github.com/panel-assistant/android/issues/129).

<a id="try-the-community-profile"></a>

## Încercați profilul comunității

Încercați mai întâi profilul inclus. Înainte de import, confirmați că panoul dvs. este modelul YC-SM55P de 5,5 inchi. Profilul comunității se poate potrivi și unui alt panou P76S01.

1. Descărcați fișierul pentru versiunea dvs.:
   - Aplicația de pe panou 1.1: [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - Aplicația de pe panou 1.0: [revizia `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. Asigurați-vă că lângă panou se află cineva care îl poate vedea și atinge, apoi urmați [pașii pentru încercarea unui profil al comunității](/ro/reference/profiles/community/#trying-a-community-profile-safely).
3. Când aplicația de pe panou revine, confirmați că rulează profilul `Unofficial Sunworld YC-SM55P (P76S01)` la revizia încercată.
4. Verificați luminozitatea, stingerea ecranului și trezirea prin atingere atât din interfața panoului, cât și din Home Assistant.
5. Verificați tastele de volum, redarea audio și microfonul, dacă există.
6. Înainte de a lăsa panoul nesupravegheat, testați revenirea la profilul anterior.
   - Aplicația de pe panou 1.0: folosiți opțiunea **Revenire** din fila **Profil**, dacă este disponibilă.
   - Panel Assistant 1.1 cu aplicația de pe panou 1.1: găsiți panoul în **Panourile dvs.** Alegeți **Automat** sau profilul folosit anterior.

<a id="motion-sensor"></a>

## Senzor de mișcare

În Panel Assistant 1.1, profilul inclus citește semnalul de la senzorul de mișcare. Profilul comunității nu îl citește. Valorile în timp real provin de la un YC-SM08P.

Pentru a alege când intră ecranul în repaus, consultați [Repausul ecranului](/ro/manage/adaptive-proximity/#screen-sleep).

Aplicația Portworld `com.portworld.humansensor` poate controla și ea ecranul. Dacă `persist.sys.humansensor.switch=true`, aplicația trece ecranul în repaus la 30 de secunde după încetarea mișcării. Când Panel Assistant controlează ecranul, păstrați valoarea `false` pentru această proprietate sau dezactivați aplicația.

<a id="hardware-not-confirmed"></a>

## Componente hardware neconfirmate

Proprietarul spune că panoul nu are cameră sau senzor de proximitate. Firmware-ul producătorului enumeră următoarele componente, care nu sunt confirmate și nu sunt incluse în profilul comunității:

- Senzor de temperatură și umiditate AHT20
- Senzor de lumină și proximitate EM3071x
- Cameră GC2145

<a id="panel-facts"></a>

## Date despre panou

|                                                |                                                                                                                                         |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Criterii de potrivire a profilului comunității | Model `rk3576s_u`, dispozitiv `rk3576s_u` și versiune de produs `1.0.0`                                                                 |
| Placă                                          | Portworld YC-P76S01                                                                                                                     |
| Variante                                       | `YC-SM55P` de 5,5 inchi (`P76S01-…-55P-…`) și `YC-SM08P` de 8 inchi (`P76S01-…-SM08P-…`)                                                |
| YC-SM08P comercializat și ca                   | Wiren Board „Wall panel 8 inches Portworld”, ALLNET „Touch Display Tablet 8 Zoll” și herry-24 „Android Panel 8 Zoll POR-Serie”          |
| SoC                                            | Rockchip RK3576S, patru nuclee Cortex-A72 și patru Cortex-A53                                                                           |
| Android                                        | Android 14 (API 34), userdebug, doar `arm64-v8a`                                                                                        |
| WebView                                        | Doar `com.google.android.webview`                                                                                                       |
| Firmware raportat                              | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                       |
| Imagine de firmware analizată de la producător | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                           |
| Ecran                                          | 720×1280, 5,5 inchi, densitate logică de 240 dpi pe panoul raportat                                                                     |
| RAM / stocare                                  | 3,8 GB / 62,5 GB pe panoul raportat                                                                                                     |
| Root                                           | Magisk instalat de proprietar. Conform raportului, accesul `su` disponibil aplicației și utilitarul auxiliar root ha-paneld erau active |
| Atingere / taste                               | Ecran tactil capacitiv CHSC și taste de volum Android standard                                                                          |
| Intrare de detectare a mișcării                | `/sys/ex_ctl/human`: `"0"` = mișcare detectată, `"1"` = fără mișcare. Valorile brute se termină cu `\n\0`. Eliminați ambele caractere   |
| LED                                            | Panoul nu are LED RGB                                                                                                                   |
| Stingerea ecranului                            | Profilul comunității: `brightness-zero`. Iluminarea de fundal PWM este confirmată. Oprirea alimentării panoului nu a fost testată       |

Pentru a raporta rezultatele, urmați instrucțiunile din [Ce trebuie să consemnați](/ro/reference/profiles/testing/#what-to-record).
