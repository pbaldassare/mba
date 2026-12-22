import assert from 'node:assert/strict';
import quote from './quote.js';
import { onRequest } from './richiesta.mjs';
const data = { nome:'Mario Rossi', email:'mario@example.org', cellulare:'+39 333 1234567',
  tipo:'persona', professione:'Impiegato', eta:'41', citta:'Roma', famiglia:'nucleo',
  settore:'privato', mansione:'dipendente', pagamento:'trimestrale', prodotto:'salusCareB', privacy:'on', token:'test' };
const env = {RESEND_API_KEY:'fake', RESEND_FROM:'test@example.org', TURNSTILE_SECRET_KEY:'test', TURNSTILE_SITE_KEY:'public'};
const origin = 'https://example.org';
const send = (extra={}, config=env) => {
  const body = JSON.stringify({...data,...extra});
  return onRequest({env:config,request:new Request(origin+'/api/richiesta',{method:'POST',body,
    headers:{origin,'content-type':'application/json','content-length':String(Buffer.byteLength(body))}})});
};
let calls = 0;
global.fetch = async (url, opts) => {
  calls++;
  if (url.includes('siteverify')) return Response.json({success:true,hostname:'example.org',action:'richiesta'});
  assert.equal(url,'https://api.resend.com/emails');
  const msg = JSON.parse(opts.body);
  assert.deepEqual(msg.to,['assicurazionipititto@gmail.com']);
  assert.equal(msg.reply_to,data.email);
  assert.match(msg.text,/1\.956 € annui · 4 rate trimestrali da 489 €/);
  return Response.json({id:'fake'});
};
for (const extra of [{email:''},{cellulare:'123'},{privacy:''},{nome:'A\nB'},{prodotto:'operaTop'},{website:'spam'},{token:''}])
  assert.equal((await send(extra)).status,400);
assert.equal((await send({},{})).status,503);
assert.equal(calls,0);
assert.equal((await send({importo:1,to:'other@example.org'})).status,200);
assert.equal(calls,2);
global.fetch = async () => Response.json({success:false});
assert.equal((await send()).status,403);
global.fetch = async () => { throw Error(); };
assert.equal((await send()).status,502);
assert.match(quote.richiesta({...data,tipo:'azienda',prodotto:'imprendoBase'}).text,/250 €/);
console.log('Richieste OK');
