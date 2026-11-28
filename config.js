/* =====================================================================
   Réglages de ton site ExamCI.
   TOUT ce qui est écrit ici est PUBLIC : n'importe quel visiteur peut le lire.
   Ne mets JAMAIS ici une clé secrète (sk_live_…, sk_sandbox_… ou « secret key » de Supabase).
   ===================================================================== */
window.EXAMCI_CONFIG = {
  /* Supabase > Project Settings > API : l'URL du projet et la clé « Publishable » (sb_publishable_…) */
  supabaseUrl: 'https://gfgibgfxsfyvjovdffrq.supabase.co',
  supabaseKey: 'sb_publishable_ZC-Yw2g53cnqIPzdLrCftA_uAYmB4cH',

  /* FedaPay : DÉSACTIVÉ (le site ne propose que Wave). Laisse vide.
     Pour le réactiver un jour, colle ici la clé PUBLIQUE pk_live_… de FedaPay. */
  fedapayPublicKey: '',

  /* E-mail de ton compte administrateur (celui dont is_admin est vrai). Ce n'est pas un secret.
     Avec lui, l'écran admin (trois touches sur le logo) ne demande que le mot de passe. */
  adminEmail: 'mikecharofmika@gmail.com',

  /* Paiement Wave sans clé API (tu valides chaque paiement dans l'espace admin). Rien de secret ici. Deux façons, l'une ou les deux :
     1) wavePayLinks : un lien de paiement AVEC MONTANT par Pass, donné par ton application Wave Business (adresse en https://pay.wave.com/...).
        Le montant du lien doit être celui du Pass. Un lien SANS montant (page du QR code) est refusé par le site.
     2) waveNumber : le numéro de ton compte Wave Business (10 chiffres) : l'élève envoie le montant dans son application Wave. */
  wavePayLinks: {
    week:  'https://pay.wave.com/m/M_ci_QdrZySrZe06O/c/ci/?amount=500',
    month: 'https://pay.wave.com/m/M_ci_QdrZySrZe06O/c/ci/?amount=1500',
    year:  'https://pay.wave.com/m/M_ci_QdrZySrZe06O/c/ci/?amount=10000'
  },
  waveNumber: '',

  /* Aide & support : ton numéro WhatsApp (indicatif pays + numéro, sans « + » ni espaces). Le bouton « Contacter directement sur WhatsApp » y envoie l'élève. */
  supportWhatsapp: '2250701039890'
};
