---
title: Panelprofiler ved kørsel
description: Skriv, test og aktivér en profil til en bestemt model af Android-vægpanel.
sidebar:
  label: Oversigt
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

En profil er en tekstfil i YAML-format. Den fortæller panelappen ha-paneld, hvordan den skal genkende en panelmodel, og hvilke indbyggede drivere den må bruge.

- **Panel Assistant 1.1 med panelapp 1.1:** [Brug profileditoren i Home Assistant](#panel-assistant-11).
- **Panelapp 1.0:** [Brug panelets profilside](#panel-app-10).

Åbn `http://<panel-ip>:8888/diag`, og læs linjen `ha-paneld` for at se panelappens version.

Læs først [testtjeklisten](/da/reference/profiles/testing/). Der skal være nogen ved panelet ved hver test af hardware eller pakker.

## Panel Assistant 1.1

1. Åbn **Alle paneler** → **Profiler** i Home Assistant.
2. Begynd på din profil. Overskriv ikke den profil, der vises, når siden åbnes. Den kan være i brug.
   - **Ny profil:** Vælg **Ny profil**, og erstat startteksten med din YAML eller et [eksempel](#examples).
   - **Ændring af en eksisterende profil:** Åbn profilen, vælg **Rediger en kopi**, og ret kopien. Find den indstilling, du vil ændre, i [formatreferencen](/da/reference/profiles/format/#fields).
3. Vælg panelet under **Kontrollér på**, og vælg derefter **Kontrollér**. Gennemgå valideringen og sammenligningen. Intet ændres endnu.
4. Når du gemmer en ændring af en delt profil, kan alle paneler, der har fået tildelt profilen, blive opdateret. Det gælder også offlinepaneler, når de opretter forbindelse igen.

   Vælg **Gem profil** for at gemme den i Home Assistant. En ny eller kopieret profil skal tildeles et panel, før panelet bruger den.

5. Sørg for, at der er nogen ved panelet, og test din nye eller kopierede profil med knappen **Prøv på**, der viser panelets navn.
6. Kontrollér den aktive revision og funktionerne, når appen igen er tilgængelig.

Hvis du vil gå tilbage, skal du finde panelet under **Dine paneler** og vælge **Automatisk** eller den profil, panelet brugte før. **Rul tilbage til senest fungerende profil** under **Gendannelse** forbliver deaktiveret, så længe panelet har en profil, du har valgt til det.

<a id="panel-app-10"></a>

## Panelapp 1.0

1. Åbn panelets enhedsside i Home Assistant, vælg **Besøg**, og åbn så **Profil**. Du kan også bruge den HTTP-port, panelet oplyser. Standardadressen er `http://<panel-ip>:8888/profiles`.
2. Hvis ha-paneld genkender panelet, skal du vælge **Eksportér** for at bevare den aktive profil og derefter **Opret en kopi** for at få en kopi, du kan redigere. Hvis panelet bruger **Generic**, skal du følge vejledningen [Begynd med Generic](#starting-from-generic).
3. Brug [formatreferencen](/da/reference/profiles/format/) til at tilføje et stabilt id med små bogstaver, en version og oplysninger om oprindelse og kompatibilitet. Begynd med præcise regler for [matchning](#matching).
4. Brug **Importér** og **Validér YAML** for at få en forhåndsvisning. Gennemgå valideringsproblemerne, risikomærkningerne og forskellene fra den aktive profil, herunder matchregler, drivere og hardwarestier.
5. Vælg **Gem revision**. Den gemte revision forbliver inaktiv og kan ikke redigeres.
6. Sørg for, at der er nogen ved panelet, vælg **Aktivér**, og bekræft den præcise revision. Panelappen genstarter.
7. Kontrollér den aktive revision, funktionerne og Home Assistant-entiteterne, og test derefter **Rul tilbage**. Hvis aktiveringen mislykkes, kan panelet gå tilbage til den senest fungerende revision.

<a id="starting-from-generic"></a>

## Begynd med Generic

`Generic` bruges som reserveprofil, når ha-paneld ikke genkender et panel. Den bruger almindelige Android-tjek og sikre hardwaretests. Den forudsætter ikke, at panelet har producentspecifik hardware som relæer, knapper eller radioer.

1. Vælg **Generér enhedskladde** på siden **Profil** i version 1.0. Kladden registrerer panelets fingeraftryk og markerer ukendte værdier.
2. Kladden åbnes skrivebeskyttet. Vælg **Kopiér kladde til redigering**.
3. Tilføj et id med et præfiks for forfatteren eller organisationen, f.eks. `org.example.wallpanel-x1`. Angiv version, forfatter, kilde, licens, modenhedsniveau, intervallet af testede firmwareversioner og kendte begrænsninger.
4. [Match](/da/reference/profiles/format/#match-rules) producentens præcise model eller den nøjagtige produktversion. Undgå chipnavne som `px30`, `rk3326`, `rk3566` eller `rk3576`, som vidt forskellige paneler kan have til fælles.
5. Udelad ukendt hardware, eller markér den som ukendt. Et filnavn, en produktannonce eller en kernedriver beviser ikke, at hardwaren findes.
6. Tilføj én funktion ad gangen med dokumentation fra [testtrinnene](/da/reference/profiles/testing/#staged-test-sequence). Gennemfør trin 4 til 7 i [Panelapp 1.0](#panel-app-10) for hver funktion, før du tilføjer den næste.

Fjern panelnavne, adresser, Home Assistant-oplysninger, legitimationsoplysninger og indhold fra betjeningspanelet, før du deler en kladde eller rapport. Se [privatliv og fjernelse af følsomme oplysninger](/da/reference/profiles/sharing/#privacy-and-redaction).

<a id="examples"></a>

## Eksempler

- [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) er et udgangspunkt for et fiktivt panel. Ret id, oprindelsesoplysninger, fingeraftryk, testede firmwareversioner og begrænsninger, før du kontrollerer profilen.
- [Medfølgende profiler](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) er komplette eksempler. Kopiér ikke deres privilegerede drivere eller opdateringsartefakter uden dokumentation fra hardwaren.
- [Profiler fra fællesskabet](/da/reference/profiles/community/) er filer, du selv importerer. På siden kan du se, hvad du skal kontrollere, før du bruger en profil.

<a id="what-a-profile-can-do"></a>

## Hvad en profil kan gøre

En profil kan angive matchregler, hardwareoplysninger, firmwarevarianter, skærmanbefalinger og parametre for drivere, der allerede findes i ha-paneld.

En profil kan ikke tilføje eksekverbar kode, shellkommandoer, kommandoer til hjælpeprocessen, kernel-ioctl-kald, native biblioteker eller en ny hardwareprotokol.

En profil giver ikke root-adgang og installerer ikke root-hjælpeprocessen. En privilegeret driver er kun tilgængelig, hvis den nødvendige adgang virker på panelet, mens det kører.

Root ikke et panel blot for at opfylde en profils krav. Betjeningspaneler, parring og almindelige Android-kontroller fungerer uden [root-adgang](/da/hardware/guides/root-access/).

<a id="matching"></a>

## Matchning

Et forkert match kan medføre, at der vælges en uegnet driver. Brug den mest præcise regel, du kan:

1. En producentmodel eller et kodenavn, der er unikt for produktet.
2. Et præcist produktversionsformat eller et snævert, fast forankret præfiks.
3. En kombination af uafhængige buildfelter.
4. Et generelt navn på en chip eller referenceplatform, men kun som et bevidst reservevalg.

Giv hver præcis matchgruppe højere prioritet end det brede alternativ. Først sammenlignes gruppernes prioritet, derefter profilernes. Hvis medfølgende profiler står lige, vælges Generic.

Panelet vælger aldrig automatisk en importeret profil eller en profil fra fællesskabet. På et selvstændigt panel skal du selv aktivere den. Et administreret panel følger den tildelte profil eller den delte standardprofil, der gælder for panelet.

<a id="profile-states-on-the-panel"></a>

## Profiltilstande på panelet

| Tilstand                       | Betydning                                                                                 |
| ------------------------------ | ----------------------------------------------------------------------------------------- |
| **Medfølgende**                | Leveres med ha-paneld og er skrivebeskyttet. Du kan eksportere den eller oprette en kopi. |
| **Lokal inaktiv revision**     | Gemt på dette panel, men ikke i brug.                                                     |
| **Afventer**                   | Godkendt til aktivering, mens tjenesten genstarter.                                       |
| **Aktiv**                      | Bruges af panelet.                                                                        |
| **Senest fungerende revision** | Det tidligere, gennemprøvede valg beholdes til gendannelse og manuel tilbagerulning.      |
| **Automatisk rullet tilbage**  | Aktiveringen mislykkedes, og revisionen blev erstattet af den senest fungerende revision. |

**Brug automatisk valg** får et panel med en fastlåst profil til igen at matche medfølgende profiler ved næste kontrollerede genstart.

Slet ikke en aktiv eller senest fungerende revision, før der er en anden gyldig mulighed for gendannelse.

<a id="updating-an-installed-profile"></a>

## Opdatering af en installeret profil

1. Hæv profilversionen, når viden om hardwaren eller profilens adfærd ændres.
2. Sammenlign opdateringen med den aktive revision, og læs kompatibilitetsrapporten, før du gemmer. Når du gemmer en delt profil i Panel Assistant 1.1, kan de paneler, der har fået tildelt profilen, automatisk blive opdateret.
3. Gentag de relevante [testtrin](/da/reference/profiles/testing/#staged-test-sequence) efter selv en lille ændring af noget af følgende:
   - Matchning, privilegerede drivere eller stier.
   - Firmwarevarianter, pakker, opskrifter eller opdateringsartefakter.

ha-paneld kontrollerer installerede profiler igen efter en appopdatering. En profil kan ikke aktiveres, hvis den kræver en nyere app, en driver, der ikke er tilgængelig, eller et skema, der ikke understøttes.
