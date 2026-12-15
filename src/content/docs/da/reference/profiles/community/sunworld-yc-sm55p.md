---
title: Sunworld YC-SM55P
description: Evidensnoter til fællesskabsprofilen for én bidragyders 5,5 tommer Sunworld YC-SM55P med Portworld P76S01-printkort.
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::caution
Dette er en fællesskabsprofil kun til import, baseret på én bidragyders diagnostikrapport og et firmwarebillede fra producenten leveret via GitHub [#129](https://github.com/panel-assistant/android/issues/129). Den medfølger ikke, vælges ikke automatisk og er ikke valideret af projektet.
:::

Det rapporterede panel sælges som en 5,5 tommer Sunworld YC-SM55P og bruger Portworld YC-P76S01-printkortet. Det kører Android 14 på en Rockchip RK3576S og blev rootet af ejeren med Magisk. Det indsendte producentbillede bekræfter printkort, skærm, berøring og knaphardware uden kun at bygge på det kørende Android-system.

|                            |                                                                                                                             |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Profilfingeraftryk         | model `rk3576s_u`, enhed `rk3576s_u` og produktversion `1.0.0`                                                              |
| SoC                        | Rockchip RK3576S, fire Cortex-A72- og fire Cortex-A53-kerner                                                                |
| Android                    | Android 14 (API 34), userdebug                                                                                              |
| Rapporteret firmware       | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                           |
| Undersøgt producentbillede | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                               |
| Skærm                      | 720×1280, 5,5 tommer; logisk 240 dpi på det rapporterede panel                                                              |
| RAM/lager                  | 3,8 GB/62,5 GB på det rapporterede panel                                                                                    |
| Root                       | Magisk installeret af ejeren; Android-lignende `su` tilgængelig for appen og ha-paneld-roothjælperen var aktive i rapporten |
| Berøring/knapper           | Kapacitiv CHSC-berøring og Androids standardlydstyrkeknapper                                                                |
| LED                        | Ingen RGB-LED til panelet. Firmwarens eMMC-aktivitets-LED er ikke en panelindikator til brugeren og røres ikke              |
| Skærmslukning              | `brightness-zero`; PWM-bagbelysningen er bekræftet, men en egentlig metode til at afbryde panelstrømmen er ikke testet      |

<a id="why-it-is-import-only"></a>

## Hvorfor profilen kun kan importeres

Firmwaren identificerer sig som `rk3576s_u` med produktversion `1.0.0`. Det er generiske Rockchip-buildværdier frem for et entydigt fingeraftryk for et detailprodukt, så hvis profilen medfulgte, kunne den blive valgt på et andet P76S01-panel. Manuel import lader valget blive hos en ejer, som kan bekræfte produktet foran sig.

Profilen angiver bevidst ingen fysisk skærmtæthed. Salgsopslaget angiver en diagonal på 5,5 tommer, men firmwarens panelmål ser ud til at være generiske printkortdata snarere end en pålidelig måling af det færdige produkt.

<a id="hardware-still-to-confirm"></a>

## Hardware, der stadig skal bekræftes

Producentbilledet indeholder device-tree-poster for AHT20-temperatur og -luftfugtighed, EM3071x-lys og -nærhed samt et GC2145-kamera. Tilsvarende poster findes også på de kørende I2C-busser, men en device-tree-node beviser ikke, at en komponent er monteret, udstilles til Android eller kan bruges af ha-paneld. Rapportøren siger, at det færdige produkt ikke har kamera eller nærhedssensor, så dette udkast angiver ingen af disse valgfrie enheder.

Firmwaren indeholder også Portworld-værktøjer til opstart og personregistrering. De deaktiveres ikke af denne revision, fordi deres formål og virkning på netop dette produkt endnu ikke er kontrolleret.

<a id="first-activation"></a>

## Første aktivering

Følg [fællesskabskatalogets procedure](/da/reference/profiles/community/) for din installerede version for at kontrollere og afprøve [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml). Hav en person ved panelet, som kan se og røre det. Når panelappen vender tilbage:

1. Bekræft, at den aktive profil er `Unofficial Sunworld YC-SM55P (P76S01)` med den revision, du afprøvede. Kontroller, at appen ikke har gendannet den tidligere profil.
2. Kontroller lysstyrke, skærmslukning og opvågning ved berøring fra både panelets brugerflade og Home Assistant.
3. Kontroller lydstyrkeknapper, lydafspilning og mikrofon, hvis detailenheden har en.
4. Registrer, om data om omgivelseslys, nærhed, temperatur, luftfugtighed eller kamera fysisk er tilgængelige. En enhedspost på I2C-bussen fastslår ikke, at komponenten er monteret.
5. Mens der stadig er nogen ved panelet, skal du verificere og teste gendannelse, før du stoler på profilen uden opsyn. I den udgivne panelapp 1.0 skal du bruge <span lang="en">**Rollback**</span> på fanen <span lang="en">**Profile**</span>, når den er tilgængelig. I Panel Assistant 1.1-udviklingsbuilds med en kompatibel panelapp vælger du testpanelet under <span lang="en">**Panel tools**</span> og kontrollerer <span lang="en">**Recovery**</span>. En central tildeling eller politik for standardprofil kan tilsidesætte eller forhindre gendannelse.

Tilføj kun et firmwarebuild til `tested_firmware`, når den præcise revision er testet på det build, og resultatet er registreret. Angiv kun en valgfri enhed, når en test på den fysiske enhed bekræfter, at den er monteret og kan bruges.
