---
title: Fællesskabets panelprofiler
description: Profiler fra fællesskabet til paneler uden medfølgende profil, sikker import, og aktivering af et kamera, som profilen ikke erklærer.
sidebar:
  label: Oversigt
  order: 0
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Dette katalog viser profiler fra fællesskabet, som ikke følger med ha-paneld. At en profil står her, betyder ikke, at ha-paneld virker på den nævnte hardware, som den sælges. Profilen kan være lavet til en bestemt geninstallation af firmware, en ændret firmware eller en enkelt rapporteret installation frem for producentens originale software.

Profiler fra fællesskabet indgår ikke i appens automatiske matchning af medfølgende profiler. Hent den enkelte YAML-fil, og undersøg dens kilde, testede firmware og begrænsninger. Følg trinnene for din version nedenfor.

Gem først, når kontrollen eller forhåndsvisningen viser, at alle betingelser i mindst én hel matchgruppe stemmer overens med panelets uforanderlige enhedsoplysninger. Det er ikke nok, at navnet passer. Lokal aktivering håndhæver identiteten og afviser usikker eksklusiv overtagelse af touchskærmen. Den kontrollerer ikke på forhånd, at alle privilegerede adgangsveje virker på panelet. Efter den kontrollerede genstart undersøger de kørende funktionsdrivere deres grænseflader og rettigheder ved initialisering eller brug. Utilgængelige funktioner forbliver utilgængelige. Opstartskontrollen afgør, om kandidaten forbliver aktiv, eller om der rulles tilbage. En vellykket kontrol, import eller aktivering er aldrig bevis for, at alle erklærede funktioner virker.

<a id="trying-a-community-profile-safely"></a>

## Sikker afprøvning af en fællesskabsprofil

**Udgivet panelapp 1.0**

1. Åbn panelets enhedsside i Home Assistant, vælg **Besøg**, og åbn <span lang="en">**Profile**</span>. Eksportér den aktive revision, og lav en aktuel fuld sikkerhedskopi af panelet. Hvis du forbinder direkte, skal du bruge panelets rapporterede HTTP-port (`http://<panel-ip>:8888/profiles` med standardporten).
2. Hent og gennemgå YAML-filen. Kontrollér, at de præcise antagelser om firmware og ændringer passer til panelet foran dig.
3. Brug <span lang="en">**Import**</span> og <span lang="en">**Validate YAML**</span> på siden <span lang="en">**Profile**</span>. Fortsæt ikke, hvis identiteten ikke matcher fuldt ud, en krævet kompileret driver mangler, eller en usikker inputtilknytning rapporteres. Validering viser ikke, om de nødvendige hardwarerettigheder faktisk er tilgængelige.
4. Brug <span lang="en">**Save revision**</span> til at gemme en inaktiv, lokal revision. Den kørende profil ændres ikke ved gemning.
5. Afprøv kun profilen og vælg kun <span lang="en">**Activate**</span>, mens nogen kan se og røre panelet. Følg [tjeklisten til profiltest](/da/reference/profiles/testing/). Aktiveringen er bundet til nøjagtigt profil-id, revision og indholdshash.
6. Efter genstart skal du se de aktuelle funktionsresultater og bekræfte aktiv revision, forventede betjeningsmuligheder og entiteter i Home Assistant. En utilgængelig adgangsvej må ikke betragtes som fungerende. Afprøv <span lang="en">**Rollback**</span>, før profilen bruges uden opsyn. En mislykket opstartskontrol kan automatisk gendanne den senest fungerende revision.

I den selvstændige 1.0-arbejdsgang vender panelet tilbage til automatisk matchning af medfølgende profiler eller Generic med <span lang="en">**Use automatic**</span>.

**Udviklingsbuilds af Panel Assistant 1.1 med en kompatibel panelapp**

1. Lav en aktuel, fuld panelsikkerhedskopi, og behold den nøjagtige YAML for både aktiv revision og kandidat. Åbn **Alle paneler** → **Profiler** i Home Assistant. Vælg målpanelet under **Kontrollér på**, indsæt den gennemgåede YAML i editoren, og vælg **Kontrollér**. Udfør samme kontrol af identitet, kompatibilitet og input, før du gemmer.
2. Vælg **Gem profil** for at gemme en selvstændig profil i biblioteket. Redigerer du i stedet en delt profil, kan gemningen opdatere de paneler, der er tildelt profilen.
3. Vælg knappen **Prøv på …**, hvor testpanelets navn står efter »på«, mens nogen er fysisk til stede. Kontrollér den kørende revision, funktionerne og entiteterne, når appen er tilbage.
4. Vælg panelet under **Panelværktøjer**, og åbn **Gendannelse**. En central tildeling eller standardregel kan tilsidesætte eller forhindre gendannelse. Kontrollér, at en gendannelsesvej er tilgængelig, og afprøv den, mens nogen stadig er ved panelet, før profilen bruges uden opsyn.

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Aktivér et kamera, som panelets profil ikke erklærer

Kamerafunktionen tilbydes på alle paneler med et kamera. Det kan være et kamera, profilen erklærer med `hardware.camera`, eller et kamera, Android registrerer på et panel, hvis profil ikke siger noget om kameraet. En enhed med fungerende kamerahardware behøver derfor normalt ingen profilpost. Kameragruppen vises på konfigurationssiden (<span lang="en">**Configure**</span> i 1.0, **Konfigurér** i 1.1-udviklingsversionen) uden ændringer i YAML.

Tre ting kan stadig gøre kameraet utilgængeligt. Kamerakortet på konfigurationssiden bliver stående og viser årsagen:

- **Profilen undertrykker kameraet.** `hardware.camera: false` angiver bevidst en tredje tilstand. Udelades nøglen, gælder den tilstand ikke. Indstillingen siger, at enheden Android har fundet, ikke er et egnet rumkamera, f.eks. hvis den er en HDMI-optageindgang. Fjern linjen, eller sæt den til `true` for at tilbyde kameraet.
- **Android registrerede intet kamera.** Hvis panelet har et kamera, skal du angive `hardware.camera: true` i profilen. Erklæringen har forrang, hvis Android ikke finder nogen enhed. Den løser også problemet, når kameratjenesten findes, men registreringen er upålidelig.
- **Der er endnu ikke svar på registreringen.** Det siger intet om hardwaren. Vent et par sekunder, og genindlæs konfigurationssiden. Ingen redigering er nødvendig.

Du kan erklære et kamera, som enheden ikke stiller til rådighed, uden at destabilisere panelet. En lille kontrol under kørsel læser Androids liste over kamera-id'er til funktionsoversigten. Et erklæret kamera tilbydes stadig. Uden et tilgængeligt kamera afviser panelet åbning med den klassificerede fejl `no_camera_id` og foreslår at rette profilen.

Et krav følger med indstillingen. Kameraet kan kun bruges, hvis panelet kan gøre det synligt i rummet, at kameraet er åbent. Når skærmen er slukket, kræver det en indikator, der virker uden skærmen. En fungerende LED-indikator er nødvendig for optagelse, mens skærmen er slukket. Med skærmen tændt kan indikatoren på skærmen opfylde kravet uden en LED. Angiv `hardware.camera_lens_offset_px`, så indikatoren sidder under linsen frem for ved siden af.

Alt andet ved kameraet fungerer som før. Det er slukket, indtil det aktiveres. Kontakten foreslås aldrig som standard, og aktivering via Home Assistants kameraentitet kræver godkendelse på panelets egen skærm. Kameraindstillingen på konfigurationssiden er en særskilt indstillingsmulighed for ejeren.

<a id="catalogue"></a>

## Katalog

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) samt `community-amazon-echo-show-lineageos18.yaml` til `checkers`, `cronos` og `crown` og `community-amazon-echo-spot-lineageos18.yaml` til Echo Spot `rook` med sensor kun til omgivelseslys (de to sidstnævnte i Panel Assistant 1.1): udkast til MT8163-baserede Echo Show 5/8 og Echo Spot, hvor ejeren har installeret LineageOS 18.1. Fabriksudgaven af Fire OS understøttes ikke. Det linkede 1.0-udkast til `cronos` bruger `brightness-zero` til skærmslukning og er fra før LineageOS-kontrollerne og skiftet til drift uden rootadgang. I Panel Assistant 1.1 kræver alle tre udkast `ro.product.system.device` og en LineageOS-buildidentitet, så fabriksudgaven af Fire OS aldrig matcher. De kører uden rootadgang og bruger Androids `AccessibilityService` uden `su` på appniveau. De bruger som standard `brightness-zero` til skærmslukning, indtil test på fysisk hardware viser, om `accessibility-lock` tillader vækning ved berøring eller kræver tryk på en lydstyrkeknap. På `cronos` bruger de `dashboard_zoom: 85`, og de leder ikke efter en nærhedssensor på `rook` (TI `OPT3001` måler kun omgivelseslys). Den fysiske kontakt til kameraskodden på Show 5/8 håndteres skrivebeskyttet. Oplåsning, flashing og ROM-vedligeholdelse ligger uden for projektets område. Se de [profilspecifikke evidensnoter](/da/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): et udkast til ejerinstalleret LineageOS 15.1 (Android 8.1) på Lenovo ThinkSmart View. Det linkede `0.3.0`-udkast matcher `lenovo starview` / `starfire` og vælger Android-dvale med `KEYCODE_SLEEP`, fordi lysstyrke nul stadig lyser synligt. Profilrevision `0.4.0` (til panelappen 1.1.0+) tilføjer kontrollen `ro.lineage.device=starfire`, så Lenovos fabriksfirmware aldrig matcher. Det noterer, at berøring ikke vækker panelet, mens en lydstyrkeknap gør, og gengiver bidragyderens bekræftelse af, at Home Assistant kan dæmpe panelet, slukke det helt og vække det igen. Se de [profilspecifikke evidensnoter](/da/reference/profiles/community/lenovo-thinksmart-view/).
- `community-jbl-link-view.yaml` (i Panel Assistant 1.1): Et udkast til ejerklargjorte JBL Link View-enheder (`opal`) med Android Things 8.1 (`OIMK.211005.001`). Udkastet skelner mellem enheder med `iot_msm8x53_som` ved hjælp af `ro.oem.product.brand=JBL`, så det aldrig matcher Lenovo Smart Display 8/10. Det bruger `brightness-zero` til skærmslukning og beskriver, hvorfor `com.google.android.things.sparrow.oem` skal beholdes, samt lydforstærkning i `mixer_paths.xml`. Oplåsning, EDL og flashing ligger uden for projektets område. Se de [profilspecifikke evidensnoter](/da/reference/profiles/community/jbl-link-view/).
- `community-lenovo-smart-clock-2.yaml` (i Panel Assistant 1.1): Et udkast til ejerklargjorte Lenovo Smart Clock 2-enheder (`CD-24502F`, `Helios`) med fabriksudgaven af Android 10 Go. Målgruppen er en 32-bit `armeabi-v7a`-opsætning som launcher eller kiosk uden rootadgang, med noter om begrænset RAM, producentpakker og WebView på API 29. Oplåsning, BROM/EDL og flashing ligger uden for projektets område. Se de [profilspecifikke evidensnoter](/da/reference/profiles/community/lenovo-smart-clock-2/).
- `community-lenovo-smart-display-8-10.yaml` og `community-lenovo-smart-display-7.yaml` (i Panel Assistant 1.1 under [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)): Udkast til ejerklargjorte Lenovo Smart Display 8/10 (`amber`/`blueberry`, Android Things `OIMK`) og 7 (`ivy`, `OIMC` / `ivy-aosp81`). Kun 32-bit `armeabi-v7a`, skærmslukning med `brightness-zero` og krav om at beholde `com.google.android.things.sparrow.oem`. Panel Assistant leverer ingen værktøjer til oplåsning eller flashing. Se de [profilspecifikke evidensnoter](/da/reference/profiles/community/lenovo-smart-display/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml): Et udkast til én bidragyders 5,5-tommers Sunworld YC-SM55P med Portworld P76S01-printkort, der også bruges i den 8-tommers YC-SM08P og varianterne fra Wiren Board, ALLNET og herry-24. Profilen registrerer RK3576S-identiteten dokumenteret af firmwaren og bruger konservative Android-styreveje. Valgfrie sensorer og kamera forbliver deaktiveret, indtil de er afprøvet på fysisk hardware. Den generiske Rockchip-buildidentitet er ikke sikker nok til automatisk valg. I Panel Assistant 1.1 matcher den medfølgende `sunworld-p76s01`-profil det kortspecifikke visningspræfiks `P76S01-` for buildet på både YC-SM55P og YC-SM08P og fjerner afsluttende NUL-byte fra `/sys/ex_ctl/human`. Se de [profilspecifikke evidensnoter](/da/reference/profiles/community/sunworld-yc-sm55p/).
- `community-aqara-magicpad-s1.yaml` og `community-aqara-magicpad-s1-pro.yaml` (i Panel Assistant 1.1 under `docs/profiles/unofficial/`): Særskilte fællesskabsudkast til ejerklargjorte Aqara MagicPad S1 (`lumi.controller.a4acn1`, Allwinner R311, Android 8.1, kun `armeabi-v7a`, inverteret `Si1151`-`TYPE_PROXIMITY`, UART `EFR32MG21` på `/dev/ttyS2`, ingen relæer) og MagicPad S1 Pro (`lumi.controller.acn002` / `AIP10A`, MediaTek MT8788, Android 9, `arm64-v8a` + `armeabi-v7a`, inverteret `STK3x1x`/`EPL2219`-`TYPE_PROXIMITY`, ingen Zigbee-radio eller relæer). Fabriksudgaverne har ingen ADB-indstilling til brugeren. Ejeren skal selv klargøre dem via FEL (S1) eller MediaTek BROM/fastboot (S1 Pro). Det ligger uden for Panel Assistants område.

Se [vejledningen til panelprofiler](/da/reference/profiles/), [formatreferencen](/da/reference/profiles/format/), [tjeklisten til test](/da/reference/profiles/testing/) og [vejledningen til deling](/da/reference/profiles/sharing/) for format, tillidsgrænse og krav til bidrag.
