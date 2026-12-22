// Regole di abbinamento e contributi annui, presi dalle schede tecniche in /schede.
// Usato da index.html e da quote.test.js (node).

const ETA_MIN = 18;
const SALUS_MAX = 65; // Salus Care: "adesione entro il 66° anno di età non compiuto"; dai 66 anni compiuti → Golden Age
const OPERA_MAX = 67; // locandina Opera: "Età di ingresso max 67 anni"
// shortcut: Opera Senior proposta dai 68 anni perché le schede non indicano l'età, aggiornare quando MBA la conferma
const AUXILIUM_MAX = 70; // Auxilium: "entrata fino a 70 anni"

const QUOTE_A_PARTE = 'La scheda indica a parte quota associativa annua (25 €) e contributo per il regolamento associativo di base (40 €).';
const IMPRENDO_NOTA = 'Contributo annuo per ciascun dipendente, in adesione collettiva.';
const imprendoEstensioni = (nucleo, familiare) =>
  `${IMPRENDO_NOTA} Estensioni volontarie: ${nucleo} € l'anno per il nucleo da stato di famiglia, ${familiare} € per ogni familiare non a carico.`;
const AUXILIUM_NOTA = (single, familiare) =>
  `Contributi dei primi 10 anni; dall'11° anno ${single} € il single e ${familiare} € per ogni familiare. Quota associativa di 25 € a parte. Adesione fino a 70 anni.`;

const PRODOTTI = {
  salusCareA: {
    nome: 'Salus Care A',
    ente: 'Mutua MBA',
    scheda: 'schede/salus-care.pdf',
    formule: { single: 780, nucleo: 1368 },
    nota: QUOTE_A_PARTE,
    punti: [
      'Area ospedaliera fino a 50.000 € l\'anno per nucleo',
      'Alta diagnostica e terapie fino a 3.000 € l\'anno',
      'Ticket per visite e accertamenti fino a 750 € l\'anno',
      'Cure oncologiche fino a 1.500 € l\'anno',
      'Carenza di 150 giorni per malattia, nessuna per infortunio',
      'Patologie pregresse ricomprese dal quarto anno',
      'Adesione per tutta la vita',
    ],
  },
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
  salusCareC: {
    nome: 'Salus Care C',
    ente: 'Mutua MBA',
    scheda: 'schede/salus-care.pdf',
    formule: { single: 1620, nucleo: 2832 },
    nota: QUOTE_A_PARTE,
    punti: [
      'Area ospedaliera fino a 200.000 € l\'anno per nucleo',
      'Alta diagnostica e terapie fino a 6.000 € l\'anno',
      'Visite specialistiche e accertamenti fino a 3.500 € l\'anno',
      'Cure oncologiche fino a 2.750 € l\'anno',
      'Sostegno per non autosufficienza fino a 250 € al mese per 12 mesi',
      'Cure dentarie fino a 350 € e lenti fino a 200 € l\'anno',
      'Carenza di 150 giorni per malattia, nessuna per infortunio',
      'Patologie pregresse ricomprese dal quarto anno',
    ],
  },
  salusCareD: {
    nome: 'Salus Care D',
    ente: 'Mutua MBA',
    scheda: 'schede/salus-care.pdf',
    formule: { single: 2352, nucleo: 3984 },
    nota: QUOTE_A_PARTE,
    punti: [
      'Area ospedaliera fino a 300.000 € l\'anno per nucleo',
      'Alta diagnostica e terapie fino a 10.000 € l\'anno',
      'Visite specialistiche e accertamenti fino a 5.000 € l\'anno',
      'Cure oncologiche fino a 3.500 € l\'anno',
      'Sostegno per non autosufficienza fino a 250 € al mese per 18 mesi',
      'Cure dentarie fino a 500 € (1.000 € da infortunio) e lenti fino a 500 € l\'anno',
      'Carenza di 150 giorni per malattia, nessuna per infortunio',
      'Patologie pregresse ricomprese dal quarto anno',
    ],
  },
  goldenAgeA: {
    nome: 'Golden Age A',
    ente: 'Mutua MBA',
    scheda: 'schede/golden-age-a.pdf',
    formule: { single: 1644, nucleo: 2772 },
    nota: QUOTE_A_PARTE,
    punti: [
      'Area ospedaliera fino a 100.000 € l\'anno per nucleo',
      'Ricoveri con intervento fino a 50.000 € l\'anno',
      'Diaria di 200 € al giorno per i grandi interventi, fino a 90 giorni',
      'Alta diagnostica e terapie fino a 1.600 € l\'anno',
      'Visite specialistiche e accertamenti fino a 500 € l\'anno',
      'Infermiere e fisioterapista a domicilio dopo un intervento',
      'Cure oncologiche fino a 500 € l\'anno dal terzo anno',
    ],
  },
  goldenAgeB: {
    nome: 'Golden Age B',
    ente: 'Mutua MBA',
    scheda: 'schede/golden-age-b.pdf',
    formule: { single: 2448, nucleo: 4116 },
    nota: QUOTE_A_PARTE,
    punti: [
      'Area ospedaliera fino a 200.000 € l\'anno per nucleo',
      'Ricoveri con e senza intervento fino a 100.000 € l\'anno',
      'Diaria di 200 € al giorno per i grandi interventi, 300 € dal terzo anno',
      'Alta diagnostica e terapie fino a 2.750 € l\'anno',
      'Visite specialistiche e accertamenti fino a 1.500 € l\'anno',
      'Cure dentarie e fisioterapie da infortunio fino a 1.500 € l\'anno',
      'Sostegno per non autosufficienza di 200 € al mese per 18 mesi, dal terzo anno',
    ],
  },
  goldenAgeC: {
    nome: 'Golden Age C',
    ente: 'Mutua MBA',
    scheda: 'schede/golden-age-c.pdf',
    formule: { single: 3144, nucleo: 5136 },
    nota: QUOTE_A_PARTE,
    punti: [
      'Area ospedaliera fino a 300.000 € l\'anno per nucleo',
      'Ricoveri con e senza intervento fino a 150.000 € l\'anno',
      'Diaria di 250 € al giorno per i grandi interventi, aumentata del 50% dal secondo anno',
      'Alta diagnostica e terapie fino a 5.000 € l\'anno',
      'Visite specialistiche e accertamenti fino a 3.000 € l\'anno',
      'Cure dentarie fino a 550 € (1.500 € da infortunio) l\'anno',
      'Sostegno per non autosufficienza di 250 € al mese per 24 mesi, dal secondo anno',
    ],
  },
  operaSmart: {
    nome: 'Opera Smart',
    ente: 'Mutua MBA · Fondo Sanitario Mutua Nazionale',
    scheda: 'schede/opera-smart.pdf',
    formule: { single: 514, nucleo: 718 },
    nota: 'Il contributo include la quota associativa di 25 €.',
    punti: [
      'Ricoveri fino a 50.000 € l\'anno, 100.000 € per i grandi interventi chirurgici',
      'Indennità sostitutiva di 150 € al giorno per ricoveri nel SSN, fino a 60 giorni',
      'Alta diagnostica fino a 2.500 € l\'anno',
      'Visite specialistiche fino a 1.000 € l\'anno',
      'Sostegno per non autosufficienza di 200 € al mese per 24 mesi',
      'Carenza di 150 giorni',
      'Patologie pregresse ricomprese dal quarto anno',
    ],
  },
  operaPlus: {
    nome: 'Opera Plus',
    ente: 'Mutua MBA · Fondo Sanitario Mutua Nazionale',
    scheda: 'schede/opera-locandina.pdf',
    formule: { single: 754, nucleo: 1114 },
    nota: 'Il contributo include la quota associativa di 25 €. Dati dalla locandina Opera: non c\'è una scheda tecnica a sé.',
    punti: [
      'Ricoveri fino a 130.000 € l\'anno, 200.000 € per i grandi interventi chirurgici',
      'Indennità sostitutiva di 200 € al giorno per ricoveri nel SSN, fino a 90 giorni',
      'Alta diagnostica fino a 5.000 € l\'anno',
      'Visite specialistiche fino a 2.500 € l\'anno',
      'Cure dentarie fino a 250 € l\'anno',
      'Carenza di 120 giorni',
      'Patologie pregresse ricomprese dal quarto anno',
    ],
  },
  operaTop: {
    nome: 'Opera Top',
    ente: 'Mutua MBA · Fondo Sanitario Mutua Nazionale',
    scheda: 'schede/opera-top.pdf',
    formule: { single: 1750, nucleo: 2500 },
    nota: 'Il contributo include la quota associativa di 25 €.',
    punti: [
      'Ricoveri fino a 200.000 € l\'anno, 275.000 € per i grandi interventi chirurgici',
      'Indennità sostitutiva di 300 € al giorno per ricoveri nel SSN, fino a 120 giorni',
      'Alta diagnostica e terapie fino a 10.000 € l\'anno',
      'Visite specialistiche e accertamenti fino a 5.000 € l\'anno',
      'Cure dentarie fino a 500 €, da infortunio fino a 3.000 € l\'anno',
      'Carenza di 90 giorni',
      'Patologie pregresse escluse il primo anno, poi incluse al 25%, 50%, 75% e al 100% dal quinto anno',
    ],
  },
  operaSeniorPlus: {
    nome: 'Opera Senior Plus',
    ente: 'Mutua MBA · Fondo Sanitario Mutua Nazionale',
    scheda: 'schede/opera-senior-plus.pdf',
    formule: { single: 1210, nucleo: 1990 },
    nota: 'Il contributo include la quota associativa di 25 €.',
    punti: [
      'Ricoveri con intervento fino a 130.000 € l\'anno, 200.000 € per i grandi interventi chirurgici',
      'Alta diagnostica fino a 3.500 € l\'anno',
      'Visite specialistiche fino a 500 € l\'anno',
      'Sostegno per non autosufficienza di 200 € al mese per 24 mesi',
      'Carenza di 150 giorni',
      'Patologie pregresse ricomprese dal quarto anno',
    ],
  },
  operaSeniorPremium: {
    nome: 'Opera Senior Premium',
    ente: 'Mutua MBA · Fondo Sanitario Mutua Nazionale',
    scheda: 'schede/opera-senior-premium.pdf',
    formule: { single: 1978, nucleo: 2962 },
    nota: 'Il contributo include la quota associativa di 25 €.',
    punti: [
      'Ricoveri con o senza intervento fino a 180.000 € l\'anno, 250.000 € per i grandi interventi chirurgici',
      'Alta diagnostica fino a 6.000 € l\'anno',
      'Visite specialistiche fino a 1.500 € l\'anno',
      'Cure dentarie fino a 300 € l\'anno',
      'Sostegno per non autosufficienza di 250 € al mese per 30 mesi',
      'Carenza di 150 giorni',
      'Patologie pregresse escluse il primo anno, poi incluse al 25%, 50%, 75% e al 100% dal quinto anno',
    ],
  },
  auxiliumBase: {
    nome: 'Auxilium Base',
    ente: 'Mutua Nazionale · Fondo Auxilium',
    scheda: 'schede/auxilium-base.pdf',
    formule: { single: 288, 'ogni familiare in più': 120 },
    nota: AUXILIUM_NOTA(432, 150),
    punti: [
      'Rimborso delle spese di assistenza (badante, OSS, RSA) di 700 € al mese per 5 anni',
      'Adeguamento della casa fino a 2.000 € una tantum',
      'Contributo per il caregiver di 100 € al mese',
      'Carenza di 30 giorni per malattia, 180 per malattie antecedenti non note, 5 anni per Alzheimer e Parkinson',
    ],
  },
  auxiliumPlus: {
    nome: 'Auxilium Plus',
    ente: 'Mutua Nazionale · Fondo Auxilium',
    scheda: 'schede/auxilium-plus.pdf',
    formule: { single: 432, 'ogni familiare in più': 150 },
    nota: AUXILIUM_NOTA(540, 198),
    punti: [
      'Rimborso delle spese di assistenza di 1.200 € al mese per 5 anni',
      'Adeguamento della casa e ausili medici fino a 3.000 € ciascuno',
      'Inabilità temporanea al lavoro: 200 € al mese per 6 mesi',
      'Contributo per il caregiver di 150 € al mese',
      'Carenza di 30 giorni per malattia, 180 per malattie antecedenti non note, 5 anni per Alzheimer e Parkinson',
    ],
  },
  auxiliumPlatinum: {
    nome: 'Auxilium Platinum',
    ente: 'Mutua Nazionale · Fondo Auxilium',
    scheda: 'schede/auxilium-platinum.pdf',
    formule: { single: 540, 'ogni familiare in più': 198 },
    nota: AUXILIUM_NOTA(720, 270),
    punti: [
      'Rimborso delle spese di assistenza di 1.800 € al mese per 5 anni',
      'Adeguamento della casa fino a 4.000 € e ausili medici fino a 5.000 €',
      'Inabilità temporanea al lavoro: 300 € al mese per 12 mesi',
      'Contributo per il caregiver di 200 € al mese',
      'Carenza di 30 giorni per malattia, 180 per malattie antecedenti non note, 5 anni per Alzheimer e Parkinson',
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
  imprendoMedia: {
    nome: 'Imprendo Media',
    ente: 'Cassa Mutua MBA',
    scheda: 'schede/imprendo-media.pdf',
    formule: { single: 543, 'single + nucleo fiscalmente a carico': 991, 'single + nucleo da stato di famiglia': 1282 },
    nota: imprendoEstensioni(952, 537),
    punti: [
      'Grandi interventi chirurgici fino a 200.000 € l\'anno',
      'Ricoveri con intervento e day surgery fino a 100.000 € l\'anno',
      'Indennità sostitutiva di 80 € al giorno, fino a 80 giorni',
      'Alta diagnostica e terapie fino a 5.000 € l\'anno',
      'Cure oncologiche fino a 6.000 € l\'anno',
      'Cure dentarie fino a 600 € l\'anno',
      'Sostegno per non autosufficienza di 250 € al mese per 2 anni',
    ],
  },
  imprendoTop: {
    nome: 'Imprendo Top',
    ente: 'Cassa Mutua MBA',
    scheda: 'schede/imprendo-top.pdf',
    formule: { single: 1095, 'single + nucleo fiscalmente a carico': 1647, 'single + nucleo da stato di famiglia': 2222 },
    nota: imprendoEstensioni(1679, 977),
    punti: [
      'Grandi interventi chirurgici fino a 300.000 € l\'anno',
      'Ricoveri con intervento e day surgery fino a 150.000 € l\'anno',
      'Indennità sostitutiva di 100 € al giorno, fino a 100 giorni',
      'Alta diagnostica e terapie fino a 5.000 € l\'anno',
      'Visite specialistiche e accertamenti fino a 1.700 € l\'anno',
      'Cure dentarie fino a 1.700 € l\'anno',
      'Sostegno per non autosufficienza di 500 € al mese per 2 anni',
    ],
  },
  imprendoExtra: {
    nome: 'Imprendo Extra',
    ente: 'Cassa Mutua MBA',
    scheda: 'schede/imprendo-extra.pdf',
    formule: { single: 1476, 'single + nucleo fiscalmente a carico': 2242, 'single + nucleo da stato di famiglia': 2845 },
    nota: imprendoEstensioni(2157, 1171),
    punti: [
      'Grandi interventi chirurgici fino a 500.000 € l\'anno',
      'Ricoveri con intervento e day surgery fino a 250.000 € l\'anno',
      'Indennità sostitutiva di 100 € al giorno, fino a 150 giorni',
      'Alta diagnostica e terapie fino a 6.000 € l\'anno',
      'Visite specialistiche e accertamenti fino a 2.800 € l\'anno',
      'Cure dentarie fino a 2.500 € e lenti fino a 600 € l\'anno',
      'Sostegno per non autosufficienza di 500 € al mese per 2 anni',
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
// Ritorna { esito: 'ok', gruppi: [{ titolo, proposte: [{ id, formule }] }] } oppure { esito: 'fuori_eta' }.
// Le fasce di una linea sono in ordine di contributo: il collaboratore sceglie con il cliente.
function preventivo(r) {
  if (r.tipo === 'azienda') {
    return ok([gruppo('Imprendo · adesione collettiva per i dipendenti',
      ['imprendoBase', 'imprendoMedia', 'imprendoPlus', 'imprendoTop', 'imprendoExtra'])]);
  }
  if (r.tipo === 'cooperativa') return ok([gruppo('Cooperando · soci lavoratori', ['cooperando120'])]);

  const eta = Number(r.eta);
  if (!Number.isInteger(eta) || eta < ETA_MIN) return { esito: 'fuori_eta' };

  const nucleo = r.famiglia === 'nucleo';
  const pubblico = r.settore === 'pubblico' && r.mansione === 'dipendente';
  let principale;
  if (pubblico && eta <= OPERA_MAX) principale = gruppo('Opera · dipendenti pubblici', ['operaSmart', 'operaPlus', 'operaPremium', 'operaTop'], nucleo);
  else if (pubblico) principale = gruppo('Opera Senior · dipendenti pubblici', ['operaSeniorPlus', 'operaSeniorPremium'], nucleo);
  else if (eta <= SALUS_MAX) principale = gruppo('Salus Care · privati', ['salusCareA', 'salusCareB', 'salusCareC', 'salusCareD'], nucleo);
  else principale = gruppo('Golden Age · dai 66 anni compiuti', ['goldenAgeA', 'goldenAgeB', 'goldenAgeC'], nucleo);

  const gruppi = [principale];
  if (eta <= AUXILIUM_MAX) {
    gruppi.push(gruppo('Auxilium · da affiancare, per la non autosufficienza (long term care)',
      ['auxiliumBase', 'auxiliumPlus', 'auxiliumPlatinum'], nucleo));
  }
  return ok(gruppi);
}

// nucleo undefined = tutte le formule (aziende, cooperative); altrimenti solo quella del cliente.
// Auxilium con nucleo mostra single + contributo per ogni familiare.
function gruppo(titolo, ids, nucleo) {
  return { titolo, proposte: ids.map((id) => {
    const f = PRODOTTI[id].formule;
    if (nucleo === undefined || (nucleo && !('nucleo' in f))) return { id, formule: f };
    const chiave = nucleo ? 'nucleo' : 'single';
    return { id, formule: { [chiave]: f[chiave] } };
  }) };
}

function ok(gruppi) { return { esito: 'ok', gruppi }; }

// Modalità di pagamento: numero di rate l'anno.
const PAGAMENTI = { annuale: 1, semestrale: 2, trimestrale: 4, mensile: 12 };

// Senza useGrouping 'always' l'italiano scrive 1116; i centesimi solo quando servono.
const euro = (n) => n.toLocaleString('it-IT', { useGrouping: 'always', minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }) + ' €';

// shortcut: rate in parti uguali arrotondate al centesimo, senza maggiorazioni di frazionamento; aggiornare se MBA ne prevede
function rata(annuo, modalita) { return Math.round((annuo * 100) / PAGAMENTI[modalita]) / 100; }

function testoPagamento(annuo, modalita) {
  const r = euro(rata(annuo, modalita));
  if (modalita === 'semestrale') return `2 rate semestrali da ${r}`;
  if (modalita === 'trimestrale') return `4 rate trimestrali da ${r}`;
  if (modalita === 'mensile') {
    return `12 mensilità da ${r}: primo pagamento con bonifico di ${euro(rata(annuo, modalita) * 3)} (prime 3 mensilità), poi addebito SEPA di ${r} al mese dal 4° mese`;
  }
  return 'in un\'unica soluzione annuale';
}

const destinatario = 'assicurazionipititto@gmail.com';
const emailValida = v => /^[\w.+%-]+@[\w.-]+\.[a-z]{2,}$/i.test(v) && !v.includes('..');
function cellulareValido(numero) {
  const n = numero.replace(/[ .()-]/g, '').replace(/^00/, '+');
  return /^(?:\+39)?3\d{8,9}$/.test(n) || /^\+(?!39)[1-9]\d{7,14}$/.test(n);
}

// Ricostruisce anche sul server la proposta, senza fidarsi degli importi del browser.
function richiesta(r) {
  if (!r || r.privacy !== 'on' || r.website ||
      !['persona', 'azienda', 'cooperativa'].includes(r.tipo) ||
      typeof r.pagamento !== 'string' || !Object.hasOwn(PAGAMENTI, r.pagamento)) return null;
  const campi = { nome: 'Nome e cognome', email: 'Email', cellulare: 'Cellulare',
    professione: 'Professione', tipo: 'Copertura per' };
  if (r.tipo === 'persona') {
    if (!['pubblico','privato'].includes(r.settore) ||
        !['dipendente','imprenditore','professionista'].includes(r.mansione) ||
        !['single','nucleo'].includes(r.famiglia) || !/^\d{2,3}$/.test(r.eta) || +r.eta > 120) return null;
    Object.assign(campi, { eta: 'Età', citta: 'Residenza', settore: 'Settore', mansione: 'Mansione', famiglia: 'Famiglia' });
  }
  if (Object.keys(campi).some(k => typeof r[k] !== 'string' || !r[k].trim() ||
      r[k].length > (k === 'email' ? 254 : 100) || /[\x00-\x1f\x7f]/.test(r[k]))) return null;
  if (!emailValida(r.email) || !cellulareValido(r.cellulare)) return null;
  const p = preventivo(r).gruppi?.flatMap(g => g.proposte).find(p => p.id === r.prodotto);
  if (!p) return null;
  const prodotto = PRODOTTI[p.id];
  const subject = 'Richiesta MBA | ' + prodotto.nome + ' | ' + r.nome.trim();
  const text = [
    'Vorrei essere ricontattato per ' + prodotto.ente + ' · ' + prodotto.nome + '.', '',
    ...Object.entries(campi).map(([k, label]) => label + ': ' + r[k].trim()), '',
    'Pagamento: ' + r.pagamento,
    ...Object.entries(p.formule).map(([k,v]) => k + ': ' + euro(v) + ' annui · ' + testoPagamento(v, r.pagamento)),
    prodotto.nota, '', 'Preventivatore MBA · Assicurazioni Pititto', 'Presa visione dell’informativa privacy.'
  ].join('\n');
  return { subject, text };
}

if (typeof module !== 'undefined') module.exports = { preventivo, PRODOTTI, ETA_MIN, rata, testoPagamento, richiesta, destinatario };
