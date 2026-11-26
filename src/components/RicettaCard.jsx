// =============================================================
// CARD DI UNA SINGOLA RICETTA
// =============================================================

const COLORI = ['bg-arancio', 'bg-salvia-scuro', 'bg-arancio-scuro'];

export default function RicettaCard({ ricetta, numero }) {
  const { titolo, tempo_minuti, calorie_porzione, porzioni, ingredienti, passaggi } = ricetta;

  return (
    <article
      className="animate-entra overflow-hidden rounded-3xl bg-white shadow-md"
      style={{ animationDelay: `${(numero - 1) * 120}ms` }}
    >
      {/* Titolo */}
      <div className={`${COLORI[(numero - 1) % COLORI.length]} px-5 py-4 text-white`}>
        <p className="text-xs font-bold tracking-widest uppercase opacity-80">Ricetta {numero}</p>
        <h3 className="text-xl leading-snug font-extrabold">{titolo}</h3>
      </div>

      <div className="p-5">
        {/* Informazioni rapide */}
        <div className="mb-4 flex flex-wrap gap-2 text-sm font-semibold">
          {tempo_minuti != null && <span className="rounded-full bg-panna px-3 py-1.5">⏱️ {tempo_minuti} min</span>}
          {calorie_porzione != null && (
            <span className="rounded-full bg-panna px-3 py-1.5">🔥 ~{calorie_porzione} kcal a porzione</span>
          )}
          <span className="rounded-full bg-panna px-3 py-1.5">🍽️ {porzioni} {porzioni === 1 ? 'porzione' : 'porzioni'}</span>
        </div>
        {calorie_porzione != null && <p className="-mt-2 mb-4 text-xs text-inchiostro/45">*valori indicativi</p>}

        {/* Ingredienti */}
        <h4 className="mb-2 font-bold text-salvia-scuro">Ingredienti</h4>
        <ul className="mb-5 space-y-1.5">
          {ingredienti.map((ing, i) => (
            <li key={i} className="flex gap-2 leading-snug">
              <span className="text-salvia">●</span>
              <span>{ing}</span>
            </li>
          ))}
        </ul>

        {/* Procedimento */}
        <h4 className="mb-2 font-bold text-salvia-scuro">Procedimento</h4>
        <ol className="space-y-3">
          {passaggi.map((p, i) => (
            <li key={i} className="flex gap-3 leading-relaxed">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-arancio-chiaro text-sm font-extrabold text-arancio-scuro">
                {i + 1}
              </span>
              <span>{p}</span>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}
