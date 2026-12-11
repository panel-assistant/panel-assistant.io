---
title: 'Shelly Wall Display (originalmodellen)'
description: 'Hardwareoplysninger om det oprindelige Shelly Wall Display, et MT6580-panel på 4 tommer med Android 7 og kodenavnet Stargate.'
vendor: Shelly
model: 'Wall Display (originalmodellen)'
soc: MT6580
android: '7.0'
screen: '4 tommer, 480 × 480'
support: 'Under undersøgelse'
root: 'Ikke fastslået. Grundbuild af typen userdebug, ikke bekræftet'
webview_ships_with: 'Fabriksversionen er ikke fastslået'
webview_can_reach: 'Chromium 119.0.6045.194 via Shellys officielle WebView-ZIP. Sidste hovedversion til Android 7'
released: '2023-09 (estimat)'
evidence: [firmware, documented]
sidebar:
  label: 'Wall Display (originalmodellen)'
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Under undersøgelse. Ingen fysisk enhed af denne model er testet.** [Siden om Wall Display-serien](/da/hardware/panels/shelly/) beskriver, hvor panelerne fås, hvordan OTA-opdateringerne fungerer, hvordan du får adgang, og hvilke sikkerhedsforhold der gælder for serien.
:::

:::caution
**Leveres med Android 7.0**, som ligger under den ældste Android-version, Panel Assistant understøtter.
:::

Det oprindelige Wall Display har firmwarekodenavnet **Stargate** og er grundmodellen i [Shelly Wall Display-serien](/da/hardware/panels/shelly/). Det er et 4-tommers panel på 480×480 med MediaTek MT6580 og Android 7. Det følger det ældre OTA-spor **WallDisplay** (armeabi-v7a) sammen med [X2](/da/hardware/panels/shelly/wall-display-x2/).

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

**Netværks-ADB på TCP-port 5555 uden en computer er ikke fastslået på denne model.** Hverken den første adgang via USB-fejlfinding eller oplåsning af producentens menu er verificeret på modellen. Fremgangsmåden for [X2i](/da/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er kun bekræftet på X2i. Fælles firmware viser ikke, at den virker her. Spørg Shelly om fremgangsmåden til din model og firmware. Fejlfindingsadgang gør det ikke muligt at installere appen. Android 7.0 ligger under den ældste version, Panel Assistant understøtter, så ingen installationsmetode gælder for denne model.

<a id="also-sold-as"></a>

## Sælges også som

Shelly Wall Display, SAWD-0A1XX10EU1, firmwarekodenavn Stargate, enheds-id k400_mt6580_32_n.

|          |                                                                                                                                                                                                                                                                                            |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC      | MediaTek **MT6580**                                                                                                                                                                                                                                                                        |
| Skærm    | **480×480, kvadratisk**, 4 tommer                                                                                                                                                                                                                                                          |
| Android  | 7.0                                                                                                                                                                                                                                                                                        |
| ABI      | armeabi-v7a                                                                                                                                                                                                                                                                                |
| Sensorer | Temperatur, luftfugtighed og omgivelseslys er dokumenteret. Adgang via Androids API er ikke verificeret                                                                                                                                                                                    |
| Relæ     | 1 udgang                                                                                                                                                                                                                                                                                   |
| WebView  | WebView medfølger ikke i den almindelige OTA-opdatering. Shelly udgiver en særskilt ZIP-fil, der installerer `com.google.android.webview` **119.0.6045.194**                                                                                                                               |
| Root     | Root er ikke fastslået på denne model. OTA-pakken angiver et grundbuild af typen `userdebug` (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`). Derfor kan `adb root` muligvis virke, **hvis** der kan oprettes en ADB-forbindelse. Det er ikke bekræftet på en fysisk enhed. |
| Udgivet  | Ca. september 2023 (estimat). Shelly viste først Wall Display på IFA i Berlin i september 2023 ([omtale af Shelly på IFA Berlin 2023, Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/))              |

Se [siden om Wall Display-serien](/da/hardware/panels/shelly/) for baggrunden for adgangsmetoden, OTA-adresserne til sporet `WallDisplay` og oversigten over firmwareversioner.

<a id="source"></a>

## Kilde

[Shellys vidensbase om Shelly Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
