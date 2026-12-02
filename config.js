const PORTFOLIO_CONFIG = {
  // === I TUOI DATI & SOCIAL (INSERISCI QUI IL TUO NUMERO) ===
  owner: {
    brandName: "DUMITRUJR",
    brandTag: "WEB STUDIO",
    fullName: "JUNIOR DUMITRU",
    location: "Bondeno & Provincia di Ferrara",
    whatsappNumber: "393487026579", // <--- METTI QUI IL TUO NUMERO (39 + cellulare senza spazi)
    email: "dumitrujunior0@gmail.com",
    socials: [
      { name: "WhatsApp", url: "https://wa.me/393487026579", icon: "💬" },
      { name: "Instagram", url: "https://instagram.com/", icon: "📸" },
      { name: "TikTok", url: "https://tiktok.com/", icon: "🎵" },
      { name: "GitHub", url: "https://github.com/", icon: "💻" }
    ],
    availabilityText: "Slot Dicembre: ultimi 4 siti disponibili prima delle feste",
    deliveryTime: "48–72 ore"
  },

  // === HERO & NUMERI CHIAVE ===
  hero: {
    kicker: "DESIGN & SVILUPPO WEB SU MISURA · FERRARA E PROVINCIA",
    titleTop: "Siti web che trasformano chi ti cerca su Google in",
    titleHighlight: "clienti reali sul tuo WhatsApp.",
    subtitle: "Design artigianale su misura, animazioni fluide, collegamento diretto a tutti i tuoi social (Instagram, Facebook, TikTok, WhatsApp e Google Maps) e zero canoni mensili. Pronto online in 48–72 ore.",
    stats: [
      { value: 72, suffix: "h", label: "Consegna chiavi in mano" },
      { value: 0, suffix: "€/mese", label: "Zero abbonamenti fissi" },
      { value: 100, suffix: "%", label: "Dominio .it di tua proprietà" }
    ]
  },

  // === I 3 MODELLI CON ANCORAGGIO PREZZO PRO ===
  templates: [
    {
      id: "artisan-pro",
      tabLabel: "01 · Artigiani, Officine & Imprese",
      badge: "ARCHITETTURA TATTICA & PRONTO INTERVENTO",
      title: "Modello Impact Pro — Officine, Impianti & Servizi",
      target: "Perfetto per: Idraulici, Elettricisti, Autofficine, Gommisti, Carrozzerie, Imprese di Pulizie, Geometri.",
      originalPrice: "290 €",
      price: "150 €",
      promoTag: "PROMO LANCIO DICEMBRE",
      priceNote: "netti una tantum · ricevuta prestazione occasionale",
      delivery: "Online in 48 ore",
      demoUrl: "#contatti", // <--- Quando carichi una demo reale su GitHub Pages, incolla qui il link!
      description: "Layout ad alto contrasto pensato per convertire chi ti cerca da smartphone in una chiamata o messaggio immediato. Include selettore rapido intervento, tasto chiamata fissa, badge recensioni Google e barra social aziendale.",
      features: [
        "Selettore rapido intervento / preventivo precompilato su WhatsApp",
        "Tasto Chiama Ora fisso su mobile + mappa Google integrata",
        "Barra completa Social (Facebook, Instagram, TikTok, WhatsApp, Google)",
        "4 pagine complete con caricamento istantaneo"
      ]
    },
    {
      id: "beauty-luxury",
      tabLabel: "02 · Estetica, Saloni & Studi Medici",
      badge: "ARCHITETTURA EDITORIALE ATELIER",
      title: "Modello Atelier Luxury — Benessere, Saloni & Studi",
      target: "Perfetto per: Centri Estetici, Parrucchieri, Barbieri, Osteopati, Fisioterapisti, Nutrizionisti.",
      originalPrice: "420 €",
      price: "250 €",
      promoTag: "PIÙ SCELTO DAI SALONI",
      priceNote: "netti una tantum · ricevuta prestazione occasionale",
      delivery: "Online in 48–72 ore",
      demoUrl: "#contatti",
      description: "Design luminoso ed elegante con tipografia editoriale su misura, listino trattamenti interattivo con durate e prezzi, vetrina collegata a Instagram/TikTok e prenotazione 1-click su WhatsApp.",
      features: [
        "Listino interattivo: il cliente clicca il trattamento e prenota su WhatsApp",
        "Vetrina foto collegata ai tuoi profili Instagram, TikTok e Facebook",
        "Palette colori e font cuciti sull'immagine del tuo salone o studio",
        "Orari settimanali, recensioni 5 stelle e indicazioni stradali"
      ]
    },
    {
      id: "storefront-pro",
      tabLabel: "03 · Storefront & Catalogo WhatsApp",
      badge: "ARCHITETTURA E-CATALOGUE COMPLETA",
      title: "Modello Storefront Pro — Catalogo & Ordini WhatsApp",
      target: "Perfetto per: Pizzerie d'asporto, Pasticcerie, Gastronomie, Macellerie, Fioristi, Enoteche, Negozi.",
      originalPrice: "650 €",
      price: "380 €",
      promoTag: "ZERO COMMISSIONI ORDINI",
      priceNote: "netti una tantum · ricevuta prestazione occasionale",
      delivery: "Online in 72 ore",
      demoUrl: "#contatti",
      description: "Vero catalogo digitale completo con barra annunci rotante, ricerca live istantanea, filtri per categoria, carrello calcolato in automatico e invio ordine completo su WhatsApp senza commissioni di piattaforma.",
      features: [
        "Ricerca istantanea tra tutti i prodotti, piatti o articoli in negozio",
        "Carrello intelligente con scelta Ritiro in sede o Consegna a domicilio",
        "Zero commissioni del 20–30% rispetto a JustEat/Deliveroo",
        "Effetti stagionali attivabili (es. neve natalizia) + tutti i tuoi social"
      ]
    }
  ],

  // === HUB SOCIAL & CANALI INTEGRATI IN OGNI SITO ===
  socialIntegrations: [
    {
      icon: "💬",
      name: "WhatsApp Business & Privato",
      desc: "Messaggi e ordini già formattati con nome cliente, servizio scelto o indirizzo di consegna."
    },
    {
      icon: "📸",
      name: "Instagram & TikTok",
      desc: "Pulsanti diretti ai tuoi profili, reel e lavori recenti per trasformare chi visita il sito in follower."
    },
    {
      icon: "📘",
      name: "Facebook & Messenger",
      desc: "Collegamento diretto alla tua pagina aziendale così non perdi lo storico dei tuoi clienti abituali."
    },
    {
      icon: "⭐",
      name: "Scheda Google & Recensioni",
      desc: "Pulsante 'Portami qui' su Google Maps e link diretto per far lasciare recensioni a 5 stelle ai clienti."
    }
  ],

  // === METODO IN 4 STEP ===
  steps: [
    {
      num: "01",
      title: "Bozza Gratuita Personalizzata",
      desc: "Preparo un'anteprima reale col nome della tua attività, i tuoi colori, i tuoi social e i tuoi contatti così vedi il risultato prima di spendere un euro."
    },
    {
      num: "02",
      title: "Raccolta Foto, Listino & Social",
      desc: "Se l'anteprima ti piace, mi giri su WhatsApp le tue foto reali, i link ai tuoi social e il nome del dominio .it che vuoi registrare."
    },
    {
      num: "03",
      title: "Sviluppo & Collaudo in 48–72h",
      desc: "Costruisco tutte le pagine, ottimizzo animazioni e velocità su smartphone e ti invio il link privato per l'approvazione finale."
    },
    {
      num: "04",
      title: "Messa Online & Dominio Tuo",
      desc: "A lavoro approvato saldi con regolare ricevuta di prestazione occasionale e accendiamo il sito sul tuo dominio .it e su Google Maps."
    }
  ],

  // === FAQ ===
  faqs: [
    {
      q: "Posso collegare Instagram, Facebook, TikTok e la scheda Google oltre a WhatsApp?",
      a: "Certamente sì. Ogni sito include una barra social completa nell'header, nel footer e nella pagina contatti, più i tasti diretti per WhatsApp, chiamata telefonica e navigatore Google Maps."
    },
    {
      q: "Perché i prezzi sono così competitivi rispetto ai 1.500–2.500 € delle agenzie?",
      a: "Perché lavoro come sviluppatore indipendente locale senza spese di ufficio o intermediari, con un'offerta lancio dedicata alle attività del territorio. Ottieni un sito moderno, veloce e animato pagando solo il lavoro tecnico reale."
    },
    {
      q: "Ci sono abbonamenti mensili obbligatori?",
      a: "Zero abbonamenti. Paghi il sito una sola volta alla consegna. L'unico rinnovo annuale è il tuo dominio .it (circa 10–15 €/anno), intestato al 100% a te."
    },
    {
      q: "Come funziona il pagamento e la ricevuta?",
      a: "Emetto regolare ricevuta di prestazione occasionale (con ritenuta d'acconto del 20% se hai Partita IVA, deducibile come costo aziendale). Paghi solo quando il sito è pronto e approvato."
    }
  ]
};