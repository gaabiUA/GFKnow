/* ==========================================================
   COFFRE : déchiffrement des contenus cachés (articles de RubyChop,
   page NorWédi). Ne pas modifier : les données chiffrées sont
   produites par l'outil ../outils/chiffrer (hors du dépôt).

   Clé = PBKDF2-SHA256(mot-clé normalisé, sel, itérations) -> AES-GCM 256.
   Le mot-clé est normalisé comme la recherche de RubyChop :
   minuscules, sans accents, ponctuation remplacée par des espaces.
   ========================================================== */
const Coffre = (() => {
  const N = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const dispo = () => !!(window.crypto && window.crypto.subtle);
  const cles = {};

  function cle(mot, sel, iter) {
    const id = N(mot) + '|' + sel + '|' + iter;
    if (!cles[id]) {
      cles[id] = crypto.subtle.importKey('raw', new TextEncoder().encode(N(mot)), 'PBKDF2', false, ['deriveKey'])
        .then(base => crypto.subtle.deriveKey(
          { name: 'PBKDF2', salt: b64(sel), iterations: iter, hash: 'SHA-256' },
          base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']));
    }
    return cles[id];
  }

  async function lire(k, e) {
    try {
      const p = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(e.iv) }, k, b64(e.d));
      return new TextDecoder().decode(p);
    } catch (_) { return null; }
  }

  /* Renvoie les articles que ce mot-clé ouvre (tableau vide sinon). */
  async function ouvrir(mot, coffre) {
    if (!N(mot) || !coffre || !dispo()) return [];
    const k = await cle(mot, coffre.sel, coffre.iter);
    const r = [];
    for (const e of coffre.entrees) {
      const t = await lire(k, e);
      if (t !== null) r.push(JSON.parse(t));
    }
    return r;
  }

  /* Renvoie le texte d'une boîte unique (page chiffrée), ou null. */
  async function ouvrirTexte(mot, boite) {
    if (!N(mot) || !boite || !dispo()) return null;
    return lire(await cle(mot, boite.sel, boite.iter), boite);
  }

  return { N, ouvrir, ouvrirTexte, dispo };
})();
