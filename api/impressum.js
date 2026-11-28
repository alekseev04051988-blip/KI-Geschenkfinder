function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}

export default function handler(req, res) {
  const name = process.env.IMPRESSUM_NAME || '[Vor- und Nachname]';
  const coLine = process.env.IMPRESSUM_CO || 'c/o Postflex #[PFX-XXX-XXX]';
  const street = process.env.IMPRESSUM_STREET || '[Straße und Hausnummer laut Postflex]';
  const city = process.env.IMPRESSUM_CITY || '[PLZ und Ort laut Postflex]';
  const email = process.env.IMPRESSUM_EMAIL || 'ki.geschenkfinder@gmail.com';

  const html = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light dark" />
  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
  <meta name="googlebot" content="noindex, nofollow, noarchive, nosnippet" />
  <meta name="bingbot" content="noindex, nofollow, noarchive" />
  <title>Impressum — KI-Geschenkfinder</title>
  <style>
    :root {
      color-scheme: light dark;
      --bg: #f6f7fb;
      --surface: #ffffff;
      --text: #111827;
      --muted: #5b6474;
      --border: rgba(17, 24, 39, 0.09);
      --accent: #7c3aed;
      --accent-2: #ec4899;
      --shadow: 0 12px 32px rgba(17, 24, 39, 0.08);
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #0b0f19;
        --surface: #131a2a;
        --text: #f3f6fc;
        --muted: #98a4bc;
        --border: rgba(255, 255, 255, 0.09);
        --accent: #8b5cf6;
        --accent-2: #f472b6;
        --shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
      }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      line-height: 1.6;
    }
    .topbar {
      position: sticky; top: 0; z-index: 20;
      background: color-mix(in srgb, var(--bg) 88%, transparent);
      backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border);
    }
    .topbar-in {
      max-width: 740px; margin: 0 auto; padding: 12px 16px;
      display: flex; align-items: center; justify-content: space-between;
    }
    .logo {
      font-weight: 900; font-size: 1.05rem; text-decoration: none;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .back-link {
      font-size: 0.85rem; font-weight: 700; color: var(--accent); text-decoration: none;
    }
    .wrap { max-width: 740px; margin: 0 auto; padding: 22px 16px 48px; }
    .card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 20px; padding: 22px; box-shadow: var(--shadow);
    }
    h1 { margin: 0 0 16px; font-size: 1.6rem; }
    h2 { margin: 22px 0 8px; font-size: 1.05rem; }
    p { margin: 0 0 10px; color: var(--muted); font-size: 0.92rem; }
    strong { color: var(--text); }
    a { color: var(--accent); }
    footer {
      margin-top: 24px; text-align: center; font-size: 0.8rem; color: var(--muted);
    }
    footer a { text-decoration: none; font-weight: 700; }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-in">
      <a class="logo" href="/">🎁 KI-Geschenkfinder</a>
      <a class="back-link" href="/">← Zur Startseite</a>
    </div>
  </header>

  <main class="wrap">
    <article class="card">
      <h1>Impressum</h1>

      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        <strong>KI-Geschenkfinder</strong><br />
        ${escapeHtml(name)}<br />
        ${escapeHtml(coLine)}<br />
        ${escapeHtml(street)}<br />
        ${escapeHtml(city)}<br />
        Deutschland
      </p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>
      </p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>
        ${escapeHtml(name)}<br />
        Anschrift wie oben
      </p>

      <h2>Hinweis zum Amazon-Partnerprogramm</h2>
      <p>
        Der Betreiber dieser Website ist Teilnehmer des Amazon EU-Partnerprogramms (Partner-ID: <strong>kigeschenkfinder-21</strong>), das zur Bereitstellung eines Mediums für Websites konzipiert wurde, mittels dessen durch die Platzierung von Werbeanzeigen und Links zu Amazon.de Werbekostenerstattungen verdient werden können. Mit * gekennzeichnete Links sind Affiliate-Links. Für Besucher entstehen dadurch keine Mehrkosten.
      </p>

      <h2>Verbraucherstreitbeilegung / Universalschlichtungsstelle (§ 36 VSBG)</h2>
      <p>
        Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Unser Angebot enthält Links zu externen Websites Dritter (insbesondere Amazon.de), auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich.
      </p>
    </article>

    <footer>
      <a href="/">Startseite</a> · <a href="/geschenke">Geschenk-Ratgeber</a> · <a href="/datenschutz" rel="nofollow">Datenschutz</a>
    </footer>
  </main>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive, nosnippet');
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  return res.status(200).send(html);
}
