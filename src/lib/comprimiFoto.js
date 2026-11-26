// =============================================================
// COMPRESSIONE DELLA FOTO PRIMA DELL'INVIO
// Una foto del telefono pesa 3–8 MB. La rimpiccioliamo (lato lungo max 1024 px)
// e la salviamo in JPEG: diventa ~150–300 KB, quindi l'invio è molto più veloce
// e consuma meno quota dell'AI. Per riconoscere gli ingredienti basta e avanza.
// =============================================================

const LATO_MAX = 1024;
const QUALITA = 0.8; // 0 = pessima, 1 = massima

/**
 * @param {File} file  la foto scelta o scattata
 * @returns {Promise<{ base64: string, mimeType: string, anteprima: string }>}
 */
export async function comprimiFoto(file) {
  if (!file || !file.type.startsWith('image/')) {
    throw new Error('Il file scelto non è un\'immagine.');
  }

  const img = await caricaImmagine(file);

  // Calcoliamo le nuove dimensioni mantenendo le proporzioni
  const scala = Math.min(1, LATO_MAX / Math.max(img.naturalWidth, img.naturalHeight));
  const larghezza = Math.max(1, Math.round(img.naturalWidth * scala));
  const altezza = Math.max(1, Math.round(img.naturalHeight * scala));

  // Disegniamo la foto ridotta su una "tela" invisibile
  const canvas = document.createElement('canvas');
  canvas.width = larghezza;
  canvas.height = altezza;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff'; // sfondo bianco (utile per PNG trasparenti)
  ctx.fillRect(0, 0, larghezza, altezza);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, larghezza, altezza);

  // La trasformiamo in JPEG compresso
  const dataUrl = canvas.toDataURL('image/jpeg', QUALITA);
  const base64 = dataUrl.split(',')[1];

  return { base64, mimeType: 'image/jpeg', anteprima: dataUrl };
}

/** Apre il file come immagine. I browser moderni ruotano già la foto nel verso giusto. */
function caricaImmagine(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Non riesco ad aprire questa foto. Prova con un\'altra.'));
    };
    img.src = url;
  });
}
