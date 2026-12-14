// node quote.test.js
const assert = require('node:assert/strict');
const { preventivo } = require('./quote.js');

const persona = (extra) => preventivo({ tipo: 'persona', eta: 40, settore: 'privato', mansione: 'dipendente', famiglia: 'single', ...extra });
const unica = (r) => { assert.equal(r.esito, 'ok'); assert.equal(r.proposte.length, 1); return r.proposte[0]; };

// Privati -> Salus Care B
assert.deepEqual(unica(persona()), { id: 'salusCareB', formule: { single: 1116 } });
assert.deepEqual(unica(persona({ famiglia: 'nucleo' })), { id: 'salusCareB', formule: { nucleo: 1956 } });
assert.equal(unica(persona({ mansione: 'imprenditore' })).id, 'salusCareB');
assert.equal(unica(persona({ mansione: 'professionista', settore: 'pubblico' })).id, 'salusCareB');

// Dipendenti pubblici -> Opera Premium
assert.deepEqual(unica(persona({ settore: 'pubblico' })), { id: 'operaPremium', formule: { single: 994 } });
assert.deepEqual(unica(persona({ settore: 'pubblico', famiglia: 'nucleo' })), { id: 'operaPremium', formule: { nucleo: 1486 } });

// Limiti di età
assert.equal(persona({ eta: 65 }).esito, 'ok');
assert.equal(persona({ eta: 66 }).esito, 'fuori_eta');
assert.equal(persona({ eta: 17 }).esito, 'fuori_eta');
assert.equal(persona({ eta: '' }).esito, 'fuori_eta');
assert.equal(persona({ eta: '40' }).esito, 'ok');

// Aziende -> Imprendo Base e Plus, tutte le formule
const az = preventivo({ tipo: 'azienda' });
assert.deepEqual(az.proposte.map((p) => p.id), ['imprendoBase', 'imprendoPlus']);
assert.deepEqual(Object.values(az.proposte[0].formule), [250, 466, 599]);
assert.deepEqual(Object.values(az.proposte[1].formule), [734, 1304, 1611]);

// Cooperative -> Cooperando 120
assert.deepEqual(unica(preventivo({ tipo: 'cooperativa' })).formule, { single: 120, 'single + nucleo': 345 });

console.log('ok');
