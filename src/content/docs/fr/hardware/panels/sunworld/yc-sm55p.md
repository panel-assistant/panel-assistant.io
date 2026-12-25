---
title: Sunworld YC-SM55P
description: Connectez un Sunworld YC-SM55P à Panel Assistant et découvrez ce qui fonctionne d’après un propriétaire.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 pouces, 1280 × 720
support: Testé par la communauté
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
        notes: Le propriétaire a signalé que le tableau de bord fonctionnait sur cet appareil avec le profil Generic. Le moteur de rendu intégré a indiqué que le rendu avait abouti. Les interactions tactiles n’ont pas été confirmées séparément.
      - behavior: proximity
        outcome: not-fitted
        notes: Le propriétaire a confirmé l’absence de matériel de détection de proximité.
      - behavior: leds
        outcome: not-fitted
        notes: Le propriétaire a signalé qu’il n’y avait aucune LED de couleur.
    limitations:
      - Le rapport concerne le profil Generic. La publication ultérieure d’un profil communautaire n’établit ni son activation ni la prise en charge du matériel.
      - Vendu sous le nom Sunworld YC-SM55P et doté d’une carte Portworld P76S01. La valeur brute du modèle Android est rk3576s_u.
      - Le propriétaire a confirmé qu’aucune caméra n’était installée. Les seules déclarations du micrologiciel ne suffisent pas à confirmer la présence physique du matériel.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Accès initial au débogage

1. Connectez le panneau au Wi-Fi ou à Ethernet et relevez son adresse IP dans les paramètres.
2. Dans Panel Assistant, choisissez **Ajouter un panneau sur votre réseau** et saisissez cette adresse sans préciser de port. Panel Assistant essaie automatiquement le port 5555.

Vous pouvez aussi utiliser un câble USB permettant le transfert de données et l’[installateur USB](/fr/install/install-over-usb/). L’emplacement du port USB sur le boîtier n’est pas indiqué ici.

La version examinée fonctionne sous Android 14 : `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`. Le débogage USB et ADB en réseau sur le port TCP 5555 sont activés dès la sortie d’usine.

Si le débogage est désactivé sur votre panneau, appuyez sept fois sur **Paramètres → À propos de la tablette → Numéro de build**. Ouvrez ensuite **Système → Options pour les développeurs** et [activez le débogage](/fr/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Si le panneau se bloque, consultez [Récupérer un panneau bloqué](/fr/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Ce qui fonctionne

Un propriétaire a signalé que le tableau de bord fonctionnait sous Android 14 avec le profil Generic. Les commandes et les capteurs sont répertoriés dans le rapport du propriétaire ci-dessus. Les résultats peuvent varier selon la version du micrologiciel.

<a id="before-you-buy"></a>

## Avant d’acheter

Demandez au vendeur quelle version d’Android vous recevrez. Certaines annonces proposent Android 11 ou 13, deux versions qui n’ont pas été vérifiées.

[Une annonce sur AliExpress](https://www.aliexpress.com/item/1005012430488902.html), consultée en novembre 2026, indique les caractéristiques suivantes :

- écran IPS, sans caméra
- deux microphones, haut-parleur de 1 W
- prise réseau RJ45 ; seul le titre mentionne RS485
- alimentation en 12 V CC ou par Ethernet
