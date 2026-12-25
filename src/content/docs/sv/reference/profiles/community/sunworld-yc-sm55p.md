---
title: Sunworld YC-SM55P
description: Så väljer du profil för en 5,5-tums Sunworld YC-SM55P med Portworld P76S01-kort och ser vad som återstår att bekräfta.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Öppna **Inställningar → Om surfplattan** på panelen och läs av **Versionsnummer**. Om det börjar med `P76S01-` känner panelappen 1.0.10 eller senare igen panelen och ingen import behövs. Den medföljande profilen heter `sunworld-p76s01` och omfattar YC-SM55P och 8-tumsmodellen YC-SM08P.

Communityprofilen nedan importeras manuellt och har inte validerats av projektet. Den bygger på en rapport från en ägare och en avbildning av tillverkarens fasta programvara från GitHub [#129](https://github.com/panel-assistant/android/issues/129).

<a id="try-the-community-profile"></a>

## Prova communityprofilen

Prova den medföljande profilen först. Kontrollera att din panel är en 5,5-tums YC-SM55P innan du importerar. Communityprofilen kan även matcha en annan P76S01-panel.

1. Ladda ned filen för din version:
   - Panelappen 1.1: [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - Panelappen 1.0: [revision `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. Se till att någon är vid panelen och kan se och röra den medan du följer [stegen för att prova en communityprofil](/sv/reference/profiles/community/#trying-a-community-profile-safely).
3. När panelappen startar igen kontrollerar du att den kör `Unofficial Sunworld YC-SM55P (P76S01)` med den revision du provade.
4. Kontrollera ljusstyrka, skärmsläckning och väckning genom beröring både från panelen och från Home Assistant.
5. Kontrollera volymknapparna, ljudet och eventuell mikrofon.
6. Testa att gå tillbaka till den tidigare profilen innan du lämnar panelen utan tillsyn.
   - Panelappen 1.0: Använd **Återställ** på fliken **Profil** om alternativet finns.
   - Panel Assistant 1.1 med panelappen 1.1: Leta upp panelen under **Dina paneler**. Välj **Automatisk** eller den profil som panelen använde tidigare.

<a id="motion-sensor"></a>

## Rörelsesensor

I Panel Assistant 1.1 läser den medföljande profilen av rörelseingången. Communityprofilen gör inte det. Realtidsvärdena kommer från en YC-SM08P.

Se [Skärmens viloläge](/sv/manage/adaptive-proximity/#screen-sleep) för att välja när skärmen ska gå i vila.

Portworlds app `com.portworld.humansensor` kan också styra skärmen. Med `persist.sys.humansensor.switch=true` försätter den skärmen i vila 30 sekunder efter att rörelsen har upphört. När Panel Assistant styr skärmen ska du låta egenskapen stå kvar på `false` eller inaktivera appen.

<a id="hardware-not-confirmed"></a>

## Hårdvara som återstår att bekräfta

Enligt ägaren saknar panelen kamera och närhetssensor. Tillverkarens fasta programvara listar följande komponenter som inte har bekräftats och inte ingår i communityprofilen:

- Temperatur- och luftfuktighetssensor AHT20
- Ljus- och närhetssensor EM3071x
- Kamera GC2145

<a id="panel-facts"></a>

## Fakta om panelen

|                                      |                                                                                                                                    |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Communityprofilens matchningsvillkor | Modell `rk3576s_u`, enhet `rk3576s_u` och produktversion `1.0.0`                                                                   |
| Kort                                 | Portworld YC-P76S01                                                                                                                |
| Varianter                            | 5,5-tums `YC-SM55P` (`P76S01-…-55P-…`) och 8-tums `YC-SM08P` (`P76S01-…-SM08P-…`)                                                  |
| YC-SM08P säljs även som              | Wiren Board ”Wall panel 8 inches Portworld”, ALLNET ”Touch Display Tablet 8 Zoll” och herry-24 ”Android Panel 8 Zoll POR-Serie”    |
| SoC                                  | Rockchip RK3576S, fyra Cortex-A72- och fyra Cortex-A53-kärnor                                                                      |
| Android                              | Android 14 (API 34), userdebug, endast `arm64-v8a`                                                                                 |
| WebView                              | Endast `com.google.android.webview`                                                                                                |
| Rapporterad fast programvara         | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                  |
| Undersökt tillverkaravbildning       | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                      |
| Skärm                                | 720×1280, 5,5 tum, logisk densitet 240 dpi på den rapporterade panelen                                                             |
| RAM / lagring                        | 3,8 GB / 62,5 GB på den rapporterade panelen                                                                                       |
| Root                                 | Magisk installerat av ägaren. Enligt rapporten var både `su` som appen hade åtkomst till och root-hjälpprogrammet ha-paneld aktiva |
| Pekfunktion / knappar                | Kapacitiv pekfunktion från CHSC och vanliga Android-volymknappar                                                                   |
| Rörelseingång                        | `/sys/ex_ctl/human`: `"0"` = rörelse, `"1"` = ingen rörelse. Rådata slutar med `\n\0`. Ta bort båda tecknen                        |
| Lysdiod                              | Ingen RGB-lysdiod på panelen                                                                                                       |
| Skärmsläckning                       | Communityprofil: `brightness-zero`. PWM-bakgrundsbelysningen är bekräftad. Det har inte testats om panelen kan stängas av          |

Följ [Vad du ska dokumentera](/sv/reference/profiles/testing/#what-to-record) för att rapportera dina resultat.
