// PROXVIBE — Configuration Appwrite TablesDB
window.PROXVIBE_CONFIG = {
  endpoint: "https://fra.cloud.appwrite.io/v1",
  projectId: "6b0a25f1003ce08324f1",
  databaseId: "6b0a25cf800fc7ee97ee",
  // À REMPLIR : Appwrite > Storage > votre bucket > copier le Bucket ID.
  // Tant que ce champ est vide, les photos d'artistes restent des visuels par défaut.
  bucketId: "",
  // ID de l'utilisateur administrateur (Appwrite > Auth > Users). Seul ce compte ouvre le panneau Paramètres.
  adminUserId: "6b0a7b2400337746fc7a",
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
  },
  // Réglages publics (modifiez ici pour qu'ils s'appliquent à tous les visiteurs).
  settings: {
    price: 1000,
    provider: "Moov Money",
    number: "",
    showVotes: true,
    socials: { facebook: "", instagram: "", tiktok: "", youtube: "", whatsapp: "" }
  }
};
