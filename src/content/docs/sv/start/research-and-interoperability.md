---
title: Forskning och interoperabilitet
description: Panel Assistant gör det möjligt att fortsätta använda fungerande hårdvara på ett säkert sätt och ger tillverkare ett alternativ till att själva bygga stöd för Home Assistant.
sourceCommit: f48cae37b1569e09b02fb20336a54a662dfcbac6
---

Panel Assistant gör det möjligt att fortsätta använda fungerande hårdvara på ett säkert sätt och ger tillverkare ett alternativ till att själva bygga stöd för Home Assistant.

Många väggpaneler säljs för en enda tillverkares tjänst. När tjänsten läggs ned eller produkten överges blir de stående oanvända. Hårdvaran fungerar fortfarande, men utan ett sätt att använda den till något annat blir den avfall. Med Panel Assistant kan ägaren i stället köra sin egen kontrollpanel för Home Assistant på enheten.

På längre sikt är målet en gemensam lösning: en enda öppen integration som vilken tillverkare som helst kan införa för att få sin panel att fungera med Home Assistant, utan att skriva eller underhålla egen kod. Projektet använder enkla profiler i textformat för att beskriva enheten och ge ägaren rimlig åtkomst till hårdvaran som de har betalat för. Koden är öppen, profilerna går att läsa och ägaren kan se vad panelen kan göra.

**Principer för vårt arbete:**

- **Ägarens egen hårdvara.** Arbetet gäller enheter som användaren äger eller uttryckligen har tillstånd att modifiera. Arbetet är inte ett sätt att komma åt någon annans enhet eller konto.
- **Respekt för tillverkarens val och köparens rimliga förväntningar.** Vi följer tillverkarens säkerhetsbeslut med en gräns: om en policy tar bort en funktion som en slutanvändare har betalat för i god tro och rimligen kunde förvänta sig att använda, bör ägaren kunna återfå funktionen på sin egen hårdvara. Det tydligaste exemplet är när tillverkaren har övergett produkten.
- **Säkerhet först.** Säkerheten styr projektet. En enhet som får ett nytt användningsområde ska bli säkrare än tidigare. Målet är att ge bättre skydd än äldre fast programvara genom att hålla projektet öppet och aktuellt även när den fasta programvaran inte längre uppdateras. Appen och integrationen underhålls och får säkerhetsuppdateringar. Varje sensor som kan föra ut personliga eller känsliga uppgifter från enheten omfattas av kontroller så att en profil bara medger vad en kontrollpanel behöver. Mikrofoner prioriteras, eftersom de innebär den mest omedelbara risken på en väggpanel, följt av kameror. Samma återhållsamhet gäller alla sensorer som kan föra ut identifierbara eller privata uppgifter. Vi ska förbättra säkerheten jämfört med utgångsläget vid varje utgåva.
- **Öppen dokumentation.** Metoder, profiler, resultat och begränsningar publiceras. Projektet undanhåller inga metoder. Öppenheten gör att ägare kan fatta välgrundade beslut och att tillverkare och andra användare kan granska arbetet.
- **Endast konstruktiv användning.** Projektet är till för laglig interoperabilitet, reparation, bevarande och utbildning. Det är inte till för obehörig åtkomst, för att kringgå skydd på hårdvara du inte äger eller för att sprida tillverkares nycklar eller inloggningsuppgifter.

Panel Assistant är öppen källkod under licensen Apache 2.0. Bidrag är välkomna.
