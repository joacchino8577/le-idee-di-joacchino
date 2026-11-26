// =============================================================
// COMUNICAZIONE CON IL NOSTRO SERVER (/api/ricette)
// Il telefono NON parla mai direttamente con Google: parla con la nostra
// funzione su Vercel, che possiede la chiave segreta.
// =============================================================

/** Errore "parlante": contiene un codice per scegliere il messaggio giusto. */
export class ErroreApp extends Error {
  constructor(code, messaggio) {
    super(messaggio);
    this.code = code;
  }
}

/**
 * Chiede le ricette al server.
 * @param {{ immagine?: string, mimeType?: string, testo?: string, filtri?: string[] }} dati
 */
export async function chiediRicette(dati) {
  let risposta;
  try {
    risposta = await fetch('/api/ricette', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dati),
      signal: AbortSignal.timeout(65_000),
    });
  } catch {
    throw new ErroreApp('RETE', 'Sembra che tu sia offline. Controlla la connessione e riprova.');
  }

  // Leggiamo la risposta (potrebbe non essere JSON se c'è un errore di Vercel)
  let json = null;
  try {
    json = await risposta.json();
  } catch {
    /* risposta non JSON */
  }

  if (!risposta.ok) {
    const code = json?.code || (risposta.status === 413 ? 'TROPPO_GRANDE' : 'ERRORE');
    throw new ErroreApp(code, json?.messaggio || 'Qualcosa è andato storto. Riprova.');
  }
  if (!json || !Array.isArray(json.ricette)) {
    throw new ErroreApp('ERRORE', 'Risposta inattesa dal server. Riprova.');
  }
  return json;
}

/** Messaggi gentili da mostrare all'utente per ogni tipo di errore. */
export function messaggioErrore(errore) {
  switch (errore?.code) {
    case 'QUOTA':
      return {
        titolo: 'Cucina affollata! 🧑‍🍳',
        testo:
          'Il servizio gratuito di Google ha raggiunto il suo limite per ora. Il tuo scatto NON è stato consumato: riprova tra qualche minuto (o domani se il limite è quello giornaliero).',
      };
    case 'RETE':
      return { titolo: 'Niente connessione 📶', testo: errore.message };
    case 'TIMEOUT':
      return { titolo: 'Il cuoco ci sta mettendo troppo ⏳', testo: 'Riprova tra poco: lo scatto non è stato consumato.' };
    case 'TROPPO_GRANDE':
      return { titolo: 'Foto troppo pesante 📸', testo: 'Prova con un\'altra foto.' };
    case 'CONFIG':
      return {
        titolo: 'App da sistemare 🔧',
        testo: 'C\'è un problema nella configurazione dell\'app (chiave o modello AI). Avvisa chi l\'ha creata!',
      };
    default:
      return { titolo: 'Ops, qualcosa è bruciato 🍳', testo: errore?.message || 'Riprova tra poco.' };
  }
}
