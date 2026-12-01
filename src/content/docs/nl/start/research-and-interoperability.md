---
title: 'Onderzoek en interoperabiliteit'
description: 'Panel Assistant is bedoeld om bruikbare hardware veilig in gebruik te houden. Tegelijk biedt het project fabrikanten een manier om Home Assistant te ondersteunen zonder daar zelf een oplossing voor te hoeven ontwikkelen.'
sourceCommit: cc85f9d0a3bdc5a3eda1ab6e10a6fd72766afdb6
---

Panel Assistant is bedoeld om bruikbare hardware veilig in gebruik te houden. Tegelijk biedt het project fabrikanten een manier om Home Assistant te ondersteunen zonder daar zelf een oplossing voor te hoeven ontwikkelen.

Veel wandpanelen worden verkocht voor gebruik met de dienst van één fabrikant. Als die fabrikant de dienst stopzet of het product opgeeft, blijven eigenaren met een paneel zitten waar ze weinig aan hebben. De hardware werkt nog. Zonder een andere bestemming belandt die op de vuilnisbelt. Met Panel Assistant kunnen eigenaren er in plaats daarvan hun eigen Home Assistant-dashboard op draaien.

Op langere termijn willen we een oplossing voor alle fabrikanten. Elke fabrikant moet dezelfde open integratie kunnen gebruiken, zodat zijn panelen met Home Assistant werken zonder dat hij zelf code hoeft te schrijven of te onderhouden. Het project gebruikt eenvoudige tekstprofielen om apparaten te beschrijven en eigenaren redelijke toegang te geven tot de hardware waarvoor ze hebben betaald. De code is open, de profielen zijn leesbaar en eigenaren kunnen zien wat hun paneel kan.

**Onze uitgangspunten**

- **Eigen hardware.** Het project richt zich op apparaten waarvan de gebruiker eigenaar is of waarvoor die uitdrukkelijk toestemming heeft om ze aan te passen. Het project dient er niet toe toegang te krijgen tot apparaten of accounts van anderen.
- **Keuzes van fabrikanten respecteren binnen de grenzen van wat kopers redelijkerwijs mogen verwachten.** We respecteren de beveiligingskeuzes van fabrikanten. Als een regel echter een functie wegneemt waarvoor een eindgebruiker te goeder trouw heeft betaald en die deze redelijkerwijs mocht verwachten te kunnen gebruiken, zou de eigenaar die functie op de eigen hardware moeten kunnen herstellen. Het duidelijkste voorbeeld is een product dat de fabrikant heeft opgegeven.
- **Beveiliging voorop.** Beveiliging krijgt voorrang op extra functies. Een apparaat zou na hergebruik beter beveiligd moeten zijn dan daarvoor. We willen meer bescherming bieden dan oude firmware die geen updates meer krijgt. Daarom houden we het project actueel en open. We onderhouden de app en de integratie en verhelpen beveiligingslekken. Voor elke sensor waarlangs persoonlijke of gevoelige informatie het apparaat kan verlaten, beperken we de toegang. Een profiel geeft alleen toegang tot wat een dashboard nodig heeft. Bij wandpanelen vormen microfoons het meest directe risico. Daarom krijgen ze als eerste die aandacht, gevolgd door camera’s. Dezelfde terughoudendheid geldt voor elke sensor waarmee herleidbare of privégegevens ongeoorloofd van het apparaat kunnen worden gehaald. Bij elke release is onze maatstaf dat we betere bescherming bieden dan in de huidige situatie.
- **Openbaar gedocumenteerd.** We publiceren onze methoden, profielen, bevindingen en beperkingen. We houden geen technieken achter. Dankzij die openheid kunnen eigenaren een weloverwogen keuze maken en kunnen fabrikanten en de community ons werk beoordelen.
- **Alleen voor constructief gebruik.** Het project dient voor rechtmatige interoperabiliteit, reparatie, behoud en educatie. Het dient er niet toe ongeoorloofd toegang te verkrijgen, beveiliging op hardware van anderen te omzeilen of sleutels of toegangsgegevens van fabrikanten te verspreiden.

Panel Assistant is opensource en valt onder de Apache 2.0-licentie. Bijdragen zijn welkom.
