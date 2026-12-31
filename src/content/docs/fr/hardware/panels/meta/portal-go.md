---
title: Meta Portal Go
description: À quoi s’attendre en utilisant Panel Assistant sur le Meta Portal Go, le Portal de 10,1 pouces de 2021 alimenté par batterie. Pas encore testé.
vendor: Meta
model: Portal Go
soc: Non publié
android: '10'
screen: 10,1 pouces, 1280 × 800
support: Non testé
root: Aucun accès root nécessaire, le réglage ADB de Meta devrait suffire
webview_ships_with: 'Non établi pour ce modèle'
webview_can_reach: 'Non établi. Le micrologiciel n’accepte que la WebView de Meta, donc seul Meta peut proposer une version plus récente. Cette information provient de l’analyse du micrologiciel et n’a pas encore été vérifiée sur un appareil'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Non testé :** aucun Portal Go n’a encore exécuté Panel Assistant. Les liens ci-dessous renvoient aux instructions pour le [Portal 10 pouces (2e gén.)](/fr/hardware/panels/meta/portal-10-gen2/), le modèle que nous avons testé. La plupart devraient s’appliquer ici, car les deux modèles utilisent le même logiciel Meta sous Android 10.

Deux points peuvent différer sur le Portal Go :

- **Avant la version 1.1.0-rc2, les mises à jour de l’application peuvent être refusées.** Les versions antérieures ne désactivent ni la vérification des applications par Meta, ni l’économiseur d’écran, ni la barre de balayage vers le haut sur les appareils portant le nom de code `terry`. Les recherches de la communauté indiquent ce nom de code pour ce modèle.
- **La réinitialisation d’usine risque de ne pas fonctionner.** La première étape consiste à débrancher l’alimentation, et ce modèle dispose d’une batterie. La réinitialisation efface tout et la reconfiguration nécessite de se connecter à Meta.

<a id="setup"></a>

## Configuration

1. Lisez [Avant d’acheter](/fr/hardware/panels/meta/portal-10-gen2/#before-you-buy). Le compte Meta doit rester connecté, sinon vous risquez de ne plus pouvoir réactiver ADB.
2. [Activez ADB](/fr/hardware/panels/meta/portal-10-gen2/#enabling-adb) pour permettre à votre ordinateur d’installer l’application via un câble de données USB-C. Le port USB-C se trouve derrière un cache en caoutchouc.
3. [Installez Panel Assistant](/fr/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Facultatif : activez **Maintenir ADB activé via USB** dans les paramètres avancés de la section **Système** de la page **Configurer** du panneau. Après un redémarrage, cette option peut réactiver le débogage USB, mais pas le débogage réseau.

Consultez aussi [ce qui fonctionne](/fr/hardware/panels/meta/portal-10-gen2/#what-works), les [limites actuelles](/fr/hardware/panels/meta/portal-10-gen2/#current-limitations), les [mises à jour](/fr/hardware/panels/meta/portal-10-gen2/#updates), la [confidentialité](/fr/hardware/panels/meta/portal-10-gen2/#privacy) et la [réinitialisation d’usine](/fr/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

<a id="camera-voice-and-battery"></a>

## Caméra, assistant vocal et batterie

Aucun de ces points n’a été vérifié sur un Portal Go.

- **Caméra et assistant vocal :** les deux sont désactivés par défaut. Vous pouvez les activer dans **Configurer** si Android signale la présence d’une caméra et d’un microphone.
- **Batterie :** Home Assistant devrait recevoir les capteurs de niveau, d’état de charge, de température et d’état de santé de la batterie, ainsi que le capteur binaire **Alimentation externe branchée**. Cela nécessite Panel Assistant 1.1 et un panneau qui signale le nom de code `terry`.

Si vous possédez un Portal Go, merci de [nous communiquer](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) le [nom de code qu’il signale](/fr/hardware/panels/meta/#how-to-tell-which-model-you-have).

<a id="hardware"></a>

## Matériel

|              | Portal Go                                                           |
| ------------ | ------------------------------------------------------------------- |
| Écran        | 10,1 pouces, 1280×800                                               |
| SoC          | Non publié                                                          |
| Caméra       | 12 Mpx, ultra grand-angle                                           |
| Audio        | Quatre microphones, deux haut-parleurs et un haut-parleur de graves |
| Alimentation | Batterie de 44 Wh, socle de recharge                                |
| Android      | 10                                                                  |
| Sortie       | 2021                                                                |

<a id="firmware"></a>

## Micrologiciel

[Versions et téléchargements du micrologiciel du Portal Go](/fr/hardware/firmware/builds/meta-portal-go/).

D’après les recherches de la communauté, la vulnérabilité CVE-2026-43499 a été testée sur `terry` avec le micrologiciel `5051355900018050` et le noyau `4.9.227-perf+`. Panel Assistant n’a pas besoin de cette faille, ne l’utilise pas et ne l’a pas testée. Consultez [la note de sécurité](/fr/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

## Sources

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) et [caractéristiques techniques de Meta](https://www.meta.com/gb/portal/products/portal-go/tech-specs/) : écran, caméra, audio et batterie.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) : version d’Android, ADB et port USB-C.
