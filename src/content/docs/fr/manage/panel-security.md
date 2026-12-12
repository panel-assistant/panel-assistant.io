---
title: Compte du panneau et sécurité réseau
description: Choisissez le compte Home Assistant utilisé par votre panneau et prévoyez son accès réseau.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

## Quel compte Home Assistant le panneau utilise-t-il ?

Lorsque vous ajoutez un nouveau panneau depuis Panel Assistant, la connexion par navigateur du panneau commence normalement avec le compte Home Assistant auquel vous êtes déjà connecté sur votre ordinateur. Ce compte peut charger des tableaux de bord et communiquer avec Home Assistant selon ses autorisations.

Lors d’une première installation par le réseau avec Panel Assistant 1.1 et une application de panneau compatible, le panneau peut basculer vers le compte partagé de Panel Assistant, réservé à un usage local. Vous devez effectuer la configuration en tant qu’administrateur de Home Assistant et le panneau doit se connecter à Home Assistant via une connexion HTTPS approuvée par le panneau. Panel Assistant crée cet utilisateur non administrateur au besoin. Les installations par USB et les panneaux qui utilisent HTTP conservent la connexion établie lors de la configuration. Les panneaux existants conservent leur connexion actuelle jusqu’à ce que vous choisissiez de la modifier. Vous pouvez utiliser un compte non administrateur distinct et déjà existant si vous souhaitez donner accès aux tableaux de bord sans donner accès aux paramètres de Home Assistant.

Home Assistant enregistre aussi un tableau de bord et un thème par défaut pour chaque utilisateur. L’utilisateur du panneau peut avoir un tableau de bord mural et une apparence propres sans modifier les choix sur votre téléphone ou votre ordinateur. Le moteur de rendu intégré utilise le tableau de bord par défaut lorsque **Tableau de bord d’accueil** est réglé sur **Auto**. Un tableau de bord sélectionné dans les paramètres du panneau est prioritaire. Pour ce panneau, le réglage **Thème du tableau de bord** propose **Comme dans Home Assistant**, **Clair** et **Sombre**, sans modifier le choix du mode clair ou sombre enregistré dans le profil Home Assistant. Un thème Home Assistant nommé qui ne propose qu’un mode continue d’utiliser son propre mode.

Vous pouvez définir les éléments de la barre latérale et leur ordre, la langue, le fuseau horaire ainsi que les formats des nombres, des dates et des heures pour l’utilisateur du panneau dans **Home Assistant → Profil utilisateur → Général**. Les préférences de la barre latérale comptent lorsqu’elle est visible ; le moteur de rendu intégré masque la barre latérale ancrée au premier lancement. Masquer un élément de la barre latérale ne restreint pas son accès. Voir le [guide du profil utilisateur de Home Assistant](https://www.home-assistant.io/docs/configuration/user-configuration/) pour ces paramètres de compte.

### Changer la connexion du panneau

Dans Home Assistant, ouvrez **Panel Assistant**, sélectionnez le panneau, puis ouvrez son onglet **Configurer**. Sous **Connexion par navigateur**, choisissez **Reconnecter** et **Copier le lien**. Ouvrez ce lien dans une fenêtre de navigation privée, connectez-vous à Home Assistant avec l’utilisateur existant que vous souhaitez faire utiliser au panneau, puis laissez le navigateur revenir au panneau. Une fenêtre privée est utile lorsque votre navigateur habituel est déjà connecté en tant qu’administrateur. Vous pouvez aussi ouvrir **Configurer** directement sur le panneau et y lancer la connexion par navigateur. Si Home Assistant signale ensuite une différence d’utilisateur du panneau sous **Paramètres → Réparations**, confirmez que le nouvel utilisateur nommé est bien celui que vous avez choisi.

Le navigateur doit pouvoir joindre à la fois Home Assistant et l’adresse locale du panneau pour terminer la connexion. Le panneau doit lui aussi pouvoir joindre Home Assistant. Si vous avez ouvert Configurer à distance via Home Assistant mais que votre navigateur ne peut pas joindre l’adresse locale du panneau, terminez la connexion depuis le réseau du panneau ou directement sur celui-ci.

## Placer le panneau sur un réseau séparé

Un panneau peut utiliser un VLAN sans accès à Internet si votre pare-feu permet toujours au panneau et à Home Assistant de se joindre mutuellement, et si un navigateur sur votre réseau peut joindre le panneau lorsqu’une personne doit se connecter. Le panneau utilise l’adresse locale de Home Assistant pour la connexion et son tableau de bord. Home Assistant doit aussi pouvoir joindre le panneau pour la gestion et les mises à jour.

Panel Assistant peut récupérer une mise à jour vérifiée de l’application du panneau sur la machine Home Assistant et l’envoyer au panneau par le réseau local. Home Assistant doit toujours avoir accès à la source des mises à jour. Sur les panneaux compatibles, Panel Assistant peut aussi récupérer une mise à jour vérifiée de WebView et la transmettre via la connexion authentifiée du panneau, y compris lors d’une mise à jour de l’application du panneau. Cette voie fonctionne même si le panneau n’a pas lui-même accès à Internet. Si Home Assistant ne peut pas fournir le fichier WebView, le panneau tente de le télécharger directement. Lors d’une première installation par le réseau, le téléchargement de l’étape de mise à jour gérée de WebView s’effectue aussi directement sur le panneau. Ces téléchargements directs nécessitent un accès à Internet sur le panneau. Prévoyez aussi le [mode de mise à jour de WebView](/fr/hardware/guides/update-the-webview/) que votre panneau prend en charge.

La séparation des réseaux limite les appareils qui peuvent accéder à l’interface web et à l’API du panneau. Elle ne réduit pas les droits d’un compte Home Assistant déjà connecté sur le panneau. Si le panneau utilise un compte administrateur, cette connexion reste une connexion administrateur, même sur un VLAN isolé. Choisissez le compte et les règles du pare-feu en fonction de la confiance que vous accordez à ce qui est sur le mur et sur le réseau local.

L’interface web et les commandes courantes du panneau supposent un réseau local de confiance. La [référence de sécurité](/fr/reference/security/) décrit le modèle de confiance.
