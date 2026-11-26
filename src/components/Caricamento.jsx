// =============================================================
// SCHERMATA DI CARICAMENTO con frasi simpatiche a rotazione
// =============================================================
import { useEffect, useState } from 'react';

const FRASI = [
  'Sto controllando cosa c\'è nel tuo frigo...',
  'Annuso il formaggio... è ancora buono!',
  'Conto le uova una per una...',
  'Chiedo consiglio alla nonna...',
  'Accendo i fornelli virtuali...',
  'Salvo quella zucchina dimenticata...',
  'Scelgo la padella giusta...',
  'Assaggio il sugo... manca un pizzico di sale!',
];

const CIBI = ['🥕', '🍅', '🧀', '🥚', '🍋', '🥦', '🍝', '🥔'];

export default function Caricamento({ anteprima }) {
  const [indice, setIndice] = useState(0);

  // Cambia frase ogni 2,2 secondi
  useEffect(() => {
    const t = setInterval(() => setIndice((i) => i + 1), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex min-h-[calc(100dvh-3rem)] animate-dissolvi flex-col items-center justify-center text-center">
      <div className="relative mb-10 grid size-52 place-items-center">
        {/* Anello che gira */}
        <div className="absolute inset-0 animate-spin rounded-full border-[6px] border-salvia-chiaro border-t-arancio [animation-duration:1.4s]" />
        {/* Foto (o frigo) al centro */}
        {anteprima ? (
          <img src={anteprima} alt="" className="size-40 rounded-full object-cover opacity-90 shadow-inner" />
        ) : (
          <span className="text-7xl">🧊</span>
        )}
        {/* Ingrediente che salta sopra */}
        <span key={indice} className="absolute -top-4 animate-entra text-5xl">
          <span className="inline-block animate-galleggia">{CIBI[indice % CIBI.length]}</span>
        </span>
      </div>

      <p key={`f${indice}`} className="min-h-14 max-w-xs animate-entra text-xl font-bold">
        {FRASI[indice % FRASI.length]}
      </p>
      <p className="mt-3 text-sm text-inchiostro/50">Di solito ci vogliono 5–20 secondi</p>
    </div>
  );
}
