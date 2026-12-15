---
title: Lenovo ThinkSmart View (LineageOS)
description: Underlag för gemenskapsprofilen för en bidragsgivares Lenovo ThinkSmart View som fått LineageOS 15.1 (Android 8.1) installerat.
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

:::caution
Den här gemenskapsprofilen finns endast för import och bygger på en bidragsgivares diagnostikrapport och övervakade skärmtester i GitHub-ärende [#130](https://github.com/panel-assistant/android/issues/130). Den beskriver en Lenovo ThinkSmart View som fått LineageOS 15.1 (Android 8.1) installerat i stället för Lenovos fabriksfirmware. Profilen medföljer inte appen, väljs inte automatiskt och har inte validerats av projektet.
:::

Den rapporterade panelen är en Lenovo ThinkSmart View med Android-identiteten `lenovo starview` / `starfire`. Den kör en LineageOS 15.1 (Android 8.1)-avbild från gemenskapen med rootåtkomst. Generic-profilen kan dimma skärmen efter att behörigheten <span lang="en">**Modify system settings**</span> (behörigheten att ändra systeminställningar) har beviljats. Skärmen lyser ändå synligt när Androids ljusstyrka är noll, eftersom firmwaren inte exponerar någon enhet i Linux-klassen för bakgrundsbelysning. Ett övervakat test bekräftade att `KEYCODE_SLEEP` försätter Android helt i vila.

|                         |                                                                                                                                                                                                                    |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Profilens identifiering | modell `lenovo starview` och enhet `starfire` i det länkade `0.3.0`-utkastet; profilrevision `0.4.0` (för panelappen 1.1.0+) kräver också `ro.lineage.device=starfire`, så Lenovos originalfirmware matchar aldrig |
| SoC                     | Qualcomm Snapdragon 624 / MSM8953, åtta Cortex-A53-kärnor (endast 32-bitars `armeabi-v7a` i användarutrymmet)                                                                                                      |
| Android                 | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux i permissive-läge                                                                                                                                         |
| Rapporterad firmware    | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                            |
| Skärm                   | 1280×800, 8,0 tum (`ro.sf.lcd_density=260`), cirka 189 ppi                                                                                                                                                         |
| RAM och lagring         | 1,8 GB / 7,8 GB på den rapporterade panelen                                                                                                                                                                        |
| Root                    | Androids variant av `su` var tillgänglig för appen och root-hjälpprogrammet för ha-paneld var aktivt enligt rapporten                                                                                              |
| Sensorer                | Androids sensorer för omgivningsljus och närhet finns med i det exporterade profilutkastet. Lenovo anger båda för den här produkten                                                                                |
| Lysdiod                 | Ingen RGB-lysdiod på panelen stöds. Linux-posterna för lysdioder i diagnostikrapporten deklareras inte som någon användarstyrd lampa                                                                               |
| Skärm av                | `keyevent`. Det har bekräftats att `KEYCODE_SLEEP` försätter Android i verkligt viloläge                                                                                                                           |

<a id="screen-and-wake-behaviour"></a>

## Skärmstyrning och väckning

Profilen [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) ändrar metoden för att släcka skärmen från `brightness-zero` till `keyevent`. Då begär reglaget **Skärm** (**Screen**) i Home Assistant att Android ska gå i vila i stället för att sänka ljusstyrkan till firmwarens lägsta nivå, där skärmen fortfarande lyser. Det länkade `0.3.0`-utkastet matchar `lenovo starview` / `starfire` utan ett LineageOS-egenskapsvillkor. Profilrevision `0.4.0` (för panelappen 1.1.0+) lägger till `ro.lineage.device=starfire`, så Lenovos originalfirmware matchar aldrig.

Vad som händer på själva panelen bekräftades i hårdvarutestet. Pekskärmen väcker inte panelen när den är i vila, men var och en av de fysiska volymknapparna gör det. Med profilen aktiv bekräftade bidragsgivaren sedan att Home Assistant kan dimma panelen, släcka den helt och väcka den igen ([#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)). Kommandot `KEYCODE_WAKEUP` väckte inte panelen med den här firmwaren. När ha-paneld använder `keyevent` för väckning tar appen också kortvarigt ett wakelock som inte kräver förhöjd behörighet.

Ingen PIN-kod, inget mönster och inget lösenord får vara inställt. Metoden med `keyevent` dimmar en låsskyddad panel i stället för att försätta den i vila, eftersom en väggmonterad panel annars kan fastna på en skärm som kräver att användaren låser upp den.

<a id="sensors-and-other-hardware"></a>

## Sensorer och annan hårdvara

Det exporterade enhetsutkastet innehöll observationer från Android om både omgivningsljus och närhet, och Lenovos produktspecifikation anger samma sensorer. Profilen anger därför Androids vanliga sensordrivrutin utan enhetsspecifika tröskelvärden eller kalibrering. Kontrollera efter aktivering att båda värdena reagerar på fysiska förändringar.

Lenovo anger kamera och mikrofon i specifikationerna för ThinkSmart View-varianterna. Ingen av funktionerna för bild- eller ljudupptagning har bekräftats på den här firmwaren från gemenskapen. De förblir inaktiverade i den här profilrevisionen. Profilen lämnar också GPIO- och Linux-namnen för lysdioder i diagnostikrapporten orörda, eftersom ingen stödd metod för att låta användaren styra en lysdiod har påvisats.

<a id="first-activation"></a>

## Första aktiveringen

Följ [anvisningarna i gemenskapens profilkatalog](/sv/reference/profiles/community/) för att importera [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (det länkade `0.3.0`-utkastet saknar villkoret `ro.lineage.device=starfire` som lades till i profilrevision `0.4.0` för panelappen 1.1.0+), validera profilen och aktivera den medan någon står vid panelen. Efter omstarten:

1. Kontrollera att `Unofficial Lenovo ThinkSmart View (LineageOS)` är den aktiva profilen och att panelen inte har fallit tillbaka till Generic.
2. Stäng av **Skärm** i Home Assistant och kontrollera att Android går helt i vila.
3. Slå på **Skärm** i Home Assistant och kontrollera att kontrollpanelen visas igen utan låsskärm. Om detta misslyckas använder du en fysisk volymknapp för att återfå åtkomst.
4. Kontrollera att enbart beröring inte väcker panelen, som i det ursprungliga hårdvarutestet.
5. Kontrollera att värdena för omgivningsljus och närhet reagerar på fysiska förändringar.
6. Prova återställningsförfarandet i gemenskapens anvisningar medan någon fortfarande är vid panelen, innan du förlitar dig på profilen i obevakad drift.

Bidragsgivarens rapport gäller steg 2 och 3 på den rapporterade firmwaren. Det är vad `tested_firmware` dokumenterar.
