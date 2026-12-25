---
title: Problèmes connus
description: Limites connues de Panel Assistant et de l’application du panneau, et mesures à prendre pour chacune.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Signalez tout autre problème dans le [suivi des tickets](https://github.com/panel-assistant/ha-integration/issues), avec le modèle du panneau et ce que vous avez observé.

<a id="voice-can-start-switched-on"></a>

## La voix peut être activée au démarrage

Pour que le panneau cesse d’écouter un mot de réveil, ouvrez sa [page **Configurer**](/fr/manage/voice-assistant/#turn-it-on) et désactivez **Assistant vocal** sous **Voix**. La voix est activée au démarrage si Panel Assistant sait déjà que le panneau dispose d’un microphone, sauf si vous l’aviez déjà désactivée.

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## Le panneau peut demander son code PIN au réveil

Supprimez le code PIN de verrouillage de l’écran si le panneau doit afficher directement son tableau de bord au réveil. Certains panneaux peuvent se verrouiller lorsque leur écran s’éteint.

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## Un panneau sans root peut ignorer certains réglages lors de la restauration

Vérifiez le résultat de la restauration pour repérer les réglages ignorés ou les échecs. La sauvegarde d’un panneau rooté peut contenir des réglages qu’un [panneau sans root](/fr/hardware/guides/root-access/#routes-by-panel) ne peut pas appliquer. La restauration répertorie les réglages qu’elle ignore et applique ceux qui sont pris en charge.
