/* Ojo interface: wires the detector to the page. Nothing here sends data anywhere. */
{
  const D = window.OjoDetector;
  const EX = window.OjoExamples;

  const T = {
    es: {
      title: 'Ojo: ¿es estafa?',
      brandTag: '¿es estafa?',
      langGroup: 'Idioma',
      bigText: 'Letra grande',
      h1: '¿Te llegó un mensaje raro?',
      lede: 'Pégalo aquí. Te mostramos qué partes se parecen a una estafa y qué hacer antes de responder.',
      label: 'Mensaje que recibiste',
      hint: 'Mantén el dedo sobre el mensaje, toca Copiar y pégalo aquí.',
      check: 'Revisar mensaje',
      clear: 'Borrar',
      privacy: 'Tu mensaje se revisa en este dispositivo. No se envía a internet ni se guarda.',
      examplesLead: '¿Quieres probar primero? Usa un mensaje de ejemplo:',
      errEmpty: 'Pega un mensaje primero. También puedes probar con uno de los ejemplos.',
      truncated: 'El mensaje es muy largo. Revisamos solo los primeros 5000 caracteres.',
      demoNote: 'Así se ve un mensaje revisado. Este es un ejemplo: pega el tuyo a la izquierda para revisarlo.',
      demoNoteNarrow: 'Así se ve un mensaje revisado. Este es un ejemplo: pega el tuyo arriba para revisarlo.',
      sampleNote: 'Mensaje de ejemplo, inventado para la demostración.',
      v_high: 'Alto riesgo: tiene señales típicas de estafa',
      v_medium: 'Cuidado: revisa esto antes de responder',
      v_low: 'Encontramos una señal leve',
      v_none: 'No encontramos señales conocidas de estafa',
      count: (n) => (n === 1 ? 'Encontramos 1 señal.' : `Encontramos ${n} señales.`),
      lowCaveat: 'Esto no garantiza que sea seguro. Ojo solo reconoce trucos comunes.',
      bubbleHeading: 'El mensaje, marcado',
      signal: 'señal',
      legendMild: 'Amarillo: señal leve',
      legendStrong: 'Rosa: señal fuerte',
      notesHeading: 'Lo que nos llamó la atención',
      stepHeading: 'Qué hacer ahora',
      speak: 'Escuchar en voz alta',
      stop: 'Detener',
      copy: 'Copiar para preguntarle a alguien',
      copied: 'Copiado. Pégalo en un mensaje a alguien de confianza.',
      copyFail: 'No se pudo copiar. Selecciona el texto y cópialo a mano.',
      noSpeech: 'Este navegador no puede leer en voz alta.',
      caveat: 'Ojo busca trucos comunes de estafa y puede equivocarse. Si tienes dudas, pregunta a alguien de confianza antes de responder.',
      copyIntro: 'Recibí este mensaje y quiero saber si es real:',
      copyVerdict: 'Ojo dice',
      copySignals: 'Señales',
      copyAsk: '¿Me ayudas a revisarlo antes de responder?',
      alreadyTitle: '¿Ya respondiste o enviaste dinero?',
      alreadyBody: `<ol>
        <li>Llama a tu banco ahora, al número que aparece detrás de tu tarjeta. Pide bloquear la tarjeta o detener la transferencia.</li>
        <li>Si diste una contraseña o un código, cámbiala desde la app oficial y activa la verificación en dos pasos.</li>
        <li>Guarda el mensaje y toma una captura de pantalla. No borres nada todavía.</li>
        <li>Reporta la estafa. En Estados Unidos, reenvía el mensaje al 7726 (SPAM) y repórtalo en <a href="https://reportfraud.ftc.gov/" rel="noopener">ReportFraud.ftc.gov</a>. En España, llama al 017 (INCIBE). En otros países, a la policía o a la oficina de protección al consumidor.</li>
        <li>Cuéntaselo a tu familia. Les puede pasar lo mismo, y no es tu culpa.</li>
      </ol>`,
      limitsTitle: 'Lo que Ojo no puede hacer',
      limitsBody: `<ul>
        <li>No sabe quién te escribió. Solo lee el texto que pegas.</li>
        <li>No abre los enlaces ni comprueba si una página es falsa. Solo mira cómo está escrita la dirección.</li>
        <li>Reconoce trucos comunes en español y en inglés. Una estafa nueva o bien escrita puede pasar sin señales.</li>
        <li>A veces marca mensajes reales, como un aviso verdadero de tu banco. Por eso nunca dice que un mensaje es seguro.</li>
        <li>No reemplaza llamar a la persona o a la empresa a un número que ya conoces.</li>
      </ul>`,
      foot1: 'Ojo da orientación, no garantías. Si tienes dudas, pregunta a alguien de confianza.',
      foot2: 'Hecho para SafeSpace Hacks 2026. Funciona sin internet una vez abierto.',
      signals: {
        code_request: ['Te pide un código o contraseña', 'Los códigos que te llegan por SMS sirven para entrar a tu cuenta. Quien te los pide puede robarla. Tu banco no te los pide por mensaje.'],
        remote_access: ['Te pide instalar una app', 'Con una app de control remoto, otra persona puede ver y usar tu teléfono o tu computadora, incluido tu banco.'],
        new_number: ['Dice que cambió de número', 'Es el truco más común para hacerse pasar por un familiar. Con un número nuevo, no puedes saber si es la persona de siempre.'],
        secrecy: ['Te pide guardar el secreto', 'Si no se lo cuentas a nadie, nadie te puede advertir. Un familiar de verdad no se enoja si preguntas.'],
        gift_cards: ['Menciona tarjetas de regalo', 'Los estafadores piden pagos con tarjetas de regalo porque ese dinero no se puede recuperar. También las usan como premio falso.'],
        money_request: ['Pide dinero', 'Una transferencia casi nunca se puede cancelar. Antes de enviar dinero, confirma con la persona por otro medio.'],
        personal_data: ['Te pide tus datos', 'Con tu dirección, tu tarjeta o los datos de tu cuenta pueden hacer compras o abrir cuentas a tu nombre.'],
        callback: ['Te pide llamar a un número del mensaje', 'Ese número puede ser de los estafadores. El número real de tu banco está detrás de tu tarjeta.'],
        account_threat: ['Te asusta con un problema', 'Una cuenta bloqueada, una multa o un cargo raro sirven para que actúes con miedo y sin pensar.'],
        family_emergency: ['Habla de una emergencia', 'Una emergencia inventada hace que quieras ayudar rápido. Llama a la persona o a otro familiar para confirmar.'],
        package: ['Problema con un paquete', 'Es una estafa muy común: un paquete "retenido" que pide pagar o dar tus datos en un enlace. Revisa tu pedido en la app oficial, no desde el mensaje.'],
        prize: ['Promete un premio o dinero fácil', 'Si no participaste, no ganaste. Las ofertas de dinero fácil casi siempre terminan pidiéndote pagar algo primero.'],
        urgency: ['Te apura', 'Las prisas son para que no lo pienses ni le preguntes a nadie. Lo que es real puede esperar unos minutos.'],
        impersonation: ['Usa el nombre de una empresa o institución', 'Los estafadores usan nombres conocidos para dar confianza. Que aparezca el nombre no prueba que el mensaje venga de ahí.'],
        link: ['Tiene un enlace', 'Los enlaces pueden llevar a páginas falsas. Si no esperabas este mensaje, no lo abras.'],
        link_suspicious: ['Tiene un enlace sospechoso', 'Una página falsa puede copiar a la de una empresa para robar tus datos. En este enlace vimos:']
      },
      linkReasons: {
        shortener: 'Es un enlace acortado: no deja ver a qué página lleva.',
        ip: 'Usa números en lugar del nombre de una página.',
        punycode: 'Usa letras especiales que imitan a otras.',
        tld: 'Termina en una extensión poco común que usan mucho las páginas falsas.',
        lookalike: 'Mete el nombre de una empresa dentro de otra dirección, como hacen las páginas falsas.'
      },
      steps: {
        code: 'No compartas ningún código. Tu banco y tu familia no te lo van a pedir por mensaje. Si ya lo compartiste, llama a tu banco ahora al número de tu tarjeta.',
        remote: 'No instales nada. Si crees que hay un problema real, llama tú a la empresa al número de su página oficial.',
        family: 'No respondas a este número. Llama a tu familiar al número que ya tenías guardado y pregúntale si es verdad.',
        gift: 'No compres tarjetas de regalo para pagarle a nadie. Las empresas y los gobiernos de verdad no cobran así.',
        money: 'No envíes dinero todavía. Primero confirma con la persona llamándola a un número que ya conoces.',
        package: 'No abras el enlace ni pagues nada. Revisa tu pedido en la app o la página oficial de la tienda o de la empresa de envíos.',
        data: 'No escribas tus datos. Si crees que el aviso es real, entra tú a la app oficial o llama al número que ya conoces.',
        callback: 'No llames al número del mensaje. Llama al número que aparece detrás de tu tarjeta o en la página oficial.',
        link: 'No abras el enlace. Si crees que el aviso es real, busca tú la página oficial.',
        account: 'No respondas ni abras enlaces. Llama a la empresa al número de su página oficial o de tu tarjeta.',
        prize: 'No pagues nada ni des datos para cobrar un premio. Si suena demasiado bueno, desconfía.',
        urgency: 'Tómate tu tiempo. Pregúntale a alguien de confianza antes de responder.',
        link_plain: 'Antes de abrir el enlace, piensa si esperabas este mensaje. Si no, mejor no lo abras.',
        low: 'Si no esperabas este mensaje, o después te piden dinero, datos o un código, detente y confirma por otro medio.',
        none: 'Si más adelante te piden dinero, datos o un código, detente y confirma por otro medio antes de responder.'
      }
    },
    en: {
      title: 'Ojo: is it a scam?',
      brandTag: 'is it a scam?',
      langGroup: 'Language',
      bigText: 'Larger text',
      h1: 'Got a strange message?',
      lede: 'Paste it here. We’ll show you which parts look like a scam and what to do before you reply.',
      label: 'The message you got',
      hint: 'Press and hold the message, tap Copy, then paste it here.',
      check: 'Check message',
      clear: 'Clear',
      privacy: 'Your message is checked on this device. It isn’t sent anywhere or saved.',
      examplesLead: 'Want to try it first? Use a sample message:',
      errEmpty: 'Paste a message first, or try one of the samples.',
      truncated: 'This message is very long. We checked the first 5,000 characters.',
      demoNote: 'This is what a checked message looks like. It’s a sample: paste yours on the left to check it.',
      demoNoteNarrow: 'This is what a checked message looks like. It’s a sample: paste yours above to check it.',
      sampleNote: 'Sample message, made up for this demo.',
      v_high: 'High risk: this has common scam signs',
      v_medium: 'Careful: check this before you reply',
      v_low: 'We found one mild sign',
      v_none: 'We didn’t find known scam signs',
      count: (n) => (n === 1 ? 'We found 1 sign.' : `We found ${n} signs.`),
      lowCaveat: 'That doesn’t mean it’s safe. Ojo only knows common tricks.',
      bubbleHeading: 'The message, marked up',
      signal: 'sign',
      legendMild: 'Yellow: mild sign',
      legendStrong: 'Pink: strong sign',
      notesHeading: 'What caught our eye',
      stepHeading: 'What to do now',
      speak: 'Read it aloud',
      stop: 'Stop',
      copy: 'Copy to ask someone',
      copied: 'Copied. Paste it into a message to someone you trust.',
      copyFail: 'Couldn’t copy. Select the text and copy it by hand.',
      noSpeech: 'This browser can’t read aloud.',
      caveat: 'Ojo looks for common scam tricks and can be wrong. If you’re unsure, ask someone you trust before you reply.',
      copyIntro: 'I got this message and want to know if it’s real:',
      copyVerdict: 'Ojo says',
      copySignals: 'Signs',
      copyAsk: 'Can you help me check it before I reply?',
      alreadyTitle: 'Already replied or sent money?',
      alreadyBody: `<ol>
        <li>Call your bank now, using the number on the back of your card. Ask them to block the card or stop the transfer.</li>
        <li>If you gave a password or a code, change it in the official app and turn on two-step verification.</li>
        <li>Keep the message and take a screenshot. Don’t delete anything yet.</li>
        <li>Report it. In the US, forward the text to 7726 (SPAM) and report it at <a href="https://reportfraud.ftc.gov/" rel="noopener">ReportFraud.ftc.gov</a>. In Spain, call 017 (INCIBE). Elsewhere, contact the police or your consumer protection office.</li>
        <li>Tell your family. It can happen to them too, and it’s not your fault.</li>
      </ol>`,
      limitsTitle: 'What Ojo can’t do',
      limitsBody: `<ul>
        <li>It doesn’t know who wrote to you. It only reads the text you paste.</li>
        <li>It doesn’t open links or test whether a site is fake. It only looks at how the address is written.</li>
        <li>It knows common tricks in Spanish and English. A new or well-written scam can show no signs.</li>
        <li>It sometimes marks real messages, like a genuine alert from your bank. That’s why it never calls a message safe.</li>
        <li>It doesn’t replace calling the person or company at a number you already know.</li>
      </ul>`,
      foot1: 'Ojo gives guidance, not guarantees. If you’re unsure, ask someone you trust.',
      foot2: 'Made for SafeSpace Hacks 2026. Works offline once it’s open.',
      signals: {
        code_request: ['Asks for a code or password', 'Codes you get by text let someone into your account. Whoever asks for one can take it over. Your bank won’t ask for it by message.'],
        remote_access: ['Asks you to install an app', 'With a remote-control app, someone else can see and use your phone or computer, including your bank.'],
        new_number: ['Says they changed numbers', 'This is the most common trick for pretending to be family. With a new number, you can’t tell if it’s really them.'],
        secrecy: ['Asks you to keep it secret', 'If you tell no one, no one can warn you. Real family won’t mind if you check.'],
        gift_cards: ['Mentions gift cards', 'Scammers ask for gift cards because that money can’t be recovered. They also use them as fake prizes.'],
        money_request: ['Asks for money', 'A transfer can almost never be reversed. Before sending money, confirm with the person another way.'],
        personal_data: ['Asks for your details', 'With your address, card or account details, someone can shop or open accounts in your name.'],
        callback: ['Asks you to call a number in the message', 'That number may belong to the scammers. Your bank’s real number is on the back of your card.'],
        account_threat: ['Scares you with a problem', 'A locked account, a fine or a strange charge is meant to make you act out of fear, without thinking.'],
        family_emergency: ['Talks about an emergency', 'A made-up emergency makes you want to help fast. Call the person or another relative to check.'],
        package: ['Problem with a package', 'A very common scam: a package “on hold” that asks you to pay or give details through a link. Check your order in the official app, not from the message.'],
        prize: ['Promises a prize or easy money', 'If you didn’t enter, you didn’t win. Easy-money offers almost always end with you paying something first.'],
        urgency: ['Rushes you', 'Rushing you keeps you from thinking or asking anyone. Something real can wait a few minutes.'],
        impersonation: ['Uses the name of a company or agency', 'Scammers use well-known names to seem trustworthy. Seeing the name doesn’t prove the message came from them.'],
        link: ['Has a link', 'Links can lead to fake sites. If you weren’t expecting this message, don’t open it.'],
        link_suspicious: ['Has a suspicious link', 'A fake site can copy a company’s page to steal your details. In this link we saw:']
      },
      linkReasons: {
        shortener: 'It’s a shortened link, so you can’t see where it goes.',
        ip: 'It uses numbers instead of a site name.',
        punycode: 'It uses special letters that imitate others.',
        tld: 'It ends in an unusual extension often used by fake sites.',
        lookalike: 'It puts a company’s name inside a different address, the way fake sites do.'
      },
      steps: {
        code: 'Don’t share any code. Your bank and your family won’t ask for one by message. If you already shared it, call your bank now at the number on your card.',
        remote: 'Don’t install anything. If you think there’s a real problem, call the company yourself at the number on its official site.',
        family: 'Don’t reply to this number. Call your relative at the number you already had saved and ask if it’s true.',
        gift: 'Don’t buy gift cards to pay anyone. Real companies and governments don’t take payment that way.',
        money: 'Don’t send money yet. First confirm with the person by calling a number you already know.',
        package: 'Don’t open the link or pay anything. Check your order in the official app or site of the store or shipping company.',
        data: 'Don’t type in your details. If you think the notice is real, open the official app yourself or call a number you already know.',
        callback: 'Don’t call the number in the message. Call the number on the back of your card or on the official site.',
        link: 'Don’t open the link. If you think the notice is real, look up the official site yourself.',
        account: 'Don’t reply or open links. Call the company at the number on its official site or on your card.',
        prize: 'Don’t pay anything or give details to claim a prize. If it sounds too good, be suspicious.',
        urgency: 'Take your time. Ask someone you trust before you reply.',
        link_plain: 'Before opening the link, ask yourself if you were expecting this message. If not, it’s better not to open it.',
        low: 'If you weren’t expecting this message, or they later ask for money, details or a code, stop and check another way.',
        none: 'If they later ask for money, details or a code, stop and check another way before you reply.'
      }
    }
  };

  const ICONS = {
    high: '<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M18 3 34 32H2Z" fill="currentColor"/><rect x="16.2" y="13" width="3.6" height="10" rx="1.8" fill="var(--high-bg)"/><circle cx="18" cy="27.2" r="2" fill="var(--high-bg)"/></svg>',
    medium: '<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16" fill="currentColor"/><rect x="16.2" y="8.5" width="3.6" height="12" rx="1.8" fill="var(--mid-bg)"/><circle cx="18" cy="26" r="2.1" fill="var(--mid-bg)"/></svg>',
    low: '<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="18" cy="11" r="2.1" fill="currentColor"/><rect x="16.2" y="15" width="3.6" height="12" rx="1.8" fill="currentColor"/></svg>',
    speak: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7.5h3.2L11 3.5v13l-4.8-4H3Z" fill="currentColor"/><path d="M13.5 6.5a5 5 0 0 1 0 7M15.8 4.2a8.2 8.2 0 0 1 0 11.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    copy: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="6.5" y="6.5" width="10" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M13.5 6.5V4.5a2 2 0 0 0-2-2h-6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h1" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'
  };

  const store = {
    get(k) { try { return window.localStorage.getItem('ojo.' + k); } catch (e) { return null; } },
    set(k, v) { try { window.localStorage.setItem('ojo.' + k, v); } catch (e) { /* storage unavailable: preference lasts this visit only */ } }
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const form = $('form');
  const msg = $('msg');
  const err = $('formError');
  const result = $('result');
  const wide = window.matchMedia('(min-width: 980px)');
  const canSpeak = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';

  const state = { lang: 'en', view: null, analysis: null };

  const t = (key) => T[state.lang][key];

  function verdictTitle(r) {
    if (r.level === 'high') return t('v_high');
    if (r.level === 'medium') return t('v_medium');
    return r.score === 0 ? t('v_none') : t('v_low');
  }

  function applyStatic() {
    document.documentElement.lang = state.lang;
    document.title = t('title');
    document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
    document.querySelectorAll('[data-th]').forEach((el) => { el.innerHTML = t(el.dataset.th); });
    document.querySelectorAll('[data-ta]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.ta)); });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
    $('examples').innerHTML = EX[state.lang]
      .map((ex, i) => `<button type="button" class="chip" data-ex="${i}">${esc(ex.label)}</button>`)
      .join('');
    if (!err.hidden) err.textContent = t('errEmpty');
  }

  function renderSegments(r) {
    let markIndex = 0;
    return r.segments.map((seg) => {
      if (!seg.signal) return esc(seg.text);
      const kind = seg.weight >= 3 ? 'strong' : 'mild';
      const tags = seg.tags.map((n) => `<span class="tag" aria-hidden="true">${n}</span>`).join('');
      const sr = seg.tags.length ? `<span class="sr">(${t('signal')} ${seg.tags.join(', ')}) </span>` : '';
      // Keep each number tag on the same line as the first word it marks.
      const m = seg.text.match(/^(\s*\S+)([\s\S]*)$/) || [null, seg.text, ''];
      const head = tags ? `<span class="nw">${tags}${esc(m[1])}</span>${esc(m[2])}` : esc(seg.text);
      return `<mark class="hl ${kind}" style="--i:${markIndex++}">${sr}${head}</mark>`;
    }).join('');
  }

  function renderNotes(r) {
    const S = t('signals');
    return r.signals.map((sig) => {
      const [title, why] = S[sig.id];
      const kind = sig.weight >= 3 ? 'strong' : 'mild';
      let extra = '';
      if (sig.id === 'link_suspicious') {
        extra = '<ul>' + r.linkReasons.map((reason) => `<li>${esc(t('linkReasons')[reason])}</li>`).join('') + '</ul>';
      }
      return `<li><span class="num ${kind}" aria-hidden="true">${sig.number}</span><div><strong>${esc(title)}</strong><p>${esc(why)}</p>${extra}</div></li>`;
    }).join('');
  }

  // view: { text, kind: 'demo' | 'sample' | 'own' }
  function render(view, opts) {
    const r = D.analyze(view.text);
    state.view = view;
    state.analysis = r;
    stopSpeaking();
    let note = '';
    if (view.kind === 'demo') note = `<p class="note">${esc(wide.matches ? t('demoNote') : t('demoNoteNarrow'))}</p>`;
    if (view.kind === 'sample') note = `<p class="note">${esc(t('sampleNote'))}</p>`;
    if (r.truncated) note += `<p class="note">${esc(t('truncated'))}</p>`;
    const n = r.signals.length;
    const hasStrong = r.signals.some((s) => s.weight >= 3);
    const hasMild = r.signals.some((s) => s.weight < 3);
    const legend = n ? `<p class="legend">${hasMild ? `<span class="lm">${esc(t('legendMild'))}</span>` : ''}${hasStrong ? `<span class="ls">${esc(t('legendStrong'))}</span>` : ''}</p>` : '';
    const countLine = n ? t('count')(n) : '';
    const sub = r.level === 'low' ? t('lowCaveat') : countLine;
    const iconLevel = r.level;

    result.innerHTML = `
      ${note}
      <div class="verdict v-${r.level}">
        ${ICONS[iconLevel]}
        <div><h2 id="verdictTitle" tabindex="-1">${esc(verdictTitle(r))}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div>
      </div>
      <h3 class="sub">${esc(t('bubbleHeading'))}</h3>
      <div class="bubble">${renderSegments(r)}</div>
      ${legend}
      ${n ? `<h3 class="sub">${esc(t('notesHeading'))}</h3><ol class="notes">${renderNotes(r)}</ol>` : ''}
      <div class="next"><h3>${esc(t('stepHeading'))}</h3><p>${esc(t('steps')[r.nextStep])}</p></div>
      <div class="tools">
        ${canSpeak ? `<button type="button" class="tool" id="speak" aria-pressed="false">${ICONS.speak}<span>${esc(t('speak'))}</span></button>` : ''}
        <button type="button" class="tool" id="copy">${ICONS.copy}<span>${esc(t('copy'))}</span></button>
      </div>
      <p class="status" id="status" role="status">${canSpeak ? '' : esc(t('noSpeech'))}</p>
      <p class="caveat">${esc(t('caveat'))}</p>`;

    if (opts && opts.animate) {
      result.classList.remove('fresh');
      void result.offsetWidth; // restart the marker animation
      result.classList.add('fresh');
    } else {
      result.classList.remove('fresh');
    }
    if (opts && opts.focus) {
      const h = $('verdictTitle');
      h.focus({ preventScroll: true });
      if (!wide.matches) result.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function check(text, kind) {
    if (!text.trim()) {
      err.textContent = t('errEmpty');
      err.hidden = false;
      msg.setAttribute('aria-invalid', 'true');
      msg.focus();
      return;
    }
    err.hidden = true;
    msg.removeAttribute('aria-invalid');
    render({ text, kind }, { animate: true, focus: true });
  }

  function showDemo() {
    render({ text: EX[state.lang][0].text, kind: 'demo' }, { animate: true });
  }

  /* ---- Read aloud ---- */
  function stopSpeaking() {
    if (canSpeak) window.speechSynthesis.cancel();
  }

  function speakResult(button) {
    const synth = window.speechSynthesis;
    if (synth.speaking) {
      synth.cancel();
      return;
    }
    const r = state.analysis;
    const S = t('signals');
    const parts = [verdictTitle(r)];
    if (r.signals.length) parts.push(t('count')(r.signals.length));
    r.signals.forEach((sig) => parts.push(`${S[sig.id][0]}. ${S[sig.id][1]}`));
    parts.push(`${t('stepHeading')}: ${t('steps')[r.nextStep]}`);
    const u = new SpeechSynthesisUtterance(parts.join(' \n'));
    u.lang = state.lang === 'es' ? 'es-US' : 'en-US';
    u.rate = 0.92;
    const voice = synth.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith(state.lang));
    if (voice) u.voice = voice;
    const label = button.querySelector('span');
    const reset = () => { button.setAttribute('aria-pressed', 'false'); label.textContent = t('speak'); };
    u.onend = reset;
    u.onerror = reset;
    button.setAttribute('aria-pressed', 'true');
    label.textContent = t('stop');
    try { synth.speak(u); } catch (e) { reset(); $('status').textContent = t('noSpeech'); }
  }

  /* ---- Copy a summary to send to someone you trust ---- */
  function copySummary() {
    const r = state.analysis;
    const S = t('signals');
    const lines = [
      t('copyIntro'),
      '',
      `"${r.text}"`,
      '',
      `${t('copyVerdict')}: ${verdictTitle(r)}.`
    ];
    if (r.signals.length) lines.push(`${t('copySignals')}: ${r.signals.map((s) => S[s.id][0]).join('; ')}.`);
    lines.push('', t('copyAsk'));
    const text = lines.join('\n');
    const status = $('status');
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      status.textContent = ok ? t('copied') : t('copyFail');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => { status.textContent = t('copied'); }, fallback);
    } else {
      fallback();
    }
  }

  /* ---- Events ---- */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    check(msg.value, 'own');
  });

  msg.addEventListener('input', () => {
    if (!err.hidden && msg.value.trim()) { err.hidden = true; msg.removeAttribute('aria-invalid'); }
  });

  $('clear').addEventListener('click', () => {
    msg.value = '';
    err.hidden = true;
    msg.removeAttribute('aria-invalid');
    showDemo();
    msg.focus();
  });

  $('examples').addEventListener('click', (e) => {
    const b = e.target.closest('[data-ex]');
    if (!b) return;
    const ex = EX[state.lang][Number(b.dataset.ex)];
    msg.value = ex.text;
    check(ex.text, 'sample');
  });

  result.addEventListener('click', (e) => {
    const speak = e.target.closest('#speak');
    if (speak) speakResult(speak);
    if (e.target.closest('#copy')) copySummary();
  });

  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    if (state.lang === b.dataset.lang) return;
    state.lang = b.dataset.lang;
    store.set('lang', state.lang);
    applyStatic();
    const v = state.view;
    if (!v || v.kind === 'demo') showDemo();
    else render(v, { animate: false });
  }));

  $('bigText').addEventListener('click', (e) => {
    const on = !document.documentElement.classList.contains('big');
    document.documentElement.classList.toggle('big', on);
    e.currentTarget.setAttribute('aria-pressed', String(on));
    store.set('big', on ? '1' : '0');
  });

  /* ---- Start ---- */
  // English first; Spanish is one tap away and remembered once chosen.
  const savedLang = store.get('lang');
  state.lang = savedLang === 'es' ? 'es' : 'en';
  if (store.get('big') === '1') {
    document.documentElement.classList.add('big');
    $('bigText').setAttribute('aria-pressed', 'true');
  }
  applyStatic();
  showDemo();
}
