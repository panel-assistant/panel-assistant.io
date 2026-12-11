---
title: Leverandørpakker
description: Hindre utvalgte leverandørapper i å starte når panelet slås på, og legge et vindu over dashbordet. Endringen kan angres.
---

Etter en fastvareoppdatering kan en leverandørapp starte automatisk og legge en flytende widget over dashbordet. På Sonoff NSPanel Pro 120 førte for eksempel en fastvareoppdatering til at `com.eWeLinkControlPanel` startet automatisk og la en kontrollwidget over det panelet viste. Panelappen kan begrense slike pakker, men bare dem du velger.

<a id="what-it-does"></a>

## Slik fungerer det

Panelappen utfører tre handlinger i bakgrunnen som krever utvidede rettigheter. Den venter med å bruke valgene dine til førstegangsoppsettet er fullført. Ved oppstart bruker appen de lagrede valgene på nytt for pakkene som kan begrenses, når root eller root-hjelperen er tilgjengelig.

| Trinn                        | Mekanisme                                   | Virkning                                                                                  |
| ---------------------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Tving stopp                  | `am force-stop <pkg>`                       | Stopper appen og fjerner en eventuell flytende widget den viste.                          |
| Slå av automatisk oppstart   | `pm disable-user --user 0 <pkg>`            | Hindrer appen i å starte ved neste oppstart av panelet. Kan angres med `pm enable <pkg>`. |
| Blokker overliggende vinduer | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Fjerner appens tillatelse til å vise et flytende vindu over dashbordet.                   |

Alle tre handlingene krever **root eller [root-hjelperen](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. På paneler som [Tuya TPA10](/nb/hardware/panels/tuya/tpa10/) (veiledning på engelsk), der appen ikke har direkte root-tilgang, kjører en fungerende hjelper kommandoene `STOP`, `DISABLE` og `OVERLAY`.

<a id="using-it"></a>

## Bruk funksjonen

Administrer leverandørpakker på fanen **Installer** i panelets eget nettgrensesnitt. Det kan være aktuelt når du setter opp panelet eller etter en fastvareoppdatering.

Åpne adressen til panelet direkte, for eksempel `http://<panel-ip>:8888/install` med standardporten. **Besøk** på enhetssiden for panelet i Home Assistant kan åpne panelets nettgrensesnitt eller siden for panelet i sidemenyen i Panel Assistant. Åpne **Installer** i panelets nettgrensesnitt, og finn kortet **Leverandørpakker**.

Trykk på **Finn en pakke…** for å se appene på panelet, delt inn i grupper slik at det blir lettere å velge:

- **Anbefalt for dette panelet** viser fastvareapper som maskinvareprofilen har merket. Profilen for NSPanel Pro omfatter `com.eWeLinkControlPanel`, som vises hvis pakken er installert og kan begrenses. Hver oppføring har merkelapper, for eksempel **leverandør** (`vendor`) for panelprodusentens apper, `chipset` for brikkeprodusentens fabrikk- og testapper, **overlegg** (`overlay`) eller `boot`. Et kort notat fra profilen forklarer hvorfor pakken står i listen.
- **Andre apper** viser apper på panelet som ikke er en del av Androids kjernesystem. På et panel uten kjent profil kan du se etter leverandørapper med en snarvei i appmenyen eller tillatelse til å vise overliggende vinduer. Hvis en pakke ikke står i listen, kan du skrive inn navnet direkte.
- **Bruker mest CPU** viser pakkene som bruker mest CPU akkurat nå. Beskyttede pakker vises til orientering uten handlingsknapp. Begrens bare en pakke du kjenner igjen.

Velg **Begrens** for en pakke som kan begrenses, eller skriv inn pakkenavnet hvis du kjenner det. Hvis **Begrens alle anbefalte apper** vises, velger knappen anbefalte pakker som er installert på panelet og kan begrenses. Valgene lagres med en gang. Kortet viser de valgte pakkene med knappen **Aktiver på nytt** ved hver. Pakkevelgeren har også **Aktiver på nytt** for pakker som allerede er deaktivert, når funksjonen har lov til å håndtere dem.

Ved nytt oppsett er ingen pakker valgt. Uten root eller hjelperen vises kortet, men det er låst og forklarer hvilken tilgang som mangler. I panelapp 1.0.7 må du godkjenne handlingene <span lang="en">**Tame**, **Tame all recommended**</span> og <span lang="en">**Re-enable**</span> på selve panelet hvis modusen <span lang="en">**Hardened**</span> er slått på og du åpner panelets nettadresse fra en annen enhet. I den versjonen heter fanen og kortet <span lang="en">**Install**</span> og <span lang="en">**Vendor packages**</span>.

<a id="safety"></a>

## Sikkerhet

- **Endringen kan angres.** Bruk **Aktiver på nytt**. Pakken forblir installert med alle appdata. App- og fastvareoppdateringer kan endre hvilke pakker som finnes på panelet. Når panelappen beholder innstillingene sine, beholder den også valgene dine.
- **Kritiske pakker avvises.** Appen beskytter systemgrensesnittet, Innstillinger, telefoni, Android-rammeverket og selve Panel Assistant. Root-hjelperen nekter også å stoppe eller deaktivere disse pakkene.
- **Aktivering på nytt bevarer den lagrede tillatelsen.** Når du aktiverer en pakke panelappen har begrenset, prøver panelappen å gjenopprette tillatelsen til overliggende vinduer som den registrerte før pakken ble begrenset. Hvis gjenopprettingen mislykkes, beholder den den lagrede tillatelsen til et nytt forsøk. Hvis pakken ble deaktivert på en annen måte og ikke har en lagret tillatelse, prøver **Aktiver på nytt** bare å aktivere den.

:::caution
Du velger selv hvilke pakker som skal deaktiveres. Hold deg til leverandørprogramvare du kjenner igjen. Hvis du deaktiverer appen du bruker som startskjerm, kan panelet bli vanskelig å betjene på selve skjermen. Hvis du fortsatt kommer inn i nettgrensesnittet på panelet, kan du velge **Aktiver på nytt** på kortet **Leverandørpakker**. La pakken være hvis du er i tvil.
:::
