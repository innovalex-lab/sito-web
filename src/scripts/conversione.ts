// Stato delle conversioni in questo browser, condiviso da Diagnosi, Audit e finestra all'uscita.
// Dopo un invio riuscito (Diagnosi o Audit) la finestra all'uscita e la barra su telefono non compaiono più.
import { leadMagnet } from '../content/lead-magnet';

const k = leadMagnet.chiavi;

// localStorage può non esserci (navigazione privata di alcuni browser, cookie bloccati): mai un errore in pagina.
function leggi(chiave: string): number {
  try {
    return Number(localStorage.getItem(chiave)) || 0;
  } catch {
    return 0;
  }
}

function scrivi(chiave: string, valore: number) {
  try {
    localStorage.setItem(chiave, String(valore));
  } catch {
    /* niente: vale solo per questa visita */
  }
}

let convertitoOra = false;

export function segnaConvertito() {
  convertitoOra = true;
  scrivi(k.convertitoIl, Date.now());
  document.dispatchEvent(new CustomEvent('innovalex:convertito'));
}

export const giaConvertito = () => convertitoOra || leggi(k.convertitoIl) > 0;
export const ultimaComparsa = () => leggi(k.mostrataIl);
export const segnaComparsa = () => scrivi(k.mostrataIl, Date.now());
