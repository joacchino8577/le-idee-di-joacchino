// =============================================================
// LIMITE DI 4 SCATTI AL GIORNO
// Il conteggio è salvato sul telefono (localStorage) insieme alla data.
// Quando la data cambia (dopo mezzanotte) il contatore riparte da zero.
// =============================================================

export const SCATTI_MAX = 4;
const CHIAVE = 'svuotafrigo_scatti';

/** Data di oggi nel fuso orario del telefono, es. "2026-11-27". */
function oggi() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const gg = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${gg}`;
}

function leggi() {
  try {
    const salvato = JSON.parse(localStorage.getItem(CHIAVE) || 'null');
    if (salvato && salvato.data === oggi() && Number.isInteger(salvato.usati)) return salvato;
  } catch {
    /* localStorage non disponibile o dati rovinati: ripartiamo da zero */
  }
  return { data: oggi(), usati: 0 };
}

/** Quanti scatti sono già stati usati oggi. */
export function scattiUsati() {
  return Math.min(leggi().usati, SCATTI_MAX);
}

/** Quanti scatti restano oggi (da 0 a 4). */
export function scattiRimasti() {
  return Math.max(0, SCATTI_MAX - leggi().usati);
}

/** Segna uno scatto come usato. Si chiama solo quando l'AI ha risposto con successo. */
export function consumaScatto() {
  const stato = leggi();
  stato.usati = Math.min(stato.usati + 1, SCATTI_MAX);
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(stato));
  } catch {
    /* se il telefono non permette di salvare, pazienza */
  }
  return Math.max(0, SCATTI_MAX - stato.usati);
}

/** Millisecondi che mancano alla prossima mezzanotte (per aggiornare il contatore da solo). */
export function msAMezzanotte() {
  const ora = new Date();
  const mezzanotte = new Date(ora);
  mezzanotte.setHours(24, 0, 1, 0);
  return mezzanotte - ora;
}
