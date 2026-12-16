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

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (sammen med `community-amazon-echo-show-lineageos18.yaml` for `checkers`, `cronos` og `crown`, og `community-amazon-echo-spot-lineageos18.yaml` for Echo Spot `rook`, som bare måler omgivelseslys, begge i Panel Assistant 1.1): Utkast for MT8163-enheter i Echo Show 5/8- og Echo Spot-seriene med LineageOS 18.1 installert av eieren. Original Fire OS støttes ikke. Det lenkede 1.0-utkastet for `cronos` bruker `brightness-zero` til å slå av skjermen, men kom før LineageOS-identitetssjekkene og driften uten root. I Panel Assistant 1.1 krever alle tre utkastene `ro.product.system.device` og LineageOS-byggidentitet, slik at original Fire OS aldri samsvarer. De kjører uten root og bruker Androids `AccessibilityService` uten `su` for appen, bruker som standard `brightness-zero` til fysisk testing bekrefter om `accessibility-lock` tillater vekking ved berøring eller krever en volumknapp, setter `dashboard_zoom: 85` på `cronos`, hopper over søk etter nærhetssensor på `rook` (TI `OPT3001` måler bare omgivelseslys) og har bare lesetilgang til bryteren for kameradekselet på Show 5/8. Opplåsing, flashing og ROM-vedlikehold ligger utenfor prosjektets omfang. Se [dokumentasjonen for profilen](/nb/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): et utkast for eierinstallert LineageOS 15.1 (Android 8.1) på Lenovo ThinkSmart View. Det lenkede `0.3.0`-utkastet samsvarer med `lenovo starview` / `starfire` og velger Android-hvilemodus med `KEYCODE_SLEEP` fordi skjermen fortsatt lyser synlig ved lysstyrke null. Profilrevisjon `0.4.0` (for panelapp 1.1.0+) legger til kravet `ro.lineage.device=starfire`, slik at original Lenovo-fastvare aldri samsvarer. Profilen dokumenterer at berøring ikke vekker panelet, men at en volumknapp gjør det, og at bidragsyteren har bekreftet at Home Assistant kan dimme panelet, slå det helt av og vekke det igjen. Se [dokumentasjonen for denne profilen](/nb/reference/profiles/community/lenovo-thinksmart-view/).
- `community-jbl-link-view.yaml` (i Panel Assistant 1.1): Utkast for JBL Link View (`opal`) klargjort av eieren med Android Things 8.1 (`OIMK.211005.001`). Skiller enheter med `iot_msm8x53_som` ved å sjekke `ro.oem.product.brand=JBL`, slik at Lenovo Smart Display 8/10 aldri får profilen. Bruker `brightness-zero` til å slå av skjermen. Dokumenterer at `com.google.android.things.sparrow.oem` må beholdes, samt mikrofonforsterkning i `mixer_paths.xml`. Opplåsing, EDL og flashing ligger utenfor prosjektets omfang. Se [dokumentasjonen for profilen](/nb/reference/profiles/community/jbl-link-view/).
- `community-lenovo-smart-clock-2.yaml` (i Panel Assistant 1.1): Utkast for Lenovo Smart Clock 2 (`CD-24502F`, `Helios`) klargjort av eieren med original Android 10 Go. Beregnet på 32-biters `armeabi-v7a`-oppsett med startapp og kioskmodus uten root. Dekker lite RAM, produsentpakker og WebView på API 29. Opplåsing, BROM/EDL og flashing ligger utenfor prosjektets omfang. Se [dokumentasjonen for profilen](/nb/reference/profiles/community/lenovo-smart-clock-2/).
- `community-lenovo-smart-display-8-10.yaml` og `community-lenovo-smart-display-7.yaml` (i Panel Assistant 1.1, under [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)): Utkast for Lenovo Smart Display 8/10 (`amber`/`blueberry`, Android Things `OIMK`) og 7 (`ivy`, `OIMC` / `ivy-aosp81`), klargjort av eieren. Rent 32-biters `armeabi-v7a`, `brightness-zero` for å slå av skjermen og krav om å beholde `com.google.android.things.sparrow.oem`. Panel Assistant leverer ingen verktøy for opplåsing eller flashing. Se [dokumentasjonen for profilene](/nb/reference/profiles/community/lenovo-smart-display/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml): Et utkast for én bidragsyters 5,5-tommers Sunworld YC-SM55P med Portworld P76S01-kortet, som også brukes i 8-tommers YC-SM08P og modellene som selges under navnene Wiren Board, ALLNET og herry-24. Profilen bruker RK3576S-identiteten fra fastvaren og forsiktige Android-metoder for styring. Valgfrie sensorer og kamera forblir deaktivert til de er testet på fysisk maskinvare. Den generiske Rockchip-byggidentiteten er ikke trygg å bruke til automatisk valg. I Panel Assistant 1.1 gjenkjenner den medfølgende `sunworld-p76s01`-profilen bygg-ID-er med prefikset `P76S01-` for både YC-SM55P og YC-SM08P, og fjerner avsluttende NUL-byte fra dataene som leses fra `/sys/ex_ctl/human`. Se [dokumentasjonen for profilen](/nb/reference/profiles/community/sunworld-yc-sm55p/).
- `community-aqara-magicpad-s1.yaml` og `community-aqara-magicpad-s1-pro.yaml` (i Panel Assistant 1.1, under `docs/profiles/unofficial/`): Separate utkast for enheter klargjort av eieren, Aqara MagicPad S1 (`lumi.controller.a4acn1`, Allwinner R311, Android 8.1, kun `armeabi-v7a`, invertert `Si1151` `TYPE_PROXIMITY`, UART `EFR32MG21` på `/dev/ttyS2`, ingen releer) og MagicPad S1 Pro (`lumi.controller.acn002` / `AIP10A`, MediaTek MT8788, Android 9, `arm64-v8a` + `armeabi-v7a`, invertert `STK3x1x`/`EPL2219` `TYPE_PROXIMITY`, ingen Zigbee-radio eller releer). Fabrikkversjonene har ingen ADB-bryter for brukeren. Eieren må selv klargjøre enheten via FEL (S1) eller MediaTek BROM/fastboot (S1 Pro), utenfor Panel Assistants omfang.

Se [veiledningen for panelprofiler i drift](/nb/reference/profiles/), [formatreferansen](/nb/reference/profiles/format/), [sjekklisten for testing](/nb/reference/profiles/testing/) og [veiledningen for deling](/nb/reference/profiles/sharing/) for profilformat, tillitsgrenser og krav til bidrag.
