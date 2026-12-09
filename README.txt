PROXVIBE — Appwrite (TablesDB) — v5

Endpoint : https://fra.cloud.appwrite.io/v1
Project  : 6b0a25f1003ce08324f1   Database : 6b0a25cf800fc7ee97ee

À FAIRE DANS APPWRITE (une seule fois)
1. Overview > Add platform > Web : ajoutez le domaine où le site est hébergé
   (sans cela le navigateur bloque les requêtes). Ouvrir index.html en double-clic (file://) ne fonctionne pas.
2. Auth > Users > Create user : créez votre compte admin (e-mail + mot de passe).
   Auth > Settings : désactivez les inscriptions publiques (Sign up).
3. Permissions des tables (Settings > Permissions de chaque table) :
   - artistes : Read = any ; Create/Update/Delete = Users (ou label admin)
   - vote     : Create = any ; Read = any (pour afficher le classement) ; Update/Delete = Users
4. Storage : créez un bucket, Create = Users, Read = any (ou laissez le code ajouter read(any) par fichier).
   Copiez le Bucket ID dans appwrite-config.js > bucketId.

FONCTIONNEMENT
- Les artistes sont lus depuis la table artistes ; photos via Storage (photo_file_id).
- Paramètres > connexion avec votre compte Appwrite : ajout/suppression d'artistes (avec photo), validation des votes.
- Un visiteur qui vote crée une ligne en attente. Elle ne compte qu'après "Confirmer" par l'admin
  (les lignes créées directement avec le statut "confirme" mais jamais modifiées sont ignorées).
- Tarif, numéro, réseaux, affichage des votes : à modifier dans appwrite-config.js (settings).

Ne placez jamais de clé API secrète dans ces fichiers.
