---
title: Anslut en panel
description: Visa din kontrollpanel på skärmen och se hur panelens egen hårdvara visas i Home Assistant.
---

En panel som har lagts till i Home Assistant ansluter dit på två sätt. Den ena anslutningen visar en kontrollpanel på skärmen. Den andra gör panelens egen hårdvara tillgänglig som entiteter.

## Kontrollpanelen på skärmen

Du väljer kontrollpanel i panelens konfigurationsguide när du lägger till panelen. Om du vill byta senare väljer du **Besök** på panelens enhetssida i Home Assistant för att öppna dess statussida och välja en annan kontrollpanel. Panelen laddar själv kontrollpanelen. När [entitetsfiltrering är aktiverad](/sv/manage/performance/) lär sig panelen vilka entiteter kontrollpanelen använder och begär bara dem från Home Assistant. Läs om hur kontrollpanelen laddas och vad panelen gör om laddningen misslyckas på sidan om den [inbyggda renderaren](/sv/manage/built-in-renderer/).

## Panelens hårdvara i Home Assistant

De delar som finns på din modell, som skärm, lysdioder, knappar, sensorer och reläer, visas som entiteter på panelens enhet i Home Assistant. En fysisk knapp kan då utlösa en automation och en lysdiod kan visa ett valfritt tillstånd. Vilka entiteter du får beror på modellens hårdvaruprofil. [Hårdvarusidorna](/sv/hardware/) visar vad varje panel gör tillgängligt.

## Panelens statussida

Välj **Besök** på panelens enhetssida i Home Assistant för att öppna statussidan. Varje panel tillhandahåller sidan på ditt lokala nätverk och använder port **8888** som standard, till exempel `http://<panel>:8888/`. Där väljer du kontrollpanel, ser vad panelen gör och läser diagnostikrapporten. Sidan är avsedd för ett betrott hemnätverk. Hantera därför åtkomst till sidan på samma sätt som åtkomst till själva panelen. Se [API-referensen](/sv/reference/api/) och [säkerhetsreferensen](/sv/reference/security/) för funktioner och tillitsmodell.
