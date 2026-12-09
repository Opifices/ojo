# Ojo – is it a scam?

Paste a suspicious text or WhatsApp message and Ojo highlights the risky parts, explains each one in plain Spanish or English, and gives one safe next step. Everything runs in the browser: the message is never sent anywhere or saved.

Built for **SafeSpace Hacks 2026**.

![Ojo checking a fake "new number" message](screenshots/1-first-screen.png)

## Who it helps

- **User:** Spanish-speaking older adults who receive texts and WhatsApp messages, and the relatives who help them.
- **Situation:** a message that asks for money, a code or personal details, often pretending to be family, a bank or a delivery company.
- **Improvement:** the person sees which phrases are risky, why, and one specific thing to do next, before they reply, tap a link or send money.

## Try it

- **Live demo:** open `index.html` in any modern browser, or visit the GitHub Pages link on the Devpost page.
- No install, no account, no internet needed once the page is open.
- Click a sample message ("Son with a new number", "Package on hold", "Bank alert", "Real app code") or paste your own.
- The app opens in English. Use **Español** in the top bar to switch to Spanish, and **Larger text** for bigger type.

## How it works

| File | What it does |
| --- | --- |
| `src/detector.js` | Rule-based detector. Normalizes text (lowercase, no accents) with an index map back to the original, runs 14 pattern rules plus a link checker, scores the signs and picks one next step. |
| `src/app.js` | Interface: English/Spanish text (English by default), the marked-up chat bubble, read aloud (Web Speech API), copy a summary (Clipboard API with fallback). |
| `src/styles.css` | Layout and themes (light and dark), large-text mode. |
| `src/examples.js` | Four synthetic sample messages per language. |
| `build.js` | Inlines styles, scripts and the font into a single `index.html` with no external requests. |
| `tests/detector.test.js` | 15 tests on synthetic messages. |

Signs it detects: requests for codes, money, gift cards or personal details; "new number" and family-emergency stories; secrecy; urgency; account threats; fake package problems; prizes and easy money; remote-access apps; call-back numbers; impersonated companies; suspicious links (shorteners, IP addresses, look-alike letters, unusual extensions, company names inside another address).

Each sign has a weight from 1 to 5. A total of 5 or more is **high risk**, 2–4 is **careful**, and 0–1 is **no known signs**. Ojo never says a message is safe.

## Develop

Requires Node.js 18 or newer. There are no dependencies to install.

```bash
npm test          # run the detector tests
npm run build     # rebuild index.html from src/
```

## Publish on GitHub Pages

1. Push this folder to a GitHub repository (or use **Add file → Upload files** on github.com).
2. Go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. After a minute the demo is live at `https://<your-user>.github.io/<repo-name>/`.

## Privacy and safety

- The page makes no network requests. Fonts, styles and scripts are inlined.
- Messages are not stored. Only two preferences (language and text size) are kept in the browser's local storage.
- All sample messages, numbers and links are made up. No real people's data was used.

## Limitations

- Pattern-based: a new or carefully written scam can show no signs.
- Doesn't know the sender, and doesn't open or check links; it only reads how the address is written.
- Can flag genuine messages, like a real bank alert.
- Pasted text only, Spanish and English. No screenshots or voice notes yet.
- Tested with synthetic messages and automated tests, not yet with older adults.

## Credits

- **Font:** Atkinson Hyperlegible © 2020 Braille Institute of America, SIL Open Font License 1.1 (packaged by Fontsource). See `fonts/OFL-LICENSE.txt`.
- **Reporting guidance:** [FTC – How to recognize and report spam text messages](https://www.consumer.ftc.gov/articles/0350-text-message-spam) and [Spain's 017 cybersecurity helpline (INCIBE)](https://incibe.es/linea-de-ayuda-en-ciberseguridad).
- **AI assistance:** built with substantial help from Claude (Anthropic), which wrote the code, tests and documentation from the team's direction. The team chose the problem and approach, reviewed and tested the results, and recorded the demo.
- **Pre-existing work:** none besides the font and standard browser APIs. All project code was written on December 9, 2026, during the event.

## License

Code: MIT (see `LICENSE`). Font: SIL Open Font License 1.1.
