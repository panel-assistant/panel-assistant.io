---
title: Forskning og interoperabilitet
description: Panel Assistant gjør det mulig å fortsette å bruke velfungerende maskinvare på en sikker måte og gir produsenter et alternativ til å utvikle egen Home Assistant-støtte.
---

Panel Assistant gjør det mulig å fortsette å bruke velfungerende maskinvare på en sikker måte og gir produsenter et alternativ til å utvikle egen Home Assistant-støtte.

Mange veggpaneler selges for bruk med én produsents tjeneste. Når tjenesten legges ned eller produktet forlates, står eieren igjen med et panel som fortsatt fungerer. Uten en måte å bruke det til noe annet på ender det som avfall. Med Panel Assistant kan eieren i stedet vise sitt eget Home Assistant-dashbord på panelet.

På lengre sikt er målet en felles løsning: én åpen integrasjon som enhver produsent kan ta i bruk, slik at produsentens panel fungerer med Home Assistant uten at produsenten selv må skrive eller vedlikeholde kode. Prosjektet bruker enkle tekstbaserte profiler til å beskrive enheten og gi eieren rimelig tilgang til maskinvaren de har betalt for. Koden er åpen, profilene kan leses, og eieren kan se hva panelet kan gjøre.

**Prinsippene vi arbeider etter:**

- **Eierens egen maskinvare.** Arbeidet gjelder enheter som den som utfører arbeidet eier eller uttrykkelig har fått tillatelse til å endre. Formålet er aldri å få tilgang til andres enheter eller kontoer.
- **Respekter produsentens valg innenfor det kjøperen med rimelighet kan forvente.** Vi følger produsentens sikkerhetsvalg, med én grense: Hvis en regel fjerner en funksjon som sluttbrukeren i god tro har betalt for og med rimelighet kunne forvente å bruke, bør eieren kunne få tilbake den funksjonen på sin egen maskinvare. Det tydeligste eksemplet er et produkt produsenten har forlatt.
- **Sikkerhet først.** Prosjektet lar sikkerheten styre hvilke funksjoner vi tilbyr. En enhet som får et nytt bruksområde, bør bli sikrere enn før. Målet vårt er å gi bedre beskyttelse enn eldre fastvare ved å holde løsningen oppdatert og åpen der fastvaren ikke lenger oppdateres. Vi vedlikeholder appen og integrasjonen og retter sikkerhetsfeil. Vi begrenser tilgangen til alle sensorer som kan sende personopplysninger eller sensitiv informasjon ut av enheten, slik at en profil bare gir den tilgangen dashbordet trenger. Vi prioriterer mikrofoner, siden de utgjør den mest umiddelbare risikoen på et veggmontert panel, og deretter kameraer. Vi begrenser på samme måte alle sensorer som kan lekke private data eller data som kan identifisere noen. For hver utgivelse er målet å gi bedre beskyttelse enn utgangspunktet.
- **Åpen dokumentasjon.** Vi publiserer metoder, profiler, funn og begrensninger. Vi holder ingen metoder tilbake. Åpenheten lar eiere ta et informert valg og lar produsenter og fellesskapet ettergå arbeidet.
- **Bare konstruktiv bruk.** Prosjektet gjelder lovlig interoperabilitet, reparasjon, bevaring og opplæring. Det skal ikke brukes til å få uautorisert tilgang, omgå beskyttelsen på maskinvare du ikke eier eller distribuere produsentens nøkler eller tilgangsopplysninger.

Panel Assistant har åpen kildekode under Apache 2.0-lisensen. Bidrag er velkomne.
