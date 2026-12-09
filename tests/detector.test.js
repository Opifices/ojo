// Run with: node --test tests/
// Every message here is synthetic.
const test = require('node:test');
const assert = require('node:assert/strict');
const Ojo = require('../src/detector.js');
const EXAMPLES = require('../src/examples.js');

const ids = (r) => r.signals.map((s) => s.id).sort();

test('family "new number" scam is high risk and points to calling the old number', () => {
  const r = Ojo.analyze(EXAMPLES.es[0].text);
  assert.equal(r.level, 'high');
  for (const id of ['new_number', 'money_request', 'urgency', 'secrecy']) assert.ok(ids(r).includes(id), id);
  assert.equal(r.nextStep, 'family');
});

test('fake package notice is high risk and flags the look-alike link', () => {
  const r = Ojo.analyze(EXAMPLES.es[1].text);
  assert.equal(r.level, 'high');
  assert.ok(ids(r).includes('link_suspicious'));
  assert.ok(ids(r).includes('personal_data'), 'actualice sus datos');
  assert.deepEqual(r.links[0].reasons.sort(), ['lookalike', 'tld']);
});

test('fake bank alert asking for a code is high risk and the step is about codes', () => {
  const r = Ojo.analyze(EXAMPLES.es[2].text);
  assert.equal(r.level, 'high');
  assert.ok(ids(r).includes('code_request'));
  assert.equal(r.nextStep, 'code');
});

test('a real verification code that says "do not share it" is not treated as a code request', () => {
  for (const lang of ['es', 'en']) {
    const r = Ojo.analyze(EXAMPLES[lang][3].text);
    assert.equal(r.level, 'low', lang);
    assert.ok(!ids(r).includes('code_request'), lang);
  }
});

test('English versions of the examples get the same verdicts', () => {
  const expected = ['high', 'high', 'high', 'low'];
  EXAMPLES.en.forEach((ex, i) => assert.equal(Ojo.analyze(ex.text).level, expected[i], ex.label));
});

test('everyday messages have no signals', () => {
  const normal = [
    'Hola, ¿nos vemos mañana a las 5 en el café?',
    'Feliz cumpleaños abuela, te quiero mucho',
    'Tu cita con el dentista es el martes 10 a las 3 pm. Responde SI para confirmar.',
    'Ya llegué a la casa, gracias por todo',
    'See you at church on Sunday!'
  ];
  for (const m of normal) assert.equal(Ojo.analyze(m).signals.length, 0, m);
});

test('a "you received a transfer" bank notice is not a money request', () => {
  const r = Ojo.analyze('Banco: Recibiste una transferencia de $500 de Juan.');
  assert.ok(!ids(r).includes('money_request'));
  assert.equal(r.level, 'low');
});

test('accents and capitals do not hide signals', () => {
  const r = Ojo.analyze('ES URGENTE, ENVÍAME EL CÓDIGO QUE TE LLEGÓ');
  assert.ok(ids(r).includes('urgency'));
  assert.ok(ids(r).includes('code_request'));
});

test('highlights point at the right words in the original text', () => {
  const text = 'Hola mamá, este es mi número nuevo';
  const r = Ojo.analyze(text);
  const seg = r.segments.find((s) => s.signal === 'new_number');
  assert.ok(seg);
  assert.equal(seg.text, 'este es mi número nuevo');
  assert.equal(r.segments.map((s) => s.text).join(''), text, 'segments rebuild the message exactly');
});

test('every signal gets a visible tag, even when a stronger one covers it', () => {
  const r = Ojo.analyze(EXAMPLES.es[1].text);
  const tags = r.segments.flatMap((s) => s.tags).sort((a, b) => a - b);
  assert.deepEqual(tags, r.signals.map((s) => s.number));
});

test('link checks', () => {
  assert.deepEqual(Ojo.analyzeLink('bit.ly/abc').reasons, ['shortener']);
  assert.deepEqual(Ojo.analyzeLink('http://192.168.10.4/login').reasons, ['ip']);
  assert.deepEqual(Ojo.analyzeLink('https://www.usps.com/tracking').reasons, []);
  assert.deepEqual(Ojo.analyzeLink('https://amazon.com.mx/pedidos').reasons, []);
  assert.deepEqual(Ojo.analyzeLink('https://bbva-seguridad.com/acceso').reasons, ['lookalike']);
  assert.deepEqual(Ojo.analyzeLink('xn--pypal-4ve.com').reasons, ['punycode']);
});

test('an e-mail address is not reported as a link', () => {
  const r = Ojo.analyze('Escríbeme a maria.lopez@gmail.com cuando puedas');
  assert.equal(r.links.length, 0);
});

test('gift cards plus a short link is high risk', () => {
  const r = Ojo.analyze('Felicidades! Ganaste una tarjeta de regalo de Walmart por $500. Reclama tu premio aquí: bit.ly/premio-500');
  assert.equal(r.level, 'high');
  assert.ok(ids(r).includes('gift_cards'));
  assert.ok(ids(r).includes('prize'));
});

test('remote access requests are caught', () => {
  const r = Ojo.analyze('Soporte técnico: descargue la aplicación AnyDesk para revisar su computadora');
  assert.ok(ids(r).includes('remote_access'));
  assert.equal(r.nextStep, 'remote');
});

test('empty and very long input are handled', () => {
  assert.equal(Ojo.analyze('').signals.length, 0);
  assert.equal(Ojo.analyze(null).level, 'low');
  const long = 'a '.repeat(4000);
  const r = Ojo.analyze(long);
  assert.equal(r.truncated, true);
  assert.equal(r.text.length, Ojo.MAX_LENGTH);
});
