// Configuration publique de l'application (sans aucun secret).
// La clé « publishable » est faite pour être visible dans une page web :
// seule, elle ne donne accès à aucune donnée (tout est protégé par la sécurité RLS).
// Ne mettez JAMAIS ici la clé « secret » / « service_role ».
window.KK_CONFIG = {
  supabaseUrl: "https://vxjegneemdtadwodtsaj.supabase.co",
  supabaseKey: "sb_publishable_YuTLfyHEdtkze8--9R0PrA_9J_2FVmp",
  // Adresse de la page carte client. Laisser vide : elle est déduite automatiquement
  // (même dossier que l'application, fichier carte.html).
  cardUrl: ""
};
