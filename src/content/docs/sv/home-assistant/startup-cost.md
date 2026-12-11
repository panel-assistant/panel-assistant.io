---
title: Tidsåtgång vid start
description: Hur mycket Panel Assistant förlänger starten av Home Assistant, hur tiden hålls nere och hur den mättes.
---

Home Assistant väntar tills alla integrationer har slutfört sin konfiguration innan det rapporterar att det har startat. Här beskrivs hur mycket av väntetiden som beror på Panel Assistant, enligt mätningar för Panel Assistant 1.1, och hur den tiden hålls nere.

<a id="what-it-costs"></a>

## Så lång tid tar det

| Paneler | Alla paneler svarar | Panelerna är avstängda | Panelerna tar emot anslutningen men svarar aldrig |
| ------- | ------------------- | ---------------------- | ------------------------------------------------- |
| 1       | 0,3 s               | 0,1 s                  | 2,6 s (11,7 s i 1.0)                              |
| 10      | 0,3 s               | 0,1 s                  | 2,6 s (11,7 s i 1.0)                              |
| 30      | 0,4 s               | 0,2 s                  | 2,6 s (11,7 s i 1.0)                              |

Varje värde visar den totala konfigurationstid för Panel Assistant som Home Assistant rapporterade, angiven som medianen av tre starter av en ny installation. Det gemensamma arbetet tar cirka 0,14 s och görs en gång oavsett antalet paneler. Resten av tiden avgörs av den långsammaste panelen, eftersom panelerna konfigureras parallellt. För paneler som svarar går nästan hela den återstående tiden åt till att invänta panelens eget svar. Fler paneler gör därför nästan ingen skillnad. Med 30 paneler tog det 0,06 s längre än med en.

I samma mätningar blockerade Panel Assistants eget arbete aldrig Home Assistants händelseloop längre än 0,03 s åt gången under konfigurationen. Andra integrationer som startar samtidigt behöver därför inte vänta.

I en stor Home Assistant-installation i drift, med cirka 200 integrationer och tio paneler, rapporterade Home Assistant 8,3 s för ett utvecklingsbygge av Panel Assistant 1.1 från före det här arbetet. Vid den starten höll en av panelerna själv på att starta om. Vid 29 omstarter under en vecka passerade Panel Assistant Home Assistants varningsgräns på 10 sekunder en gång.

<a id="how-it-is-kept-down"></a>

## Så hålls tiden nere

- **Avläsningarna från panelerna sker parallellt.** Den första avläsningen av varje panels driftstatus och uppdateringsstatus sker samtidigt för alla paneler. De två avläsningarna för en och samma panel körs också parallellt.
- **En panel som inte svarar kan inte stoppa starten.** Konfigurationen väntar högst 2,5 s på panelens första svar. Det är ungefär dubbelt så lång tid som den längsta uppmätta svarstiden vid en första avläsning från en Home Assistant-värd till en fysisk panel. I 1.0 fördröjde en panel som tog emot anslutningen men aldrig svarade Home Assistants start med 11,7 s. Avläsningen fortsätter i bakgrunden och panelens entiteter uppdateras så snart den svarar.
- **En ansluten panel visas aldrig som otillgänglig.** En panel som ansluter till Home Assistant medan den första avläsningen fortfarande väntar visas genast som ansluten.
- **Kontrollen av nya versioner blockerar inte starten.** Panel Assistant söker efter nya versioner i bakgrunden utanför konfigurationsfasen.
- **Ett test skyddar beteendet.** Panel Assistants testsvit konfigurerar 30 paneler. Testet misslyckas om en panel som aldrig svarar håller kvar konfigurationen eller om konfigurationstiden når Home Assistants egen varningsgräns på 10 sekunder, både med paneler som svarar och med paneler som aldrig svarar.

Varje gång Home Assistant startar skriver Panel Assistant en rad på loggnivån info med sin egen konfigurationstid, antalet paneler, den långsammaste panelen och hur många som inte hann svara inom väntetiden. Home Assistant döljer rader på nivån info som standard. Lägg till följande i `configuration.yaml` för att visa raden.

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

<a id="how-it-was-measured"></a>

## Så gjordes mätningarna

- **Produktionsmiljö, enbart avläsning.** Underlaget var Home Assistants egna konfigurationstider, avlästa via dess WebSocket-API (`integration/setup_info`), kärnloggen från 29 omstarter under en vecka och svarstiden för varje panels lokala API, uppmätt tre gånger från Home Assistant-värden.
- **I utvecklingsmiljön.** En ny Home Assistant-installation, med samma Home Assistant-version som testsviten använder, startades med 1, 10 respektive 30 konfigurationsposter för Panel Assistant, tre gånger för varje antal. Simulerade paneler på samma dator svarade efter den svarstid som uppmätts från värden i drift, avvisade anslutningen (avstängd panel) eller tog emot den utan att någonsin svara (panel som hängt sig). En liten hjälpintegration registrerade Panel Assistants olika konfigurationsfaser, fördröjningarna i händelseloopen och varje begäran som de simulerade panelerna tog emot. En felsökningskörning rapporterade varje återanrop i händelseloopen som tog längre än 0,02 s.
- **Import av kod.** Det tar cirka 0,45 s att läsa in Panel Assistants kod. Merparten av tiden går åt till biblioteket för ljudströmning som röstfunktionerna använder. Home Assistant läser in biblioteket i en arbetstråd utanför händelseloopen. Inläsningen sker fortfarande under konfigurationen. Home Assistant tar emot anslutningar från paneler redan innan starten är klar. Om en panel ansluter innan röstservern finns på plats får den ingen röstströmning för den anslutningen.
