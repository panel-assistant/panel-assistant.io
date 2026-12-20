---
title: Comprendre un rapport d'assistance
description: Comprendre un échec d'installation ou de mise à jour de Panel Assistant et partager le rapport lorsque vous demandez de l'aide.
sourceCommit: 9d098839121f176fd5c9e1c6a182c752fd4cfba5
---

Lorsqu’une installation réseau ou une mise à jour de l’application du panneau échoue, ouvrez l’élément correspondant sous **Paramètres → Système → Corrections** dans Home Assistant et choisissez **Rapport d'assistance**. Le rapport conserve les noms et valeurs exacts des champs dans un bloc de texte que vous pouvez copier. Il commence par `panel_assistant.version` et `panel_assistant.build`, suivis de `home_assistant.version` et de Repair ID dans `repair.issue_id`. Les événements enregistrés apparaissent sous `events[N]`, où `N` commence à 0.

À partir de Panel Assistant 1.0.7, le rapport s’affiche dans une zone de texte. Cliquez dans la zone, choisissez « Tout sélectionner », puis « Copier ». La copie détaille l’événement le plus récent et résume les événements précédents en indiquant leur horodatage, leur type et leur motif lorsque ces informations sont disponibles. Un résumé peut aussi donner la version cible et la dernière ligne de l’exception si celle-ci diffère de celle de l’événement le plus récent. Les valeurs communes peuvent n’apparaître qu’une fois, sous `events[*]`. `events.count` indique le nombre d’événements. Si la copie reste trop longue pour tenir dans un seul ticket GitHub, elle peut omettre les lignes les plus anciennes du journal du panneau pour l’événement le plus récent, puis raccourcir le début de sa trace si nécessaire. Une ligne `note:` indique la quantité de texte ainsi retirée.

## Envoyer le rapport au développeur

La même correction propose aussi l’option **Envoyer au développeur**. Elle envoie le rapport complet, avec tous les événements et chacun de leurs champs, au développeur de Panel Assistant par un canal privé où seul le développeur peut le lire. Elle affiche ensuite une référence comme `PA-482913`. Dans un [nouveau ticket](https://panel-assistant.io/go/report-issue) ou sur Discord, communiquez uniquement cette référence et précisez ce que vous faisiez et ce qui s’est passé sur le panneau. L’envoi est facultatif. La référence est utile une fois que vous l’avez communiquée au développeur.

À partir de Panel Assistant 1.0.7, certaines corrections proposent aussi l’option **Envoyer au développeur** pour des échecs autres que ceux d’installation ou de mise à jour. Si la correction ne propose pas d’envoi ou si aucune correction ne décrit le problème, ouvrez Panel Assistant dans **Paramètres → Appareils et services** dans Home Assistant. Sur l’entrée du panneau, choisissez **Configurer**, puis **Envoyer un rapport concernant ce panneau**. Lorsque vous confirmez l’envoi, Panel Assistant inclut les diagnostics du panneau et les dernières lignes de son journal s’il peut les récupérer.

Avec Panel Assistant 1.0.7, vous pouvez également envoyer un rapport depuis la page d’état du panneau. Choisissez **Visiter** depuis la page de l’appareil correspondant au panneau dans Home Assistant. Sur la carte **Fonctionnalités**, cliquez sur **Envoyer au développeur**, puis sur **Envoyer**. Si le panneau peut transmettre le rapport à Panel Assistant, l’intégration l’envoie et le panneau n’a pas besoin de son propre accès à Internet. Sinon, le panneau tente d’envoyer le rapport directement et doit pouvoir accéder à Internet. En cas d’échec de l’envoi, téléchargez les diagnostics depuis la même carte et joignez-les à un ticket.

Dans Panel Assistant 1.1, si vous sélectionnez **Valider** dans une réparation et que la page reste ouverte avec un message d’erreur, vous pouvez choisir **Réessayer**, **Envoyer au développeur** ou **Rapport d'assistance** sur cette même page.

En cas d’échec d’une [installation par USB](/fr/install/install-over-usb/), ouvrez plutôt les détails d’assistance de l’installateur.

Lisez le rapport copié avant de le coller dans un espace public. Il peut contenir l'adresse d'un panneau, des identifiants d'appareils, des détails sur la version publiée et une trace d'exception. Supprimez tout ce que vous ne souhaitez pas publier dans un ticket public. Si possible, conservez le motif de l'échec et les détails associés ; ils aident à expliquer ce qui s'est passé.

Si vous préférez ne pas envoyer le rapport, [ouvrez un ticket pour l'intégration Home Assistant](https://panel-assistant.io/go/report-issue) et collez le rapport copié dans le corps du ticket. Précisez ce que vous faisiez, ce que vous attendiez et ce qui s'est passé sur le panneau. Si le panneau est accessible, le [téléchargement de ses diagnostics](/fr/manage/troubleshooting/) peut apporter davantage de contexte.

## Comment lire les champs

- `events[N]` présente les événements enregistrés dans l'ordre, en commençant par `events[0]`. Un événement ultérieur peut décrire une nouvelle tentative mise en attente plutôt que l'échec initial.
- `kind` indique si l'événement provient d'une tentative de type `install`, `update` ou `retry_hold`. `at`, lorsqu'il est présent, correspond à l'heure enregistrée.
- `panel` est le nom affiché ou l'adresse du panneau ; `address` est la cible réseau utilisée par Home Assistant. `entry_id` identifie l'entrée de l'intégration Home Assistant. `job_id` identifie une tentative d'installation.
- `reason` est le résultat enregistré ou le message d'erreur. Pour une installation, `receipt.result_code` indique le résultat général et `receipt.failure_stage` précise l'étape en cours au moment de l'échec. Un `receipt.result_subcode`, s'il est présent, affine le diagnostic ; sa valeur peut changer d'une version publiée à l'autre.
- `target_version` et `artifact.*` décrivent la version publiée choisie pour une mise à jour. `receipt.*` contient le compte rendu d'installation, avec les détails de la cible et des étapes. `exception` est une trace technique ; ses dernières lignes indiquent souvent l'échec immédiat.

Le résultat d'installation `authorization_failed` signifie que Home Assistant n'a pas pu obtenir l'autorisation d'intervenir sur le panneau. `preflight_rejected` signifie que le panneau n'a pas réussi les vérifications préalables à l'installation. `artifact_rejected` signifie que le fichier d'application sélectionné n'a pas été accepté. `transport_failed` signifie que la communication avec le panneau a échoué. `install_failed` et `launch_failed` désignent respectivement les étapes d'installation et de démarrage de l'application. `health_check_failed` signifie que l'application n'a pas réussi la vérification après installation. `ambiguous_mutation` ou `verification_required` signifie que Home Assistant n'a pas pu établir avec certitude l'état du panneau ; inspectez le panneau avant une nouvelle tentative. Une mise à jour ou une nouvelle tentative peut à la place afficher un message d'erreur descriptif dans `reason`.

## Demander à un assistant IA de vous aider à le lire

Copiez cette consigne, puis collez à sa suite le rapport que vous avez relu. Un assistant peut expliquer les éléments du rapport et proposer des vérifications, mais il ne peut pas connaître l'état actuel du panneau à partir du rapport seul.

```text
I need help understanding a Panel Assistant support report from Home Assistant Repairs. Panel Assistant is a Home Assistant integration that installs or updates an app on an Android wall panel. The report is a text block with exact dotted field names and values. It starts with panel_assistant.version and panel_assistant.build, followed by home_assistant.version and the Repair ID in repair.issue_id. Saved install, update, or retry-hold events appear under events[N], starting at events[0]. In a compact copy, events.count gives the number of events and the newest event is shown in detail. Earlier events are summarized and may include the target version and a final exception line that differs from the newest event's. Shared values can appear once under events[*]. If the compact copy was too long, the newest event's log or traceback may be shortened.

Explain in plain language what happened, in time order. Identify the failure reason, the installation step if receipt.failure_stage is present, and the strongest evidence in the report. Treat receipt.result_subcode as diagnostic detail, not as a guaranteed public error code. Distinguish observed facts from guesses. Suggest safe checks I can make in Home Assistant or on the panel. If the panel's installed state is uncertain, do not suggest reinstalling, clearing data, or retrying until that state is checked. Tell me what information is missing and what to include in a GitHub issue. Do not repeat private addresses or identifiers in your answer.

Support report:
```
