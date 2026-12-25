---
title: Panelprofiler vid körning
description: Skriv, testa och aktivera en profil för en viss modell av väggpanel med Android.
sidebar:
  label: Översikt
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

En profil är en textfil i YAML-format. Den anger hur panelappen ha-paneld ska känna igen en panelmodell och vilka inbyggda drivrutiner den får använda.

- **Panel Assistant 1.1 med panelappen 1.1:** [använd profilredigeraren i Home Assistant](#panel-assistant-11).
- **Panelappen 1.0:** [använd panelens profilsida](#panel-app-10).

Öppna `http://<panel-ip>:8888/diag` och läs raden `ha-paneld` för att se vilken version av panelappen du har.

Läs [checklistan för testning](/sv/reference/profiles/testing/) först. Någon måste vara vid panelen varje gång du testar hårdvara eller paket.

## Panel Assistant 1.1

1. Öppna **Alla paneler** → **Profiler** i Home Assistant.
2. Börja arbeta med din profil. Klistra inte in text över profilen som visas när sidan öppnas. Den kan vara i bruk.
   - **Ny profil:** välj **Ny profil** och ersätt sedan starttexten med din YAML eller ett [exempel](#examples).
   - **Ändra en befintlig profil:** öppna den, välj **Redigera en kopia** och ändra sedan kopian. Leta upp inställningen du vill ändra i [formatreferensen](/sv/reference/profiles/format/#fields).
3. Välj panelen under **Kontrollera på** och välj sedan **Kontrollera**. Granska valideringen och jämförelsen. Inget ändras ännu.
4. När du sparar en ändring i en delad profil kan alla paneler som tilldelats profilen uppdateras, även frånkopplade paneler när de ansluter igen.

   Välj **Spara profil** för att spara profilen i Home Assistant. En ny eller kopierad profil måste tilldelas en panel innan panelen använder den.

5. När någon är vid panelen testar du den nya eller kopierade profilen med knappen **Prova på** där panelens namn visas.
6. Kontrollera vilken revision som körs och vilka funktioner som är tillgängliga när appen är tillbaka.

Om du vill gå tillbaka letar du upp panelen under **Dina paneler** och väljer **Automatiskt** eller den profil som panelen använde tidigare. **Återgå till senast fungerande profil** under **Återställning** är inaktiverat så länge panelen har en profil som du har valt åt den.

<a id="panel-app-10"></a>

## Panelappen 1.0

1. Öppna panelens enhetssida i Home Assistant, välj **Besök** och öppna sedan **Profil**. Du kan också använda den HTTP-port som panelen rapporterar. Standardadressen är `http://<panel-ip>:8888/profiles`.
2. Om ha-paneld känner igen panelen väljer du **Exportera** för att behålla den aktiva profilen och sedan **Skapa en kopia** för att få en redigerbar kopia. Om panelen använder **Generic** följer du anvisningarna i [Börja med Generic](#starting-from-generic).
3. Använd [formatreferensen](/sv/reference/profiles/format/) för att lägga till ett stabilt id med gemener, en version och uppgifter om ursprung och kompatibilitet. Börja med exakta regler för [matchning](#matching).
4. Använd **Importera** och **Validera YAML** för att förhandsgranska profilen. Granska valideringsproblemen, riskmarkeringarna och skillnaderna mot den aktiva profilen, inklusive matchningsregler, drivrutiner och hårdvarusökvägar.
5. Välj **Spara revision**. Den sparade revisionen förblir inaktiv och kan inte redigeras.
6. När någon är vid panelen väljer du **Aktivera** och bekräftar exakt vilken revision som ska aktiveras. Panelappen startar om.
7. Kontrollera den aktiva revisionen, funktionerna och Home Assistant-entiteterna och testa sedan **Återgå**. Om aktiveringen misslyckas kan panelen återgå till den senaste fungerande revisionen.

<a id="starting-from-generic"></a>

## Börja med Generic

`Generic` är reservvalet när ha-paneld inte känner igen en panel. Det använder vanliga Android-kontroller och säkra tester. Det utgår inte från att det finns tillverkarspecifik hårdvara som reläer, knappar eller radioenheter.

1. Välj **Skapa enhetsutkast** på sidan **Profil** i 1.0. Då registreras panelens enhetsfingeravtryck och okända värden markeras.
2. Utkastet öppnas i skrivskyddat läge. Välj **Kopiera utkast för redigering**.
3. Lägg till ett id med ett författar- eller organisationsprefix, exempelvis `org.example.wallpanel-x1`. Ange version, författare, källa, licens, mognadsgrad, testat versionsintervall för den fasta programvaran och kända begränsningar.
4. [Matcha](/sv/reference/profiles/format/#match-rules) tillverkarens exakta modell eller den exakta produktversionen. Undvik chipnamn som `px30`, `rk3326`, `rk3566` eller `rk3576`, som orelaterade paneler kan ha gemensamt.
5. Utelämna okänd hårdvara eller markera den som okänd. Ett filnamn, en produktannons eller en kärndrivrutin bevisar inte att hårdvaran finns.
6. Lägg till en funktion i taget med belägg från [teststegen](/sv/reference/profiles/testing/#staged-test-sequence). Gå igenom steg 4 till 7 i [Panelappen 1.0](#panel-app-10) för varje funktion innan du lägger till nästa.

Ta bort panelnamn, adresser, Home Assistant-uppgifter, inloggningsuppgifter och innehåll från kontrollpaneler innan du delar ett utkast eller en rapport. Se [integritet och borttagning av känsliga uppgifter](/sv/reference/profiles/sharing/#privacy-and-redaction).

<a id="examples"></a>

## Exempel

- [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) är en utgångspunkt för en fiktiv panel. Ändra id, ursprung, enhetsfingeravtryck, testad fast programvara och begränsningar innan du kontrollerar profilen.
- [Medföljande profiler](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) är kompletta exempel. Kopiera inte deras privilegierade drivrutiner eller uppdateringsartefakter utan hårdvaruunderlag.
- [Profiler från användare](/sv/reference/profiles/community/) är filer som du själv importerar. På den sidan står vad du ska kontrollera innan du använder en sådan profil.

<a id="what-a-profile-can-do"></a>

## Vad en profil kan göra

En profil kan ange matchningsregler, hårdvarufakta, varianter av fast programvara, skärmrekommendationer och parametrar för drivrutiner som redan finns i ha-paneld.

En profil kan inte lägga till körbar kod, skalkommandon, kommandon till hjälptjänsten, ioctl-anrop till kärnan, bibliotek med maskinkod eller ett nytt hårdvaruprotokoll.

En profil ger inte rootåtkomst och installerar inte root-hjälptjänsten. En privilegierad drivrutin förblir otillgänglig om den åtkomst som krävs inte fungerar på panelen under körning.

Roota inte en panel bara för att uppfylla en profils krav. Kontrollpaneler, parkoppling och vanliga Android-reglage fungerar utan [rootåtkomst](/sv/hardware/guides/root-access/).

<a id="matching"></a>

## Matchning

En felaktig matchning kan leda till att en olämplig drivrutin väljs. Använd den mest exakta regel du kan:

1. en modellbeteckning från tillverkaren eller ett kodnamn som är unikt för produkten,
2. ett exakt produktversionsformat eller ett strikt förankrat prefix,
3. en kombination av oberoende byggfält,
4. ett generellt namn på ett chip eller en referensplattform, bara som ett medvetet reservval.

Ge varje exakt matchningsgrupp högre prioritet än dess bredare reservregel. Först jämförs gruppens prioritet och sedan profilens prioritet. Om flera medföljande profiler delar förstaplatsen väljs Generic.

Panelen väljer aldrig automatiskt en importerad profil eller en profil från användare. På en fristående panel aktiverar du själv profilen. En hanterad panel följer sin tilldelade profil eller den gemensamma standardprofil som gäller för den.

<a id="profile-states-on-the-panel"></a>

## Profilens tillstånd på panelen

| Tillstånd                  | Betydelse                                                                                    |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| **Medföljande**            | Levereras med ha-paneld och är skrivskyddad. Du kan exportera den eller skapa en egen kopia. |
| **Lokal inaktiv revision** | Sparad på den här panelen men används inte.                                                  |
| **Väntar**                 | Godkänd för aktivering medan tjänsten startar om.                                            |
| **Aktiv**                  | Används av panelen.                                                                          |
| **Senast fungerande**      | Det tidigare beprövade valet som sparats för återställning och manuell återgång.             |
| **Automatiskt återställd** | Aktiveringen misslyckades och revisionen ersattes av den senaste fungerande revisionen.      |

Med **Använd automatiskt val** återgår en panel med låst profilval till matchning mot medföljande profiler vid nästa kontrollerade omstart.

Ta inte bort en aktiv eller senast fungerande revision förrän det finns ett annat fungerande sätt att återställa panelen.

<a id="updating-an-installed-profile"></a>

## Uppdatera en installerad profil

1. Höj profilversionen när kunskapen om hårdvaran ändras eller hårdvaran beter sig annorlunda.
2. Jämför uppdateringen med den aktiva revisionen och läs kompatibilitetsrapporten innan du sparar. När du sparar en delad profil i Panel Assistant 1.1 kan panelerna som tilldelats profilen uppdateras automatiskt.
3. Upprepa berörda [teststeg](/sv/reference/profiles/testing/#staged-test-sequence) även efter en liten ändring av något av följande:
   - matchning, privilegierade drivrutiner eller sökvägar,
   - varianter av fast programvara, paket, recept eller uppdateringsartefakter.

ha-paneld kontrollerar installerade profiler på nytt efter en appuppdatering. En profil kan inte bli aktiv om den kräver en nyare app, en otillgänglig drivrutin eller ett schema som inte stöds.
