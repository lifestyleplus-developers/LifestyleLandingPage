import { LEGAL_NAME, ADDRESS } from './company';

const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
  );

const STYLE = `
:root {
  color-scheme: light dark;
  --bg: #FAF9F5;
  --text: #1A1A1A;
  --muted: #4A4A46;
  --link: #0B4AA2;
  --line: #CFCBBF;
  --button-bg: #0B4AA2;
  --button-text: #FFFFFF;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #111113;
    --text: #EDEDEA;
    --muted: #B8B8B3;
    --link: #8AB4FF;
    --line: #3A3A40;
    --button-bg: #8AB4FF;
    --button-text: #111113;
  }
}
* { box-sizing: border-box; }
body {
  margin: 0;
  padding-bottom: 3rem;
  background: var(--bg);
  color: var(--text);
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.wrap { max-width: 42rem; margin: 0 auto; padding: 0 1rem; }
.app-name { margin: 1rem 0 0; font-weight: 700; }
.pages {
  display: flex;
  flex-wrap: wrap;
  margin: 0.5rem 0 0;
  padding: 0;
  list-style: none;
  border-bottom: 1px solid var(--line);
}
.pages li { display: flex; }
.pages a { display: inline-flex; align-items: center; min-height: 44px; padding-right: 1.25rem; }
.pages a[aria-current='page'] { font-weight: 700; }
h1 { margin: 1.5rem 0 0.5rem; font-size: 1.75rem; line-height: 1.25; }
h2 { margin: 2rem 0 0.5rem; font-size: 1.25rem; line-height: 1.3; }
h3 { margin: 1.5rem 0 0.25rem; font-size: 1.05rem; line-height: 1.4; }
p, ul, ol, table, address { margin: 0 0 1rem; }
address { font-style: normal; }
ul, ol { padding-left: 1.25rem; }
main li + li { margin-top: 0.35rem; }
.updated { margin-top: 0; color: var(--muted); }
table { width: 100%; border-collapse: collapse; }
th, td {
  padding: 0.6rem 0.75rem 0.6rem 0;
  border-bottom: 1px solid var(--line);
  text-align: left;
  vertical-align: top;
}
th { font-weight: 700; }
a {
  color: var(--link);
  text-decoration: underline;
  text-underline-offset: 0.15em;
}
a:visited { color: var(--link); }
a:hover { text-decoration-thickness: 2px; }
a:focus-visible { outline: 3px solid var(--link); outline-offset: 3px; border-radius: 2px; }
.button {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  min-height: 44px;
  padding: 0.5rem 1.1rem;
  border-radius: 8px;
  background: var(--button-bg);
  color: var(--button-text);
  font-weight: 700;
}
.button:visited { color: var(--button-text); }
.foot {
  margin-top: 2.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--line);
  color: var(--muted);
}
`;

export function pageResponse({ app, current, title, description, h1, updated, body }) {
  const links = app.pages
    .map((page) => {
      const ariaCurrent = page.path === current ? ' aria-current="page"' : '';
      return `<li><a href="${app.basePath}/${page.path}"${ariaCurrent}>${esc(page.label)}</a></li>`;
    })
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="color-scheme" content="light dark">
<meta name="description" content="${esc(description)}">
<title>${esc(title)}</title>
<style>${STYLE}</style>
</head>
<body>
<header class="wrap"><p class="app-name">${esc(app.name)}</p></header>
<nav class="wrap" aria-label="${esc(app.name)} pages"><ul class="pages">${links}</ul></nav>
<main class="wrap">
<h1>${esc(h1)}</h1>
${updated ? `<p class="updated">Last updated: ${esc(updated)}</p>` : ''}
${body}
</main>
<footer class="wrap foot"><p>${esc(LEGAL_NAME)}, ${esc(ADDRESS)}</p></footer>
</body>
</html>
`;

  return new Response(html, {
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}
