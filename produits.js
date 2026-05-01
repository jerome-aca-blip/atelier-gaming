// ============================================================
//  ATELIER GAMING — Catalogue Produits
//  Personnalisez cette liste avec vos vrais produits.
//
//  Chaque produit a les champs suivants :
//    id        : identifiant unique (ne pas modifier après déploiement)
//    nom       : nom commercial du produit
//    categorie : catégorie affichée sur la fiche
//    image     : URL de l'image produit (relative ou absolue)
//    description : texte court affiché sur la fiche
//    specs     : tableau de { label, valeur } pour les caractéristiques
//    qrUrl     : URL vers le scénario de jeu sur GitHub Pages
//               (le QR code sera généré automatiquement depuis cette URL)
// ============================================================

const PRODUITS = [
  // ── CASQUES ────────────────────────────────────────────────
  {
    id: 1,
    nom: "SoundForge Pro X",
    categorie: "Casque Gaming",
    image: "https://placehold.co/400x300/1a1a2e/e94560?text=Casque+1",
    description: "Casque circum-auriculaire sans fil avec son surround 7.1 virtuel et micro rétractable à annulation de bruit.",
    specs: [
      { label: "Connectivité", valeur: "2,4 GHz + jack 3,5 mm" },
      { label: "Autonomie", valeur: "30 h" },
      { label: "Haut-parleurs", valeur: "50 mm néodyme" },
      { label: "Son Surround", valeur: "7.1 virtuel" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=1"
  },
  {
    id: 2,
    nom: "AudixPulse Elite",
    categorie: "Casque Gaming",
    image: "https://placehold.co/400x300/1a1a2e/e94560?text=Casque+2",
    description: "Casque filaire léger avec drivers planaires et compatibilité PC/PS5/Xbox/Switch.",
    specs: [
      { label: "Connectivité", valeur: "USB-C + jack 3,5 mm" },
      { label: "Poids", valeur: "280 g" },
      { label: "Réponse fréquentielle", valeur: "10 Hz – 40 kHz" },
      { label: "Micro", valeur: "Cardioïde amovible" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=2"
  },
  {
    id: 3,
    nom: "NexSound Void RGB",
    categorie: "Casque Gaming",
    image: "https://placehold.co/400x300/1a1a2e/e94560?text=Casque+3",
    description: "Casque hybride filaire/sans fil avec rétroéclairage RGB et coussinets mémoire de forme.",
    specs: [
      { label: "Connectivité", valeur: "Bluetooth 5.2 + USB" },
      { label: "Autonomie", valeur: "25 h" },
      { label: "RGB", valeur: "Oui, 16,8 M couleurs" },
      { label: "Son Surround", valeur: "Dolby Atmos" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=3"
  },

  // ── SOURIS ─────────────────────────────────────────────────
  {
    id: 4,
    nom: "SwiftClaw Ultra",
    categorie: "Souris Gaming",
    image: "https://placehold.co/400x300/16213e/0f3460?text=Souris+1",
    description: "Souris filaire ultra-légère 59 g pour les joueurs FPS compétitifs avec capteur optique 26 000 DPI.",
    specs: [
      { label: "Capteur", valeur: "Optique 26 000 DPI" },
      { label: "Poids", valeur: "59 g" },
      { label: "Polling rate", valeur: "8 000 Hz" },
      { label: "Boutons", valeur: "6 programmables" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=4"
  },
  {
    id: 5,
    nom: "GlideMaster S Pro",
    categorie: "Souris Gaming",
    image: "https://placehold.co/400x300/16213e/0f3460?text=Souris+2",
    description: "Souris sans fil ergonomique droitier avec 3 modes de connectivité et autonomie 70 heures.",
    specs: [
      { label: "Capteur", valeur: "Optique 25 600 DPI" },
      { label: "Connectivité", valeur: "2,4 GHz / BT / USB" },
      { label: "Autonomie", valeur: "70 h" },
      { label: "Poids", valeur: "95 g" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=5"
  },
  {
    id: 6,
    nom: "PixelDrift MMO",
    categorie: "Souris Gaming",
    image: "https://placehold.co/400x300/16213e/0f3460?text=Souris+3",
    description: "Souris MMO/MOBA avec 12 boutons latéraux programmables et grip anti-dérapant.",
    specs: [
      { label: "Capteur", valeur: "Laser 16 000 DPI" },
      { label: "Boutons", valeur: "18 (dont 12 latéraux)" },
      { label: "Polling rate", valeur: "1 000 Hz" },
      { label: "RGB", valeur: "Oui, par zone" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=6"
  },

  // ── CLAVIERS ───────────────────────────────────────────────
  {
    id: 7,
    nom: "KeyStrike TKL Carbon",
    categorie: "Clavier Gaming",
    image: "https://placehold.co/400x300/0f3460/e94560?text=Clavier+1",
    description: "Clavier mécanique TKL compact avec switches linéaires et châssis aluminium anodisé.",
    specs: [
      { label: "Format", valeur: "TKL (87 touches)" },
      { label: "Switches", valeur: "Linéaires rouges" },
      { label: "Rétroéclairage", valeur: "RGB par touche" },
      { label: "Connectivité", valeur: "USB-C détachable" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=7"
  },
  {
    id: 8,
    nom: "TactixBoard 60% Pro",
    categorie: "Clavier Gaming",
    image: "https://placehold.co/400x300/0f3460/e94560?text=Clavier+2",
    description: "Clavier 60% sans fil avec switches tactiles silent et autonomie de 6 semaines.",
    specs: [
      { label: "Format", valeur: "60% (61 touches)" },
      { label: "Switches", valeur: "Tactiles silencieux" },
      { label: "Connectivité", valeur: "BT 5.0 + USB" },
      { label: "Autonomie", valeur: "6 semaines" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=8"
  },
  {
    id: 9,
    nom: "MechWave Full RGB",
    categorie: "Clavier Gaming",
    image: "https://placehold.co/400x300/0f3460/e94560?text=Clavier+3",
    description: "Clavier full-size avec repose-poignets magnétique, molette multimédia et écran OLED.",
    specs: [
      { label: "Format", valeur: "Full-size (108 touches)" },
      { label: "Switches", valeur: "Clicky bleus" },
      { label: "Extras", valeur: "Molette + écran OLED" },
      { label: "RGB", valeur: "Par touche + underglow" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=9"
  },

  // ── ÉCRANS ─────────────────────────────────────────────────
  {
    id: 10,
    nom: "VisionEdge 27\" QHD",
    categorie: "Écran Gaming",
    image: "https://placehold.co/400x300/533483/e94560?text=Ecran+1",
    description: "Écran IPS 27 pouces QHD 165 Hz avec temps de réponse 1 ms et HDR 400.",
    specs: [
      { label: "Taille / Résolution", valeur: "27\" QHD (2560×1440)" },
      { label: "Taux de rafraîchissement", valeur: "165 Hz" },
      { label: "Temps de réponse", valeur: "1 ms GTG" },
      { label: "Panel", valeur: "IPS, HDR 400" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=10"
  },
  {
    id: 11,
    nom: "CurveMax 34\" Ultra",
    categorie: "Écran Gaming",
    image: "https://placehold.co/400x300/533483/e94560?text=Ecran+2",
    description: "Écran ultra-large incurvé 34\" 21:9 UWQHD 144 Hz idéal pour les jeux RPG et simulation.",
    specs: [
      { label: "Taille / Résolution", valeur: "34\" UWQHD (3440×1440)" },
      { label: "Courbure", valeur: "1500R" },
      { label: "Taux de rafraîchissement", valeur: "144 Hz" },
      { label: "Sync", valeur: "FreeSync / G-Sync" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=11"
  },
  {
    id: 12,
    nom: "SpeedFrame 24\" FHD",
    categorie: "Écran Gaming",
    image: "https://placehold.co/400x300/533483/e94560?text=Ecran+3",
    description: "Écran esports 24\" Full HD 360 Hz pour les joueurs compétitifs exigeant la fluidité maximale.",
    specs: [
      { label: "Taille / Résolution", valeur: "24\" FHD (1920×1080)" },
      { label: "Taux de rafraîchissement", valeur: "360 Hz" },
      { label: "Temps de réponse", valeur: "0,5 ms" },
      { label: "Panel", valeur: "TN Fast" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=12"
  },

  // ── MANETTES ───────────────────────────────────────────────
  {
    id: 13,
    nom: "GamePad Apex Pro",
    categorie: "Manette Gaming",
    image: "https://placehold.co/400x300/1a1a2e/533483?text=Manette+1",
    description: "Manette sans fil PC/PS5 avec gâchettes adaptatives, retour haptique et gyroscope 6 axes.",
    specs: [
      { label: "Compatibilité", valeur: "PC, PS5, Android" },
      { label: "Connectivité", valeur: "2,4 GHz + USB-C" },
      { label: "Autonomie", valeur: "20 h" },
      { label: "Extras", valeur: "Gâchettes adaptatives" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=13"
  },
  {
    id: 14,
    nom: "FightStick Arcade X",
    categorie: "Manette Gaming",
    image: "https://placehold.co/400x300/1a1a2e/533483?text=Manette+2",
    description: "Stick arcade professionnel avec boutons Sanwa authentiques et personnalisation artwork.",
    specs: [
      { label: "Compatibilité", valeur: "PC, PS5, PS4" },
      { label: "Boutons", valeur: "Sanwa OBSF-30" },
      { label: "Joystick", valeur: "Sanwa JLF" },
      { label: "Câble", valeur: "USB détachable 3 m" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=14"
  },
  {
    id: 15,
    nom: "FlightCtrl HOTAS",
    categorie: "Manette Gaming",
    image: "https://placehold.co/400x300/1a1a2e/533483?text=Manette+3",
    description: "HOTAS (manche + manette des gaz) pour simulation de vol avec 32 boutons programmables.",
    specs: [
      { label: "Compatibilité", valeur: "PC (USB)" },
      { label: "Axes", valeur: "6 axes indépendants" },
      { label: "Boutons", valeur: "32 programmables" },
      { label: "Twist", valeur: "Rudder intégré" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=15"
  },

  // ── MICROPHONES ────────────────────────────────────────────
  {
    id: 16,
    nom: "VoiceCore Studio USB",
    categorie: "Microphone",
    image: "https://placehold.co/400x300/0d0d0d/e94560?text=Micro+1",
    description: "Microphone à condensateur USB cardioïde pour streaming et podcast avec bras articulé inclus.",
    specs: [
      { label: "Connectivité", valeur: "USB-C" },
      { label: "Directivité", valeur: "Cardioïde" },
      { label: "Fréquence", valeur: "20 Hz – 20 kHz" },
      { label: "Accessoires", valeur: "Bras + filtre pop" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=16"
  },
  {
    id: 17,
    nom: "BroadcastMic XLR Pro",
    categorie: "Microphone",
    image: "https://placehold.co/400x300/0d0d0d/e94560?text=Micro+2",
    description: "Micro XLR dynamique professionnel pour setup streamer avec design RGB élégant.",
    specs: [
      { label: "Connectivité", valeur: "XLR" },
      { label: "Type", valeur: "Dynamique" },
      { label: "Impédance", valeur: "150 Ω" },
      { label: "SPL max", valeur: "140 dB" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=17"
  },

  // ── WEBCAMS ────────────────────────────────────────────────
  {
    id: 18,
    nom: "StreamCam 4K Pro",
    categorie: "Webcam",
    image: "https://placehold.co/400x300/1c1c3a/e94560?text=Webcam+1",
    description: "Webcam 4K 60 fps avec autofocus IA, correction automatique de la lumière et fond virtuel.",
    specs: [
      { label: "Résolution", valeur: "4K 60 fps" },
      { label: "Autofocus", valeur: "IA temps réel" },
      { label: "Champ de vision", valeur: "90°" },
      { label: "Micro", valeur: "Stéréo intégré" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=18"
  },
  {
    id: 19,
    nom: "FaceCam 1080p Slim",
    categorie: "Webcam",
    image: "https://placehold.co/400x300/1c1c3a/e94560?text=Webcam+2",
    description: "Webcam compacte 1080p 60 fps plug & play compatible OBS, Teams et Discord.",
    specs: [
      { label: "Résolution", valeur: "1080p 60 fps" },
      { label: "Installation", valeur: "Plug & Play" },
      { label: "Champ de vision", valeur: "78°" },
      { label: "Fixation", valeur: "Clip + trépied" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=19"
  },

  // ── TAPIS DE SOURIS ────────────────────────────────────────
  {
    id: 20,
    nom: "DeskMat XL Speed",
    categorie: "Tapis de Souris",
    image: "https://placehold.co/400x300/111111/e94560?text=Tapis+1",
    description: "Tapis de bureau XXL 900×400 mm surface speed avec bords cousu et base antidérapante.",
    specs: [
      { label: "Dimensions", valeur: "900 × 400 × 4 mm" },
      { label: "Surface", valeur: "Micro-tissée speed" },
      { label: "Bords", valeur: "Cousu renforcé" },
      { label: "Base", valeur: "Caoutchouc naturel" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=20"
  },
  {
    id: 21,
    nom: "GlowPad RGB Control",
    categorie: "Tapis de Souris",
    image: "https://placehold.co/400x300/111111/e94560?text=Tapis+2",
    description: "Tapis gaming RGB avec 14 effets lumineux, surface control et hub USB 3 ports intégré.",
    specs: [
      { label: "Dimensions", valeur: "800 × 350 × 5 mm" },
      { label: "Surface", valeur: "Hybrid control" },
      { label: "RGB", valeur: "14 effets + sync" },
      { label: "Extras", valeur: "Hub USB 3 ports" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=21"
  },

  // ── SIÈGES / CHAISES ───────────────────────────────────────
  {
    id: 22,
    nom: "ThroneX Racing V2",
    categorie: "Siège Gaming",
    image: "https://placehold.co/400x300/1a0a2e/e94560?text=Siege+1",
    description: "Siège gaming bucket seat avec dossier inclinable 180°, appuie-tête et lombaire réglables.",
    specs: [
      { label: "Structure", valeur: "Acier + alu" },
      { label: "Revêtement", valeur: "PU cuir respirant" },
      { label: "Inclinaison", valeur: "90° – 180°" },
      { label: "Poids max", valeur: "150 kg" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=22"
  },
  {
    id: 23,
    nom: "ErgoChair Pro Mesh",
    categorie: "Siège Gaming",
    image: "https://placehold.co/400x300/1a0a2e/e94560?text=Siege+2",
    description: "Chaise ergonomique gaming mesh avec support lombaire dynamique et accoudoirs 4D.",
    specs: [
      { label: "Dossier", valeur: "Mesh respirant" },
      { label: "Accoudoirs", valeur: "4D ajustables" },
      { label: "Lombaire", valeur: "Support dynamique" },
      { label: "Garantie", valeur: "5 ans" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=23"
  },

  // ── AUDIO / ENCEINTES ──────────────────────────────────────
  {
    id: 24,
    nom: "BassDeck 2.1 RGB",
    categorie: "Enceintes Gaming",
    image: "https://placehold.co/400x300/0a1628/e94560?text=Enceintes+1",
    description: "Système 2.1 avec subwoofer 6,5\" et satellites 2,5\" pour une immersion audio complète.",
    specs: [
      { label: "Configuration", valeur: "2.1 canaux" },
      { label: "Puissance totale", valeur: "120 W RMS" },
      { label: "Connectiques", valeur: "USB + jack + opt" },
      { label: "RGB", valeur: "Oui" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=24"
  },
  {
    id: 25,
    nom: "SoundBar GameArc 360",
    categorie: "Enceintes Gaming",
    image: "https://placehold.co/400x300/0a1628/e94560?text=Enceintes+2",
    description: "Barre de son gaming avec son spatial 360° et technologie beam-forming pour bureau.",
    specs: [
      { label: "Configuration", valeur: "3.1 virtuel" },
      { label: "Son spatial", valeur: "360° beam-forming" },
      { label: "Connectivité", valeur: "USB + HDMI ARC" },
      { label: "Puissance", valeur: "80 W" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=25"
  },

  // ── CAPTURE / STREAMING ────────────────────────────────────
  {
    id: 26,
    nom: "CaptureLink 4K HDR",
    categorie: "Carte de Capture",
    image: "https://placehold.co/400x300/0a0a1e/0f3460?text=Capture+1",
    description: "Carte de capture externe HDMI 4K 60 fps HDR pour console et PC, compatible OBS/XSplit.",
    specs: [
      { label: "Résolution cap.", valeur: "4K 60 fps" },
      { label: "Résolution enc.", valeur: "1080p 60 fps" },
      { label: "Interface", valeur: "USB 3.0" },
      { label: "Latence passthrough", valeur: "< 1 ms" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=26"
  },
  {
    id: 27,
    nom: "StreamDeck MX Plus",
    categorie: "Contrôleur Streaming",
    image: "https://placehold.co/400x300/0a0a1e/0f3460?text=StreamDeck+1",
    description: "Contrôleur streaming 32 touches LCD personnalisables avec encodeurs et profils multi-apps.",
    specs: [
      { label: "Touches", valeur: "32 LCD tactiles" },
      { label: "Encodeurs", valeur: "4 rotatifs" },
      { label: "Interface", valeur: "USB-C" },
      { label: "Logiciel", valeur: "SDK plugins inclus" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=27"
  },

  // ── ACCESSOIRES BUREAU ─────────────────────────────────────
  {
    id: 28,
    nom: "DeskArm Pro Dual",
    categorie: "Bras Écran",
    image: "https://placehold.co/400x300/141414/e94560?text=Bras+1",
    description: "Support double moniteur articulé full motion avec gestion des câbles et fixation pince.",
    specs: [
      { label: "Moniteurs", valeur: "Dual (jusqu'à 32\")" },
      { label: "Charge max", valeur: "2 × 9 kg" },
      { label: "VESA", valeur: "75×75 / 100×100" },
      { label: "Mouvements", valeur: "Tilt, pivot, rotation" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=28"
  },
  {
    id: 29,
    nom: "HubStation 12-in-1",
    categorie: "Hub / Dock",
    image: "https://placehold.co/400x300/141414/e94560?text=Hub+1",
    description: "Hub USB-C 12 ports : HDMI 4K, SD, USB-A, USB-C PD 100W, RJ45 Gigabit.",
    specs: [
      { label: "Ports", valeur: "12 (voir description)" },
      { label: "HDMI", valeur: "4K 60 fps" },
      { label: "PD", valeur: "100 W pass-through" },
      { label: "Ethernet", valeur: "Gigabit RJ45" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=29"
  },
  {
    id: 30,
    nom: "LightBar Bias RGB",
    categorie: "Éclairage Gaming",
    image: "https://placehold.co/400x300/141414/e94560?text=Light+1",
    description: "Barre LED RGB synchronisée avec l'écran pour réduire la fatigue visuelle, 120 cm.",
    specs: [
      { label: "Longueur", valeur: "120 cm" },
      { label: "Sync", valeur: "HDMI / USB" },
      { label: "Effets", valeur: "Ambilight + 20 modes" },
      { label: "Contrôle", valeur: "App + télécommande" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=30"
  },

  // ── SUPPLÉMENTS (pour dépasser les 30 scénarios) ───────────
  {
    id: 31,
    nom: "GelPad Wrist Rest",
    categorie: "Accessoire Confort",
    image: "https://placehold.co/400x300/0d1117/e94560?text=Repose+1",
    description: "Repose-poignets gel à mémoire de forme pour clavier et souris, revêtement microfibre.",
    specs: [
      { label: "Dimensions", valeur: "Clavier + souris" },
      { label: "Remplissage", valeur: "Gel mémoire de forme" },
      { label: "Revêtement", valeur: "Microfibre" },
      { label: "Entretien", valeur: "Lavable" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=31"
  },
  {
    id: 32,
    nom: "ChargeBase 5-in-1",
    categorie: "Station de Charge",
    image: "https://placehold.co/400x300/0d1117/e94560?text=Charge+1",
    description: "Station de charge sans fil 5 emplacements pour manettes, casques et mobiles.",
    specs: [
      { label: "Emplacements", valeur: "5 simultanés" },
      { label: "Charge sans fil", valeur: "15 W Qi" },
      { label: "Compatibilité", valeur: "Universelle + PS5/Xbox" },
      { label: "USB-A", valeur: "2 ports 18 W" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=32"
  },
  {
    id: 33,
    nom: "FootPedal 3X Pro",
    categorie: "Pédalier Gaming",
    image: "https://placehold.co/400x300/0d1117/e94560?text=Pedale+1",
    description: "Pédalier 3 pédales programmables pour MMO, MOBA et simulation, compatible PC/Mac.",
    specs: [
      { label: "Pédales", valeur: "3 programmables" },
      { label: "Course", valeur: "Réglable 2–8 mm" },
      { label: "Interface", valeur: "USB" },
      { label: "Logiciel", valeur: "Macro inclus" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=33"
  },
  {
    id: 34,
    nom: "KeyPad Orbweaver G2",
    categorie: "Pavé Numérique Gaming",
    image: "https://placehold.co/400x300/0d1117/e94560?text=Keypad+1",
    description: "Mini clavier gaming gauche 30 touches mécaniques avec joystick de pouce intégré.",
    specs: [
      { label: "Touches", valeur: "30 mécaniques" },
      { label: "Joystick", valeur: "8 directions" },
      { label: "Profils", valeur: "5 stockés" },
      { label: "RGB", valeur: "Par touche" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=34"
  },
  {
    id: 35,
    nom: "CoolPad Laptop Stand",
    categorie: "Support Laptop",
    image: "https://placehold.co/400x300/0d1117/e94560?text=Stand+1",
    description: "Support laptop gaming avec 6 ventilateurs RGB, 3 hauteurs réglables et hub USB.",
    specs: [
      { label: "Taille", valeur: "Jusqu'à 17,3\"" },
      { label: "Ventilateurs", valeur: "6 × 80 mm RGB" },
      { label: "Hauteurs", valeur: "3 niveaux" },
      { label: "USB", valeur: "2 ports hub" }
    ],
    qrUrl: "https://votre-site.github.io/atelier-gaming/scenario?produit=35"
  }
];
