---
title: Portworld YC-SM10P
description: Compatibilité avec le tableau de bord signalée par un propriétaire et résultats de tests limités pour le Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 on the 2026 Android 14 version
android: '11'
screen: 10.1 in, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Certains vendeurs le proposent sous le nom Sunworld'
support: Community-tested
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
      - Le témoignage sur le tableau de bord est antérieur aux tests ultérieurs du profil communautaire. Le rapport suivant corrige les informations sur les capteurs.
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
        notes: 'Correction. Le capteur signalé à l’origine n’a pas réagi. Un message du journal indiquant le démarrage des capteurs n’a établi aucune mesure.'
      - behavior: proximity
        outcome: fails
        notes: 'Correction. Le capteur déclaré n’a pas réagi. Le signalement de fonctionnement initial a été retiré.'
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
      - L’accès direct par su a fonctionné. La persistance de l’utilitaire auxiliaire restait à vérifier.
      - La compatibilité avec le tableau de bord avait été signalée avec Generic. Elle n’a pas été établie à nouveau séparément avec le profil communautaire dans ce rapport.
sourceCommit: 4818f3643b069620cac3e87e1d37a390a0e87b25
---

Un propriétaire a signalé que les fonctions de base du tableau de bord étaient compatibles avec Generic. Les résultats concernant les différentes commandes et les capteurs sont indiqués séparément ci-dessous. Ces données ne proviennent pas d’un examen sur banc d’essai et ne permettent pas de conclure pour toutes les versions du micrologiciel.

## Caractéristiques publiées

Des annonces sur AliExpress indiquent un écran de 10.1 pouces en 1280 × 800. Deux versions sont en vente sous le même nom de modèle. Une annonce décrit une version avec un Rockchip RK3566 et Android 11, à laquelle se rapportent les signalements ci-dessus. Une autre décrit une version de 2026 avec un RK3576, Android 14, 4 GB de RAM, un écran IPS ainsi que RJ45, RS485 et USB Type-C. Une troisième propose le panneau sous le nom Sunworld YC-SM10P.

Ces informations proviennent des vendeurs et ont été consultées en novembre 2026. Aucune mesure n’est fournie ici pour ces caractéristiques. Le champ de marque d’une annonce n’indique pas l’identité du vendeur. [Annonce du RK3566](https://www.aliexpress.com/item/1005011952795896.html), [annonce du RK3576](https://www.aliexpress.com/item/1005012371267912.html), [annonce sous le nom Sunworld](https://www.aliexpress.com/item/1005012467458518.html).
