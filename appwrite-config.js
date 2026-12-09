// PROXVIBE — Configuration Appwrite TablesDB
window.PROXVIBE_CONFIG = {
  // Remplacez par l'API Endpoint exact affiché dans Appwrite > Settings > General.
  endpoint: "https://fra.cloud.appwrite.io/v1",
  // Label Appwrite requis pour accéder à l'espace administrateur (Auth > utilisateur > Labels).
  adminLabel: "admin",
  adminUserId: "6b0a7b2400337746fc7a",
  projectId: "6b0a25f1003ce08324f1",
  databaseId: "6b0a25cf800fc7ee97ee",
  bucketId: "gvs_media",
  tables: {
    artistes: "6b196755000acd60b8b4",
    vote: "6b1966ea003bc2b9c7f7",
    utilisateurs: "6b19671700219ffe1b97"
  },
  columns: {
    artistName: "name",
    artistPhotoFileId: "photo_file_id",
    userName: "nom",
    voteText: "Vote"
  }
};
