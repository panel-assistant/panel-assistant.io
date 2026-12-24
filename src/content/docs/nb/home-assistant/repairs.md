---
title: Reparasjoner
description: Hva hver reparasjon fra Panel Assistant betyr, hvorfor den vises og hvordan du løser problemet.
---

Åpne **Innstillinger → System → Reparasjoner** i Home Assistant, og velg meldingen fra Panel Assistant. Den første lenken åpner den aktuelle innstillingen eller gjenopprettingsveiledningen. Velg **Lære mer** for å lese forklaringen nedenfor.

Hvis du i Panel Assistant 1.1 velger **Send inn** i en reparasjon og siden blir stående åpen med en feilmelding, kan du velge **Prøv på nytt**, **Send til utvikleren** eller **Støtterapport** på samme side.

Behold den lagrede støtterapporten mens du undersøker en installering eller oppdatering som mislyktes. **Fjern feilen** sletter rapporten. Panelet forblir som det er. I Panel Assistant 1.0.7 heter valgene <span lang="en">**Support report**</span>, <span lang="en">**Clear error**</span> og <span lang="en">**Try again**</span>. I 1.1-forhåndsversjonen heter de **Støtterapport**, **Fjern feilen** og **Prøv på nytt**.

Bruk den eksisterende reparasjonens **Prøv på nytt**, som først kontrollerer tilstanden, bare etter at du har sjekket rapporten og panelet. Så lenge du ikke vet hva som faktisk er installert, må du vente med å starte en ny automatisk installering, avinstallere appen eller tilbakestille panelet. Se [gjenoppretting ved installasjonsfeil](/nb/manage/troubleshooting/#a-network-install-stopped-partway) og [støtterapporter](/nb/home-assistant/support-report/).

<a id="find-your-repair"></a>

## Finn reparasjonen din

- [Fjern Panel Assistant fra &lt;panel&gt;](#remove-panel-assistant-from-panel)
- [Panelappen er for gammel](#panel-app-too-old)
- [Panelet kjører fortsatt den gamle appen](#old-app-needs-090)
- [Tillatelser på panelet](#panel-permissions)
- [Fullfør oppsettet](#finish-setting-up)
- [Konfigurer nærhetssensoren på panelet](#panel-proximity-setup)
- [Dashbord uten entitetsfilter](#dashboard-unfiltered)
- [Mikrofonen registrerer bare stillhet](#voice-microphone-silent)
- [Mikrofonen leverer ingen lyd](#voice-microphone-no-audio)
- [Mikrofonen leverer ingen lyd, med feildetaljer](#voice-microphone-no-audio-detail)
- [Panelet beholdt sitt eget vekkeord](#wake-word-kept)
- [Panelet avviste vekkeordet](#wake-word-refused)
- [Den separate talentiteten for volum er fjernet](#volume-number-removed)
- [Omstart kreves](#restart-required)
- [Bekreft Home Assistant-brukeren for panelet](#panel-user-mismatch)
- [Panelet kan ikke motta oppdateringer](#no-update-route)
- [Flere paneler deler samme identitet](#merged-panel-identity)
- [Installasjonsfeil](#installer-failure)
- [Installasjonsfeil – godkjenning mangler](#installer-failure-authorization-failed)
- [Installasjonsfeil – kontroll før installering avviste panelet](#installer-failure-preflight-rejected)
- [Installasjonsfeil – utgivelsen ble avvist](#installer-failure-artifact-rejected)
- [Installasjonsfeil – overføring eller installering avbrutt](#installer-failure-transport-failed)
- [Installasjonsfeil – Android avviste installeringen](#installer-failure-install-failed)
- [Installasjonsfeil – appen startet ikke](#installer-failure-launch-failed)
- [Installasjonsfeil – statuskontrollen mislyktes](#installer-failure-health-check-failed)
- [Installasjonsfeil – ukjent tilstand etter forsøket](#installer-failure-ambiguous-mutation)
- [Installasjonsfeil – verifisering kreves](#installer-failure-verification-required)
- [Installasjonsfeil – oppdateringen ble ikke fullført](#installer-failure-update)
- [Installasjonsfeil – nytt forsøk satt på vent](#installer-failure-retry-hold)
- [Får ikke kontakt med paneladressen](#panel-address-unreachable)
- [Paneladressen er ikke bekreftet](#panel-address-unverified)
- [Panelets identitet stemmer ikke](#panel-identity-mismatch)
- [Flere oppføringer deler samme panellenke](#panel-link-shared)
- [Bekreft panelets identitet](#panel-identity-confirmation)
- [Installasjonsfeil – ADB-godkjenning kreves](#installer-failure-adb-authorization)
- [Godkjenn oppdateringer via ADB](#adb-update-authorization)
- [Home Assistant-sertifikat](#home-assistant-certificate)
- [Lite ledig lagringsplass på panelet](#panel-storage-low)
- [En annen Home Assistant-instans](#another-home-assistant)

<a id="remove-panel-assistant-from-panel"></a>

## Fjern Panel Assistant fra &lt;panel&gt;

**Dette betyr meldingen.** Noen trykket på <span lang="en">**Remove from this panel**</span> i 1.0.7 eller **Fjern fra dette panelet** i 1.1-forhåndsversjonen på enhetssiden for panelet. Knappen oppretter en forespørsel som venter på bekreftelse. Panelet forblir som det er. I Panel Assistant 1.0.7 heter reparasjonen <span lang="en">**Remove Panel Assistant from &lt;panel&gt;**</span>. I 1.1-forhåndsversjonen heter den **Bekreft fjerning av Panel Assistant fra &lt;panel&gt;**.

**Derfor vises den.** Panel Assistant ber deg bekrefte før den begynner å gi tilbake startskjermen og prøver å avinstallere ha-paneld. Når fjerningen er fullført, slettes panelet også fra Home Assistant.

**Slik løser du det.** For å trekke tilbake forespørselen velger du <span lang="en">**Keep Panel Assistant**</span> i 1.0.7 eller **Behold Panel Assistant** i 1.1-forhåndsversjonen i reparasjonsmenyen. For å fortsette velger du <span lang="en">**Remove Panel Assistant**</span> i 1.0.7 eller **Fjern Panel Assistant** i 1.1-forhåndsversjonen, leser [hva fjerningen gjør og hvordan du installerer på nytt](/nb/manage/removal-risks/), og velger **Send inn**. Hvis reparasjonen ber deg om å godkjenne Home Assistant på panelet, følger du anvisningene og bekrefter fjerningen på nytt når bekreftelsesskjemaet kommer tilbake.

<a id="panel-app-too-old"></a>

## Panelappen er for gammel

**Dette betyr meldingen.** Home Assistant kan ikke se eller styre panelet via protokollen til den gjeldende tilkoblingen.

**Derfor vises den.** Panelappen oppgir ingen støttet tilkoblingsprotokoll, eller de protokollversjonene appen støtter, overlapper ikke versjonene som denne utgaven av Panel Assistant støtter.

**Slik løser du det.** Åpne **Oppdateringer** i Home Assistant og installer en kompatibel oppdatering for panelappen hvis en slik tilbys. Vent til panelet kobler seg til igjen. Hvis ingen oppdatering tilbys, følger du gjenopprettingsveiledningen for oppdateringer. Unngå å nedgradere uten å vite om versjonen passer.

<a id="old-app-needs-090"></a>
<a id="panel-still-runs-the-old-app"></a>

## Panelet kjører fortsatt den gamle appen

**Dette betyr meldingen.** Panelet bruker fortsatt den gamle ha-paneld-appen. Dagens Panel Assistant kan ikke overføre den automatisk.

**Derfor vises den.** Automatisk migrering fra den gamle ha-paneld-appen ble fjernet i 1.0.

**Slik løser du det.** Bruk dagens Panel Assistant til å erstatte den gamle appen. Dette oppretter en ny enhet i Home Assistant med ny historikk. Sjekk alle automasjoner som bruker de gamle entitetene.

1. Åpne <span lang="en">**Install**</span> i den gamle appens nettgrensesnitt og velg <span lang="en">**Export settings**</span>. Ta vare på filen før du fjerner appen. Som standard utelater eksporten passord og tilgangstokener. Ta derfor vare på påloggingsopplysningene du må angi på nytt.
2. Hvis du brukte den gamle appen til å slå av produsentapper, velger du <span lang="en">**Restore the home screen**</span> på siden <span lang="en">**Install**</span> før du fjerner appen. La nettverks-ADB være slått på på port **5555**, slik at Panel Assistant kan installere den nye appen.
3. Koble til panelet med ADB og fjern bare den gamle appen:

   ```sh
   adb connect PANEL_IP:5555
   adb uninstall io.github.maxlyth.hapaneld
   ```

   Erstatt `PANEL_IP` med adressen til panelet. Ikke tilbakestill panelet.

4. Fjern den eksisterende oppføringen for panelet fra Panel Assistant i Home Assistant hvis det har en. Når dagens Panel Assistant er installert, [legger du til panelet](/nb/install/installing-ha-paneld/) for å installere den gjeldende appen. Fullfør oppsettet på den lenkede siden for panelet, med navn, Home Assistant-adresse, pålogging og dashbord. Gå deretter tilbake til Home Assistant og velg **Send inn**.
5. Åpne **Installer** i den nye appens nettgrensesnitt, velg **Importer innstillinger …** og velg eksportfilen din. I 1.0.7 heter valgene <span lang="en">**Install**</span> og <span lang="en">**Import settings…**</span>. Gå gjennom listen over endringer før du tar dem i bruk. MQTT-innstillingene blir ikke overført. Innstillinger som ble lagret med den gamle appens standardverdier, kan erstatte de nye standardverdiene. Sjekk derfor stemmeassistenten og entitetsfilteret under **Konfigurer** etterpå.
6. Etter importen åpner du **Konfigurer → Tilkobling til Home Assistant** og velger **Koble til på nytt** ved siden av **Logg på i nettleseren** for å logge på igjen. I 1.0.7 heter valgene <span lang="en">**Configure → Home Assistant connection**</span>, <span lang="en">**Reconnect**</span> og <span lang="en">**Browser sign-in**</span>. Importen kan fjerne deler av påloggingen, slik at påloggingen til Home Assistant blir avvist neste gang tokenet fornyes. Kontroller at dashbordet lastes og at panelet kobler seg til i Home Assistant, og sjekk deretter innstillingene og automasjonene.

<a id="panel-permissions"></a>

## Tillatelser på panelet

**Dette betyr meldingen.** Noen panelfunksjoner kan ikke virke fordi Android ikke har gitt dem nødvendige tillatelser. Dashbordet er fortsatt tilgjengelig.

**Derfor vises den.** En eldre installering eller en endring av en Android-tillatelse kan føre til at en nødvendig tillatelse mangler. Kameratillatelse kreves når kameraet er slått på. Mikrofontillatelse kreves når kamera eller stemmestyring er slått på. Hvis funksjonens tilstand er ukjent, blir advarselen stående til tilstanden kan kontrolleres.

**Slik løser du det.** Åpne **Innstillinger → Apper → Panel Assistant** på selve panelet. Gi tillatelse til kamera, mikrofon og varsler der disse valgene vises. Tillat **Endre systeminnstillinger** og **Vis over andre apper** under **Spesiell apptilgang**, og slå deretter på Panel Assistant under **Tilgjengelighet**. Hvis navigasjonen står på **Vis ved sveip** eller **Alltid synlig** og tillatelsen til å vises over andre apper mangler, sveiper du opp fra bunnen av dashbordet for å åpne **Vis over andre apper**. Gi tillatelsen, gå tilbake og sveip på nytt. Disse navigasjonsvalgene heter <span lang="en">**Swipe reveal**</span> og <span lang="en">**Always on**</span> i 1.0.7. Gå tilbake til reparasjonen og velg **Send inn**. Home Assistant må kontrollere hver relevant tillatelse på nytt. Reparasjonen lukkes ikke bare fordi avlesingen mislyktes eller appen ble oppdatert.

<a id="finish-setting-up"></a>

## Fullfør oppsettet

**Dette betyr meldingen.** En installering eller oppdatering lot det siste oppsettstrinnet stå uferdig. Dette trinnet tar i bruk innstillingene for panelmodellen og angir Panel Assistant som startskjerm hvis det er forespurt. Det kan også gi panelappen tilgang som enhetsadministrator slik at den kan låse skjermen.

**Derfor vises den.** Panel Assistant trenger et nytt svar fra riktig panel. Panelets eget oppsett må være fullført, og tilkoblingen må tillate at Panel Assistant fullfører arbeidet. Reparasjonen forsvinner når oppsettskontrollene er bestått og panelet bekrefter at forespørselen om startskjermen ikke lenger venter på behandling. Hvis oppsettet ber om tilgang som enhetsadministrator, må Android bekrefte tilgangen. Hvis reparasjonen viser <span lang="en">**What the check found**</span> i 1.0.7 eller **Kontrollen viste** i 1.1-forhåndsversjonen etter at du sender inn, står det hvilken kontroll som stoppet forsøket.

**Slik løser du det.** Kontroller at panelet er slått på og tilkoblet, fullfør oppsettsveiviseren på panelet om nødvendig, og vent til eventuell installering eller oppdatering er ferdig. Åpne reparasjonen, velg **Fullfør oppsettet nå** hvis valget vises, og velg **Send inn**. Valget for å fullføre oppsettet heter <span lang="en">**Finish the setup now**</span> i 1.0.7. Godkjenn Home Assistant på panelet hvis du blir bedt om det. Hvis kontrollen fortsatt mislykkes, retter du det rapporterte problemet før du prøver igjen.

Hvis reparasjonen tilbyr **Slutt å spørre** (<span lang="en">**Stop asking**</span> i 1.0.7), kan du velge det for å fjerne reparasjonen og la panelet være som det er. Neste gang du starter en installering eller oppdatering for panelet, kjøres oppsettstrinnet på nytt. Panel Assistant 1.0.4 viser **Send inn** med en gang og gir en generell feilmelding hvis panelet fortsatt ikke er klart.

<a id="panel-proximity-setup"></a>

## Konfigurer nærhetssensoren på panelet

**Dette betyr meldingen.** Panelet kan ikke vekkes med en håndbevegelse før nærhetssensoren er konfigurert. Nærhetsmåling er valgfritt. Du kan alltid vekke panelet ved å berøre skjermen, og sensoren trengs bare for **Vekk med håndbevegelse**.

**Derfor vises den.** **Vekk med håndbevegelse** er slått på, og panelet oppgir at det ikke finnes noen lagret kalibrering for nærhetssensoren. Kalibreringen gjelder dette oppsettet og krever at noen står foran panelet.

**Slik løser du det.** For å bruke **Vekk med håndbevegelse** åpner du **Konfigurer** for panelet under **Nærvær og vekking**, velger **Konfigurer nærhetsmåling på panelet** og følger anvisningene på panelet. Det tar omtrent ett minutt. Du kan også starte fra **Åpne nærhetsoppsettet** på dashbordet på selve panelet. I 1.0.7 heter valgene <span lang="en">**Wake on wave**</span>, <span lang="en">**Configure → Presence &amp; wake**</span>, <span lang="en">**Set up proximity on panel**</span> og <span lang="en">**Open proximity setup**</span>. Reparasjonen forsvinner når panelet rapporterer at en kalibrering er lagret. Hvis du ikke vil vekke panelet med en håndbevegelse, eller oppsettet ikke kan fullføres på ditt panel, slår du av **Vekk med håndbevegelse** eller velger **Ignorer** i reparasjonen.

<a id="dashboard-unfiltered"></a>

## Dashbord uten entitetsfilter

**Dette betyr meldingen.** Panelet viser dashbordet med alle entitetene i Home Assistant. Vanligvis vises bare entitetene som dashbordet bruker.

**Derfor vises den.** Mens panelet finner ut hvilke entiteter dashbordet bruker, viser det en venteskjerm som forklarer hva det venter på. Hvis ventetiden overstiger 90 sekunder, viser panelet dashbordet uten filter, slik at du fortsatt har tilgang til dashbordet. En kort periode uten filter gir bare en advarsel i Home Assistant-loggen. Reparasjonen vises hvis dashbordet fortsatt er ufiltrert etter 30 minutter. Vanlige årsaker er at Home Assistant ikke svarte på en skanning, avviste en pålogging, at dashbordregler trenger en avgjørelse fra deg, eller at nettlesermotoren er for gammel til å filtrere. Panelet fortsetter å prøve i bakgrunnen.

**Slik løser du det.** Åpne panelet i sidepanelet til Panel Assistant og deretter **Entiteter** for å se hva panelet venter på. Ta stilling til markerte regler der, eller logg på igjen fra **Konfigurer** hvis Home Assistant avviste påloggingen. Installer en nyere nettlesermotor hvis Panel Assistant tilbyr en for panelet. Panelet går selv tilbake til det filtrerte dashbordet, og reparasjonen forsvinner. I 1.0.7 heter valgene <span lang="en">**Entities**</span> og <span lang="en">**Configure**</span>.

<a id="voice-microphone-silent"></a>

## Mikrofonen registrerer bare stillhet

**Dette betyr meldingen.** Panelet lytter ikke etter vekkeord fordi mikrofonkontrollen bare tok opp stillhet.

**Derfor vises den.** Kontrollen fant bare stillhet eller et konstant bakgrunnsnivå.

**Slik løser du det.** Åpne panelet i sidepanelet til Panel Assistant, og velg **Konfigurer → Taleassistent**. Slå taleassistenten av og på for å kjøre en ny kontroll. Hvis den fortsatt mislykkes, endrer du **Lydkilde** i det samme kortet. Direktelenken i reparasjonen viser den avanserte innstillingen. Reparasjonen forsvinner når kontrollen lykkes. Den forsvinner også hvis du slår av taleassistenten, siden panelet da ikke lenger skal lytte. I 1.0.7 heter valgene <span lang="en">**Configure → Voice assistant**</span> og <span lang="en">**Audio source**</span>.

<a id="voice-microphone-no-audio"></a>

## Mikrofonen leverer ingen lyd

**Dette betyr meldingen.** Panelet lytter ikke etter vekkeord fordi mikrofonkontrollen ikke mottok lyd.

**Derfor vises den.** Android-opptaket leverte ingen lyd og ga ingen nærmere feilmelding.

**Slik løser du det.** Åpne panelet i sidepanelet til Panel Assistant, og velg **Konfigurer → Taleassistent**. Slå taleassistenten av og på for å kjøre en ny kontroll. Hvis den fortsatt mislykkes, endrer du **Lydkilde** i det samme kortet. Direktelenken i reparasjonen viser den avanserte innstillingen. Reparasjonen forsvinner når kontrollen lykkes. Den forsvinner også hvis du slår av taleassistenten, siden panelet da ikke lenger skal lytte. I 1.0.7 heter valgene <span lang="en">**Configure → Voice assistant**</span> og <span lang="en">**Audio source**</span>.

<a id="voice-microphone-no-audio-detail"></a>

## Mikrofonen leverer ingen lyd, med feildetaljer

**Dette betyr meldingen.** Panelet lytter ikke etter vekkeord fordi mikrofonkontrollen ikke mottok lyd.

**Derfor vises den.** Android-opptaket leverte ingen lyd. Feildetaljene fra panelet forklarer opptaksfeilen.

**Slik løser du det.** Åpne panelet i sidepanelet til Panel Assistant, og velg **Konfigurer → Taleassistent**. Slå taleassistenten av og på for å kjøre en ny kontroll. Hvis den fortsatt mislykkes, endrer du **Lydkilde** i det samme kortet. Direktelenken i reparasjonen viser den avanserte innstillingen. Reparasjonen forsvinner når kontrollen lykkes. Den forsvinner også hvis du slår av taleassistenten, siden panelet da ikke lenger skal lytte. I 1.0.7 heter valgene <span lang="en">**Configure → Voice assistant**</span> og <span lang="en">**Audio source**</span>.

<a id="wake-word-kept"></a>

## Panelet beholdt sitt eget vekkeord

**Dette betyr meldingen.** Panelet beholdt sin egen modell under ID-en til det delte vekkeordet. Derfor bruker panelet ikke den delte modellen.

**Derfor vises den.** Modellen på panelet har en annen SHA-256-sum enn den delte modellen og er ikke en tidligere delt kopi. Panel Assistant beholder en modell som er importert separat, slik at den ikke blir overskrevet.

**Slik løser du det.** Åpne panelet i Panel Assistant og velg **Konfigurer → Aktiveringsord**. I 1.0.7 heter valgene <span lang="en">**Configure → Wake words**</span>. Hvis du vil bruke den delte modellen der, importerer du det tilhørende .json-manifestet og .tflite-modellen på dette panelet. Hvis du vil beholde modellen som ligger der, lar du den være. Automatisk deling erstatter den aldri. Import via sidepanelet gjør også den importerte modellen til den delte kopien. Deling aktiverer ikke vekkeord.

Import via sidepanelet erstatter den delte kopien og kan oppdatere andre paneler. Se [egendefinerte vekkeord](/nb/manage/custom-wake-words/).

<a id="wake-word-refused"></a>

## Panelet avviste vekkeordet

**Dette betyr meldingen.** Det delte vekkeordet ble ikke installert på dette panelet. Andre vekkeord som allerede er installert, kan fortsatt brukes.

**Derfor vises den.** Panelet avviste den importerte modellen og oppga en årsak. Manifestet kan være ugyldig, modellen kan overskride grensene eller stryke i kontrollen til vekkeordmotoren, eller lagringen kan ha mislyktes. Et panel kan avvise en modell som et annet har godtatt.

**Slik løser du det.** Åpne panelet i Panel Assistant og velg **Konfigurer → Aktiveringsord** (<span lang="en">**Configure → Wake words**</span> i 1.0.7). Bruk den oppgitte årsaken til å rette eller trene microWakeWord-modellen på nytt, og importer det tilhørende .json-manifestet og .tflite-filen der. Importen viser svaret fra panelet. Ved avvisning beholdes den siste fungerende modellen. Deling aktiverer ikke vekkeordet. Velg det hvis du vil at panelet skal lytte etter det. Hvis en eldre app ikke støtter kommandoen, eller tilkoblingen får tidsavbrudd, vises det en advarsel i stedet for denne reparasjonen.

Import via sidepanelet erstatter den delte kopien og kan oppdatere andre paneler. Se [egendefinerte vekkeord](/nb/manage/custom-wake-words/).

<a id="volume-number-removed"></a>

## Den separate talentiteten for volum er fjernet

**Dette betyr meldingen.** Automasjoner eller skript viser fortsatt til en separat talentitet for volum som ble fjernet fra et panel som nå har en mediespiller. Disse handlingene må oppdateres.

**Derfor vises den.** Mediespilleren på panelet styrer nå volumet. Etter at Home Assistant har startet, fjerner Panel Assistant bare den gamle talentiteten for volum på dette panelet og lister opp automasjonene og skriptene som fortsatt viser til den.

**Slik løser du det.** Åpne **Automasjoner** eller **Skript**, og finn dem som er oppført i reparasjonen. Erstatt number.set_value-handlinger mot den fjernede talentiteten med media_player.volume_set mot panelets mediespiller. Sett volume_level til en verdi mellom 0 og 1, for eksempel 0.5 for 50 %. Oppdater andre referanser etter hva de brukes til. Lagre, kontroller at automasjonen eller skriptet virker, og ignorer deretter reparasjonen. Panel Assistant skriver ikke om automasjoner eller skript automatisk.

<a id="restart-required"></a>

## Omstart kreves

**Dette betyr meldingen.** Home Assistant kjører fortsatt den forrige versjonen av Panel Assistant.

**Derfor vises den.** Den installerte integrasjonsversjonen eller byggversjonen avviker fra koden som Home Assistant allerede har lastet inn.

**Slik løser du det.** Åpne reparasjonen, kontroller hvilken versjon som er installert og hvilken som kjører, og velg **Send inn** når du er klar til å starte Home Assistant på nytt og laste inn den installerte versjonen.

<a id="panel-user-mismatch"></a>

## Bekreft Home Assistant-brukeren for panelet

**Dette betyr meldingen.** En forespørsel om å knytte en konto til panelet venter på bekreftelse.

**Derfor vises den.** En pålogget Home Assistant-bruker ba om å koble til som dette panelet. Du må godkjenne den første tilknytningen eller bytte fra den lagrede kontoen.

**Slik løser du det.** Åpne reparasjonen og sammenlign panelet og brukeren i meldingen med kontoen du har satt opp. Velg **Send inn** bare hvis du kjenner igjen forespørselen. Hvis panelet allerede har en annen konto, vil den kontoen bli avvist etter at du har bekreftet endringen. Hvis du ikke ventet forespørselen, lukker du dialogen og ignorerer problemet. Alle påloggede brukere kan be om å koble til som et panel.

<a id="no-update-route"></a>

## Panelet kan ikke motta oppdateringer

**Dette betyr meldingen.** Panel Assistant kan ikke installere appoppdateringer. Panelet beholder den gjeldende appversjonen, og de andre funksjonene fortsetter å virke.

**Derfor vises den.** Panelet har ikke lenger en oppdateringsmetode som virker. Det kan skje etter en fastvareendring eller en tilbakestilling.

**Slik løser du det.** Følg [veiledningen for paneler som ikke kan oppdateres](/nb/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Gjenopprettingen avhenger av modellen og fastvaren. Gjenopprett feilsøkingstilgangen eller koble til via USB bare når veiledningen ber om det. Reparasjonen forsvinner når Home Assistant igjen kan oppdatere panelet.

<a id="merged-panel-identity"></a>

## Flere paneler deler samme identitet

**Dette betyr meldingen.** Flere oppføringer hevder å ha samme identitet, slik at integrasjonen ikke trygt kan knytte seg til riktig panel.

**Derfor vises den.** Klonede eller tidligere delte identifikatorer gjør det uklart hvilket panel tilkoblingen tilhører. Integrasjonen velger derfor ikke et panel.

**Slik løser du det.** Oppdater appen på hvert fysisk panel som er berørt, slik at hvert panel oppgir sin egen identitet. Slett deretter den sammenslåtte enheten i Home Assistant og la panelene registrere seg på nytt. Sjekk entiteter som ble deaktivert av en tidligere versjon. De blir ikke gjenopprettet automatisk.

<a id="installer-failure"></a>

## Installasjonsfeil

**Dette betyr meldingen.** Installeringen eller oppdateringen ble ikke fullført.

**Derfor vises den.** Feilen passet ikke til en mer spesifikk reparasjon.

**Slik løser du det.** Åpne **Støtterapport** for å se hva som skjedde, og velg deretter **Prøv på nytt** etter at du har rettet den rapporterte årsaken.

<a id="installer-failure-authorization-failed"></a>

## Installasjonsfeil – godkjenning mangler

**Dette betyr meldingen.** Installasjonsprogrammet kunne ikke koble til Android på panelet.

**Derfor vises den.** Panelet godtok ikke ADB-tilkoblingen fra Home Assistant.

**Slik løser du det.** Kontroller feilsøkingen og godkjenningsforespørselen på panelet ved hjelp av veiledningen Klargjør et panel. Velg deretter **Prøv på nytt** i reparasjonen.

<a id="installer-failure-preflight-rejected"></a>

## Installasjonsfeil – kontroll før installering avviste panelet

**Dette betyr meldingen.** Appen du ba om, ble ikke installert.

**Derfor vises den.** Kontrollene til installasjonsprogrammet avviste panelet før installeringen begynte.

**Slik løser du det.** Åpne **Støtterapport**, rett problemet fra den rapporterte kontrollen, og velg **Prøv på nytt** hvis panelet og den valgte utgivelsen fortsatt stemmer.

<a id="installer-failure-artifact-rejected"></a>

## Installasjonsfeil – utgivelsen ble avvist

**Dette betyr meldingen.** Appen du ba om, ble ikke installert.

**Derfor vises den.** Det var ikke mulig å bekrefte at utgivelsen var autentisk, eller en lokal kontroll av klargjøringen mislyktes, for eksempel fordi klargjøringsstien var utrygg eller allerede i bruk.

**Slik løser du det.** Åpne **Støtterapport** for å finne ut hvilken utgivelse eller kontroll av klargjøringen som ble avvist. Prøv igjen via reparasjonen etter at du har rettet årsaken.

<a id="installer-failure-transport-failed"></a>

## Installasjonsfeil – overføring eller installering avbrutt

**Dette betyr meldingen.** Home Assistant kunne ikke fullføre overføringen eller installeringen av appen.

**Derfor vises den.** En operasjon under overføringen mislyktes. Det kan skyldes et tilkoblingsproblem eller at en overførings- eller installasjonsoperasjon ble avvist.

**Slik løser du det.** Gjenopprett tilkoblingen til panelet og velg **Prøv på nytt** i reparasjonen, slik at Panel Assistant sjekker panelets gjeldende tilstand før det fortsetter.

<a id="installer-failure-install-failed"></a>

## Installasjonsfeil – Android avviste installeringen

**Dette betyr meldingen.** Android avviste installeringen du ba om.

**Derfor vises den.** Installeringen av pakken på panelet mislyktes. Resultatet står i støtterapporten.

**Slik løser du det.** Les støtterapporten og rett den rapporterte Android-feilen. Velg deretter **Prøv på nytt** i reparasjonen.

<a id="installer-failure-launch-failed"></a>

## Installasjonsfeil – appen startet ikke

**Dette betyr meldingen.** Appen er installert, men startet ikke.

**Derfor vises den.** Installasjonsprogrammet kunne ikke starte Panel Assistant etter installeringen.

**Slik løser du det.** Åpne Panel Assistant fra applisten på panelet. Velg deretter **Prøv på nytt** i reparasjonen for å kontrollere og fullføre forsøket. Hvis appen ikke kan åpnes, bruker du støtterapporten i reparasjonen for å få hjelp.

<a id="installer-failure-health-check-failed"></a>

## Installasjonsfeil – statuskontrollen mislyktes

**Dette betyr meldingen.** Appen startet, men det er ikke bekreftet at den fungerer.

**Derfor vises den.** Installasjonsprogrammet fikk ikke det forventede svaret på statuskontrollen.

**Slik løser du det.** Sjekk appen på panelet, og velg deretter **Prøv på nytt** i reparasjonen for å sjekke tilstanden. Hvis appen fortsatt ikke fungerer som forventet, bruker du støtterapporten for å få hjelp.

<a id="installer-failure-ambiguous-mutation"></a>

## Installasjonsfeil – ukjent tilstand etter forsøket

**Dette betyr meldingen.** Panel Assistant kan ikke avgjøre om forsøket som mislyktes, endret noe på panelet.

**Derfor vises den.** Installasjonsresultatet bekreftet ikke den endelige pakketilstanden på panelet.

**Slik løser du det.** Sjekk hva som ligger på det fysiske panelet, og åpne **Støtterapport** i reparasjonen. Velg **Prøv på nytt**, som først kontrollerer tilstanden, bare etter at du har sjekket det som ble rapportert. Ikke avinstaller, slett appdata eller tilbakestill panelet for å fjerne meldingen.

<a id="installer-failure-verification-required"></a>

## Installasjonsfeil – verifisering kreves

**Dette betyr meldingen.** Et nytt installasjonsforsøk er satt på vent til panelet kan kontrolleres.

**Derfor vises den.** Det forrige forsøket må verifiseres før du kan installere på nytt.

**Slik løser du det.** Sjekk panelet og støtterapporten. Velg deretter **Prøv på nytt** i reparasjonen for å sjekke panelets nåværende tilstand igjen. Ikke avinstaller, slett appdata eller tilbakestill panelet for å fjerne meldingen.

<a id="installer-failure-update"></a>

## Installasjonsfeil – oppdateringen ble ikke fullført

**Dette betyr meldingen.** Home Assistant kunne ikke bekrefte at oppdateringen ble fullført. Panelappen kan allerede være installert selv om oppdateringen av nettlesermotoren ikke er ferdig.

**Derfor vises den.** Oppdateringen av appen eller nettlesermotoren mislyktes eller kunne ikke verifiseres. Reparasjonen tar vare på rapporten for hele forsøket.

**Slik løser du det.** Les støtterapporten, gjenopprett tilkoblingen eller oppfyll installasjonskravet som ble rapportert, og velg deretter **Prøv på nytt**. Hvis det bare er oppdateringen av nettlesermotoren som gjenstår, og Panel Assistant bekrefter at den forespurte appversjonen allerede er installert, fortsetter den der uten å installere appen på nytt. Hvis **Tillat oppdateringer** tilbys, bruker du valget til å godkjenne Home Assistant på panelet først. I 1.0.7 heter valget <span lang="en">**Allow updates**</span>. Se [WebView-veiledningen](/nb/hardware/guides/update-the-webview/) hvis nettlesermotoren ikke kan oppdateres.

<a id="installer-failure-retry-hold"></a>

## Installasjonsfeil – nytt forsøk satt på vent

**Dette betyr meldingen.** Et nytt forsøk er satt på vent og har ikke fått klarsignal til å fortsette.

**Derfor vises den.** En sikkerhetskontroll eller en uventet feil stoppet det nye forsøket. Den lagrede rapporten viser hva som ble observert. At forsøket er satt på vent, gir ingen tillatelse til å installere på nytt.

**Slik løser du det.** Les den rapporterte feilen og støtterapporten, og sjekk at panelet og utgivelsen fortsatt er de du mente å bruke. Velg **Prøv på nytt** etter at du har rettet årsaken. **Fjern feilen** sletter bare reparasjonen og den lagrede rapporten.

<a id="panel-address-unreachable"></a>

## Får ikke kontakt med paneladressen

**Dette betyr meldingen.** Du kan fortsatt styre panelet via den aktive tilkoblingen, men HTTP-operasjoner mangler en bekreftet adresse som kan nås.

**Derfor vises den.** Den lagrede adressen sluttet å svare. Den automatiske gjenopprettingen fant ingen brukbar alternativ adresse, eller den kunne ikke bekrefte en adresse den fant.

**Slik løser du det.** Gjenopprett tilgangen til panelet over nettverket og HTTP, eller legg til det samme panelet på adressen det bruker nå. Ikke omgå identitetskontrollen.

<a id="panel-address-unverified"></a>

## Paneladressen er ikke bekreftet

**Dette betyr meldingen.** Du kan fortsatt styre panelet via den aktive tilkoblingen, men HTTP-operasjoner mangler en bekreftet adresse som kan nås.

**Derfor vises den.** Den lagrede adressen sluttet å svare. Den automatiske gjenopprettingen fant ingen brukbar alternativ adresse, eller den kunne ikke bekrefte en adresse den fant.

**Slik løser du det.** Gjenopprett tilgangen til panelet over nettverket og HTTP, eller legg til det samme panelet på adressen det bruker nå. Ikke omgå identitetskontrollen.

<a id="panel-identity-mismatch"></a>

## Panelets identitet stemmer ikke

**Dette betyr meldingen.** Statusforespørsler og styring avvises på et endepunkt som svarer med en annen identitet.

**Derfor vises den.** En adresse svarer nå som en annen installasjon, eller de lagrede identitetsopplysningene kan ikke forenes på en trygg måte.

**Slik løser du det.** Kontroller det fysiske panelet og adressen. Legg til det kjente panelet på nytt hvis det har flyttet. Godkjenn aldri en annen identitet bare fordi den bruker den gamle adressen.

<a id="panel-link-shared"></a>

## Flere oppføringer deler samme panellenke

**Dette betyr meldingen.** Et panel som er installert på nytt, kan ikke knyttes trygt til ett bestemt eksisterende oppsett.

**Derfor vises den.** Flere oppføringer har lagret den samme eldre enhetslenken. Det er ikke problemet at adressen er utilgjengelig.

**Slik løser du det.** Behold andre paneler som fortsatt er i bruk. Fjern bare oppføringer som ikke brukes, eller legg til det nyinstallerte panelet separat.

<a id="panel-identity-confirmation"></a>

## Bekreft panelets identitet

**Dette betyr meldingen.** Eksisterende paneloppsett venter på bekreftelse etter at panelene har oppgitt nye enhetsidentiteter.

**Derfor vises den.** Panel Assistant kunne ikke automatisk fastslå at hver nye identitet tilhører sitt tidligere oppsett.

**Slik løser du det.** Kontroller alle panelnavn og adresser i listen. Velg **Send inn** bare hvis hvert av panelene i listen hører til sitt eksisterende oppsett. Ingenting endres når du åpner dialogen.

<a id="installer-failure-adb-authorization"></a>

## Installasjonsfeil – ADB-godkjenning kreves

**Dette betyr meldingen.** Oppdateringen som mislyktes, kan ikke fortsette før panelet godkjenner Home Assistant.

**Derfor vises den.** ADB må fortsatt godkjennes. Rapporten fra oppdateringen som mislyktes, er fortsatt tilgjengelig.

**Slik løser du det.** Velg **Tillat oppdateringer** i reparasjonen (<span lang="en">**Allow updates**</span> i 1.0.7), og velg **Send inn**. Merk av for **Tillat alltid fra denne datamaskinen**, og trykk på **Tillat** på panelet som er oppgitt. På paneler med engelsk Android heter valgene <span lang="en">**Always allow from this computer**</span> og <span lang="en">**Allow**</span>. Gå tilbake til reparasjonen og velg **Prøv på nytt** for oppdateringen som mislyktes.

<a id="adb-update-authorization"></a>

## Godkjenn oppdateringer via ADB

**Dette betyr meldingen.** Home Assistant kan ikke oppdatere panelet via ADB før panelet gir tillatelse.

**Derfor vises den.** Oppdateringsmetoden krever at du godkjenner tilkoblingen uttrykkelig på panelet.

**Slik løser du det.** Åpne reparasjonen og velg **Send inn**. Merk deretter av for **Tillat alltid fra denne datamaskinen**, og trykk på **Tillat** på panelet som er oppgitt. På paneler med engelsk Android heter valgene <span lang="en">**Always allow from this computer**</span> og <span lang="en">**Allow**</span>. Android kan omtale Home Assistant som en datamaskin. Prosessen fortsetter etter at du har gitt tillatelsen.

<a id="home-assistant-certificate"></a>

## Home Assistant-sertifikat

> Sertifikatgjenoppretting og lokal HTTPS følger med Panel Assistant 1.1. Veiledningen nedenfor krever at både panelappen og Home Assistant-integrasjonen støtter disse funksjonene.

**Dette betyr meldingen.** Panelet er pålogget, men kan ikke verifisere sertifikatet på Home Assistant-adressen. Dashbordet og styring av Home Assistant kan være utilgjengelig til panelet kobler seg til igjen.

**Slik fungerer gjenopprettingen.** Når Home Assistant selv leverer HTTPS, kan Panel Assistant sende sertifikatet via en tilkobling med Android Debug Bridge (ADB) som allerede er godkjent. Et panel som støtter administrert nettverks-ADB, kan åpne ADB-tilgangen på nytt etter fem minutter uten tilkobling til Panel Assistant så lenge sertifikatfeilen vedvarer. Panelet stenger den administrerte nettverks-ADB-tilgangen igjen når det kobler seg til på nytt.

**Slik løser du det.** Hvis reparasjonen sier at gjenoppretting pågår, gir du panelet tid til å koble seg til igjen. Ellers åpner du **Logger** på panelet for å undersøke hvorfor tilkoblingen mislyktes. Kontroller at URL-en på panelet peker til din Home Assistant-instans, og at sertifikatet er gyldig og dekker adressen. Hvis en omvendt proxy presenterer sertifikatet, konfigurerer du proxyen med et sertifikat som panelet allerede stoler på, eller bruker en Home Assistant-adresse med et klarert sertifikat. Reparasjonen forsvinner når panelet kobler seg til igjen.

<a id="local-https-for-new-panels"></a>

### Lokal HTTPS for nye paneler

Hvis Home Assistant bruker vanlig HTTP, kan du velge å bruke en egen HTTPS-adresse for panelene. Legg dette inn i `configuration.yaml` for Home Assistant. Hvis filen allerede har en `panel_assistant`-blokk, legger du inn innstillingen der. Start deretter Home Assistant på nytt.

```yaml
panel_assistant:
  local_https: true
```

Panel Assistant bruker TCP-port 8124 på den private adressen som Home Assistant har oppdaget. Home Assistant beholder gjeldende HTTP-port, og eksisterende klienter og konfigurerte paneler beholder URL-ene sine. Et nytt, kompatibelt panel kan motta HTTPS-adressen og sertifikatet under oppsettet. Fullfør påloggingen på panelet slik at det kan bruke sertifikatet det mottok.

<a id="panel-storage-low"></a>

## Lite ledig lagringsplass på panelet

**Dette betyr meldingen.** Panelet virker fortsatt, men det kan være for lite plass til neste appoppdatering. Fra 1.1.0-rc2 sender Panel Assistant bare oppdateringer som får plass på panelet. Automatiske oppdateringer venter til det er nok plass.

**Derfor vises den.** Installasjonen krever plass til flere kopier av appen samtidig. Android reserverer også noe plass. På Android 11 kunne eldre versjoner etterlate en gammel kopi etter hver oppdatering frem til panelet ble startet på nytt. Versjon 1.1.0-rc2 hindrer dette, men installasjonen av denne versjonen kan etterlate én siste kopi.

**Slik løser du det.** Start panelet på nytt og lås det opp hvis du blir bedt om det. Hvis reparasjonen fortsatt vises etter ti minutter, fjern apper du ikke bruker i panelets Android-innstillinger. Behold Panel Assistant og appdataene. Sletting av appdata fjerner innstillingene og paringen. Reparasjonen forsvinner av seg selv når det er nok plass.

<a id="another-home-assistant"></a>

## En annen Home Assistant-instans

**Dette betyr meldingen.** Å legge til panelet her endrer verken den lagrede serveren eller kontoen på panelet.

**Derfor vises den.** Home Assistant-adressen som er lagret på panelet, peker til en annen server enn denne.

**Slik løser du det.** Hvis du vil koble panelet til denne instansen, følger du reparasjonslenken til **Konfigurer**, angir denne Home Assistant-adressen og lagrer. Koble deretter til på nytt og logg på med kontoen du vil at panelet skal bruke. I 1.0.7 heter konfigurasjonssiden <span lang="en">**Configure**</span>. Hvis panelet skal være knyttet til den andre serveren, lar du innstillingene være og ignorerer reparasjonen. Hvis sidepanelet ikke når panelet, åpner du konfigurasjonssiden direkte på panelets nettverk.

<a id="entity-filter-not-converged"></a>

## Panelet har ikke godtatt entitetsfilteret

> Serverstyrt entitetsfiltrering følger med Panel Assistant 1.1.

Panelet har avvist den samme oppdateringen av entitetsfilteret, eller oppdateringen har mislyktes, i minst 30 minutter. Dashbordet bruker fortsatt det forrige settet med entiteter.

Åpne **Entiteter** fra reparasjonen for å sjekke status for tilkoblingen og filteret på panelet. Følg eventuelle anvisninger der. Advarselen forsvinner når panelet godtar oppdateringen eller rapporterer at settet som samsvarer med oppdateringen, er tatt i bruk eller venter på å bli tatt i bruk.

<a id="entity-filter-analysis-unavailable"></a>

## Analyse av entitetsfilteret er utilgjengelig

> Serverstyrt entitetsfiltrering følger med Panel Assistant 1.1.

Dette er en status for dashbordanalyse. Panel Assistant kan vise den når integrasjonen ikke kan lese eller analysere et dashbord. Kontroller at dashbordet kan åpnes i Home Assistant. Hvis statusen vedvarer, ser du etter feil fra Panel Assistant i **Innstillinger → System → Logger**.
