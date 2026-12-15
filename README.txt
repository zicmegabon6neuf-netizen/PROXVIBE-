PROXVIBE V4 — À FAIRE DANS APPWRITE AVANT DE METTRE LE SITE EN LIGNE
(sans ces réglages, les nouvelles fonctions ne marcheront pas)

Faites d'abord une copie de votre index.html actuel sur GitHub.

"ADMIN" ci-dessous = rôle User : 6b0a7b2400337746fc7a

1) AUTH > SETTINGS
   - Activer : Email/Password et Anonymous (mode invité).
   - Projet > Platforms : la plateforme Web proxvib.onrender.com doit exister
     (nécessaire pour le lien de vérification d'e-mail).

2) CRÉER 2 TABLES (ID exacts), chacune avec une colonne texte "data" (taille 10000)
   - acces    : Read = Any ; Create, Update, Delete = ADMIN
   - journal  : Create, Read, Update, Delete = ADMIN uniquement (comptabilité)

3) PERMISSIONS DES TABLES EXISTANTES (retirer "Users" partout)
   - artistes   : Read = Any ; Create, Update, Delete = ADMIN
   - parametres : Read = Any ; Create, Update, Delete = ADMIN
   - vote       : Create = Any ; Read, Update, Delete = ADMIN
   - demandes   : "Row security" ACTIVÉ ; Create = Any ; Read, Update, Delete = ADMIN
   - interactions : Read = Any ; Create = Any ; Delete = ADMIN
   - musiques   : "Row security" ACTIVÉ ; Read = Any ;
                  Create = users/verified ET ADMIN ; Update, Delete = ADMIN
     (users/verified = utilisateurs à e-mail vérifié, à saisir comme rôle personnalisé)

4) STORAGE > gvs_media > Settings
   - "File security" ACTIVÉ
   - Read = Any ; Create = users/verified ET ADMIN ; Update, Delete = ADMIN
   - Extensions autorisées : jpg, jpeg, png, webp, mp3, m4a, aac, wav, ogg
   - Taille maximale : au moins 20 Mo si votre offre le permet

5) METTRE EN LIGNE : remplacer index.html sur GitHub (branche main).

6) PREMIÈRE CONNEXION ADMINISTRATEUR, dans cet ordre
   a. Résultats & compétitions : frais d'inscription, abonnement mensuel, abonnement
      annuel, commission votes (%), commission abonnements (%). Enregistrer.
      (Les commissions sont à 0 % tant que vous ne les saisissez pas.)
   b. Revenus : la mise en service propose d'importer les paiements déjà confirmés.
      Vérifiez le nombre et le total avant d'accepter.
   c. Comptes : chaque artiste existant doit se connecter une fois dans "Espace artiste",
      puis vous liez son compte à sa page (vérifiez bien son e-mail).

7) TESTER avec un vrai téléphone : inscription, e-mail de vérification (regarder les
   indésirables), mode invité, un abonnement, un vote, la publication d'une musique.

FONCTIONNEMENT
- Vérification : un lien est envoyé par e-mail et se touche sur le téléphone (pas de SMS).
- Commission : elle est figée au moment de la confirmation ; la changer ne modifie pas
  les revenus passés.
- Frais d'inscription des artistes : 100 % pour la plateforme.
- Le relevé d'un artiste se met à jour quand l'administrateur confirme un paiement.

LIMITES
- Les paiements restent vérifiés à la main par l'administrateur.
- Les prix d'abonnement sont les mêmes pour tous les artistes.
- Les reversements aux artistes ne sont pas suivis (seulement le montant dû).
- Les fichiers audio restent accessibles à qui possède leur lien direct.
- L'abonnement d'un invité est perdu s'il efface les données de son navigateur,
  sauf s'il crée ensuite un compte e-mail.
