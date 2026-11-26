// =============================================================
// Piccole informazioni salvate sul telefono (localStorage)
// =============================================================

const CHIAVE_TUTORIAL = 'svuotafrigo_tutorial_visto';
const CHIAVE_ULTIME = 'svuotafrigo_ultime_ricette';

/** Il tutorial iniziale è già stato visto? */
export function tutorialVisto() {
  try {
    return localStorage.getItem(CHIAVE_TUTORIAL) === '1';
  } catch {
    return false;
  }
}

export function segnaTutorialVisto() {
  try {
    localStorage.setItem(CHIAVE_TUTORIAL, '1');
  } catch {
    /* niente */
  }
}

/** Salva le ultime ricette, così non si perdono se chiudi l'app. */
export function salvaUltimeRicette(risultato) {
  try {
    localStorage.setItem(CHIAVE_ULTIME, JSON.stringify({ ...risultato, quando: Date.now() }));
  } catch {
    /* niente */
  }
}

export function leggiUltimeRicette() {
  try {
    const r = JSON.parse(localStorage.getItem(CHIAVE_ULTIME) || 'null');
    return r && Array.isArray(r.ricette) && r.ricette.length ? r : null;
  } catch {
    return null;
  }
}
