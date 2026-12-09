// Builds a single self-contained index.html (fonts, styles and scripts inlined).
// Usage: node build.js
const fs = require('fs');
const path = require('path');

const src = (f) => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
const font = (file, weight) => {
  const b64 = fs.readFileSync(path.join(__dirname, 'fonts', file)).toString('base64');
  return `@font-face{font-family:"Atkinson Hyperlegible";font-style:normal;font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${b64}) format("woff2")}`;
};

const fonts = [
  font('atkinson-hyperlegible-latin-400-normal.woff2', 400),
  font('atkinson-hyperlegible-latin-700-normal.woff2', 700)
].join('\n');

// Replace with functions so "$" sequences in the sources are kept as written.
const html = src('index.template.html')
  .replace('/*@@FONTS@@*/', () => fonts)
  .replace('/*@@STYLES@@*/', () => src('styles.css'))
  .replace('/*@@DETECTOR@@*/', () => src('detector.js'))
  .replace('/*@@EXAMPLES@@*/', () => src('examples.js'))
  .replace('/*@@APP@@*/', () => src('app.js'));

fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log(`index.html written (${(html.length / 1024).toFixed(0)} KB)`);
