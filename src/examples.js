/*
 * Sample messages for the demo. All of them are made up for this project:
 * no real people, phone numbers or working links.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OjoExamples = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return {
    es: [
      {
        id: 'family',
        label: 'Hijo con número nuevo',
        text: 'Hola mamá, se me cayó el celular al agua y este es mi número nuevo. Guárdalo. ¿Me puedes hacer una transferencia de $850 hoy? Es urgente, mañana te lo devuelvo. No le digas a papá todavía.'
      },
      {
        id: 'package',
        label: 'Paquete retenido',
        text: 'USPS: Su paquete está retenido por dirección incompleta. Actualice sus datos en las próximas 24 horas o será devuelto: https://usps-entregas.top/mx'
      },
      {
        id: 'bank',
        label: 'Aviso del banco',
        text: 'BBVA informa: su cuenta ha sido bloqueada por actividad inusual. Para desbloquearla responda con el código que le llegó por SMS.'
      },
      {
        id: 'real_code',
        label: 'Código real de una app',
        text: 'Tu código de verificación de WhatsApp es 482-913. No lo compartas con nadie.'
      }
    ],
    en: [
      {
        id: 'family',
        label: 'Son with a new number',
        text: "Hi mom, I dropped my phone in water and this is my new number. Can you send me $850 by Zelle today? It's urgent, I'll pay you back tomorrow. Don't tell dad yet."
      },
      {
        id: 'package',
        label: 'Package on hold',
        text: 'USPS: Your package is on hold due to an incomplete address. Update your details within 24 hours or it will be returned: https://usps-redelivery.top/us'
      },
      {
        id: 'bank',
        label: 'Bank alert',
        text: 'Chase alert: your account has been locked due to unusual activity. To unlock it, reply with the code we just sent you.'
      },
      {
        id: 'real_code',
        label: 'Real app code',
        text: "Your WhatsApp code is 482-913. Don't share this code with anyone."
      }
    ]
  };
});
