/*
 * Ojo detector: finds common scam signals in a text message.
 * Runs entirely on the device. No network calls, no storage.
 * Works in the browser (window.OjoDetector) and in Node (module.exports).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OjoDetector = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var VERSION = '1.0.0';
  var MAX_LENGTH = 5000;

  /* ---------- Text normalization with an index map back to the original ---------- */

  // Lowercase, strip accents (á->a, ñ->n) and unify quotes, keeping a map
  // from every normalized character to its position in the original text.
  function normalize(text) {
    var norm = '';
    var map = [];
    var i = 0;
    for (var ch of text) {
      var n = ch.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
      n = n.replace(/[‘’´`]/g, "'").replace(/[“”«»]/g, '"');
      for (var k = 0; k < n.length; k++) { norm += n[k]; map.push(i); }
      i += ch.length;
    }
    map.push(text.length);
    return { norm: norm, map: map };
  }

  // Words like "no", "never" just before a match flip its meaning:
  // "No compartas este código" is advice, not a request.
  var NEGATION = /(^|[^a-z])(no|nunca|jamas|never|not|don'?t|do not|ni)\s+((lo|la|le|se|te|me|this|the|your|it|with|anyone)\s+){0,2}$/;
  function isNegated(norm, index) {
    var before = norm.slice(Math.max(0, index - 24), index);
    return NEGATION.test(before);
  }

  /* ---------- Rules ---------- */
  // Patterns run on normalized text (lowercase, no accents).
  // weight: how strongly the signal points to a scam (1 = mild, 5 = very strong).

  var RULES = [
    {
      id: 'code_request', weight: 5, negatable: true,
      patterns: [
        /\b(envia(me|nos|lo)?|mand[ae](me|nos|lo)?|pasa(me|nos)|di(me|ganos|nos)|da(me|nos)|compart[ae](me|nos|lo)|reenvi[ae](me|nos|lo)?|dict[ae](me|nos)?|proporcion[ae](me|nos)|indica(me|nos)|escrib[ae](me|nos)|respond[ae]r?\s+con)\b[^.?!\n]{0,40}?\b(codigo|clave|pin|nip|contrasena|token|otp)\b/g,
        /\b(codigo|clave|pin|token)\b[^.?!\n]{0,30}?\bque\s+(te|le|les)\s+(llego|llegara|llegue|enviamos|mandamos|enviaron|mandaron|acaba\s+de\s+llegar)\b/g,
        /\b(send|tell|give|share|forward|read|text)\s+(me|us)?\s*(the|your|that)?\s*(\d+[- ]digit\s+)?(verification\s+)?(code|pin|password|passcode|otp)\b/g,
        /\breply\s+with\s+(the|your)?\s*(code|pin|password)\b/g,
        /\b(code|pin)\b[^.?!\n]{0,25}?\b(we|i)\s+(just\s+)?sent\s+(you|to\s+you)\b/g
      ]
    },
    {
      id: 'remote_access', weight: 4, negatable: true,
      patterns: [
        /\b(anydesk|teamviewer|quick\s?support|rustdesk|ultraviewer)\b/g,
        /\b(descarga|descargue|instala|instale|baja|download|install)\b[^.?!\n]{0,30}?\b(app|aplicacion|programa|apk|archivo|application)\b/g
      ]
    },
    {
      id: 'new_number', weight: 3,
      patterns: [
        /\b(cambie\s+de\s+(numero|celular|telefono|cel|movil)|(este\s+es\s+mi\s+|es\s+mi\s+|mi\s+)?(nuevo\s+numero|numero\s+nuevo)|se\s+me\s+(cayo|rompio|perdio|mojo|descompuso)\s+(el\s+|mi\s+)?(celular|telefono|cel|movil)|perdi\s+(el\s+|mi\s+)?(celular|telefono|cel|movil)|me\s+robaron\s+(el\s+|mi\s+)?(celular|telefono|cel|movil)|guarda\s+(este|mi)\s+(numero|nuevo))\b/g,
        /\b(new\s+number|my\s+new\s+phone|lost\s+my\s+phone|broke\s+my\s+phone|changed\s+my\s+number|phone\s+(broke|is\s+broken)|dropped\s+my\s+phone)\b/g
      ]
    },
    {
      id: 'secrecy', weight: 3,
      patterns: [
        /\b(no\s+(le|se\s+lo|lo)\s+(digas|cuentes|comentes|avises)|no\s+(digas|cuentes)\s+nada|es\s+(un\s+)?secreto|entre\s+(tu\s+y\s+yo|nosotros)|que\s+no\s+se\s+entere)\b/g,
        /\b(don'?t\s+tell\s+(anyone|anybody|mom|dad|mum)|keep\s+(this|it)\s+(between\s+us|secret|quiet))\b/g
      ]
    },
    {
      id: 'gift_cards', weight: 3,
      patterns: [
        /\b(tarjetas?\s+de\s+regalo|gift\s?cards?|tarjetas?\s+(de\s+)?(google\s+play|itunes|apple|amazon|steam|walmart|target)|(google\s+play|itunes|steam)\s+cards?)\b/g
      ]
    },
    {
      id: 'money_request', weight: 3, negatable: true,
      // "Recibiste una transferencia" is a normal bank notice, not a request.
      skipIf: /(recibiste|recibio|has\s+recibido|ha\s+recibido|you\s+received|you'?ve\s+received)\s+(una\s+|un\s+|a\s+)?$/,
      patterns: [
        /\b(transferencia|transfiere(me|le)?|transferir(me|le)?|deposit[ae](me|le)?|depositar(me|le)?|deposito|envia(me)?\s+(dinero|plata|lana|\$\s?\d[\d,.]*)|manda(me)?\s+(dinero|plata|lana|\$\s?\d[\d,.]*)|prestame|me\s+prestas|zelle|western\s+union|moneygram|bizum|yape|plin|nequi|daviplata|cash\s?app|venmo|mercado\s?pago|spei)\b/g,
        /\b(send\s+(me\s+)?(money|cash|\$\s?\d[\d,.]*\d)|wire\s+(me\s+)?(money|transfer)|transfer\s+(me\s+)?(money|\$|funds)|lend\s+me)\b/g
      ]
    },
    {
      id: 'personal_data', weight: 3, negatable: true,
      patterns: [
        /\b(confirm[ae]r?|actuali(z[ae]r?|ce)|verifi(ca|que|car)|valid[ae]r?|ingres[ae]r?|introduc[ei]r?|introduzca|proporcion[ae]r?|complet[ae]r?|registr[ae]r?|update|verify|confirm|enter|provide|validate|re-?activate)\b[^.?!\n]{0,40}?\b(datos|informacion|tarjeta|cuenta|identidad|contrasena|clave|direccion|details|information|info|card|account|identity|password|address|ssn)\b/g,
        /\b(cvv|cvc|codigo\s+de\s+seguridad\s+de\s+(tu|su)\s+tarjeta|numero\s+de\s+seguro\s+social|social\s+security\s+number|ssn)\b/g
      ]
    },
    {
      id: 'callback', weight: 2,
      patterns: [
        /\b(llam[ae]|llamenos|llamanos|comuniquese|comunicate|marque|marca|call(\s+us)?)\b[^.?!\n]{0,30}?\+?\d[\d\s().-]{6,}\d/g
      ]
    },
    {
      id: 'account_threat', weight: 2,
      patterns: [
        /\b(bloquead[ao]s?|suspendid[ao]s?|desactivad[ao]s?|restringid[ao]s?|inhabilitad[ao]s?|actividad\s+(inusual|sospechosa)|movimientos?\s+(inusual|sospechoso)s?|cargo\s+no\s+reconocido|compra\s+no\s+reconocida|multa|orden\s+de\s+arresto|demanda\s+en\s+su\s+contra|deuda\s+pendiente)\b/g,
        /\b(locked|suspended|disabled|unusual\s+activity|suspicious\s+activity|unauthorized\s+(charge|purchase|transaction)|warrant|lawsuit|unpaid\s+(toll|fine|debt))\b/g
      ]
    },
    {
      id: 'family_emergency', weight: 2,
      patterns: [
        /\b(accidente|hospital|emergencia|detenid[ao]|arrestad[ao]|en\s+la\s+carcel|fianza|abogado|me\s+(asaltaron|secuestraron)|secuestro)\b/g,
        /\b(accident|in\s+jail|arrested|bail|lawyer|emergency)\b/g
      ]
    },
    {
      id: 'package', weight: 2,
      patterns: [
        /\b(paquete|envio|pedido)\b[^.?!\n]{0,40}?\b(retenido|detenido|pendiente|no\s+(pudo|pudimos)\s+ser\s+entregado|no\s+(pudo|pudimos)\s+entregar)\b/g,
        /\b(direccion\s+(incompleta|incorrecta|erronea|invalida)|intento\s+de\s+entrega|gastos\s+de\s+envio|tarifa\s+de\s+(envio|entrega|aduana)|pago\s+de\s+aduana|reprogramar\s+(la\s+|su\s+)?entrega)\b/g,
        /\b(package|parcel|shipment)\b[^.?!\n]{0,40}?\b(held|on\s+hold|could\s+not\s+be\s+delivered|undeliverable|pending)\b/g,
        /\b(incomplete\s+address|failed\s+delivery|redelivery\s+fee|customs\s+fee|delivery\s+fee)\b/g
      ]
    },
    {
      id: 'prize', weight: 3,
      patterns: [
        /\b(ganaste|has\s+ganado|ha\s+ganado|eres\s+(el|la)\s+ganador[a]?|resultaste\s+ganador[a]?|premio|sorteo|loteria|herencia|reclama\s+tu|cobra\s+tu)\b/g,
        /\b(you\s+won|you'?ve\s+won|you\s+have\s+won|winner|prize|lottery|claim\s+(your|now))\b/g,
        /\b(gana(s|r)?\s+\$?\d[\d.,]*\s*(dolares|pesos|usd)?\s*(al|por|a\s+la)\s+(dia|semana|hora)|trabajo\s+desde\s+casa|dinero\s+facil|ganancias\s+garantizadas|rendimientos?\s+garantizados?|duplica(r)?\s+tu\s+dinero|inversion\s+segura|sin\s+riesgo|criptomonedas?|bitcoin|usdt)\b/g,
        /\b(guaranteed\s+(returns?|profits?)|double\s+your\s+money|work\s+from\s+home|easy\s+money|crypto(currency)?)\b/g
      ]
    },
    {
      id: 'urgency', weight: 2,
      patterns: [
        /\b(urgente|urgencia|ahora\s+mismo|hoy\s+mismo|lo\s+antes\s+posible|de\s+inmediato|inmediatamente|cuanto\s+antes|ultimo\s+aviso|ultima\s+oportunidad|en\s+las\s+(proximas\s+)?\d+\s?(horas|hrs|minutos)|expira\s+hoy|vence\s+hoy)\b/g,
        /\b(urgent(ly)?|immediately|right\s+now|asap|final\s+notice|last\s+chance|act\s+now|within\s+\d+\s?(hours|hrs|minutes)|expires\s+today)\b/g
      ]
    },
    {
      id: 'impersonation', weight: 1,
      patterns: [
        /\b(banco|bbva|santander|banamex|banorte|hsbc|scotiabank|bancolombia|davivienda|bcp|interbank|caixa\s?bank|chase|wells\s+fargo|bank\s+of\s+america|citibank|capital\s+one|irs|hacienda|seguro\s+social|social\s+security|medicare|policia|amazon|netflix|apple|icloud|whatsapp|microsoft|paypal|mercado\s?libre|walmart|usps|fedex|dhl|correos|estafeta)\b/g
      ]
    }
  ];

  /* ---------- Links ---------- */

  var TLDS = 'com|net|org|info|xyz|top|click|live|shop|icu|rest|sbs|cfd|vip|link|online|site|buzz|cyou|bond|lat|support|help|co|me|ly|gd|at|io|app|mx|es|us|ar|cl|pe|ve|ec|bo|uy|py|gt|hn|sv|ni|cr|pa|do|pr|cu|uk|ca|tk|ml|ga|cf|gq|cc|ws|pw';
  var URL_RE = new RegExp(
    '\\b((?:https?:\\/\\/|www\\.)[^\\s<>"\']+|(?:[a-z0-9-]+\\.)+(?:' + TLDS + ')(?:\\/[^\\s<>"\']*)?)(?![a-z0-9-])',
    'g'
  );
  var SHORTENERS = ['bit.ly', 'bitly.com', 'tinyurl.com', 'cutt.ly', 't.co', 'is.gd', 'rb.gy', 'ow.ly', 'shorturl.at', 'goo.gl', 'tiny.cc', 's.id', 't.ly', 'rebrand.ly', 'acortar.link', 'n9.cl', 'v.gd', 'qrco.de'];
  var RISKY_TLDS = ['xyz', 'top', 'click', 'live', 'shop', 'icu', 'rest', 'sbs', 'cfd', 'vip', 'link', 'online', 'site', 'buzz', 'cyou', 'bond', 'lat', 'support', 'help', 'info', 'tk', 'ml', 'ga', 'cf', 'gq', 'pw', 'ws'];
  var TWO_PART_SUFFIXES = ['com.mx', 'gob.mx', 'org.mx', 'com.ar', 'gob.ar', 'com.co', 'gov.co', 'com.pe', 'gob.pe', 'com.br', 'co.uk', 'com.ve', 'com.ec', 'com.bo', 'com.uy', 'com.py', 'com.gt', 'com.do', 'com.es', 'gob.es', 'com.sv', 'com.hn', 'com.ni', 'co.cr', 'com.pa'];
  // Short brand names must match a whole label; longer ones may appear inside a label.
  var BRANDS = ['usps', 'correos', 'dhl', 'fedex', 'ups', 'estafeta', 'amazon', 'paypal', 'netflix', 'apple', 'icloud', 'whatsapp', 'microsoft', 'bbva', 'santander', 'banamex', 'banorte', 'bancolombia', 'davivienda', 'scotiabank', 'chase', 'wellsfargo', 'bankofamerica', 'citibank', 'irs', 'sat', 'ssa', 'medicare', 'walmart', 'mercadolibre', 'mercadopago', 'nequi', 'yape', 'bcp', 'interbank'];

  function analyzeLink(raw) {
    var url = raw.replace(/[.,;:!?)\]}"'»]+$/, '');
    var host = url.replace(/^https?:\/\//, '').split(/[\/?#:]/)[0].replace(/^www\./, '');
    var reasons = [];
    if (SHORTENERS.indexOf(host) !== -1) reasons.push('shortener');
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) reasons.push('ip');
    if (host.indexOf('xn--') !== -1) reasons.push('punycode');
    var labels = host.split('.');
    var tld = labels[labels.length - 1];
    var lastTwo = labels.slice(-2).join('.');
    var site = TWO_PART_SUFFIXES.indexOf(lastTwo) !== -1 ? labels[labels.length - 3] : labels[labels.length - 2];
    if (RISKY_TLDS.indexOf(tld) !== -1) reasons.push('tld');
    if (site && reasons.indexOf('shortener') === -1) {
      var tokens = host.split(/[.-]/);
      for (var b = 0; b < BRANDS.length; b++) {
        var brand = BRANDS[b];
        var mentions = brand.length <= 4
          ? tokens.indexOf(brand) !== -1
          : host.replace(/[.-]/g, '').indexOf(brand) !== -1;
        if (mentions && site !== brand) { reasons.push('lookalike'); break; }
      }
    }
    return { url: url, host: host, reasons: reasons };
  }

  /* ---------- Analysis ---------- */

  function analyze(input) {
    var text = String(input == null ? '' : input);
    var truncated = text.length > MAX_LENGTH;
    if (truncated) text = text.slice(0, MAX_LENGTH);
    var n = normalize(text);
    var norm = n.norm;
    var map = n.map;
    var hits = {}; // ruleId -> { weight, spans: [[start, end]] }

    function addHit(id, weight, nStart, nEnd, extra) {
      var start = map[nStart];
      var end = map[nEnd];
      if (end <= start) return;
      if (!hits[id]) hits[id] = { id: id, weight: weight, spans: [] };
      hits[id].spans.push([start, end]);
      if (extra) for (var key in extra) hits[id][key] = extra[key];
    }

    RULES.forEach(function (rule) {
      rule.patterns.forEach(function (pattern) {
        var re = new RegExp(pattern.source, 'g');
        var m;
        while ((m = re.exec(norm)) !== null) {
          if (m[0].length === 0) { re.lastIndex++; continue; }
          var s = m.index;
          var e = m.index + m[0].replace(/\s+$/, '').length;
          if (rule.negatable && isNegated(norm, s)) continue;
          if (rule.skipIf && rule.skipIf.test(norm.slice(Math.max(0, s - 30), s))) continue;
          addHit(rule.id, rule.weight, s, e);
        }
      });
    });

    // Links
    var links = [];
    var lre = new RegExp(URL_RE.source, 'g');
    var lm;
    while ((lm = lre.exec(norm)) !== null) {
      if (lm.index > 0 && norm[lm.index - 1] === '@') continue; // e-mail address, not a link
      var info = analyzeLink(lm[0]);
      var originalUrl = text.slice(map[lm.index], map[lm.index + info.url.length]);
      info.original = originalUrl;
      links.push(info);
      var suspicious = info.reasons.length > 0;
      addHit(suspicious ? 'link_suspicious' : 'link', suspicious ? 3 : 1, lm.index, lm.index + info.url.length);
    }
    if (hits.link_suspicious && hits.link) delete hits.link;

    var signals = Object.keys(hits).map(function (id) { return hits[id]; });
    signals.sort(function (a, b) {
      var ra = firstStart(a), rb = firstStart(b);
      return ra - rb;
    });
    signals.forEach(function (sig, i) { sig.number = i + 1; });

    var score = signals.reduce(function (sum, s) { return sum + s.weight; }, 0);
    var level = score >= 5 ? 'high' : score >= 2 ? 'medium' : 'low';

    return {
      text: text,
      truncated: truncated,
      score: score,
      level: level,
      signals: signals,
      links: links,
      linkReasons: unique([].concat.apply([], links.map(function (l) { return l.reasons; }))),
      nextStep: level === 'low' ? (score === 0 ? 'none' : 'low') : pickNextStep(hits),
      segments: buildSegments(text, signals)
    };
  }

  function firstStart(sig) {
    return Math.min.apply(null, sig.spans.map(function (sp) { return sp[0]; }));
  }

  function unique(arr) {
    return arr.filter(function (v, i) { return arr.indexOf(v) === i; });
  }

  // The single most important thing to do, chosen by the strongest kind of signal found.
  var STEP_ORDER = [
    ['code_request', 'code'],
    ['remote_access', 'remote'],
    ['new_number', 'family'],
    ['family_emergency', 'family'],
    ['secrecy', 'family'],
    ['gift_cards', 'gift'],
    ['money_request', 'money'],
    ['package', 'package'],
    ['personal_data', 'data'],
    ['callback', 'callback'],
    ['link_suspicious', 'link'],
    ['account_threat', 'account'],
    ['prize', 'prize'],
    ['urgency', 'urgency'],
    ['impersonation', 'account'],
    ['link', 'link_plain']
  ];
  function pickNextStep(hits) {
    for (var i = 0; i < STEP_ORDER.length; i++) {
      if (hits[STEP_ORDER[i][0]]) return STEP_ORDER[i][1];
    }
    return 'none';
  }

  // Split the text into pieces, each either plain or owned by one signal.
  // Where two signals overlap, the stronger one owns the characters.
  function buildSegments(text, signals) {
    var owner = new Array(text.length);
    var cover = new Array(text.length);
    signals.forEach(function (sig) {
      sig.spans.forEach(function (sp) {
        for (var i = sp[0]; i < sp[1]; i++) {
          var cur = owner[i];
          if (!cur || cur.weight < sig.weight) owner[i] = sig;
          (cover[i] = cover[i] || []).push(sig);
        }
      });
    });
    var segments = [];
    var tagged = {};
    var i = 0;
    while (i < text.length) {
      var o = owner[i] || null;
      var j = i + 1;
      while (j < text.length && (owner[j] || null) === o) j++;
      var seg = { text: text.slice(i, j), signal: o ? o.id : null, weight: o ? o.weight : 0, tags: [] };
      for (var k = i; k < j; k++) {
        (cover[k] || []).forEach(function (sig) {
          if (!tagged[sig.id]) { tagged[sig.id] = true; seg.tags.push(sig.number); }
        });
      }
      seg.tags.sort(function (a, b) { return a - b; });
      segments.push(seg);
      i = j;
    }
    return segments;
  }

  return {
    VERSION: VERSION,
    MAX_LENGTH: MAX_LENGTH,
    RULES: RULES,
    normalize: normalize,
    analyzeLink: analyzeLink,
    analyze: analyze
  };
});
