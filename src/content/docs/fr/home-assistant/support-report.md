---
title: 'Contacter le développeur'
description: 'Contactez le développeur au sujet d’un problème ou d’une idée et découvrez le contenu du rapport.'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

À partir de la version 1.1.0-rc2, **Contacter le développeur** permet de signaler un problème, de proposer une idée ou d’envoyer un remerciement directement à la personne qui développe Panel Assistant. Cette option se trouve dans la barre latérale de Panel Assistant, dans les réparations, dans le menu **Configurer** d’un panneau et sur la page du panneau lui-même.

<a id="ask-from-the-sidebar"></a>

## Contacter le développeur depuis la barre latérale

1. Ouvrez **Panel Assistant** dans la barre latérale de Home Assistant et choisissez le panneau concerné par votre demande. Pour tout autre sujet, restez sur **Tous les panneaux**.
2. Sélectionnez **Contacter le développeur**. Sur un téléphone, cette option se trouve dans le menu **⋮**.
3. Rédigez votre message, laissez **Automatique** sélectionné, puis sélectionnez **Envoyer**.
4. Notez la référence, par exemple `PA-482913`. Mentionnez-la sur [GitHub](https://panel-assistant.io/go/report-issue) ou [Discord](https://panel-assistant.io/go/discord) si vous souhaitez une réponse. Les envois sont anonymes. C’est grâce à cette référence que le développeur retrouve le vôtre.

Seule la barre latérale propose un champ de saisie de message. Vous devez avoir les droits d’administration de Home Assistant. Les autres utilisateurs voient à la place un lien vers GitHub.

<a id="what-is-in-the-report"></a>

## Contenu du rapport

| Origine de la demande                  | Contenu du rapport                                                                                                                             |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Un panneau dont la page s’ouvre        | Les données de diagnostic du panneau : matériel, versions des logiciels, état actuel et dernières lignes du journal, si elles sont disponibles |
| Un panneau dont la page ne s’ouvre pas | Les dernières informations dont disposait Home Assistant sur la connexion du panneau                                                           |
| **Tous les panneaux**                  | Les versions de Panel Assistant et de Home Assistant                                                                                           |
| Une réparation                         | L’historique complet de cet échec, y compris tous les événements enregistrés                                                                   |

<a id="ask-about-a-failed-installation-or-update"></a>

## Contacter le développeur en cas d’échec d’une installation ou d’une mise à jour

1. Dans Home Assistant, ouvrez **Paramètres → Système → Réparations** et sélectionnez l’élément en échec.
2. Choisissez **Contacter le développeur**, laissez **Automatique** sélectionné, puis sélectionnez **Valider**. Avant la version 1.1.0-rc2, choisissez plutôt **Envoyer au développeur**. Si vous utilisez une version antérieure à 1.0.7, [copiez le rapport](#copy-the-report-instead).
3. Indiquez la référence dans un [nouveau ticket](https://panel-assistant.io/go/report-issue) ou sur [Discord](https://panel-assistant.io/go/discord). Précisez ce que vous faisiez et ce qui s’est passé sur le panneau.

En cas d’échec d’une [installation par USB](/fr/install/install-over-usb/), ouvrez plutôt les informations d’assistance du programme d’installation.

<a id="ask-from-configure-or-the-panels-page"></a>

## Demander de l’aide depuis Configurer ou la page du panneau

Dans Home Assistant, ouvrez **Paramètres → Appareils et services**, sélectionnez Panel Assistant, choisissez **Configurer** dans l’entrée du panneau, puis **Contacter le développeur**. Avant la version 1.1.0-rc2, choisissez plutôt **Envoyer un rapport sur ce panneau**.

Sur la page du panneau, **Contacter le développeur** se trouve sur la carte **Fonctionnalités**. Avant la version 1.1.0-rc2, appuyez sur **Envoyer au développeur**, puis sur **Envoyer**. Si l’envoi échoue, sélectionnez **Manuel** pour copier les données de diagnostic du panneau dans un ticket.

<a id="copy-the-report-instead"></a>

## Copier le rapport au lieu de l’envoyer

1. Choisissez **Contacter le développeur**, sélectionnez **Manuel**, puis **Valider**. Avant la version 1.1.0-rc2, ouvrez plutôt la réparation et choisissez **Rapport d’assistance**.
2. Copiez le texte. À partir de Panel Assistant 1.0.7, cliquez dans la zone de texte, choisissez Tout sélectionner, puis Copier.
3. [Ouvrez un ticket](https://panel-assistant.io/go/report-issue) et collez-y le rapport. Précisez ce que vous faisiez et ce qui s’est passé.

<a id="how-to-read-the-fields"></a>

## Comment interpréter les champs

| Champ                                                                        | Signification                                                                                                                                        |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Versions des logiciels                                                                                                                               |
| `repair.issue_id`                                                            | Identifiant de la réparation                                                                                                                         |
| `events[N]`                                                                  | Événements enregistrés par ordre chronologique. Un événement ultérieur peut correspondre à une nouvelle tentative suspendue et non à l’échec initial |
| `events[*]`                                                                  | Valeurs communes à plusieurs événements                                                                                                              |
| `events.count`                                                               | Nombre d’événements                                                                                                                                  |
| `kind`                                                                       | `install`, `update` ou `retry_hold`                                                                                                                  |
| `at`                                                                         | Heure enregistrée, si disponible                                                                                                                     |
| `panel`                                                                      | Nom ou adresse du panneau                                                                                                                            |
| `address`                                                                    | Adresse utilisée par Home Assistant pour accéder au panneau                                                                                          |
| `entry_id`                                                                   | Entrée de l’intégration                                                                                                                              |
| `job_id`                                                                     | Tentative d’installation                                                                                                                             |
| `reason`                                                                     | Résultat ou message d’erreur enregistré                                                                                                              |
| `target_version`, `artifact.*`                                               | Version sélectionnée pour une mise à jour                                                                                                            |
| `receipt.*`                                                                  | Cible de l’installation et détails des étapes                                                                                                        |
| `receipt.result_code`                                                        | Résultat général                                                                                                                                     |
| `receipt.failure_stage`                                                      | Étape en cours au moment de l’échec                                                                                                                  |
| `receipt.result_subcode`                                                     | Diagnostic plus précis. Les valeurs peuvent changer d’une version à l’autre                                                                          |
| `exception`                                                                  | Détails techniques de l’erreur. Les dernières lignes indiquent souvent ce qui a échoué dans l’immédiat                                               |
| `note:`                                                                      | Quantité de contenu supprimée pour que le rapport tienne dans un seul ticket GitHub                                                                  |

<a id="installation-results"></a>

### Résultats de l’installation

Recherchez ci-dessous la valeur de `receipt.result_code`. En cas de mise à jour ou de nouvelle tentative, un message peut apparaître à la place dans `reason`.

| Résultat                                      | Signification                                                            |
| --------------------------------------------- | ------------------------------------------------------------------------ |
| `authorization_failed`                        | Home Assistant n’a pas obtenu l’autorisation d’intervenir sur le panneau |
| `preflight_rejected`                          | Échec des vérifications préalables à l’installation                      |
| `artifact_rejected`                           | Fichier de l’application refusé                                          |
| `transport_failed`                            | Échec de la communication avec le panneau                                |
| `install_failed`                              | Échec de l’étape d’installation                                          |
| `launch_failed`                               | Échec de l’étape de démarrage de l’application                           |
| `health_check_failed`                         | Échec de la vérification après l’installation                            |
| `ambiguous_mutation`, `verification_required` | Home Assistant n’a pas pu confirmer l’état du panneau                    |

Après un résultat `ambiguous_mutation` ou `verification_required`, [vérifiez l’état du panneau](/fr/manage/troubleshooting/#the-install-may-have-changed-the-panel) avant toute nouvelle tentative. Pour les autres résultats, la rubrique [Réparations](/fr/home-assistant/repairs/#installer-failure) indique ce qu’il faut corriger et quand réessayer.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Demander à un assistant IA de vous aider à interpréter le rapport

Copiez cette consigne, relisez votre rapport, puis collez-le à la suite de la consigne. Le rapport n’indique pas l’état actuel du panneau.

```text
J’ai besoin d’aide pour comprendre un rapport d’assistance de Panel Assistant provenant de la rubrique Réparations de Home Assistant. Panel Assistant est une intégration de Home Assistant qui installe ou met à jour une application sur un panneau mural Android. Le rapport est un bloc de texte qui contient les noms exacts des champs en notation pointée et leurs valeurs. Les événements enregistrés lors d’une installation, d’une mise à jour ou de la suspension d’une nouvelle tentative figurent sous events[N], le premier étant events[0]. Dans une copie compacte, seul l’événement le plus récent est détaillé, les événements antérieurs sont résumés et les valeurs communes peuvent n’apparaître qu’une seule fois sous events[*]. Le journal ou la trace des appels de l’événement le plus récent peuvent être tronqués.

Explique-moi en termes simples ce qui s’est passé, par ordre chronologique. Indique la cause de l’échec, l’étape d’installation si receipt.failure_stage est présent et les éléments du rapport les plus probants. Considère receipt.result_subcode comme une précision de diagnostic, sans supposer qu’il s’agit d’un code d’erreur public garanti. Distingue les faits observés des hypothèses. Propose des vérifications que je peux effectuer sans risque dans Home Assistant ou sur le panneau. Si l’état de l’installation sur le panneau est incertain, ne propose pas de réinstaller l’application, d’effacer les données ni de réessayer tant que cet état n’a pas été vérifié. Indique-moi les informations manquantes et les éléments à inclure dans un ticket GitHub. Ne reprends aucune adresse privée ni aucun identifiant privé dans ta réponse.

Rapport d’assistance :
```
