// =============================================================
// APP PRINCIPALE: decide quale schermata mostrare
//   tutorial  →  home  →  caricamento  →  risultati
// =============================================================
import { useCallback, useEffect, useState } from 'react';
import Tutorial from './components/Tutorial.jsx';
import Home from './components/Home.jsx';
import Caricamento from './components/Caricamento.jsx';
import Risultati from './components/Risultati.jsx';
import { chiediRicette, messaggioErrore } from './lib/api.js';
import { consumaScatto, msAMezzanotte, scattiRimasti } from './lib/limiteGiornaliero.js';
import { leggiUltimeRicette, salvaUltimeRicette, segnaTutorialVisto, tutorialVisto } from './lib/memoria.js';

export default function App() {
  const [schermata, setSchermata] = useState(() => (tutorialVisto() ? 'home' : 'tutorial'));
  const [rimasti, setRimasti] = useState(scattiRimasti);

  // Dati inseriti nella home
  const [foto, setFoto] = useState(null); // { base64, mimeType, anteprima }
  const [testo, setTesto] = useState('');
  const [filtri, setFiltri] = useState([]);

  // Risultati e messaggi
  const [risultato, setRisultato] = useState(null);
  const [errore, setErrore] = useState(null); // { titolo, testo }
  const [ultime, setUltime] = useState(leggiUltimeRicette);

  // ---- Aggiorna il contatore quando si riapre l'app o scatta la mezzanotte ----
  useEffect(() => {
    const aggiorna = () => setRimasti(scattiRimasti());
    const timer = setTimeout(aggiorna, msAMezzanotte());
    document.addEventListener('visibilitychange', aggiorna);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', aggiorna);
    };
  }, [rimasti]);

  // Ogni cambio schermata riparte dall'alto della pagina
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [schermata]);

  const fineTutorial = () => {
    segnaTutorialVisto();
    setSchermata('home');
  };

  // ---- Il cuore dell'app: invio della richiesta all'AI ----
  const cerca = useCallback(async () => {
    if (scattiRimasti() <= 0) {
      setRimasti(0);
      return;
    }
    setErrore(null);
    setSchermata('caricamento');

    try {
      const dati = await chiediRicette({
        immagine: foto?.base64,
        mimeType: foto?.mimeType,
        testo: testo.trim(),
        filtri,
      });

      // Lo scatto si consuma SOLO se l'AI ha davvero proposto delle ricette
      if (dati.ricette.length > 0) {
        setRimasti(consumaScatto());
        const conFiltri = { ...dati, filtri };
        salvaUltimeRicette(conFiltri);
        setUltime(conFiltri);
        setRisultato(conFiltri);
        setSchermata('risultati');
      } else {
        setErrore({
          titolo: 'Non vedo niente da cucinare 🤔',
          testo:
            (dati.nota || 'Prova a rifare la foto con più luce, oppure scrivi gli ingredienti a mano.') +
            ' Non ti ho scalato nessuno scatto.',
        });
        setSchermata('home');
      }
    } catch (err) {
      setErrore(messaggioErrore(err));
      setSchermata('home');
    }
  }, [foto, testo, filtri]);

  const nuovaRicerca = () => {
    setFoto(null);
    setTesto('');
    setFiltri([]);
    setErrore(null);
    setSchermata('home');
  };

  const apriUltime = () => {
    setRisultato(ultime);
    setSchermata('risultati');
  };

  return (
    <div className="mx-auto min-h-dvh max-w-md px-5 pt-[max(env(safe-area-inset-top),1.25rem)] pb-[max(env(safe-area-inset-bottom),1.5rem)]">
      {schermata === 'tutorial' && <Tutorial onFine={fineTutorial} />}

      {schermata === 'home' && (
        <Home
          rimasti={rimasti}
          foto={foto}
          setFoto={setFoto}
          testo={testo}
          setTesto={setTesto}
          filtri={filtri}
          setFiltri={setFiltri}
          errore={errore}
          chiudiErrore={() => setErrore(null)}
          onCerca={cerca}
          haUltime={Boolean(ultime)}
          onApriUltime={apriUltime}
          onRivediTutorial={() => setSchermata('tutorial')}
        />
      )}

      {schermata === 'caricamento' && <Caricamento anteprima={foto?.anteprima} />}

      {schermata === 'risultati' && risultato && (
        <Risultati risultato={risultato} rimasti={rimasti} onNuova={nuovaRicerca} />
      )}
    </div>
  );
}
