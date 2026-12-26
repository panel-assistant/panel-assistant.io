---
title: Adaptiv ljusstyrka
description: Låt panelen lära sig hur ljust det brukar vara i rummet och själv ställa in skärmens ljusstyrka, utan en automation i Home Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Med adaptiv ljusstyrka lär sig panelen hur omgivningsljuset normalt varierar och anpassar skärmens ljusstyrka efter det. Funktionen är avstängd som standard.

<a id="turn-it-on"></a>

## Aktivera funktionen

1. Välj **Besök** på panelens enhetssida i Home Assistant och öppna sedan **Konfigurera**.
2. Leta upp kortet **Skärm**. Om **Källa för omgivningsljus** saknas väljer du **Avancerat** högst upp på sidan.
3. Lämna fältet **Källa för omgivningsljus** tomt för att använda panelens egen ljussensor. Om den saknas eller är olämplig, eller om en annan sensor är bättre placerad, väljer du en annan sensors entitet för belysningsstyrka i Home Assistant.
4. Slå på **Automatisk ljusstyrka**.

Utan en fungerande källa för omgivningsljus är adaptiv ljusstyrka inte tillgänglig. Det krävs ingen rootåtkomst för att ändra skärmens ljusstyrka, men möjligheten att läsa av panelens egen ljussensor kan bero på modellen.

![Fliken Konfigurera i panelens webbgränssnitt. Kortet Skärm visar källa för omgivningsljus, automatisk ljusstyrka, lägsta nivå, högsta nivå, känslighet och diagrammet över inlärt omgivningsljus under dygnet.](/screenshots/ui-configure-dark.png)

Panelen använder upp till sju dagars mätvärden för att lära sig hur ljust det brukar vara vid olika tider på dygnet. Med en entitet i Home Assistant kan panelen börja med upp till sju dagars registrerad historik för entiteten.

<a id="tune-it"></a>

## Finjustera funktionen

De här avancerade inställningarna visas när **Automatisk ljusstyrka** är på. Om de saknas väljer du **Avancerat** högst upp på sidan.

- **Lägsta nivå** är den lägsta nivå som den automatiska styrningen väljer. Du kan ställa in den från 4 till 99 %. Höj den om skärmen blir för mörk.
- **Högsta nivå** sätter taket för automatisk ljusstyrka. Den kan ställas in från 5 till 100 % och måste ligga över den valda lägsta nivån. Sänk den om skärmen blir för ljus.
- **Känslighet** avgör hur mycket skärmens ljusstyrka ändras när omgivningsljuset avviker från det normala under en längre tid eller förändras kraftigt. Standardvärdet är 50 %. Sänk känsligheten om skärmens ljusstyrka ändras tvärt när en lampa tänds. Vid 0 % följer skärmen enbart det inlärda mönstret.

Ingen av nivåerna begränsar den manuella ljusstyrkan. Under den första inlärningsfasen följer skärmen det uppmätta ljuset oavsett inställningen för **Känslighet**.

Sjudagarsdiagrammet visar det uppmätta intervallet, den inlärda basnivån och den föreslagna nivån.

<a id="change-brightness-by-hand"></a>

## Ändra ljusstyrkan manuellt

Efter en manuell ändring har den automatiska styrningen först liten effekt och återtar gradvis full kontroll under fyra timmar. Välj **Återgå till helautomatik** under **Konfigurera** för att återgå direkt.

<a id="start-learning-again"></a>

## Börja om med inlärningen

Välj **Nollställ inlärd historik** bredvid **Återgå till helautomatik** när du har flyttat panelen. Gör samma sak om den senaste veckan inte längre är representativ för ljuset i rummet.

När du bekräftar raderas sju dagars ljushistorik för den aktuella ljuskällan, platsen och tidszonen. Valet av ljuskälla och inställningen för **Automatisk ljusstyrka** påverkas inte.

Om du byter ljuskälla börjar panelen samla en separat historik. Detsamma gäller om platsen eller tidszonen i Home Assistant ändras väsentligt.

<a id="use-it-from-home-assistant"></a>

## Styr funktionen från Home Assistant

Om panelen har `switch.<panel>_auto_brightness` kan du använda den för att slå på och av adaptiv ljusstyrka. En ändring av `light.<panel>_screen` räknas som en manuell ändring.
