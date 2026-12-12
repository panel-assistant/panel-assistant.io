---
title: Panelprofiler vid körning
description: Hur panelprofiler beskriver en modell av Android-väggpanel och hur du skriver, testar och aktiverar en profil.
sidebar:
  label: Översikt
  order: 0
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

En panelprofil beskriver vad som utmärker en modell av Android-väggpanel. Den anger hur ha-paneld känner igen modellen, vilka kompilerade hårdvarudrivrutiner den får använda, kända egenskaper hos skärm och sensorer samt eventuella varianter beroende på den fasta programvaran. Profiler är läsbara YAML-filer. Du kan granska, exportera, redigera, importera och aktivera dem från en körande ha-paneld-installation utan att bygga om Android-appen.

Här beskrivs hur du tar fram en profil. Läs [format- och kompatibilitetsreferensen](/sv/reference/profiles/format/) om dokumentmodellen, [testning och felsökning](/sv/reference/profiles/testing/) innan du aktiverar hårdvarustyrning och [guiden för att dela och bidra](/sv/reference/profiles/sharing/) innan du publicerar en profil. Det finns också en separat katalog med [profiler från användare](/sv/reference/profiles/community/). De filerna importeras manuellt och ingår inte i det medföljande stödet.

Profilerna som följer med appen finns i ha-paneld-kodförrådet under [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

![Panelens profilsida i 1.0 visar YAML för en medföljande revision. I redigeraren finns granskningsmarkeringar för rekommendationer om inaktivering av paket, rootvägar och metadata om WebView-artefakter. Under redigeraren visas observerade enhetsuppgifter.](/screenshots/ui-profile-dark.png)

<a id="what-a-profile-can-do"></a>

## Vad en profil kan göra

En profil kan välja bland drivrutiner och omvandlingar som ha-paneld redan tillhandahåller och ange typade parametrar för dem. Den kan beskriva hårdvarufakta, matchningsregler, varianter av fast programvara, skärmrekommendationer, möjliga funktioner och vilka Android-behörigheter som kan behövas på panelen.

En profil kan inte lägga till körbar kod, skalkommandon, kommandon till hjälptjänsten, ioctl-anrop till kärnan, inbyggda bibliotek eller ett nytt hårdvaruprotokoll. Om panelen behöver något som inte finns i profilredigeraren eller formatreferensen måste det först implementeras och granskas i ha-paneld. Den gränsen gör att en delad YAML-fil går att granska utan att den kan fungera som ett godtyckligt root-skript.

Profiler beviljar heller inga behörigheter. En privilegierad drivrutin är otillgänglig om den nödvändiga åtkomstvägen inte fungerar vid körning. Se [Behörigheter: standardfunktioner i Android och privilegierad åtkomst](#authority-standard-android-and-privileged-routes).

<a id="quick-start-without-a-development-environment"></a>

## Snabbstart utan utvecklingsmiljö

Du behöver en ha-paneld-installation med profilstöd och en webbläsare. Det behövs varken Android Studio, Gradle, Android SDK eller en lokal kopia av kodförrådet.

**Släppt panelapp 1.0.** Använd panelens fristående sida <span lang="en">**Profile**</span> (profil).

1. Öppna panelens enhetssida i Home Assistant, välj **Besök** och öppna sedan <span lang="en">**Profile**</span>. Om du ansluter direkt använder du panelens rapporterade HTTP-port (`http://<panel-ip>:8888/profiles` med standardporten).
2. Om ha-paneld redan känner igen panelen väljer du <span lang="en">**Export**</span> för att spara den exakta aktiva profilrevisionen. Medföljande profiler är oföränderliga. <span lang="en">**Fork**</span> skapar en fristående lokal kopia som du kan redigera.
3. Om panelen använder **Generic** väljer du <span lang="en">**Generate device draft**</span> för att skapa ett utkast. Utkastet innehåller panelens enhetsfingeravtryck och explicit okända eller TODO-markerade värden. Det gissar inte om hårdvara som kräver privilegierad åtkomst och gör inga aktiva tester.
4. Ge profilen ett stabilt id med gemener och ett versionsnummer. Fyll i metadata om ursprung och kompatibilitet och börja med exakta matchningsregler. Använd [exemplet nedan](#examples) och [formatreferensen](/sv/reference/profiles/format/).
5. Välj <span lang="en">**Import**</span> och <span lang="en">**Validate YAML**</span> för att förhandsgranska kandidaten. Granska enhetsfingeravtryck, drivrutiner och hårdvarusökvägar, ändringar av Home Assistant-entiteter och vilka behörigheter som krävs.
6. Välj <span lang="en">**Save revision**</span> för att spara en oföränderlig, inaktiv lokal revision.
7. Följ [checklistan för testning](/sv/reference/profiles/testing/). Se till att någon finns på plats när profilen ändrar skärm, inmatning, lysdioder, reläer, paket eller andra privilegierade funktioner. Med <span lang="en">**Activate**</span> bekräftar du den exakta revisionen. Panelappen startar därefter om.
8. Kontrollera efter omstart att rätt revision är aktiv, granska funktionerna och Home Assistant-entiteterna och prova <span lang="en">**Rollback**</span> (gå tillbaka). Om aktiveringen misslyckas kan panelen återgå till den senaste fungerande revisionen.

**Utvecklingsversioner av Panel Assistant 1.1 med en kompatibel panelapp.** Öppna **Alla paneler** → **Profiler** i Home Assistant. Med en äldre integration ger den kompatibla panelappen 1.1 vägledning i den inbäddade vyn.

1. Klistra in YAML i redigeraren. Välj målpanelen under **Kontrollera på** och välj sedan **Kontrollera**. Granska panelens validering och jämförelse innan du sparar. Kontrollen ändrar varken biblioteket eller den körande panelen.
2. Välj **Spara profil** för att spara revisionen i Home Assistant. En ny fristående profil behöver tilldelas en panel innan panelen använder den. Om du sparar en uppdatering av en delad profil kan panelerna som tilldelats den uppdateras automatiskt, även paneler som är frånkopplade när de sedan ansluter igen.
3. Testa en fristående profil med knappen **Prova på …**, där namnet på den valda panelen visas, medan någon är på plats. Kontrollera den körande revisionen och funktionerna när appen är tillbaka. Välj panelen under **Panelverktyg** och öppna **Återställning** för att se vilka åtgärder som finns. En central tilldelning eller regel för standardprofiler kan åsidosätta eller förhindra en återställningsåtgärd.

Behåll den exporterade YAML-filen som delbar källa tillsammans med uppgifter om ursprung och resultaten från hårdvarutesterna.

<a id="examples"></a>

## Exempel

Exemplet [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) använder det offentliga profilschemat. Det är undervisningsmaterial och utgår från fiktiv hårdvara. Det är en försiktig utgångspunkt med standardfunktioner i Android och aktiverar inga tillverkarprotokoll, rootvägar eller hjälptjänster, reläer, evdev-inmatning, uppdateringsartefakter, önskade pakettillstånd eller installationsrecept.

Ändra id, ursprung, exakt enhetsfingeravtryck, testad fast programvara och begränsningar innan du kontrollerar profilen på en verklig panel. Spara den för test som en inaktiv revision på sidan <span lang="en">**Profile**</span> i 1.0 eller som en fristående profil i utvecklingsredigeraren **Profiler** i 1.1. En matchning i sig tilldelar ingen profil från användare.

Om du vill se kompletta exempel som används i produktion exporterar du en av de oföränderliga profiler som följer med appen från en körande panel, eller läser [de medföljande YAML-filerna](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles). De använder samma schema, men kan välja kompilerade privilegierade drivrutiner och artefakter som hanteras av kärnan. Kopiera inte sådana val utan hårdvaruunderlag.

<a id="the-profile-lifecycle"></a>

## Profilens livscykel

ha-paneld hanterar profilinnehåll som oföränderliga revisioner i stället för som inställningar som kan redigeras direkt medan de används. Livscykeln nedan beskriver panelens egen katalog och tillstånd vid start, inklusive det fristående arbetsflödet i den släppta versionen 1.0.

- **Medföljande.** Levereras med ha-paneld och är oföränderlig. En medföljande profil kan exporteras eller kopieras till ett eget utkast.
- **Lokal inaktiv revision.** Importerad eller skapad på den här panelen, validerad och sparad, men används inte av de styrfunktioner som körs.
- **Väntar.** Den exakta revisionen har godkänts för aktivering och tjänsten startar om.
- **Aktiv.** Revisionen används för att skapa aktuella sensorer, hårdvarustyrning, gränssnittets funktionsmodell och de uppgifter som Home Assistant använder för att identifiera funktionerna.
- **Senast fungerande.** Det tidigare beprövade valet behålls som mål för återställning och manuell återgång när den nya revisionen har startat.
- **Automatiskt återställd.** En kandidat som inte kunde aktiveras och automatiskt ersattes av den senaste fungerande revisionen.

När du sparar binds en oföränderlig revision till exakt det YAML-innehåll som förhandsgranskades vid valideringen. Aktivering och borttagning kontrollerar också katalogens generation. Om en annan webbläsare eller administratör har ändrat katalogen avvisas åtgärder som bygger på det gamla tillståndet. Uppdatera vyn och jämför på nytt innan du fortsätter.

Att ta bort en inaktiv lokal revision ändrar inte den aktiva panelen. Ta inte bort en aktiv eller senast fungerande revision förrän en annan giltig återställningsväg finns.

<span lang="en">**Use automatic**</span> återgår från ett låst profilval till matchning mot de medföljande profilernas enhetsfingeravtryck vid nästa kontrollerade omstart. Importerade revisioner och revisioner från användare ingår aldrig i det automatiska valet. Du kan bara använda dem genom att uttryckligen aktivera en viss revision.

<a id="starting-from-generic"></a>

## Börja med Generic

`Generic` är det försiktiga standardvalet för en okänd panel. Det använder vanliga funktionskontroller i Android och säkra kontroller vid körning. Det utgår inte från att tillverkarspecifik hårdvara, evdev-knappar, reläer, radioenheter, klimatsensorer, uppdateringsartefakter eller paketåtgärder finns.

Därför är Generic en bra utgångspunkt för att ta fram en profil:

1. Välj <span lang="en">**Generate device draft**</span> på sidan <span lang="en">**Profile**</span> i den släppta versionen 1.0 för att samla in de exakta uppgifter ur systemets byggfält för modell, enhet och produktversion som ha-paneld har tillgång till, tillsammans med vissa passiva observationer. Granska den separata, avgränsade passiva rapporten, där känsliga uppgifter har tagits bort, innan du delar ditt underlag.
2. Ta bort känsliga uppgifter och granska innan du delar. Rapporten är avsedd för support, men du ansvarar fortfarande för att ta bort panelnamn, adresser, Home Assistant-uppgifter, inloggningsuppgifter och innehåll från kontrollpaneler.
3. Börja med identitet och ursprung. Använd ett stabilt id med gemener och ett författar- eller organisationsprefix, exempelvis `org.example.wallpanel-x1`. Ange även en första profilversion, uppgifter om författare, källa och licens, mognadsgrad, vilka versioner av den fasta programvaran som har testats och kända begränsningar.
4. Lägg till snäva och exakta regler för enhetsfingeravtryck. En tillverkarmodell eller ett produktversionsprefix är oftast säkrare än ett brett SoC-alias som `px30`, `rk3326`, `rk3566` eller `rk3576`, som orelaterade paneler kan ha gemensamt.
5. Utelämna avsnitt om okända funktioner eller markera dem uttryckligen som okända. Ett filnamn, en produktannons eller en kärndrivrutin som kompilerats in i fast programvara bevisar inte att hårdvaran finns eller att en Android-app kan nå den.
6. Lägg till en funktion med belägg i taget. Validera, jämför och testa den innan du går vidare.

Utkastet samlar medvetet bara in uppgifter genom passiv läsning. Omvandla inte undersökande skalkommandon eller enstaka root-experiment till profilfält. Om ett nytt aktivt test eller en ny drivrutin verkligen behövs, föreslå en avgränsad implementation i ha-paneld med egen validering och egna tester.

<a id="matching-a-panel-safely"></a>

## Matcha en panel på ett säkert sätt

Matchningen påverkar säkerheten. En felaktig matchning kan välja en olämplig drivrutin eller ange funktioner som tillhör en annan produkt med samma referenskort.

Prioritera exakt produktidentitet i följande ordning:

1. en tillverkarmodell eller ett enhetskodnamn som är unikt för produkten,
2. ett exakt produktversionsformat eller ett strikt förankrat prefix,
3. en kombination av oberoende byggfält,
4. ett brett SoC- eller referensplattformsalias, bara som ett medvetet kompatibilitetsreservval.

Ge varje exakt matchningsgrupp högre grenprioritet än dess bredare reservregel. ha-paneld jämför först den matchade gruppens prioritet och sedan profilens prioritet. Om två medföljande profiler delar förstaplatsen vid en exakt matchning väljs Generic av säkerhetsskäl. Prioriteter gör ordningen mellan grenarna förutsägbar, men ersätter inte ett snävt enhetsfingeravtryck.

Profiler från användare och importerade revisioner deltar aldrig i panelens egen automatiska matchning, även om matchningen är exakt. En matchning hjälper administratören att bedöma filen. I det fristående arbetsflödet krävs uttrycklig aktivering för att låsa den exakta lokala revisionen och dess hash. En hanterad panel följer i stället den tilldelade biblioteksprofilen eller den gemensamma standardprofil som gäller.

Använd ett namngivet strategifält som hanteras av kärnan för skillnader som stöds inom en hårdvarufamilj, exempelvis en produktetikett eller en regel för skärmtäthet. Formatet saknar ett allmänt uttrycksspråk och stöd för godtyckliga variantändringar. Skalning och polaritet för närhet samt skillnaden mellan binära och graderade värden är medvetet inte profilstrategier. En profil kan ange en uppmätt kalibrering i `sensors.proximity_calibration`, förutsatt att källan klarar kontrollerna vid körning. Använd separata profiler när de namngivna strategierna inte kan beskriva en faktisk skillnad i datainsamling, drivrutin, behörighetsgräns eller återställning.

<a id="authority-standard-android-and-privileged-routes"></a>

## Behörigheter: standardfunktioner i Android och privilegierad åtkomst

Profiler beskriver möjliga metoder. Kontroller under körning avgör om panelen kan använda dem.

<a id="standard-android"></a>

### Standardfunktioner i Android

Börja här. Rendering av kontrollpanelen, parkoppling med Panel Assistant och Androids vanliga sensorer, ljusstyrka, ljud, navigering och lokala webbgränssnitt kräver inte root. Bekräfta identiteten och beteendet hos standardfunktionerna i en ny profil innan du lägger till en privilegierad drivrutin.

<a id="vendor-root-or-the-ha-paneld-helper"></a>

### Tillverkarens rootåtkomst eller ha-panelds hjälptjänst

En kompilerad drivrutin kan kräva en fungerande `su`-väg från tillverkaren eller ha-panelds separat installerade root-hjälptjänst. Att ange kravet skapar ingen sådan väg, installerar ingen hjälptjänst och utökar inte dess lista över tillåtna kommandon. Hjälptjänsten tar bara emot kompilerade, avgränsade kommandon och autentiserar motparten. Profilen tillhandahåller validerade parametrar till dessa kommandon, aldrig kommandotext.

Rekommendera inte att roota en enhet som levererades utan root bara för att uppfylla en profils krav. Dokumentera de funktioner som fortfarande är tillgängliga. Se [Rootåtkomst](/sv/hardware/guides/root-access/) för hårdvaruaspekterna.

<a id="updating-an-installed-profile"></a>

## Uppdatera en installerad profil

Profilens innehållsversion och dokumentets schemaversion har olika syften. Höj profilversionen när kunskapen om hårdvaran eller beteendet ändras. Schemaversionen ändras bara när ha-paneld ändrar dokumentspråket.

Jämför med den aktiva revisionen och läs kompatibilitetsrapporten innan du sparar en uppdatering. Om profilen delas i utvecklingsredigeraren för 1.1, kontrollera ändringen före sparandet eftersom tilldelade paneler kan följa den nya revisionen automatiskt. En uppdatering av ha-paneld validerar installerade profiler på nytt före användning. En fil som kräver en nyare kärna, en otillgänglig drivrutin eller ett framtida schema som inte stöds kan inte bli aktiv.

Ändringar av matchning, en privilegierad drivrutin, en sökväg, en variant av den fasta programvaran, ett önskat pakettillstånd, val av recept eller en kärnägd uppdateringsartefakt kan ändra beteendet även om skillnaden i YAML är liten. Upprepa berörda teststeg och höj profilversionen.

<a id="next-steps"></a>

## Nästa steg

- [Profilformat och kompatibilitet](/sv/reference/profiles/format/)
- [Testning och felsökning](/sv/reference/profiles/testing/)
- [Dela och bidra med profiler](/sv/reference/profiles/sharing/)
- [Enhetsprofilernas arkitektur](/sv/reference/profiles/architecture/)
- [Säkerhetsmodell](/sv/reference/security/)
- [Panelhårdvara](/sv/hardware/)
