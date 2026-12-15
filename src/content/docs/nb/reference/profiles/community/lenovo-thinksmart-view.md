---
title: Lenovo ThinkSmart View (LineageOS)
description: Dokumentasjon for fellesskapsprofilen til én bidragsyters Lenovo ThinkSmart View med LineageOS 15.1 (Android 8.1) installert.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Denne fellesskapsprofilen er bare tilgjengelig for import og bygger på én bidragsyters diagnostikkrapport og skjermtester med en person til stede, dokumentert på GitHub i [#130](https://github.com/panel-assistant/android/issues/130). Den beskriver en Lenovo ThinkSmart View der LineageOS 15.1 (Android 8.1) er installert i stedet for Lenovos originale fastvare. Profilen følger ikke med appen, velges ikke automatisk og er ikke validert av prosjektet.
:::

Panelet i rapporten er en Lenovo ThinkSmart View med Android-identiteten `lenovo starview` / `starfire`, et LineageOS 15.1 (Android 8.1)-systembilde fra fellesskapet og root-tilgang. Generic-profilen kan dimme skjermen når tillatelsen **Modify system settings** (tillatelse til å endre systeminnstillingene) er gitt. Skjermen lyser likevel synlig når lysstyrken i Android er satt til null, fordi fastvaren ikke tilbyr en enhet i Linux-klassen for bakgrunnsbelysning. En test med en person til stede bekreftet at `KEYCODE_SLEEP` setter Android helt i hvilemodus.

|                      |                                                                                                                                                                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilens kjennetegn | modell `lenovo starview` og enhet `starfire` i det lenkede `0.3.0`-utkastet; profilrevisjon `0.4.0` (for panelapp 1.1.0+) krever også `ro.lineage.device=starfire`, slik at original Lenovo-fastvare aldri samsvarer |
| SoC                  | Qualcomm Snapdragon 624 / MSM8953, åtte Cortex-A53-kjerner (kun 32-biters `armeabi-v7a`-brukermiljø)                                                                                                                 |
| Android              | LineageOS 15.1 (Android 8.1, API 27), userdebug, permissiv SELinux                                                                                                                                                   |
| Rapportert fastvare  | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                              |
| Skjerm               | 1280×800, 8,0 tommer (`ro.sf.lcd_density=260`), omtrent 189 ppi                                                                                                                                                      |
| RAM og lagring       | 1,8 GB / 7,8 GB på panelet i rapporten                                                                                                                                                                               |
| Root                 | Android-varianten av `su`, tilgjengelig for appen, og root-hjelpeprogrammet til ha-paneld var aktive i rapporten                                                                                                     |
| Sensorer             | Androids sensorer for omgivelseslys og nærhet vises i det eksporterte profilutkastet. Lenovo oppgir begge for produktet                                                                                              |
| Lysdiode             | Ingen støttet RGB-lysdiode på panelet. Linux-oppføringene for lysdioder i diagnostikkrapporten er ikke deklarert som lys som brukeren kan styre                                                                      |
| Skjerm av            | `keyevent`. Det ble bekreftet at `KEYCODE_SLEEP` setter Android helt i hvilemodus                                                                                                                                    |

<a id="screen-and-wake-behaviour"></a>

## Skjerm og vekking

Profilen [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) endrer skjermavslåing fra `brightness-zero` til `keyevent`. Da ber **Skjerm**-kontrollen (**Screen**) i Home Assistant om Android-hvilemodus i stedet for å sette lysstyrken til fastvarens synlige minimum. Det lenkede `0.3.0`-utkastet samsvarer med `lenovo starview` / `starfire` uten kontroll av en LineageOS-egenskap. Profilrevisjon `0.4.0` (for panelapp 1.1.0+) legger til `ro.lineage.device=starfire`, slik at original Lenovo-fastvare aldri samsvarer.

Maskinvaretesten viste hva som skjer på selve panelet. Berøring vekker ikke panelet fra hvilemodus, men hver av de to fysiske volumknappene kan vekke det. Med profilen aktiv bekreftet bidragsyteren deretter at Home Assistant kan dimme panelet, slå det helt av og vekke det igjen ([#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)). En direkte `KEYCODE_WAKEUP`-kommando vekket ikke panelet med denne fastvaren. ha-paneld bruker også en kort wakelock uten særskilte rettigheter ved vekking med tastehendelser og er derfor ikke avhengig av kommandoen alene.

Det må ikke være satt opp PIN-kode, mønster eller passord. Vekking med tastehendelser kan ellers føre til at et veggmontert panel blir stående på låseskjermen. Tastehendelsesmetoden nekter derfor å sette et sikret panel i hvilemodus og dimmer det i stedet.

<a id="sensors-and-other-hardware"></a>

## Sensorer og annen maskinvare

Det eksporterte profilutkastet for enheten inneholdt observasjoner av både omgivelseslys og nærhet fra Android, og Lenovos produktspesifikasjon oppgir de samme sensorene. Profilen deklarerer derfor den vanlige Android-sensordriveren uten enhetsspesifikke terskler eller kalibrering. Bekreft etter aktivering at begge verdiene reagerer på faktiske endringer.

Lenovo oppgir kamera og mikrofon for ThinkSmart View-konfigurasjoner. Det er ikke bekreftet at opptak via kamera eller mikrofon fungerer med denne fastvaren fra fellesskapet, så begge er deaktivert i denne revisjonen. GPIO- og Linux-navnene for lysdioder i diagnostikkrapporten er også urørt, fordi det ikke er fastslått noen støttet måte å gjøre lysdiodene tilgjengelige for brukeren.

<a id="first-activation"></a>

## Første aktivering

Følg [fremgangsmåten i fellesskapskatalogen](/nb/reference/profiles/community/) for å importere [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (det lenkede `0.3.0`-utkastet mangler kravet `ro.lineage.device=starfire` som ble lagt til i profilrevisjon `0.4.0` for panelapp 1.1.0+), validere profilen og aktivere den mens noen står foran panelet. Etter omstart:

1. Bekreft at `Unofficial Lenovo ThinkSmart View (LineageOS)` er den aktive profilen, og at panelet ikke har gått tilbake til Generic.
2. Slå av **Skjerm** fra Home Assistant og bekreft at Android går helt i hvilemodus.
3. Slå på **Skjerm** fra Home Assistant og bekreft at dashbordet kommer tilbake uten låseskjerm. Hvis dette mislykkes, vekker du panelet med en fysisk volumknapp.
4. Bekreft at berøring alene ikke vekker panelet, slik den opprinnelige maskinvaretesten viste.
5. Sjekk at verdiene for omgivelseslys og nærhet reagerer på fysiske endringer.
6. Prøv gjenopprettingen som er beskrevet i fellesskapskatalogen mens noen fortsatt er ved panelet, før du lar panelet kjøre uten tilsyn med denne profilen.

Bidragsyterens rapport dekker trinn 2 og 3 på fastvaren i rapporten. Det er dette `tested_firmware` registrerer.
