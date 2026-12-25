---
title: Panelprofiler ved kjøring
description: Slik skriver, tester og aktiverer du en profil for en bestemt modell av et Android-veggpanel.
sidebar:
  label: Oversikt
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

En profil er en tekstfil i YAML-format. Den forteller panelappen ha-paneld hvordan den skal gjenkjenne en panelmodell, og hvilke innebygde drivere den skal tillate.

- **Panel Assistant 1.1 med panelapp 1.1:** [Bruk profilredigeringen i Home Assistant](#panel-assistant-11).
- **Panelapp 1.0:** [Bruk profilsiden på panelet](#panel-app-10).

Åpne `http://<panel-ip>:8888/diag` og les linjen med `ha-paneld` for å se hvilken versjon av panelappen du har.

Les [sjekklisten for testing](/nb/reference/profiles/testing/) først. Noen må være ved panelet hver gang du tester maskinvare eller pakker.

## Panel Assistant 1.1

1. Åpne **Alle paneler** → **Profiler** i Home Assistant.
2. Begynn på profilen. Ikke lim inn tekst over profilen som vises når siden åpnes. Den kan være i bruk.
   - **Ny profil:** Velg **Ny profil**, og erstatt startteksten med din egen YAML-kode eller et [eksempel](#examples).
   - **Endre en eksisterende profil:** Åpne profilen, velg **Rediger en kopi**, og endre kopien. Finn innstillingen du vil endre, i [formatreferansen](/nb/reference/profiles/format/#fields).
3. Under **Kontroller på** velger du panelet og deretter **Kontroller**. Gå gjennom valideringen og sammenligningen. Ingenting er endret ennå.
4. Når du lagrer en endring i en delt profil, kan alle panelene som er tilordnet profilen, bli oppdatert. Dette gjelder også frakoblede paneler når de kobler seg til igjen.

   Velg **Lagre profil** for å lagre profilen i Home Assistant. Du må tilordne en ny eller kopiert profil før et panel bruker den.

5. Sørg for at noen er ved panelet, og bruk knappen **Prøv på** med panelets navn for å teste den nye eller kopierte profilen.
6. Når appen er tilbake, kontrollerer du hvilken revisjon som kjører, og hvilke funksjoner som er tilgjengelige.

For å gå tilbake finner du panelet under **Dine paneler** og velger **Automatisk** eller profilen panelet brukte før. **Rull tilbake til sist fungerende profil** under **Gjenoppretting** er deaktivert så lenge panelet har en profil du har valgt for det.

<a id="panel-app-10"></a>

## Panelapp 1.0

1. Åpne panelets enhetsside i Home Assistant, velg **Besøk**, og åpne deretter **Profil**. Du kan også bruke HTTP-porten som panelet rapporterer, som standard `http://<panel-ip>:8888/profiles`.
2. Hvis ha-paneld gjenkjenner panelet, velger du **Eksporter** for å ta vare på den aktive profilen og deretter **Lag en egen kopi** for å få en redigerbar kopi. Hvis panelet bruker **Generic**, følger du veiledningen i [Begynn med Generic](#starting-from-generic).
3. Bruk [formatreferansen](/nb/reference/profiles/format/) til å legge til en stabil ID med små bokstaver, en versjon og opplysninger om opphav og kompatibilitet. Begynn med presise [samsvarsregler](#matching).
4. Bruk **Importer** og **Valider YAML** for å forhåndsvise profilen. Gå gjennom valideringsproblemene, risikomerkingen og forskjellene fra den aktive profilen, inkludert samsvarsregler, drivere og maskinvarebaner.
5. Velg **Lagre revisjon**. Den lagrede revisjonen forblir inaktiv og kan ikke redigeres.
6. Sørg for at noen er ved panelet, velg **Aktiver**, og bekreft den nøyaktige revisjonen. Panelappen starter på nytt.
7. Kontroller den aktive revisjonen, funksjonene og Home Assistant-entitetene, og test deretter **Rull tilbake**. Hvis en aktivering mislykkes, kan panelet gå tilbake til den sist fungerende revisjonen.

<a id="starting-from-generic"></a>

## Begynn med Generic

`Generic` er reservevalget for et panel som ha-paneld ikke gjenkjenner. Det bruker vanlige Android-kontroller og sikre sonderinger. Det forutsetter ikke at panelet har leverandørspesifikk maskinvare som reléer, knapper eller radioer.

1. Velg **Generer enhetsutkast** på siden **Profil** i 1.0. Utkastet registrerer panelets fingeravtrykk og markerer ukjente verdier.
2. Utkastet åpnes skrivebeskyttet. Velg **Kopier utkast for redigering**.
3. Legg til en ID med et prefiks for forfatteren eller organisasjonen, for eksempel `org.example.wallpanel-x1`. Legg til versjon, forfatter, kilde, lisens, modenhetsnivå, hvilke fastvareversjoner som er testet og kjente begrensninger.
4. [Angi samsvarsregler](/nb/reference/profiles/format/#match-rules) for den nøyaktige leverandørmodellen eller produktversjonen. Unngå brikkenavn som `px30`, `rk3326`, `rk3566` eller `rk3576`, som også kan brukes av helt andre paneler.
5. Utelat ukjent maskinvare, eller merk den som ukjent. Et filnavn, en produktannonse eller en kjernedriver beviser ikke at maskinvaren finnes.
6. Legg til én funksjon om gangen med dokumentasjon fra [testfasene](/nb/reference/profiles/testing/#staged-test-sequence). Gå gjennom trinn 4 til 7 i [Panelapp 1.0](#panel-app-10) for hver funksjon før du legger til den neste.

Før du deler et utkast eller en rapport, må du fjerne panelnavn, adresser, opplysninger om Home Assistant, innloggingsopplysninger og dashbordinnhold. Se [personvern og sladding](/nb/reference/profiles/sharing/#privacy-and-redaction).

<a id="examples"></a>

## Eksempler

- [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) er et utgangspunkt for et fiktivt panel. Endre ID, opphav, fingeravtrykk, testet fastvare og begrensninger før du kontrollerer profilen.
- [Medfølgende profiler](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) er komplette eksempler. Ikke kopier privilegerte drivere eller oppdateringsartefakter fra dem uten dokumentasjon fra maskinvaren.
- [Fellesskapsprofiler](/nb/reference/profiles/community/) er filer du importerer selv. På den siden ser du hva du bør kontrollere før du bruker en slik profil.

<a id="what-a-profile-can-do"></a>

## Hva en profil kan gjøre

En profil kan angi samsvarsregler, maskinvareopplysninger, fastvarevarianter, skjermanbefalinger og parametere for drivere som allerede finnes i ha-paneld.

En profil kan ikke legge til kjørbar kode, skallkommandoer, kommandoer for hjelpetjenesten, ioctl-kall til kjernen, plattformspesifikke biblioteker eller en ny maskinvareprotokoll.

En profil gir ikke root-tilgang og installerer ikke root-hjelperen. En privilegert driver er bare tilgjengelig hvis den nødvendige tilgangen fungerer på panelet mens det kjører.

Ikke skaff root-tilgang på et panel bare for å oppfylle et profilkrav. Dashbord, sammenkobling og vanlige Android-kontroller fungerer uten [root-tilgang](/nb/hardware/guides/root-access/).

<a id="matching"></a>

## Samsvar

Et feilaktig treff kan føre til at en uegnet driver blir valgt. Bruk den mest presise regelen du kan:

1. en leverandørmodell eller et kodenavn som er unikt for produktet
2. et eksakt format for produktversjonen eller et snevert, forankret prefiks
3. en kombinasjon av uavhengige byggfelt
4. et generelt navn på en brikke eller referanseplattform, bare som et bevisst reservevalg

Gi hver presise gruppe høyere prioritet enn det brede reservevalget. Gruppeprioriteten sammenlignes først, deretter profilprioriteten. Hvis medfølgende profiler står likt, brukes Generic som reservevalg.

Panelet velger aldri en importert profil eller en fellesskapsprofil automatisk. På et frittstående panel må du aktivere profilen selv. Et administrert panel følger profilen det er tilordnet, eller den delte standardprofilen som gjelder for det.

<a id="profile-states-on-the-panel"></a>

## Profiltilstander på panelet

| Tilstand                      | Betydning                                                                                        |
| ----------------------------- | ------------------------------------------------------------------------------------------------ |
| **Medfølgende**               | Leveres med ha-paneld og er skrivebeskyttet. Du kan eksportere profilen eller lage en egen kopi. |
| **Inaktiv lokal revisjon**    | Lagret på dette panelet, men ikke i bruk.                                                        |
| **Venter**                    | Godkjent for aktivering mens tjenesten starter på nytt.                                          |
| **Aktiv**                     | I bruk på panelet.                                                                               |
| **Sist fungerende**           | Det forrige fungerende valget, som beholdes for gjenoppretting og manuell tilbakerulling.        |
| **Automatisk rullet tilbake** | Aktiveringen mislyktes, og revisjonen ble erstattet av den sist fungerende revisjonen.           |

**Bruk automatisk valg** lar et panel som er låst til en profil, gå tilbake til automatisk valg blant medfølgende profiler ved neste kontrollerte omstart.

Ikke fjern en aktiv eller sist fungerende revisjon før det finnes en annen gyldig måte å gjenopprette panelet på.

<a id="updating-an-installed-profile"></a>

## Oppdater en installert profil

1. Øk profilversjonen når kunnskapen om maskinvaren eller oppførselen endres.
2. Sammenlign oppdateringen med den aktive revisjonen og les kompatibilitetsrapporten før du lagrer. Når du lagrer en delt profil i Panel Assistant 1.1, kan panelene som er tilordnet profilen, oppdateres automatisk.
3. Gjenta de relevante [testfasene](/nb/reference/profiles/testing/#staged-test-sequence) selv etter en liten endring i noe av dette:
   - samsvarsregler, privilegerte drivere eller baner
   - fastvarevarianter, pakker, oppskrifter eller oppdateringsartefakter

ha-paneld kontrollerer installerte profiler på nytt etter en appoppdatering. En profil kan ikke aktiveres hvis den krever en nyere app, en utilgjengelig driver eller et skjema som ikke støttes.
