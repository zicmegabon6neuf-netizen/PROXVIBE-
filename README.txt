PROXVIBE — Appwrite (TablesDB + Storage)

SITE EN LIGNE : https://proxvib.onrender.com (Render, site statique)

DÉPLOIEMENT
Remplacez index.html dans votre dépôt GitHub (branche main) puis laissez Render redéployer.
La configuration Appwrite est intégrée dans index.html : appwrite-config.js n'est plus nécessaire (conservé en copie).

IDENTIFIANTS APPWRITE
Endpoint    : https://fra.cloud.appwrite.io/v1
Projet      : 6b0a25f1003ce08324f1
Base        : 6b0a2ecf0012fce47e5a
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


=====================================================================
MISE À JOUR V3.3 — À FAIRE DANS APPWRITE AVANT DE TESTER
=====================================================================
NOUVEAUTÉS
- Menu à trois tirets (en haut à gauche) : il affiche / cache Accueil, Artistes en compétition, Compétition, Résultats, Espace artiste, Espace administrateur, À propos.
- Espace administrateur en 6 pages (un clic chacune) : Résultats & compétitions | Artistes | Musiques | Demandes (inscription, abonnement, vote) | Sécurité & profil | Réseaux sociaux.
- Espace artiste : inscription (compte Appwrite Auth : e-mail + mot de passe), connexion, demande d'inscription avec paiement des frais fixés par l'administrateur. À la confirmation, l'artiste est créé automatiquement.
- Sur chaque artiste : J'aime, Je n'aime pas, Abonnement. Tout est compté et affiché (cartes, page artiste, page Résultats > Popularité, export CSV).
- Abonnement : prix fixé par l'administrateur. 0 ou vide = gratuit + écoute libre. Supérieur à 0 = l'écoute des musiques est réservée aux abonnés.
- Compétitions : l'administrateur crée des compétitions (dates, statut, artistes). Un artiste placé dans une compétition n'est votable que si elle est « En cours ».

1) CRÉER 2 NOUVELLES TABLES (base 6b0a2ecf0012fce47e5a)
 a) Table  interactions   (ID exact : interactions)
    Colonne texte : data (taille 10000)
    Permissions : Read = Any ; Create = Any ; Delete = votre compte admin
 b) Table  demandes   (ID exact : demandes)
    Colonne texte : data (taille 10000)
    Activer « Row security »
    Permissions : Create = Any ; Read, Update, Delete = votre compte admin
 (Si vous choisissez d'autres ID, modifiez-les dans index.html : tables.interactions et tables.demandes.)
 Les tarifs et compétitions utilisent la table parametres existante (lignes « extra » et « competitions »).

2) SÉCURITÉ IMPORTANTE
 Les artistes ont un compte Appwrite : ils ont donc le rôle « Users ».
 Sur TOUTES les tables (artistes, vote, parametres, musiques, interactions, demandes) et le bucket gvs_media,
 remplacez les permissions de modification/lecture privée « Users » par votre compte administrateur
 (rôle  User : 6b0a7b2400337746fc7a  ou  Label : admin).
 Sinon n'importe quel artiste inscrit pourrait modifier ou supprimer des données.
 Exception : le bucket gvs_media doit garder Create pour « Users » afin que les artistes puissent envoyer leur photo.
 Ne mettez jamais Read = Any sur la table demandes (elle contient e-mails et téléphones).

LIMITES CONNUES
- Les J'aime et abonnements sont liés à l'appareil du visiteur (pas de compte auditeur).
- Le verrouillage de l'écoute est côté site : les fichiers audio restent techniquement accessibles par leur lien direct.
