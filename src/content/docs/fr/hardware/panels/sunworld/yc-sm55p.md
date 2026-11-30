---
title: Sunworld YC-SM55P
description: Compatibilité avec le tableau de bord signalée par un propriétaire et résultats de tests limités pour le Sunworld YC-SM55P.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5.5 in, 1280 × 720
support: Community-tested
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Le propriétaire a signalé que le tableau de bord fonctionnait sur cet appareil sous Generic. Le moteur de rendu intégré a indiqué que le rendu avait abouti. Les interactions tactiles n’ont pas été confirmées séparément.
      - behavior: proximity
        outcome: not-fitted
        notes: Le propriétaire a confirmé l’absence de matériel de détection de proximité.
      - behavior: leds
        outcome: not-fitted
        notes: Le propriétaire a signalé qu’il n’y avait aucune LED de couleur.
    limitations:
      - Le rapport a été réalisé sous Generic. La publication ultérieure d’un profil communautaire n’établit ni son activation ni la prise en charge du matériel.
      - Vendu sous le nom Sunworld YC-SM55P et doté d’une carte Portworld P76S01. La valeur brute du modèle Android est rk3576s_u.
      - Le propriétaire a confirmé qu’aucune caméra n’était installée. Les déclarations du micrologiciel seules n’établissent pas la présence physique de matériel.
sourceCommit: d4bc441d28602654b5d4238abf58e5892392d3e6
---

Un propriétaire a signalé que les fonctions de base du tableau de bord étaient compatibles avec Generic. Les résultats concernant les différentes commandes et les capteurs sont indiqués séparément ci-dessous. Ces données ne proviennent pas d’un examen sur banc d’essai et ne permettent pas de conclure pour toutes les versions du micrologiciel.

## Caractéristiques publiées

Une annonce sur AliExpress qui indique Sunworld comme marque décrit un écran IPS de 5.5 pouces en 1280 × 720, deux microphones, un haut-parleur de 1 W et l’absence de caméra. Elle indique une connexion RJ45 et une alimentation en 12 V DC ou par Ethernet. Le titre mentionne aussi RS485. Les vendeurs proposent le panneau sous Android 11 ou 13. Le rapport du propriétaire ci-dessus concerne un appareil sous Android 14. Les informations de cette [annonce](https://www.aliexpress.com/item/1005012430488902.html), consultée en novembre 2026, proviennent du vendeur. Aucune mesure n’est fournie ici pour ces caractéristiques.
