// =============================================================
// HOME: foto, ingredienti a testo, filtri e pulsante "Trova ricette"
// =============================================================
import { useRef, useState } from 'react';
import ContatoreScatti from './ContatoreScatti.jsx';
import { comprimiFoto } from '../lib/comprimiFoto.js';

const FILTRI = [
  { id: 'veloce', etichetta: 'Max 15 minuti', emoji: '⏱️' },
  { id: 'zeroCottura', etichetta: 'Zero cottura', emoji: '🥗' },
  { id: 'piattoUnico', etichetta: 'Piatto unico', emoji: '🍲' },
];

export default function Home({
  rimasti,
  foto,
  setFoto,
  testo,
  setTesto,
  filtri,
  setFiltri,
  errore,
  chiudiErrore,
  onCerca,
  haUltime,
  onApriUltime,
  onRivediTutorial,
}) {
  const inputFotocamera = useRef(null);
  const inputGalleria = useRef(null);
  const [preparo, setPreparo] = useState(false);
  const [erroreFoto, setErroreFoto] = useState('');

  const finiti = rimasti <= 0;
  const puoiCercare = !finiti && !preparo && (foto || testo.trim().length > 1);

  // Quando l'utente sceglie/scatta una foto la comprimiamo subito
  const fotoScelta = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // permette di riscegliere la stessa foto
    if (!file) return;
    setErroreFoto('');
    setPreparo(true);
    try {
      setFoto(await comprimiFoto(file));
    } catch (err) {
      setErroreFoto(err.message);
    } finally {
      setPreparo(false);
    }
  };

  const cambiaFiltro = (id) =>
    setFiltri(filtri.includes(id) ? filtri.filter((f) => f !== id) : [...filtri, id]);

  return (
    <div className="animate-dissolvi">
      {/* ---------- Intestazione ---------- */}
      <header className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img src="/icons/icon.svg" alt="" className="size-10 rounded-xl" />
          <div>
            <h1 className="text-xl leading-tight font-extrabold">Le idee di Joacchino</h1>
            <p className="text-sm text-inchiostro/60">Cucina con quello che hai</p>
          </div>
        </div>
        <button
          onClick={onRivediTutorial}
          aria-label="Rivedi il tutorial"
          className="grid size-10 place-items-center rounded-full bg-white text-lg font-bold text-salvia-scuro shadow-sm"
        >
          ?
        </button>
      </header>

      <ContatoreScatti rimasti={rimasti} />

      {/* ---------- Messaggio di errore gentile ---------- */}
      {errore && (
        <div role="alert" className="mb-5 animate-entra rounded-3xl border-2 border-arancio/40 bg-arancio-chiaro p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-bold">{errore.titolo}</p>
              <p className="mt-1 text-sm leading-relaxed text-inchiostro/80">{errore.testo}</p>
            </div>
            <button onClick={chiudiErrore} aria-label="Chiudi" className="-mt-1 -mr-1 p-2 text-xl leading-none">
              ×
            </button>
          </div>
        </div>
      )}

      {/* ---------- Limite raggiunto ---------- */}
      {finiti ? (
        <div className="mb-6 animate-entra rounded-3xl bg-white p-6 text-center shadow-sm">
          <div className="mb-3 text-6xl">
            <span className="inline-block animate-galleggia">🧊</span>
          </div>
          <p className="text-xl font-extrabold">Per oggi il frigo ha parlato abbastanza!</p>
          <p className="mt-1 text-inchiostro/70">Torna domani 😴</p>
          <p className="mt-3 text-sm text-inchiostro/50">I 4 scatti si ricaricano a mezzanotte.</p>
        </div>
      ) : (
        <>
          {/* ---------- Foto ---------- */}
          {foto ? (
            <div className="relative mb-4 animate-entra overflow-hidden rounded-3xl shadow-md">
              <img src={foto.anteprima} alt="La foto del tuo frigo" className="max-h-72 w-full object-cover" />
              <button
                onClick={() => inputFotocamera.current?.click()}
                className="absolute right-3 bottom-3 rounded-full bg-white/90 px-4 py-2 text-sm font-bold shadow backdrop-blur"
              >
                🔄 Rifai foto
              </button>
              <button
                onClick={() => setFoto(null)}
                aria-label="Togli la foto"
                className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white/90 text-xl shadow backdrop-blur"
              >
                ×
              </button>
            </div>
          ) : (
            <button
              onClick={() => inputFotocamera.current?.click()}
              disabled={preparo}
              className="mb-2 flex w-full flex-col items-center justify-center gap-3 rounded-[2rem] bg-arancio px-6 py-10 text-white shadow-xl shadow-arancio/30 transition active:scale-[0.98] disabled:opacity-70"
            >
              <span className="grid size-20 place-items-center rounded-full bg-white/20 text-5xl">
                {preparo ? <span className="animate-spin">⏳</span> : '📸'}
              </span>
              <span className="text-2xl font-extrabold">{preparo ? 'Preparo la foto…' : 'Scatta foto al frigo'}</span>
            </button>
          )}

          {!foto && (
            <button
              onClick={() => inputGalleria.current?.click()}
              className="mb-4 w-full py-2 text-center text-sm font-semibold text-salvia-scuro underline underline-offset-4"
            >
              oppure carica una foto dalla galleria
            </button>
          )}

          {erroreFoto && <p className="mb-4 text-center text-sm font-semibold text-arancio-scuro">{erroreFoto}</p>}

          {/* Input nascosti: uno apre direttamente la fotocamera, l'altro la galleria */}
          <input ref={inputFotocamera} type="file" accept="image/*" capture="environment" onChange={fotoScelta} hidden />
          <input ref={inputGalleria} type="file" accept="image/*" onChange={fotoScelta} hidden />

          {/* ---------- Ingredienti a testo ---------- */}
          <label className="mb-5 block">
            <span className="mb-1.5 block text-sm font-bold text-inchiostro/70">
              ✍️ Aggiungi ingredienti a testo <span className="font-normal">(facoltativo)</span>
            </span>
            <input
              type="text"
              value={testo}
              onChange={(e) => setTesto(e.target.value)}
              maxLength={300}
              placeholder="es. pasta, tonno in scatola, 2 patate"
              enterKeyHint="done"
              className="w-full rounded-2xl border-2 border-panna-scuro bg-white px-4 py-3.5 text-base outline-none placeholder:text-inchiostro/35 focus:border-salvia"
            />
          </label>

          {/* ---------- Filtri ---------- */}
          <p className="mb-2 text-sm font-bold text-inchiostro/70">
            🎛️ Filtri rapidi <span className="font-normal">(facoltativi)</span>
          </p>
          <div className="mb-7 flex flex-wrap gap-2">
            {FILTRI.map((f) => {
              const attivo = filtri.includes(f.id);
              return (
                <button
                  key={f.id}
                  onClick={() => cambiaFiltro(f.id)}
                  aria-pressed={attivo}
                  className={`rounded-full border-2 px-4 py-2.5 text-sm font-bold transition active:scale-95 ${
                    attivo
                      ? 'border-salvia-scuro bg-salvia-scuro text-white'
                      : 'border-salvia/50 bg-white text-salvia-scuro'
                  }`}
                >
                  {f.emoji} {f.etichetta}
                </button>
              );
            })}
          </div>

          {/* ---------- Pulsante principale ---------- */}
          <button
            onClick={onCerca}
            disabled={!puoiCercare}
            className="mb-3 w-full rounded-2xl bg-salvia-scuro py-4 text-lg font-extrabold text-white shadow-lg shadow-salvia-scuro/25 transition active:scale-[0.98] disabled:bg-salvia/60 disabled:shadow-none"
          >
            Trova le ricette ✨
          </button>
          {!foto && !testo.trim() && (
            <p className="text-center text-sm text-inchiostro/50">Scatta una foto o scrivi qualche ingrediente</p>
          )}
        </>
      )}

      {/* ---------- Ultime ricette salvate ---------- */}
      {haUltime && (
        <button
          onClick={onApriUltime}
          className="mt-6 w-full rounded-2xl border-2 border-dashed border-salvia py-3 text-sm font-bold text-salvia-scuro"
        >
          📖 Rivedi le ultime ricette
        </button>
      )}

      <p className="mt-8 text-center text-xs leading-relaxed text-inchiostro/40">
        Le foto vengono analizzate dal servizio AI di Google (Gemini).
        <br />
        Fotografa solo il cibo. Calorie e tempi sono indicativi.
      </p>

      {/* Firma dell'autore */}
      <p className="mt-4 text-center text-sm font-bold tracking-wide text-salvia-scuro">
        Powered by <span className="text-arancio">Joacchino</span> 🧑‍🍳
      </p>
    </div>
  );
}
