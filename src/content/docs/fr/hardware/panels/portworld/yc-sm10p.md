---
title: Portworld YC-SM10P
description: Compatibilité signalée par un propriétaire et caractéristiques du Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566, RK3576 sur la version de 2026 sous Android 14
android: '11'
screen: 10,1 pouces, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Certains vendeurs le proposent sous le nom Sunworld'
support: Testé par la communauté
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-138-generic
    source: https://github.com/panel-assistant/android/issues/138
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.6
      appBuild: '527'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Le propriétaire a signalé que le tableau de bord fonctionnait bien avec le moteur de rendu intégré et le profil Generic. Les interactions tactiles n’ont pas été confirmées séparément.
    limitations:
      - Le témoignage sur le tableau de bord est antérieur aux tests du profil communautaire. Le rapport suivant corrige les informations sur les capteurs.
  - schemaVersion: 1
    id: android-138-corrected-hardware
    source: https://github.com/panel-assistant/android/issues/138#issuecomment-5570358840
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.7-rc3
      appBuild: '707'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.yc-sm10p
      revision: unknown
    results:
      - behavior: brightness
        outcome: works
        notes: Le réglage de la luminosité a fonctionné après l’octroi de l’autorisation WRITE_SETTINGS.
      - behavior: sleep-wake
        outcome: works
        notes: Lors de la mise en veille et du réveil, le propriétaire a observé les valeurs 4 / 0 pour l’état de l’alimentation du rétroéclairage et 0 / 120 pour la luminosité.
      - behavior: light
        outcome: fails
        notes: 'Correction. Le capteur signalé à l’origine n’a pas réagi. Un message du journal indiquant le démarrage des capteurs n’a confirmé aucune mesure.'
      - behavior: proximity
        outcome: fails
        notes: 'Correction. Le capteur déclaré n’a pas réagi. Le propriétaire est revenu sur son affirmation initiale selon laquelle il fonctionnait.'
      - behavior: buttons
        outcome: not-fitted
        notes: Aucun bouton physique n’a été signalé.
      - behavior: leds
        outcome: not-fitted
        notes: Aucune LED n’a été signalée.
      - behavior: relays
        outcome: not-fitted
        notes: Aucun relais n’a été signalé.
    limitations:
      - Le profil communautaire actif était en version 0.1.1. Le hash exact de sa révision est inconnu.
      - L’accès direct par su a fonctionné. La question de la persistance de l’utilitaire auxiliaire restait en suspens.
      - La compatibilité avec le tableau de bord avait été signalée avec Generic. Elle n’a pas été établie à nouveau séparément avec le profil communautaire dans ce rapport.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Un propriétaire signale une compatibilité de base du tableau de bord avec le profil Generic sur la version équipée du RK3566 sous Android 11. Les rapports ci-dessus présentent séparément les résultats pour chaque commande et capteur. Nous n’avons pas effectué ces tests nous-mêmes et ils ne couvrent pas toutes les versions du micrologiciel.

<a id="published-specifications"></a>

## Caractéristiques publiées

Deux versions portent ce nom de modèle. Vérifiez donc la puce (RK3566 ou RK3576) et la version d’Android avant l’achat. Les vendeurs indiquent un écran de 10,1 pouces en 1280 × 800.

- **[Annonce de la version RK3566](https://www.aliexpress.com/item/1005011952795896.html) :** Android 11, la version concernée par les rapports du propriétaire.
- **[Annonce de la version RK3576](https://www.aliexpress.com/item/1005012371267912.html) :** une version de 2026 avec Android 14, 4 Go de RAM, un écran IPS, RJ45, RS485 et USB Type-C.

Ce panneau est aussi vendu sous le nom [Sunworld YC-SM10P](https://www.aliexpress.com/item/1005012467458518.html). Ces informations proviennent des annonces des vendeurs consultées en novembre 2026. Il ne s’agit pas de mesures.
