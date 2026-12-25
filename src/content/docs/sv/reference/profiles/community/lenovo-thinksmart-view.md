---
title: Lenovo ThinkSmart View (LineageOS)
description: Konfigurera gemenskapsprofilen för en Lenovo ThinkSmart View som har flashats om med LineageOS 15.1 (Android 8.1).
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Importera den här gemenskapsprofilen så att Home Assistant kan släcka skärmen helt och tända den igen. Skärmen lyser fortfarande när ljusstyrkan är noll. Profilen är endast avsedd för en ThinkSmart View som redan kör LineageOS 15.1 (Android 8.1), inte Lenovos originalfirmware.

Projektet har inte validerat profilen och panelappen väljer den aldrig automatiskt. En bidragsgivare [rapporterade profilen](https://github.com/panel-assistant/android/issues/130) och [bekräftade](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655) att Home Assistant kan dimma panelen, släcka den helt och väcka den igen. Det gällde den firmware som anges i [Hårdvarudetaljer](#hardware-details).

<a id="first-activation"></a>

## Första aktiveringen

Stå kvar framför panelen under hela processen.

1. Ta bort eventuell PIN-kod, eventuellt låsmönster eller lösenord och ställ inte in något sådant senare. Om ett skärmlås är inställt dimmas panelen bara när du stänger av **Skärm**, eftersom den annars kan fastna på låsskärmen när den väcks.
2. Ladda ned [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) för panelappen 1.1.0-rc1 eller senare. Om du har panelappen 1.0 laddar du ned det [äldre utkastet `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml), som inte kontrollerar om enheten kör LineageOS.
3. Följ [anvisningarna för gemenskapsprofiler](/sv/reference/profiles/community/#trying-a-community-profile-safely) för att importera, kontrollera och aktivera filen.
4. Efter omstarten kontrollerar du att den aktiva profilen är `Unofficial Lenovo ThinkSmart View (LineageOS)` och inte Generic. Dimning fungerar bara om panelappen har [behörigheten **Ändra systeminställningar**](/sv/home-assistant/repairs/#panel-permissions).
5. Stäng av **Skärm** i Home Assistant och kontrollera att panelen går helt i vila. Beröring ska inte väcka den.
6. Slå på **Skärm** och kontrollera att kontrollpanelen visas igen utan låsskärm. Om skärmen förblir släckt trycker du på någon av volymknapparna.
7. Kontrollera att värdena för omgivningsljus och närhet reagerar på fysiska förändringar.
8. Prova att gå tillbaka till den tidigare profilen innan du lämnar panelen utan uppsikt. Det är det sista steget i anvisningarna för gemenskapsprofiler.

<a id="which-firmware-matches"></a>

## Vilken firmware profilen matchar

Den länkade profilen är avsedd för panelappen 1.1 eller senare och matchar `lenovo starview` / `starfire` endast om `ro.lineage.device=starfire` är inställt. Lenovos originalfirmware matchar aldrig profilen. Det äldre utkastet `0.3.0` för panelappen 1.0 saknar den kontrollen.

Kör `adb shell getprop ro.lineage.device` för att kontrollera din version. Kommandot måste skriva ut `starfire`.

<a id="hardware-details"></a>

## Hårdvarudetaljer

|                      |                                                                                                                                                                |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android-identitet    | modell `lenovo starview`, enhet `starfire`                                                                                                                     |
| SoC                  | Qualcomm Snapdragon 624 / MSM8953, åtta Cortex-A53-kärnor (endast 32-bitars `armeabi-v7a` i användarutrymmet)                                                  |
| Android              | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux i permissive-läge                                                                                     |
| Rapporterad firmware | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                        |
| Skärm                | 1280×800, 8,0 tum (`ro.sf.lcd_density=260`), cirka 189 ppi                                                                                                     |
| RAM och lagring      | 1,8 GB / 7,8 GB på den rapporterade panelen                                                                                                                    |
| Root                 | Enligt rapporten var både `su` med åtkomst för appen och root-hjälpprogrammet ha-paneld aktiva                                                                 |
| Sensorer             | Omgivningsljus och närhet, utan enhetsspecifik kalibrering eller enhetsspecifika tröskelvärden. Reaktion på fysiska förändringar har inte bekräftats           |
| Lysdiod              | Inga lysdioder stöds                                                                                                                                           |
| Skärm av             | `keyevent`: `KEYCODE_SLEEP` försätter Android i verkligt viloläge. Med `brightness-zero` (ljusstyrka noll) lyser skärmen fortfarande                           |
| Väckning             | Home Assistant eller någon av volymknapparna, inte beröring eller enbart `KEYCODE_WAKEUP`                                                                      |
| Kamera och mikrofon  | Anges av Lenovo, men har inte verifierats här och ingår inte i profilen. Inställningarna **Kamera** och **Röstassistent** är avstängda från början om de finns |
