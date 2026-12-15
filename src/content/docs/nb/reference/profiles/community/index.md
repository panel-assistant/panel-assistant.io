---
title: Panelprofiler fra fellesskapet
description: Profiler fra fellesskapet for paneler uten medfølgende profil, trygg import og aktivering av kameraer som profilen ikke angir.
sidebar:
  label: Oversikt
  order: 0
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Denne katalogen inneholder fellesskapsprofiler som ikke følger med ha-paneld. At en profil er oppført her, gir ingen garanti for at ha-paneld fungerer på maskinvaren slik den selges. Profilen kan gjelde en bestemt installasjon av alternativ fastvare, en fastvareendring eller én rapportert installasjon. Den gjelder ikke nødvendigvis produsentens originale programvare.

Fellesskapsprofiler inngår ikke i panelappens automatiske valg blant medfølgende profiler. Last ned den enkelte YAML-filen og se gjennom kilden, den testede fastvaren og begrensningene. Følg fremgangsmåten for din appversjon.

Før du lagrer, må kontrollen eller forhåndsvisningen vise at alle vilkår i minst én hel samsvarsgruppe stemmer med panelets uforanderlige enhetsopplysninger. Navnet alene er ikke tilstrekkelig. Ved innfødt aktivering på panelet håndheves denne identitetskontrollen, og utrygge eksklusive grep om berøringsskjermens inndata avvises. Aktiveringen kontrollerer ikke alle privilegerte tilgangsveier på forhånd. Etter den kontrollerte omstarten undersøker driverne for hver funksjon sine grensesnitt og rettigheter når de initialiseres eller brukes. Utilgjengelige funksjoner forblir utilgjengelige. Resultatet av oppstartskontrollen avgjør om kandidaten forblir aktiv eller rulles tilbake. Selv en vellykket kontroll, import eller aktivering gir ingen garanti for at alle funksjonene i profilen virker.

<a id="trying-a-community-profile-safely"></a>

## Slik tester du en fellesskapsprofil på en trygg måte

**Utgitt panelapp 1.0**

1. Åpne panelets enhetsside i Home Assistant, velg **Besøk** (<span lang="en">**Visit**</span> på engelsk) og åpne deretter <span lang="en">**Profile**</span>. Eksporter den aktive revisjonen og ta en ny, fullstendig sikkerhetskopi av panelet. Hvis du kobler til direkte, bruker du HTTP-porten panelet rapporterer (`http://<panel-ip>:8888/profiles` med standardporten).
2. Last ned YAML-filen og se gjennom den. Kontroller at den nøyaktige fastvaren og eventuelle endringer som profilen forutsetter, gjelder panelet du skal teste.
3. Bruk <span lang="en">**Import**</span> og <span lang="en">**Validate YAML**</span> på <span lang="en">**Profile**</span>-siden. Stopp hvis identiteten bare samsvarer delvis, en påkrevd kompilert driver mangler, eller systemet rapporterer en utrygg inndatatildeling. Tilgangen til maskinvaren må fortsatt testes under kjøring.
4. Bruk <span lang="en">**Save revision**</span> til å lagre en inaktiv lokal revisjon. Lagringen påvirker ikke profilen panelet bruker.
5. Følg [sjekklisten for profiltesting](/nb/reference/profiles/testing/). Test og bruk <span lang="en">**Activate**</span> bare mens noen kan se og berøre panelet. Aktiveringen er knyttet til nøyaktig profil-ID, revisjon og innholdshash.
6. Etter omstart ser du gjennom resultatene av funksjonskontrollene og bekrefter aktiv revisjon, forventede kontroller og Home Assistant-entiteter. Regn enhver utilgjengelig tilgangsvei som utilgjengelig. Test <span lang="en">**Rollback**</span> før du stoler på profilen uten tilsyn. Hvis oppstartskontrollen mislykkes, kan panelet automatisk gå tilbake til den siste fungerende revisjonen.

I den frittstående arbeidsflyten i 1.0 fører <span lang="en">**Use automatic**</span> panelet tilbake til automatisk valg blant medfølgende profiler eller Generic.

**Utviklingsversjoner av Panel Assistant 1.1 med en kompatibel panelapp**

1. Ta en ny, fullstendig sikkerhetskopi av panelet og behold de nøyaktige YAML-filene for den aktive profilen og kandidaten. I Home Assistant åpner du **Alle paneler** → **Profiler**. Velg målpanelet under **Kontroller på**, lim inn YAML-koden du har gått gjennom, og velg **Kontroller**. Gjør de samme kontrollene av identitet, kompatibilitet og inndata før du lagrer.
2. Velg **Lagre profil** for å lagre en selvstendig profil i biblioteket. Hvis du redigerer en delt profil, kan lagring oppdatere panelene den er tilordnet.
3. Sørg for at noen er fysisk til stede, og bruk knappen **Prøv på** med navnet på testpanelet. Bekreft aktiv revisjon, funksjoner og entiteter når appen er tilbake.
4. Velg panelet under **Panelverktøy**, og åpne **Gjenoppretting**. En sentral tilordning eller standardregel kan overstyre eller hindre gjenoppretting. Sørg for at det finnes en vei tilbake, og test den mens noen fortsatt er ved panelet, før du stoler på profilen uten tilsyn.

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Aktivere kamera på et panel der profilen ikke angir det

Kamera tilbys på alle paneler som har et kamera, enten det er angitt i profilen med `hardware.camera`, eller Android registrerer det på et panel der profilen ikke sier noe om kamera. Et kort med fungerende kameramaskinvare trenger derfor vanligvis ingen profiloppføring. Kameragruppen vises under **Konfigurer** (<span lang="en">**Configure**</span> i 1.0) uten at noen trenger å redigere YAML.

Tre forhold kan fortsatt gjøre kameraet utilgjengelig. Kamerakortet under <span lang="en">**Configure**</span> blir stående og viser hva som gjelder.

- **Profilen undertrykker kameraet.** `hardware.camera: false` er en egen, uttrykkelig tilstand for en registrert enhet som ikke er et brukbart romkamera, for eksempel en HDMI-inngang for opptak. Fjern linjen eller sett verdien til `true` for å tilby kameraet.
- **Android registrerte ikke noe kamera.** Hvis panelet har et kamera, angir du `hardware.camera: true` i profilen. En uttrykkelig oppføring har forrang hvis Android rapporterer en tom kameraliste. Dette virker også når kameratjenesten finnes, men kameralisten er upålitelig.
- **Kameralisten er ennå ikke tilgjengelig.** Utfallet er foreløpig uavklart. Vent noen sekunder og last inn <span lang="en">**Configure**</span> på nytt. Du trenger ikke redigere profilen.

Du kan trygt angi et kamera som kortet ikke gjør tilgjengelig. En enkel kontroll under kjøring leser Androids liste over kamera-ID-er for å rapportere funksjoner. Kameraet som er angitt, tilbys fortsatt. Hvis kortet ikke har et kamera, avvises forsøk på å åpne det med feilkoden `no_camera_id`, og veiledningen til feilen sier at profilen er feil. Dette påvirker ikke panelets stabilitet.

Kamerabruk krever at panelet kan vise dem i rommet at kameraet er åpent. Når skjermen er av, må indikatoren fungere uavhengig av skjermen. Opptak mens skjermen er av krever en fungerende LED-indikator. Når skjermen er på, kan indikatoren på skjermen oppfylle kravet uten LED. Angi `hardware.camera_lens_offset_px` slik at indikatoren vises rett under linsen.

Kameraet er avslått til du aktiverer det, og bryteren foreslås aldri som standardvalg. Aktivering via kameraentiteten i Home Assistant ber om godkjenning på panelets egen skjerm. Kamerainnstillingen under <span lang="en">**Configure**</span> er en egen måte for eieren å konfigurere kameraet på.

<a id="catalogue"></a>

## Katalog

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (og `community-amazon-echo-show-lineageos18.yaml` på 1.1.0+ for `checkers`, `cronos`, `crown` og `rook`): utkast for eierinstallert LineageOS 18.1 på MT8163 Echo Show 5 / 8- og Echo Spot-enheter. Original Fire OS støttes ikke. Det lenkede 1.0-utkastet for `cronos` bruker `brightness-zero` for skjermavslåing og kom før LineageOS-kontrollene i 1.1.0. På 1.1.0+ krever begge utkastene `ro.product.system.device` sammen med en LineageOS-byggidentitet (slik at original Fire OS aldri samsvarer), bytter skjermavslåing til `KEYCODE_SLEEP` fordi MediaTeks LED-klasse for baklys ikke har `bl_power`, og lar bryteren for kameradekselet være skrivebeskyttet. Opplåsing, flashing og ROM-vedlikehold ligger utenfor prosjektets omfang. Se [dokumentasjonen for denne profilen](/nb/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): et utkast for eierinstallert LineageOS 15.1 (Android 8.1) på Lenovo ThinkSmart View. Det lenkede `0.3.0`-utkastet samsvarer med `lenovo starview` / `starfire` og velger Android-hvilemodus med `KEYCODE_SLEEP` fordi skjermen fortsatt lyser synlig ved lysstyrke null. Profilrevisjon `0.4.0` (for panelapp 1.1.0+) legger til kravet `ro.lineage.device=starfire`, slik at original Lenovo-fastvare aldri samsvarer. Profilen dokumenterer at berøring ikke vekker panelet, men at en volumknapp gjør det, og at bidragsyteren har bekreftet at Home Assistant kan dimme panelet, slå det helt av og vekke det igjen. Se [dokumentasjonen for denne profilen](/nb/reference/profiles/community/lenovo-thinksmart-view/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) er et utkast for én bidragsyters 5,5-tommers Sunworld YC-SM55P med kortet Portworld P76S01. Profilen dokumenterer RK3576S-identiteten som fastvaren viser, og bruker forsiktige tilgangsveier for styring via Android. Valgfrie sensorer og kameramaskinvare holdes deaktivert til de er testet fysisk. Den generiske Rockchip-byggidentiteten kan ikke brukes trygt for automatisk profilvalg. Se [dokumentasjonen for denne profilen](/nb/reference/profiles/community/sunworld-yc-sm55p/) (på engelsk).

Se [veiledningen for panelprofiler i drift](/nb/reference/profiles/), [formatreferansen](/nb/reference/profiles/format/), [sjekklisten for testing](/nb/reference/profiles/testing/) og [veiledningen for deling](/nb/reference/profiles/sharing/) for profilformat, tillitsgrenser og krav til bidrag.
