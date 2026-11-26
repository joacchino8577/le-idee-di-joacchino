# 🧊 Le idee di Joacchino — Guida passo passo

Fai una foto al frigo → l'AI riconosce gli ingredienti → ricevi 3 ricette.
App gratuita, da installare sul telefono come una vera app (PWA).

---

## 📁 1. Cosa c'è nella cartella

```
svuotafrigo-ai/
├── api/
│   └── ricette.js            ← funzione su Vercel: l'UNICA che conosce la chiave Gemini
├── public/
│   ├── icons/                ← icone dell'app (Home del telefono)
│   ├── manifest.webmanifest  ← "carta d'identità" della PWA
│   └── sw.js                 ← service worker (rende l'app installabile)
├── src/
│   ├── components/
│   │   ├── Tutorial.jsx         ← benvenuto in 3 passi (solo al primo avvio)
│   │   ├── Home.jsx             ← foto, ingredienti a testo, filtri
│   │   ├── ContatoreScatti.jsx  ← "Ti restano 3 scatti oggi"
│   │   ├── Caricamento.jsx      ← animazione con frasi simpatiche
│   │   ├── Risultati.jsx        ← ingredienti riconosciuti + ricette
│   │   └── RicettaCard.jsx      ← la card di una ricetta
│   ├── lib/
│   │   ├── api.js               ← parla con /api/ricette + messaggi d'errore gentili
│   │   ├── comprimiFoto.js      ← riduce la foto a max 1024 px prima dell'invio
│   │   ├── limiteGiornaliero.js ← 4 scatti al giorno, azzerati a mezzanotte
│   │   └── memoria.js           ← tutorial visto + ultime ricette salvate
│   ├── App.jsx               ← decide quale schermata mostrare
│   ├── main.jsx              ← punto di partenza
│   └── index.css             ← colori e animazioni (Tailwind)
├── .env.example              ← modello per la chiave (da copiare in .env.local)
├── .gitignore
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

**Come funziona la sicurezza:** il telefono manda la foto a `/api/ricette` (sul tuo sito Vercel). Solo quella funzione, che gira sui server di Vercel, legge la chiave `GEMINI_API_KEY` e chiama Google. La chiave non è mai nel codice che arriva al telefono.

---

## 🔑 2. Ottenere gratis la chiave di Gemini

1. Vai su **https://aistudio.google.com** e accedi con il tuo account Google.
2. Accetta i termini, se te lo chiede.
3. Clicca **"Get API key"** (o "Ottieni chiave API") nel menu a sinistra.
4. Clicca **"Create API key"** → scegli o crea un progetto → conferma.
5. Copia la chiave (una lunga stringa di lettere e numeri).

⚠️ **La chiave è come una password**: non mandarla a nessuno, non metterla su GitHub, non incollarla nel codice.

Nella stessa pagina di AI Studio puoi vedere i **limiti** del tuo progetto (richieste al minuto/al giorno). Google non garantisce numeri fissi e li può cambiare.

---

## 💻 3. Provare l'app sul tuo computer

### 3.1 Installa Node.js (una volta sola)
1. Vai su **https://nodejs.org** e scarica la versione **LTS**.
2. Installala cliccando sempre "Avanti".
3. Per controllare: apri il **Prompt dei comandi** (Windows: tasto Start → scrivi `cmd` → Invio) e scrivi:
   ```
   node -v
   ```
   Se vedi un numero tipo `v22.x.x` è tutto ok.

### 3.2 Prepara il progetto
1. Estrai lo ZIP, per esempio in `Documenti\svuotafrigo-ai`.
2. Apri la cartella, clicca sulla barra dell'indirizzo in alto, scrivi `cmd` e premi Invio: si apre il Prompt dei comandi già nella cartella giusta.
3. Scarica i pacchetti necessari (ci vuole 1 minuto):
   ```
   npm install
   ```

### 3.3 Inserisci la chiave
1. Nella cartella fai una **copia** del file `.env.example` e rinominala **`.env.local`**
   (se Windows nasconde i file che iniziano col punto: in Esplora file → Visualizza → spunta "Elementi nascosti" ed "Estensioni nomi file").
2. Apri `.env.local` con il Blocco note e sostituisci `incolla-qui-la-tua-chiave` con la tua chiave. Salva.

### 3.4 Avvia
```
npm run dev
```
Apri il browser su **http://localhost:5173** 🎉

Per fermare l'app: nel Prompt dei comandi premi `Ctrl + C`.

> 💡 **Provarla dal telefono senza pubblicarla:** con telefono e PC sulla stessa Wi-Fi, avvia `npm run dev -- --host` e apri dal telefono l'indirizzo "Network" che appare (es. `http://192.168.1.20:5173`). Per installarla sulla Home serve però la versione pubblicata (HTTPS).

---

## 🚀 4. Pubblicarla gratis su Vercel

### 4.1 Carica il codice su GitHub
1. Crea un account gratuito su **https://github.com**.
2. In alto a destra **"+" → "New repository"** → nome `svuotafrigo-ai` → lascia **Private** se vuoi → **Create repository**.
3. Nella pagina che compare clicca **"uploading an existing file"**.
4. Trascina dentro **tutti i file e le cartelle del progetto**, TRANNE:
   - la cartella `node_modules`
   - la cartella `dist` (se c'è)
   - il file `.env.local` ← **mai caricarlo!**
5. In basso clicca **"Commit changes"**.

### 4.2 Collega Vercel
1. Vai su **https://vercel.com** → **Sign Up** → scegli il piano **Hobby** (gratis) → accedi con GitHub.
2. Clicca **"Add New…" → "Project"** → accanto a `svuotafrigo-ai` clicca **"Import"**.
3. Vercel riconosce da solo che è un progetto **Vite**. Non cambiare nulla.
4. Apri la sezione **"Environment Variables"** e aggiungi:
   - **Key:** `GEMINI_API_KEY` **Value:** la tua chiave
   - (facoltativo) **Key:** `GEMINI_MODEL` **Value:** `gemini-3.8-flash`
5. Clicca **"Deploy"** e aspetta 1–2 minuti.
6. Ti darà un indirizzo tipo **`https://svuotafrigo-ai.vercel.app`**. È la tua app!

### 4.3 Se cambi qualcosa
- **Codice:** ricarica i file modificati su GitHub → Vercel ripubblica da solo.
- **Chiave o modello:** Vercel → progetto → **Settings → Environment Variables** → modifica → poi **Deployments → ⋯ → Redeploy** (le variabili valgono solo dopo una nuova pubblicazione).
- **Nuovo modello gratuito di Google:** basta cambiare `GEMINI_MODEL`, senza toccare il codice.

---

## 📱 5. Installarla sul telefono

**Android (Chrome):** apri l'indirizzo Vercel → menu **⋮** in alto a destra → **"Installa app"** o **"Aggiungi a schermata Home"**.

**iPhone (Safari):** apri l'indirizzo con **Safari** → pulsante **Condividi** (quadrato con freccia) → **"Aggiungi alla schermata Home"** → **Aggiungi**.

L'icona del frigo apparirà tra le tue app. La prima volta il telefono chiederà il permesso per la fotocamera: rispondi **Consenti**.

---

## 🛠️ 6. Se qualcosa non va

| Problema | Soluzione |
|---|---|
| "App da sistemare 🔧" | La chiave è sbagliata o manca su Vercel, oppure il modello non esiste più. Controlla le variabili e fai Redeploy. |
| "Cucina affollata!" | È finita la quota gratuita di Google (al minuto o al giorno). Aspetta. Lo scatto non viene consumato. |
| In locale l'AI non risponde | Controlla che il file si chiami esattamente `.env.local` e riavvia `npm run dev`. |
| `npm` non riconosciuto | Node.js non è installato: rifai il punto 3.1 e riapri il Prompt dei comandi. |
| Vedo una versione vecchia sul telefono | Chiudi completamente l'app e riaprila (a volte serve due volte). |
| Errori su Vercel | Vercel → progetto → **Logs**: lì vedi i messaggi della funzione `/api/ricette`. |

---

## ⚖️ 7. Note importanti (leggile!)

**Termini di Google per l'Europa.** I termini aggiuntivi dell'API Gemini dicono che chi rende disponibile un'app a utenti nello **Spazio Economico Europeo** (quindi Italia), in Svizzera o nel Regno Unito deve usare i **servizi a pagamento**, non quelli gratuiti. Con la chiave gratuita puoi fare le tue prove senza problemi. Per farla usare agli amici in modo pienamente in regola dovresti attivare la fatturazione sul progetto in AI Studio. Il codice non cambia: cambia solo l'impostazione del progetto su Google. Se lo fai, imposta un **budget/avviso di spesa** su Google Cloud. Il costo è molto basso per pochi amici, ma non è zero. Non sono un avvocato: leggi tu i termini su https://ai.google.dev/gemini-api/terms e decidi.

**Il limite di 4 scatti** è salvato sul telefono: chi è pratico potrebbe aggirarlo (es. cancellando i dati del browser). Tra amici va benissimo. La protezione vera resta la quota di Google sul tuo progetto.

**Privacy:** le foto passano dal tuo server Vercel a Google e non vengono salvate da nessuna parte dall'app. Le ultime ricette restano solo sul telefono di chi le ha cercate.
