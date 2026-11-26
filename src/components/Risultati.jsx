// =============================================================
// RISULTATI: ingredienti riconosciuti + 3 card ricetta
// =============================================================
import RicettaCard from './RicettaCard.jsx';

const NOMI_FILTRI = {
  veloce: '⏱️ Max 15 minuti',
  zeroCottura: '🥗 Zero cottura',
  piattoUnico: '🍲 Piatto unico',
};

export default function Risultati({ risultato, rimasti, onNuova }) {
  const { ingredienti_riconosciuti: ingredienti = [], ricette = [], nota, filtri = [] } = risultato;

  return (
    <div className="animate-dissolvi">
      <header className="mb-5 flex items-center justify-between">
        <button
          onClick={onNuova}
          className="rounded-full bg-white px-4 py-2 text-sm font-bold text-salvia-scuro shadow-sm active:scale-95"
        >
          ← Home
        </button>
        <span className="text-sm font-semibold text-inchiostro/50">
          {rimasti === 1 ? '1 scatto rimasto' : `${rimasti} scatti rimasti`}
        </span>
      </header>

      <h1 className="mb-1 text-3xl font-extrabold">Ecco le tue ricette! 🎉</h1>
      {filtri.length > 0 && (
        <p className="mb-4 text-sm text-inchiostro/60">Filtri: {filtri.map((f) => NOMI_FILTRI[f]).join(' · ')}</p>
      )}

      {/* ---------- Ingredienti riconosciuti ---------- */}
      {ingredienti.length > 0 && (
        <section className="mt-4 mb-6 rounded-3xl bg-salvia-chiaro p-4">
          <h2 className="mb-2 text-sm font-bold text-salvia-scuro">🔎 Ho riconosciuto questi ingredienti:</h2>
          <ul className="flex flex-wrap gap-1.5">
            {ingredienti.map((ing) => (
              <li key={ing} className="rounded-full bg-white px-3 py-1 text-sm font-semibold">
                {ing}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-salvia-scuro/80">Manca qualcosa o c'è un errore? Controlla prima di cucinare.</p>
        </section>
      )}

      {nota && <p className="mb-5 rounded-2xl bg-white p-4 text-sm leading-relaxed shadow-sm">💬 {nota}</p>}

      {/* ---------- Ricette ---------- */}
      <div className="space-y-5">
        {ricette.map((r, i) => (
          <RicettaCard key={`${r.titolo}-${i}`} ricetta={r} numero={i + 1} />
        ))}
      </div>

      <p className="mt-5 text-center text-xs text-inchiostro/45">
        Calorie e tempi sono valori indicativi. Controlla sempre la freschezza degli alimenti e le eventuali allergie.
      </p>

      <button
        onClick={onNuova}
        className="mt-6 w-full rounded-2xl bg-arancio py-4 text-lg font-extrabold text-white shadow-lg shadow-arancio/30 transition active:scale-[0.98]"
      >
        📸 Nuova foto
      </button>
    </div>
  );
}
