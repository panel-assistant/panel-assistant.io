---
title: Slik fungerer det
description: Hva Panel Assistant legger på panelet, og hva som blir værende i Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Panel Assistant består av to deler: en integrasjon i Home Assistant og en app på hvert panel. Integrasjonen installerer appen for deg. Følg veiledningen [Kom i gang](/nb/start/getting-started/) for å begynne.

<a id="in-home-assistant-the-integration"></a>

## Integrasjonen i Home Assistant

I Home Assistant 2026.11 eller nyere installerer du integrasjonen fra Marketplace. Fra og med 2026.8.3 til og med 2026.10 [bruker du HACS](/nb/home-assistant/custom-integration/).

Oppgi nettverksadressen til et nytt panel i integrasjonen, eller koble panelet til den bærbare datamaskinen din. Integrasjonen sjekker panelet, installerer og starter appen og oppretter deretter enheten.

Hvis appen allerede kjører på panelet, legger integrasjonen til panelet uten å installere appen på nytt.

Hvert panel vises som en egen enhet med status og diagnostikk. Administratorer kan også åpne panelets eget nettgrensesnitt fra sidepanelet til Panel Assistant.

<a id="on-the-panel-the-app"></a>

## Appen på panelet

- **Viser Home Assistant-dashbordet du allerede har.** Under oppsettet kan du få tilbud om å aktivere entitetsfiltrering. Da ber appen bare om entitetene dashbordet bruker. På et rimelig panel er dette ofte avgjørende for om dashbordet hakker eller går jevnt.
- **Styrer maskinvaren på panelet.** Skjermen, LED-lysene, knappene, releene og sensorene modellen din har, vises som entiteter i Home Assistant. Hvis en funksjon mangler, utelates den eller vises som utilgjengelig med en forklaring.
- **Styrer startskjermen.** Appen erstatter produsentens startskjerm. Ved [avinstallering](/nb/manage/removal-risks/#what-removal-does) forsøkes den gjenopprettet. Appen gir paneler uten knapper navigasjon på skjermen og gjør en statusside tilgjengelig på nettverket ditt.
- **Kommer i gang igjen av seg selv** når noe går galt.

Noen modeller har en egen [maskinvareprofil](/nb/reference/profiles/), en fil i ren tekst som du kan redigere i nettleseren.

Et [kompatibelt panel](/nb/install/supported-panels/#what-a-panel-needs) uten egen profil starter med Generic-profilen. Den dekker dashbordet, lysstyrke, lyd, navigasjon og standard Android-sensorer som lys- og nærhetssensorer. LED-lys, knapper og releer krever en profil for modellen din. Du kan [be om en profil eller skrive en selv](/nb/install/supported-panels/#every-other-android-panel).

På noen sider på dette nettstedet kalles appen ha-paneld. Det er samme app, så du trenger ikke å installere noe ekstra.

<a id="where-the-pieces-live"></a>

## Hvor du finner hver del

Både [integrasjonen](https://github.com/panel-assistant/ha-integration) og [appen](https://github.com/panel-assistant/android) er gratis og har åpen kildekode. Ingen av dem inneholder kode fra produsentene.

<a id="what-it-is-not"></a>

## Hva løsningen ikke er

Panel Assistant er laget for dedikerte veggpaneler som er koblet til strømnettet. Det kan kjøre på nettbrett og telefoner, men er ikke laget for dem. Det viser dashbordene du allerede har, og lager ikke nye.

Panel Assistant er ikke ferdig, og maskinvarestøtten varierer fra modell til modell. Sjekk modellen din under [Støttes panelet mitt?](/nb/install/supported-panels/)
