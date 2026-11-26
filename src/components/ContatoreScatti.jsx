// =============================================================
// CONTATORE "Ti restano X scatti oggi" con i 4 pasti della giornata
// =============================================================
import { SCATTI_MAX } from '../lib/limiteGiornaliero.js';

const PASTI = [
  { emoji: '☕', nome: 'Colazione' },
  { emoji: '🍝', nome: 'Pranzo' },
  { emoji: '🍪', nome: 'Merenda' },
  { emoji: '🌙', nome: 'Cena' },
];

export default function ContatoreScatti({ rimasti }) {
  const usati = SCATTI_MAX - rimasti;

  const frase =
    rimasti === 0
      ? 'Scatti finiti per oggi'
      : rimasti === 1
        ? 'Ti resta 1 scatto oggi'
        : `Ti restano ${rimasti} scatti oggi`;

  return (
    <div className="mb-5 flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
      <p className="font-bold" aria-live="polite">
        {frase}
      </p>
      <div className="flex gap-1.5" aria-hidden="true">
        {PASTI.map((p, i) => (
          <span
            key={p.nome}
            title={p.nome}
            className={`grid size-8 place-items-center rounded-full text-base transition ${
              i < usati ? 'bg-panna-scuro opacity-35 grayscale' : 'bg-salvia-chiaro'
            }`}
          >
            {p.emoji}
          </span>
        ))}
      </div>
    </div>
  );
}
