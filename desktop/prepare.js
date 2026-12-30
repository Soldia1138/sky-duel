// Kopiert das Spiel aus dem Hauptordner nach app/ und macht es offline-fähig.
// Die index.html im Hauptordner (GitHub Pages) bleibt dabei unverändert.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(__dirname, 'app');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });

let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
function swap(what, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prepare.js: "${what}" nicht in index.html gefunden, bitte anpassen`);
  html = html.replace(pattern, () => replacement);
}

// Google Fonts durch mitgelieferte Schriften ersetzen
const fonts = [
  ['Russo One', 400, 'russo-one', 'russo-one-latin-400-normal.woff2'],
  ['Barlow', 500, 'barlow', 'barlow-latin-500-normal.woff2'],
  ['Barlow', 700, 'barlow', 'barlow-latin-700-normal.woff2'],
];
const css = fonts.map(([family, weight, pkg, file]) => {
  const dir = path.join(__dirname, 'node_modules/@fontsource', pkg);
  fs.copyFileSync(path.join(dir, 'files', file), path.join(out, 'fonts', file));
  fs.copyFileSync(path.join(dir, 'LICENSE'), path.join(out, 'fonts', `LICENSE-${pkg}.txt`));
  return `@font-face{font-family:"${family}";font-weight:${weight};src:url(fonts/${file}) format("woff2")}`;
}).join('');
swap('Google-Schriften', /<link rel="preconnect"[^>]*>\s*<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]*>/, `<style>${css}</style>`);

// Am PC braucht es einen Knopf zum Beenden und keinen Xbox-Browser-Hinweis
swap('Vollbild-Knopf', /<button id="bFull">Vollbild<\/button>/, '<button id="bFull">Vollbild</button>\n    <button id="bQuit">Beenden</button>');
swap('Xbox-Hinweis', /<h3[^>]*>Auf der Xbox<\/h3><ul>[\s\S]*?<\/ul>/, '');
swap('Skriptende', /<\/script>/, "document.querySelector('#bFull').onclick=()=>window.desktop.vollbild();\ndocument.querySelector('#bQuit').onclick=()=>window.desktop.beenden();\n</script>");

fs.writeFileSync(path.join(out, 'index.html'), html);
fs.cpSync(path.join(root, 'musik'), path.join(out, 'musik'), { recursive: true });
console.log('app/ ist bereit');
