// Regole di abbinamento e contributi annui, presi dalle schede tecniche in /schede.
// Usato da index.html e da quote.test.js (node).

// Salus Care: "adesione entro il 66° anno di età non compiuto". Roberto parla di under 66/68: da confermare.
const ETA_MIN = 18;
const ETA_MAX = 65;

const PRODOTTI = {
  salusCareB: {
    nome: 'Salus Care B',
    ente: 'Mutua MBA',
    scheda: 'schede/salus-care.pdf',
    formule: { single: 1116, nucleo: 1956 },
    // shortcut: non sommati al contributo perché la scheda non dice se sono inclusi, sommare quando Roberto conferma
    nota: 'La scheda indica a parte quota associativa annua (25 €) e contributo per il regolamento associativo di base (40 €).',
    punti: [
      'Area ospedaliera fino a 100.000 € l\'anno per nucleo',
      'Alta diagnostica e terapie fino a 3.000 € l\'anno',
      'Visite specialistiche e accertamenti fino a 1.750 € l\'anno',
      'Cure oncologiche fino a 1.500 € l\'anno',
      'Sostegno per non autosufficienza fino a 200 € al mese per 12 mesi',
      'Carenza di 150 giorni per malattia, nessuna per infortunio',
      'Patologie pregresse ricomprese dal quarto anno',
      'Adesione per tutta la vita',
    ],
  },
  operaPremium: {
    nome: 'Opera Premium',
    ente: 'Mutua MBA · Fondo Sanitario Mutua Nazionale',
    scheda: 'schede/opera-premium.pdf',
    formule: { single: 994, nucleo: 1486 },
    nota: 'Il contributo include la quota associativa di 25 €.',
    punti: [
      'Ricoveri fino a 180.000 € l\'anno, 250.000 € per i grandi interventi chirurgici',
      'Indennità sostitutiva di 300 € al giorno per ricoveri nel SSN, fino a 120 giorni',
      'Alta diagnostica e terapie fino a 7.500 € l\'anno',
      'Visite specialistiche e accertamenti fino a 3.500 € l\'anno',
      'Cure dentarie da infortunio fino a 2.500 € l\'anno',
      'Carenza di 100 giorni',
      'Patologie pregresse escluse il primo anno, poi incluse al 25%, 50%, 75% e al 100% dal quinto anno',
    ],
  },
  imprendoBase: {
    nome: 'Imprendo Base',
    ente: 'Cassa Mutua MBA',
    scheda: 'schede/imprendo-base.pdf',
    formule: { single: 250, 'single + nucleo fiscalmente a carico': 466, 'single + nucleo da stato di famiglia': 599 },
    nota: 'Contributo annuo per ciascun dipendente, in adesione collettiva.',
    punti: [
      'Grandi interventi chirurgici fino a 150.000 € l\'anno',
      'Alta diagnostica e terapie fino a 5.000 € l\'anno',
      'Cure oncologiche fino a 3.000 € l\'anno',
      'Cure dentarie fino a 450 € l\'anno',
    ],
  },
  imprendoPlus: {
    nome: 'Imprendo Plus',
    ente: 'Cassa Mutua MBA',
    scheda: 'schede/imprendo-plus.pdf',
    formule: { single: 734, 'single + nucleo fiscalmente a carico': 1304, 'single + nucleo da stato di famiglia': 1611 },
    nota: 'Contributo annuo per ciascun dipendente, in adesione collettiva.',
    punti: [
      'Grandi interventi chirurgici fino a 200.000 € l\'anno',
      'Ricoveri con intervento, day surgery e ricoveri senza intervento',
      'Alta diagnostica e terapie fino a 5.000 € l\'anno',
      'Visite specialistiche e accertamenti fino a 1.000 € l\'anno',
      'Cure oncologiche fino a 6.000 € l\'anno',
      'Cure dentarie fino a 1.200 € l\'anno',
    ],
  },
  cooperando120: {
    nome: 'Cooperando 120',
    ente: 'Cassa Mutua MBA',
    scheda: 'schede/cooperando-120.pdf',
    formule: { single: 120, 'single + nucleo': 345 },
    nota: 'Contributo annuo per ciascun socio lavoratore; il nucleo aggiunge 225 € ai 120 € del single.',
    punti: [
      'Area ospedaliera fino a 50.000 € l\'anno',
      'Alta diagnostica e terapie fino a 6.200 € l\'anno',
      'Visite specialistiche e accertamenti fino a 800 € l\'anno',
      'Pacchetto maternità fino a 900 € per evento',
      'Cure dentarie fino a 600 € l\'anno',
    ],
  },
};

// risposte: { tipo: 'persona'|'azienda'|'cooperativa', eta, settore: 'pubblico'|'privato',
//             mansione: 'dipendente'|'imprenditore'|'professionista', famiglia: 'single'|'nucleo' }
// Ritorna { esito: 'ok', proposte: [{ id, formule }] } oppure { esito: 'fuori_eta' }.
function preventivo(r) {
  if (r.tipo === 'azienda') return ok(['imprendoBase', 'imprendoPlus']);
  if (r.tipo === 'cooperativa') return ok(['cooperando120']);

  const eta = Number(r.eta);
  if (!Number.isInteger(eta) || eta < ETA_MIN || eta > ETA_MAX) return { esito: 'fuori_eta' };

  const id = r.settore === 'pubblico' && r.mansione === 'dipendente' ? 'operaPremium' : 'salusCareB';
  const famiglia = r.famiglia === 'nucleo' ? 'nucleo' : 'single';
  return { esito: 'ok', proposte: [{ id, formule: { [famiglia]: PRODOTTI[id].formule[famiglia] } }] };
}

function ok(ids) {
  return { esito: 'ok', proposte: ids.map((id) => ({ id, formule: PRODOTTI[id].formule })) };
}

if (typeof module !== 'undefined') module.exports = { preventivo, PRODOTTI, ETA_MIN, ETA_MAX };
