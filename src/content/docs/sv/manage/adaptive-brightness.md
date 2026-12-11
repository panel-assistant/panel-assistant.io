---
title: Adaptiv ljusstyrka
description: Låt panelen lära sig hur ljust det brukar vara i rummet och själv ställa in skärmens ljusstyrka, utan en automation i Home Assistant.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Med adaptiv ljusstyrka lär sig panelen hur omgivningsljuset normalt varierar och justerar skärmen utan en automation i Home Assistant. Funktionen är avstängd som standard. Du kan styra ljusstyrkan manuellt eller från Home Assistant oavsett om funktionen är på eller av.

![Fliken Konfigurera i panelens webbgränssnitt. Kortet Skärm visar källa för omgivningsljus, automatisk ljusstyrka, miniminivå, känslighet och diagrammet över inlärt omgivningsljus under dygnet.](/screenshots/ui-configure-dark.png)

<a id="choose-the-light-source"></a>

## Välj ljuskälla

Öppna **Konfigurera**, gå till **Skärm** och välj **Källa för omgivningsljus**.

- Lämna fältet tomt för att använda panelens egen ljussensor, om både den aktiva hårdvaruprofilen och kontrollen på panelen visar att sensorn är tillgänglig.
- Välj en entitet för belysningsstyrka i Home Assistant om panelen saknar en lämplig sensor eller om en sensor någon annanstans i rummet bättre återger ljuset som människor faktiskt upplever.

För en källa i Home Assistant prenumererar panelen bara på den valda entiteten. Om ingen av källorna är tillgänglig kan panelappen inte erbjuda adaptiv styrning. Den uppskattar inte ljuset utifrån klockslaget.

Om du väljer en entitet för belysningsstyrka i Home Assistant kan panelen använda upp till sju dagar av entitetens befintliga historik som underlag för inlärningen. Det ger den automatiska ljusstyrkan ett startvärde direkt. Entitetens tillstånd måste registreras och Home Assistants historiktjänst måste vara tillgänglig. Om tjänsten inte ger någon användbar historik börjar inlärningen med nya mätvärden.

<a id="turn-it-on-and-tune-it"></a>

## Aktivera och justera funktionen

Slå på **Automatisk ljusstyrka** på samma kort. Panelen sparar upp till sju dagar av historiken för omgivningsljus och lär sig det normala mönstret för olika tider på dygnet. Om det blir ljusare än normalt en kort stund, till exempel när någon tänder en lampa, kan det föreslagna värdet höjas över basnivån.

**Lägsta nivå** är det lägsta värde som den automatiska styrningen föreslår. Det inlärda intervallet skalas om mellan **Lägsta nivå** och **Högsta nivå**. Den lägsta nivån kan ställas in från 4 till 99 %. Vid 4 % är bakgrundsbelysningen redan på sin lägsta nivå utan att släckas, så ett lägre värde skulle bara ändra inställningen. Du kan fortfarande ställa in ett lägre värde manuellt.

**Högsta nivå** sätter taket för automatisk ljusstyrka. Den kan ställas in från 5 till 100 % och måste ligga över den valda lägsta nivån. Den begränsar inte manuell ljusstyrka.

**Känslighet** avgör hur stor del av avvikelsen från det inlärda mönstret som påverkar skärmen när styrningen har bedömt att avvikelsen är verklig. Vid 0 % följer den enbart det inlärda mönstret. Lägre värden ger en jämnare respons. Standardvärdet 50 % ger lika stort utrymme att justera åt båda hållen. En kort ljusökning påverkar skärmen först när den har varat en stund eller varit tillräckligt kraftig. Under den första inlärningsfasen följer skärmen utjämnade ljusmätningar oavsett känslighet. Inställningen börjar sedan gälla medan modellen fortsätter att lära sig.

Sjudagarsdiagrammet visar det uppmätta intervallet, den inlärda basnivån och det föreslagna värdet, både innan styrningen aktiveras och medan den används. Osparade ändringar av lägsta nivå, högsta nivå och känslighet syns i förhandsvisningen utan att den sparade historiken skrivs om.

Historiken är knuten till den valda källan och till ungefärliga uppgifter om plats och tid som bygger på Home Assistants plats och tidszon. Om platsen, tidszonen eller källan ändras väsentligt börjar panelen samla en separat historik för de nya förhållandena.

<a id="manual-changes-and-recovery"></a>

## Manuella ändringar och återställning

En manuell ändring av ljusstyrkan sparas som ett tillfälligt önskemål i fyra timmar, så att den automatiska styrningen inte ändrar tillbaka direkt. De automatiska justeringarna börjar med 20 % påverkan och återtar gradvis full kontroll under fyra timmar. Välj **Återgå till helautomatik** om du vill avsluta det tillfälliga önskemålet direkt.

Välj **Nollställ inlärd historik** om du har flyttat panelen, bytt ljuskälla eller om den senaste veckan inte längre är representativ för rummet. När du bekräftar raderas de sju dagarnas historik för den aktuella källan och de aktuella förhållandena, och inlärningen börjar om. Valet av källa och inställningen för automatisk ljusstyrka påverkas inte.

Adaptiv ljusstyrka använder Androids vanliga inställning för skärmens ljusstyrka och kräver ingen rootåtkomst. Möjligheten att läsa av en viss panels ljussensor beror på hur sensorn nås på den hårdvaran. Den aktiva profilen och kontrollen på panelen avgör om sensorn kan användas.

<a id="home-assistant-control"></a>

## Styrning från Home Assistant

När panelen erbjuder `switch.<panel>_auto_brightness` kan du använda den för att slå på och av samma styrning. Skärmens ljusstyrka styrs fortfarande med `light.<panel>_screen`. En ändring från Home Assistant ger därför samma tillfälliga önskemål som en ändring på panelen. Välj **Återgå till helautomatik** på sidan Konfigurera för att återgå direkt till den inlärda nivån.
