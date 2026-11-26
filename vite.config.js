// =============================================================
// Configurazione di Vite (lo "strumento" che avvia e costruisce l'app)
// =============================================================
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Piccolo plugin SOLO per il computer di casa.
 *
 * Su Vercel la cartella /api diventa automaticamente una "funzione serverless".
 * Sul tuo computer invece Vite non sa cosa sia /api: questo plugin fa da ponte,
 * così con un semplice `npm run dev` puoi provare TUTTA l'app, AI compresa.
 *
 * La chiave viene letta dal file .env.local e resta sul computer (lato server):
 * non finisce mai nel codice che arriva al browser/telefono.
 */
function apiLocale(env) {
  return {
    name: 'svuotafrigo-api-locale',
    configureServer(server) {
      // Passiamo alla funzione solo le variabili che le servono
      if (env.GEMINI_API_KEY) process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
      if (env.GEMINI_MODEL) process.env.GEMINI_MODEL = env.GEMINI_MODEL;

      server.middlewares.use('/api/ricette', async (req, res) => {
        try {
          // Carichiamo la stessa identica funzione che userà Vercel
          const modulo = await server.ssrLoadModule('/api/ricette.js');
          await modulo.default(req, res);
        } catch (err) {
          console.error('[api locale] errore:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ code: 'ERRORE', messaggio: 'Errore del server locale.' }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Il terzo parametro '' carica TUTTE le variabili del file .env.local,
  // anche quelle senza prefisso VITE_. Restano però qui, nel server di sviluppo:
  // Vite espone al browser solo le variabili che iniziano con VITE_ (e noi non ne usiamo).
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), tailwindcss(), apiLocale(env)],
  };
});
