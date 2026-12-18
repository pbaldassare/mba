// node quote.test.js
const assert = require('node:assert/strict');
const { preventivo, PRODOTTI, rata, testoPagamento } = require('./quote.js');

const persona = (extra) => preventivo({ tipo: 'persona', eta: 40, settore: 'privato', mansione: 'dipendente', famiglia: 'single', ...extra });
const ids = (g) => g.proposte.map((p) => p.id);
const linee = (r) => { assert.equal(r.esito, 'ok'); return r.gruppi.map(ids); };
const cifre = (g) => g.proposte.map((p) => Object.values(p.formule));

const SALUS = ['salusCareA', 'salusCareB', 'salusCareC', 'salusCareD'];
const GOLDEN = ['goldenAgeA', 'goldenAgeB', 'goldenAgeC'];
const OPERA = ['operaSmart', 'operaPlus', 'operaPremium', 'operaTop'];
const SENIOR = ['operaSeniorPlus', 'operaSeniorPremium'];
const AUX = ['auxiliumBase', 'auxiliumPlus', 'auxiliumPlatinum'];

// Privati under 66 -> Salus Care A-D + Auxilium
assert.deepEqual(linee(persona()), [SALUS, AUX]);
assert.deepEqual(cifre(persona().gruppi[0]), [[780], [1116], [1620], [2352]]);
assert.deepEqual(cifre(persona({ famiglia: 'nucleo' }).gruppi[0]), [[1368], [1956], [2832], [3984]]);
assert.deepEqual(persona({ famiglia: 'nucleo' }).gruppi[0].proposte[1], { id: 'salusCareB', formule: { nucleo: 1956 } });
assert.deepEqual(linee(persona({ mansione: 'imprenditore' })), [SALUS, AUX]);
assert.deepEqual(linee(persona({ mansione: 'professionista', settore: 'pubblico' })), [SALUS, AUX]);

// Privati dai 66 anni compiuti -> Golden Age; Auxilium fino a 70
assert.deepEqual(linee(persona({ eta: 65 })), [SALUS, AUX]);
assert.deepEqual(linee(persona({ eta: 66 })), [GOLDEN, AUX]);
assert.deepEqual(linee(persona({ eta: 70 })), [GOLDEN, AUX]);
assert.deepEqual(linee(persona({ eta: 71 })), [GOLDEN]);
assert.deepEqual(cifre(persona({ eta: 80, famiglia: 'nucleo' }).gruppi[0]), [[2772], [4116], [5136]]);

// Auxilium: single solo il titolare, nucleo anche il contributo per familiare
assert.deepEqual(cifre(persona().gruppi[1]), [[288], [432], [540]]);
assert.deepEqual(cifre(persona({ famiglia: 'nucleo' }).gruppi[1]), [[288, 120], [432, 150], [540, 198]]);

// Dipendenti pubblici fino a 67 -> Opera; oltre -> Opera Senior
const pub = (extra) => persona({ settore: 'pubblico', ...extra });
assert.deepEqual(linee(pub()), [OPERA, AUX]);
assert.deepEqual(cifre(pub().gruppi[0]), [[514], [754], [994], [1750]]);
assert.deepEqual(cifre(pub({ famiglia: 'nucleo' }).gruppi[0]), [[718], [1114], [1486], [2500]]);
assert.deepEqual(linee(pub({ eta: 67 })), [OPERA, AUX]);
assert.deepEqual(linee(pub({ eta: 68 })), [SENIOR, AUX]);
assert.deepEqual(cifre(pub({ eta: 75, famiglia: 'nucleo' }).gruppi[0]), [[1990], [2962]]);

// Età non valide
assert.equal(persona({ eta: 17 }).esito, 'fuori_eta');
assert.equal(persona({ eta: '' }).esito, 'fuori_eta');
assert.equal(persona({ eta: '40' }).esito, 'ok');

// Aziende -> Imprendo, tutte le formule, in ordine di contributo
const az = preventivo({ tipo: 'azienda' });
assert.deepEqual(linee(az), [['imprendoBase', 'imprendoMedia', 'imprendoPlus', 'imprendoTop', 'imprendoExtra']]);
assert.deepEqual(cifre(az.gruppi[0]), [[250, 466, 599], [543, 991, 1282], [734, 1304, 1611], [1095, 1647, 2222], [1476, 2242, 2845]]);

// Cooperative -> Cooperando 120
assert.deepEqual(preventivo({ tipo: 'cooperativa' }).gruppi[0].proposte, [{ id: 'cooperando120', formule: { single: 120, 'single + nucleo': 345 } }]);

// Ogni prodotto ha i campi che la pagina usa
for (const [id, p] of Object.entries(PRODOTTI)) {
  for (const k of ['nome', 'ente', 'scheda', 'formule', 'nota', 'punti']) assert.ok(p[k], `${id}.${k}`);
}

// Modalità di pagamento
assert.equal(rata(1116, 'annuale'), 1116);
assert.equal(rata(1116, 'semestrale'), 558);
assert.equal(rata(1956, 'trimestrale'), 489);
assert.equal(rata(1116, 'mensile'), 93);
assert.equal(rata(994, 'mensile'), 82.83);
assert.equal(testoPagamento(1116, 'annuale'), "in un'unica soluzione annuale");
assert.equal(testoPagamento(1956, 'trimestrale'), '4 rate trimestrali da 489 €');
assert.equal(testoPagamento(1116, 'mensile'), '12 mensilità da 93 €: primo pagamento con bonifico di 279 € (prime 3 mensilità), poi addebito SEPA di 93 € al mese dal 4° mese');
assert.match(testoPagamento(994, 'mensile'), /da 82,83 €: .* bonifico di 248,49 €/);
assert.match(testoPagamento(2845, 'semestrale'), /da 1\.422,50 €/);

console.log('ok');
