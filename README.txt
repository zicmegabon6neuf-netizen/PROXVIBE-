PROXVIBE — Appwrite (TablesDB + Storage)

SITE EN LIGNE : https://proxvib.onrender.com (Render, site statique)

DÉPLOIEMENT
Remplacez index.html dans votre dépôt GitHub (branche main) puis laissez Render redéployer.
La configuration Appwrite est intégrée dans index.html : appwrite-config.js n'est plus nécessaire (conservé en copie).

IDENTIFIANTS APPWRITE
Endpoint    : https://fra.cloud.appwrite.io/v1
Projet      : 6b0a25f1003ce08324f1
Base        : 6b0a25cf800fc7ee97ee
Bucket      : gvs_media
Tables      : artistes 6b196755000acd60b8b4 / vote 6b1966ea003bc2b9c7f7 / utilisateurs 6b19671700219ffe1b97
Admin       : utilisateur 6b0a7b2400337746fc7a (connexion e-mail + mot de passe Appwrite)

NOUVEAUTÉS
1. Ajout d'artiste avec photo : la photo est envoyée dans le bucket gvs_media, puis affichée sur l'accueil, la page Artistes et le classement.
2. Suppression d'un artiste (la ligne et la photo sont supprimées).
3. Demandes de vote : l'admin voit toutes les demandes (table Vote), puis Confirme ou Rejette après vérification du paiement.
4. Compteurs de votes et classement calculés à partir des votes confirmés uniquement.
5. Réseaux sociaux affichés dans le pied de page et la page À propos (valables pour la session en cours).

PERMISSIONS APPWRITE À VÉRIFIER
- Bucket gvs_media : onglet Settings > Permissions, ajouter le rôle Users avec Create (et Delete). File security activé ou non, les photos sont créées avec la lecture publique.
- Table artistes : Read = Any ; Create, Update, Delete = Users.
- Table vote : Create = Any (les visiteurs envoient une demande) ; Read et Update = Users (l'admin).
  Pour afficher aussi le classement aux visiteurs, ajouter Read = Any sur la table vote (les demandes deviennent alors lisibles par tous).
- Paramètres du projet > Platforms : ajouter la plateforme Web avec proxvib.onrender.com.

LIMITES ACTUELLES
Le tarif, le numéro de paiement, le code USSD et les réseaux sociaux ne sont pas encore sauvegardés dans Appwrite (une table de paramètres serait nécessaire).
Le vote n'est jamais compté automatiquement : un message de confirmation n'est pas une preuve de paiement.
