// Calcolo WCAG 2 del contrasto. La pagina /anteprima/sistema lo esegue a ogni build.

export const colori = {
  porpora: '#610017',
  'porpora deep': '#260009',
  'porpora hover': '#7A001E',
  antracite: '#121214',
  'antracite soft': '#1C1C20',
  avorio: '#FAF7F2',
  bianco: '#FFFFFF',
  oro: '#E2B44B',
  'oro hover': '#ECC363',
  'testo muted': '#52525B',
  carta: '#F3EEE6',
  linea: '#E5DFD5',
  spento: '#E4E4E7',
} as const;

export type NomeColore = keyof typeof colori;

function luminanza(esadecimale: string): number {
  const canali = [1, 3, 5]
    .map((i) => parseInt(esadecimale.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * canali[0] + 0.7152 * canali[1] + 0.0722 * canali[2];
}

export function contrasto(a: string, b: string): number {
  const [chiaro, scuro] = [luminanza(a), luminanza(b)].sort((x, y) => y - x);
  return (chiaro + 0.05) / (scuro + 0.05);
}

interface Coppia {
  testo: NomeColore;
  fondo: NomeColore;
  uso: string;
  soglia: 4.5 | 3;
}

export const coppie: Coppia[] = [
  { testo: 'antracite', fondo: 'avorio', uso: 'Titoli, testo e voci di menu su Avorio Caldo', soglia: 4.5 },
  { testo: 'antracite', fondo: 'bianco', uso: 'Titoli e testo su card bianche', soglia: 4.5 },
  { testo: 'porpora', fondo: 'avorio', uso: 'Eyebrow, link e accenti su Avorio Caldo', soglia: 4.5 },
  { testo: 'porpora', fondo: 'bianco', uso: 'Accenti e link su card bianche', soglia: 4.5 },
  { testo: 'testo muted', fondo: 'avorio', uso: 'Testo secondario su Avorio Caldo', soglia: 4.5 },
  { testo: 'testo muted', fondo: 'bianco', uso: 'Testo secondario su card bianche', soglia: 4.5 },
  { testo: 'avorio', fondo: 'porpora', uso: 'Pulsante primario su sfondi chiari', soglia: 4.5 },
  { testo: 'avorio', fondo: 'porpora hover', uso: 'Pulsante primario in hover', soglia: 4.5 },
  { testo: 'avorio', fondo: 'porpora deep', uso: 'Pulsante premuto e fasce porpora profondo', soglia: 4.5 },
  { testo: 'avorio', fondo: 'antracite', uso: 'Testo principale su Manifesto, Redditività e Footer', soglia: 4.5 },
  { testo: 'avorio', fondo: 'antracite soft', uso: 'Testo su card elevate in sezioni scure', soglia: 4.5 },
  { testo: 'oro', fondo: 'antracite', uso: 'Eyebrow, cifre e accenti Oro Ambra su Nero Antracite', soglia: 4.5 },
  { testo: 'oro', fondo: 'antracite soft', uso: 'Prezzo in evidenza e accenti Oro Ambra su card Piani', soglia: 4.5 },
  { testo: 'oro', fondo: 'porpora deep', uso: 'Accenti Oro Ambra su Porpora Deep (Setup e Migrazione)', soglia: 4.5 },
  { testo: 'oro', fondo: 'porpora', uso: 'Accenti Oro Ambra su Porpora', soglia: 4.5 },
  { testo: 'antracite', fondo: 'oro', uso: 'Pulsante CTA Oro Ambra su sfondi scuri', soglia: 4.5 },
  { testo: 'antracite', fondo: 'oro hover', uso: 'Pulsante CTA Oro Ambra in hover', soglia: 4.5 },
  { testo: 'testo muted', fondo: 'spento', uso: 'Pulsante disattivato', soglia: 4.5 },
];
