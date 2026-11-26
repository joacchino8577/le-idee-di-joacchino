// =============================================================
// TUTORIAL DI BENVENUTO (solo al primo avvio): 3 passi
// =============================================================
import { useState } from 'react';

const PASSI = [
  {
    emoji: '📸',
    titolo: 'Scatta la foto',
    testo: 'Apri il frigo (o la dispensa) e fai una foto. Se qualcosa non si vede, puoi scriverlo a mano.',
  },
  {
    emoji: '🎛️',
    titolo: 'Scegli i filtri',
    testo: 'Hai fretta? Niente fornelli? Vuoi un piatto unico? Un tap e il cuoco si adegua.',
  },
  {
    emoji: '🍳',
    titolo: 'Cucina!',
    testo: 'Ricevi 3 ricette semplici con quello che hai già. Meno sprechi, zero spesa. Hai 4 scatti al giorno.',
  },
];

export default function Tutorial({ onFine }) {
  const [passo, setPasso] = useState(0);
  const corrente = PASSI[passo];
  const ultimo = passo === PASSI.length - 1;

  return (
    <div className="flex min-h-[calc(100dvh-3rem)] flex-col">
      {/* Pulsante salta */}
      <div className="flex justify-end">
        <button onClick={onFine} className="rounded-full px-4 py-2 text-sm font-semibold text-salvia-scuro">
          Salta
        </button>
      </div>

      {/* Contenuto del passo (la key fa ripartire l'animazione a ogni cambio) */}
      <div key={passo} className="flex flex-1 animate-entra flex-col items-center justify-center text-center">
        <div className="mb-8 grid size-40 place-items-center rounded-[2.5rem] bg-salvia-chiaro text-7xl shadow-inner">
          <span className="animate-galleggia">{corrente.emoji}</span>
        </div>
        <p className="mb-2 text-sm font-bold tracking-widest text-arancio uppercase">
          Passo {passo + 1} di {PASSI.length}
        </p>
        <h1 className="mb-3 text-3xl font-extrabold">{corrente.titolo}</h1>
        <p className="max-w-xs text-lg leading-relaxed text-inchiostro/75">{corrente.testo}</p>
      </div>

      {/* Pallini di avanzamento */}
      <div className="mb-6 flex justify-center gap-2" aria-hidden="true">
        {PASSI.map((_, i) => (
          <span
            key={i}
            className={`h-2.5 rounded-full transition-all duration-300 ${i === passo ? 'w-8 bg-arancio' : 'w-2.5 bg-salvia'}`}
          />
        ))}
      </div>

      <button
        onClick={() => (ultimo ? onFine() : setPasso(passo + 1))}
        className="w-full rounded-2xl bg-salvia-scuro py-4 text-lg font-bold text-white shadow-lg shadow-salvia-scuro/25 transition active:scale-[0.98]"
      >
        {ultimo ? 'Iniziamo! 🚀' : 'Avanti'}
      </button>
    </div>
  );
}
