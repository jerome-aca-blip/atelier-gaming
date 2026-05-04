// ============================================================
//  ATELIER GAMING — Backend Google Apps Script
//
//  DÉPLOIEMENT :
//  1. Ouvrir script.google.com → Nouveau projet
//  2. Coller ce code
//  3. Configurer les constantes ci-dessous (SHEET_ID, ADMIN_KEY)
//  4. Déployer → Nouvelle application Web
//     - Exécuter en tant que : Moi
//     - Qui peut accéder : Tout le monde (anonyme)
//  5. Copier l'URL du déploiement dans vos fichiers HTML
// ============================================================

// ── CONFIGURATION ──────────────────────────────────────────
const CONFIG = {
  // ID de votre Google Sheet (l'ID dans l'URL : docs.google.com/spreadsheets/d/[ID]/edit)
  SHEET_ID: "1Q7j1sL5bQXfQ-w5d4noxKWXIPIoROjcn_KobVibj_5w",

  // Clé secrète pour accéder au tableau de bord admin (changez-la !)
  ADMIN_KEY: "atelier-gaming-admin-2024",

  // Nombre total de produits (doit correspondre à PRODUITS.length dans produits.js)
  TOTAL_PRODUITS: 46,

  // Nom de la feuille dans le Google Sheet
  SHEET_NAME: "Participants"
};

// ── POINT D'ENTRÉE PRINCIPAL ────────────────────────────────

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const action = data.action;

    if (action === "inscrire") {
      return inscrireParticipant(data.pseudo);
    }

    return repondreErreur("Action inconnue : " + action);
  } catch (err) {
    return repondreErreur("Erreur serveur : " + err.message);
  }
}

function doGet(e) {
  try {
    const action = e.parameter.action;

    if (action === "participant") {
      return getParticipant(e.parameter.pid);
    }

    if (action === "admin") {
      return getAdmin(e.parameter.key);
    }

    if (action === "stats") {
      return getStats(e.parameter.key);
    }

    return repondreErreur("Action inconnue");
  } catch (err) {
    return repondreErreur("Erreur serveur : " + err.message);
  }
}

// ── INSCRIPTION D'UN PARTICIPANT ────────────────────────────

function inscrireParticipant(pseudo) {
  if (!pseudo || pseudo.trim().length < 2) {
    return repondreErreur("Pseudo invalide (minimum 2 caractères)");
  }

  pseudo = pseudo.trim().substring(0, 30); // Limite à 30 caractères

  const sheet = getSheet();
  const rows = sheet.getDataRange().getValues();

  // Vérifier si le pseudo est déjà pris
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][1] && rows[i][1].toString().toLowerCase() === pseudo.toLowerCase()) {
      // Retourner les infos existantes (en cas de retour sur la page)
      return repondreSucces({
        participantId: rows[i][0],
        produitId: parseInt(rows[i][2]),
        pseudo: rows[i][1],
        existant: true
      });
    }
  }

  // Assigner un produit équilibré (le moins testé)
  const produitId = assignerProduitEquilibre(rows);

  // Générer un ID participant unique
  const participantId = genererUUID();

  // Horodatage
  const maintenant = new Date();

  // Enregistrer dans le sheet
  sheet.appendRow([
    participantId,
    pseudo,
    produitId,
    maintenant.toISOString(),
    "inscrit"
  ]);

  return repondreSucces({
    participantId: participantId,
    produitId: produitId,
    pseudo: pseudo,
    existant: false
  });
}

// ── RÉCUPÉRER UN PARTICIPANT ────────────────────────────────

function getParticipant(participantId) {
  if (!participantId) {
    return repondreErreur("ID participant manquant");
  }

  const sheet = getSheet();
  const rows = sheet.getDataRange().getValues();

  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0] === participantId) {
      return repondreSucces({
        participantId: rows[i][0],
        pseudo: rows[i][1],
        produitId: parseInt(rows[i][2]),
        inscritLe: rows[i][3]
      });
    }
  }

  return repondreErreur("Participant introuvable");
}

// ── TABLEAU DE BORD ADMIN ───────────────────────────────────

function getAdmin(key) {
  if (key !== CONFIG.ADMIN_KEY) {
    return repondreErreur("Clé admin incorrecte", 403);
  }

  const sheet = getSheet();
  const rows = sheet.getDataRange().getValues();

  const participants = [];
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0]) {
      participants.push({
        participantId: rows[i][0],
        pseudo: rows[i][1],
        produitId: parseInt(rows[i][2]),
        inscritLe: rows[i][3],
        statut: rows[i][4] || "inscrit"
      });
    }
  }

  // Calculer la couverture des produits
  const couverture = {};
  for (let p = 1; p <= CONFIG.TOTAL_PRODUITS; p++) {
    couverture[p] = 0;
  }
  participants.forEach(p => {
    if (couverture[p.produitId] !== undefined) {
      couverture[p.produitId]++;
    }
  });

  const produitsNonTestes = Object.entries(couverture)
    .filter(([, count]) => count === 0)
    .map(([id]) => parseInt(id));

  return repondreSucces({
    totalParticipants: participants.length,
    participants: participants,
    couvertureProduits: couverture,
    produitsNonTestes: produitsNonTestes,
    tauxCouverture: Math.round(
      ((CONFIG.TOTAL_PRODUITS - produitsNonTestes.length) / CONFIG.TOTAL_PRODUITS) * 100
    )
  });
}

function getStats(key) {
  if (key !== CONFIG.ADMIN_KEY) {
    return repondreErreur("Clé admin incorrecte", 403);
  }

  const sheet = getSheet();
  const rows = sheet.getDataRange().getValues();

  const assignations = {};
  for (let p = 1; p <= CONFIG.TOTAL_PRODUITS; p++) {
    assignations[p] = 0;
  }

  for (let i = 1; i < rows.length; i++) {
    const pid = parseInt(rows[i][2]);
    if (pid && assignations[pid] !== undefined) {
      assignations[pid]++;
    }
  }

  return repondreSucces({ assignations });
}

// ── DISTRIBUTION ÉQUILIBRÉE ─────────────────────────────────
// Assigne le produit le moins souvent attribué
// (avec aléa pour les ex-aequo, pour varier)

function assignerProduitEquilibre(rows) {
  // Compter les assignations existantes
  const compteur = {};
  for (let p = 1; p <= CONFIG.TOTAL_PRODUITS; p++) {
    compteur[p] = 0;
  }

  for (let i = 1; i < rows.length; i++) {
    const pid = parseInt(rows[i][2]);
    if (pid && compteur[pid] !== undefined) {
      compteur[pid]++;
    }
  }

  // Trouver le minimum
  const min = Math.min(...Object.values(compteur));

  // Récupérer tous les produits avec ce minimum (ex-aequo)
  const candidats = Object.entries(compteur)
    .filter(([, count]) => count === min)
    .map(([id]) => parseInt(id));

  // Choisir aléatoirement parmi les candidats
  return candidats[Math.floor(Math.random() * candidats.length)];
}

// ── UTILITAIRES ─────────────────────────────────────────────

function getSheet() {
  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);

  // Créer la feuille si elle n'existe pas encore
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
    sheet.appendRow(["participantId", "pseudo", "produitId", "inscritLe", "statut"]);
    sheet.getRange(1, 1, 1, 5).setFontWeight("bold").setBackground("#1a1a2e").setFontColor("#ffffff");
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function genererUUID() {
  return Utilities.getUuid();
}

function repondreSucces(data) {
  const payload = JSON.stringify({ success: true, data: data });
  return ContentService
    .createTextOutput(payload)
    .setMimeType(ContentService.MimeType.JSON);
}

function repondreErreur(message, code) {
  const payload = JSON.stringify({ success: false, error: message, code: code || 400 });
  return ContentService
    .createTextOutput(payload)
    .setMimeType(ContentService.MimeType.JSON);
}
