// MARKET DATA (mid-Dec 2026): price, EPS (diluted, trailing 12m) and dividend from the TradingView Kenya table.
// DPS = trailing dividend yield x price (Equity's 5.75 is its declared FY2025 dividend). EPS is null where no source gave one.
// bvps and the 3-year matrix (rev, pat, ocf, nii, nfi) are null until verified against company annual reports.
const STOCKS = [
  { ticker: "EQTY", name: "Equity Group Holdings", sector: "Banking", asOf: "18 Dec 2026", price: 93.75, eps: 23.48, bvps: null, dps: 5.75, rev: null, pat: null, ocf: null },
  { ticker: "KCB", name: "KCB Group Plc", sector: "Banking", asOf: "18 Dec 2026", price: 86.00, eps: 23.26, bvps: null, dps: 4.97, rev: null, pat: null, ocf: null },
  { ticker: "COOP", name: "Co-operative Bank", sector: "Banking", asOf: "18 Dec 2026", price: 35.90, eps: 6.07, bvps: null, dps: 2.96, rev: null, pat: null, ocf: null },
  { ticker: "SCBK", name: "Standard Chartered Kenya", sector: "Banking", asOf: "18 Dec 2026", price: 328.00, eps: 34.83, bvps: null, dps: 31.46, rev: null, pat: null, ocf: null },
  { ticker: "ABSA", name: "Absa Bank Kenya", sector: "Banking", asOf: "18 Dec 2026", price: 30.00, eps: 4.01, bvps: null, dps: 2.35, rev: null, pat: null, ocf: null },
  { ticker: "NCBA", name: "NCBA Group Plc", sector: "Banking", asOf: "18 Dec 2026", price: 86.00, eps: 15.65, bvps: null, dps: 8.19, rev: null, pat: null, ocf: null },
  { ticker: "SCOM", name: "Safaricom Plc", sector: "Telecoms", asOf: "18 Dec 2026", price: 32.40, eps: 2.39, bvps: null, dps: 1.99, rev: null, pat: null, ocf: null },
  { ticker: "KPLC", name: "Kenya Power & Lighting", sector: "Energy", asOf: "18 Dec 2026", price: 20.25, eps: null, bvps: null, dps: 1.50, rev: null, pat: null, ocf: null },
  { ticker: "KEGN", name: "KenGen Plc", sector: "Energy", asOf: "18 Dec 2026", price: 9.48, eps: null, bvps: null, dps: 0.75, rev: null, pat: null, ocf: null },
  { ticker: "EABL", name: "East African Breweries", sector: "FMCG", asOf: "18 Dec 2026", price: 282.00, eps: 19.08, bvps: null, dps: 12.89, rev: null, pat: null, ocf: null },
  { ticker: "BAT", name: "British American Tobacco Kenya", sector: "FMCG", asOf: "18 Dec 2026", price: 495.00, eps: null, bvps: null, dps: 71.78, rev: null, pat: null, ocf: null },
  { ticker: "BRIT", name: "Britam Holdings", sector: "Insurance", asOf: "18 Dec 2026", price: 17.95, eps: 2.56, bvps: null, dps: 0.00, rev: null, pat: null, ocf: null },
  { ticker: "JUB", name: "Jubilee Holdings", sector: "Insurance", asOf: "18 Dec 2026", price: 395.00, eps: 81.94, bvps: null, dps: 14.81, rev: null, pat: null, ocf: null },
  { ticker: "CTUM", name: "Centum Investment", sector: "Investment", asOf: "18 Dec 2026", price: 17.30, eps: null, bvps: null, dps: 0.44, rev: null, pat: null, ocf: null }
];

const NEWS = [
  { sector: "Banking", tag: "Disclosure", date: "Dec 2026", title: "Tier-1 Kenyan banks report resilient net interest income alongside digital fee growth." },
  { sector: "Telecoms", tag: "Macro", date: "Dec 2026", title: "M-Pesa and mobile data volumes continue to anchor telecom operating cash flows." },
  { sector: "Energy", tag: "NSE Update", date: "Nov 2026", title: "Geothermal output and tariff adjustments support utility cash conversion." },
  { sector: "FMCG", tag: "Dividend", date: "Nov 2026", title: "Regional beverage and consumer demand keeps dividend payouts in focus (5% resident WHT applies)." },
  { sector: "Macro", tag: "CBK", date: "Dec 2026", title: "CBK policy rate stance and T-bill yields remain key drivers for NSE equity valuations." },
];

const INDEX = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <title>SokoLens — NSE Stock Analytics for Kenya</title>\n  <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\" />\n  <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin />\n  <link href=\"https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap\" rel=\"stylesheet\" />\n  <style>\n    :root {\n      --bg: #060d1f;\n      --surface: rgba(15, 27, 52, 0.72);\n      --surface-solid: #0f1b34;\n      --border: rgba(148, 163, 184, 0.16);\n      --text: #f1f5f9;\n      --muted: #94a3b8;\n      --emerald: #10b981;\n      --emerald-dim: rgba(16, 185, 129, 0.14);\n      --amber: #f59e0b;\n      --red: #f43f5e;\n      --cyan: #38bdf8;\n    }\n    * { box-sizing: border-box; margin: 0; padding: 0; }\n    body {\n      font-family: 'Plus Jakarta Sans', sans-serif;\n      background:\n        radial-gradient(circle at 15% 10%, rgba(16, 185, 129, 0.14), transparent 36%),\n        radial-gradient(circle at 85% 0%, rgba(56, 189, 248, 0.12), transparent 38%),\n        var(--bg);\n      color: var(--text);\n      min-height: 100vh;\n      line-height: 1.5;\n    }\n    h1, h2, h3, .brand { font-family: 'Space Grotesk', sans-serif; }\n    .mono { font-family: 'JetBrains Mono', monospace; }\n    .disclaimer {\n      background: rgba(245, 158, 11, 0.12);\n      border-bottom: 1px solid rgba(245, 158, 11, 0.3);\n      color: #fde68a;\n      text-align: center;\n      font-size: 0.78rem;\n      padding: 0.45rem 1rem;\n    }\n    .wrap { max-width: 1180px; margin: 0 auto; padding: 1.25rem; }\n    header {\n      display: flex; flex-wrap: wrap; gap: 1rem; justify-content: space-between; align-items: center;\n      margin-bottom: 1.25rem;\n    }\n    .brand { display: flex; align-items: center; gap: 0.6rem; font-size: 1.45rem; font-weight: 700; }\n    .dot { width: 12px; height: 12px; border-radius: 50%; background: var(--emerald); box-shadow: 0 0 14px var(--emerald); }\n    .badge {\n      font-size: 0.75rem; padding: 0.3rem 0.65rem; border-radius: 999px;\n      border: 1px solid var(--border); background: var(--surface); color: var(--muted);\n    }\n    .controls { display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center; margin-bottom: 1rem; }\n    input[type=\"search\"] {\n      flex: 1; min-width: 220px; padding: 0.65rem 0.9rem; border-radius: 10px;\n      border: 1px solid var(--border); background: var(--surface-solid); color: var(--text);\n      font-family: inherit; font-size: 0.92rem;\n    }\n    .pills { display: flex; flex-wrap: wrap; gap: 0.45rem; margin-bottom: 1rem; }\n    .pill {\n      padding: 0.4rem 0.85rem; border-radius: 999px; border: 1px solid var(--border);\n      background: var(--surface); color: var(--muted); cursor: pointer; font-size: 0.82rem; font-weight: 600;\n      transition: all 0.15s ease;\n    }\n    .pill.active, .pill:hover { background: var(--emerald-dim); border-color: var(--emerald); color: #d1fae5; }\n    .card {\n      background: var(--surface); backdrop-filter: blur(12px);\n      border: 1px solid var(--border); border-radius: 16px; padding: 1.15rem; margin-bottom: 1.15rem;\n    }\n    .hero { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem; }\n    .price { font-size: 2rem; font-weight: 700; }\n    .pos { color: var(--emerald); }\n    .neg { color: var(--red); }\n    .grid-ratios { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.85rem; margin-bottom: 1.15rem; }\n    .ratio-card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 0.95rem; }\n    .ratio-label { color: var(--muted); font-size: 0.78rem; margin-bottom: 0.2rem; }\n    .ratio-val { font-size: 1.35rem; font-weight: 700; }\n    .ratio-note { color: var(--muted); font-size: 0.72rem; margin-top: 0.25rem; }\n    table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }\n    th, td { text-align: left; padding: 0.65rem 0.55rem; border-bottom: 1px solid var(--border); }\n    th { color: var(--muted); font-weight: 600; font-size: 0.76rem; text-transform: uppercase; letter-spacing: 0.04em; }\n    .table-wrap { overflow-x: auto; }\n    .news-item { padding: 0.75rem 0; border-bottom: 1px solid var(--border); }\n    .news-item:last-child { border-bottom: none; }\n    .news-meta { font-size: 0.74rem; color: var(--cyan); margin-bottom: 0.2rem; }\n    .sub-note { font-size: 0.78rem; color: var(--muted); margin-top: 0.35rem; }\n    .btn { background: var(--emerald); color: #04210f; border: 0; border-radius: 10px; padding: 0.6rem 1rem; font-family: inherit; font-weight: 700; font-size: 0.88rem; cursor: pointer; }\n    .btn:disabled { opacity: 0.5; cursor: wait; }\n    button.badge { cursor: pointer; font-family: inherit; }\n    .locked { display: grid; gap: 0.75rem; justify-items: center; text-align: center; padding: 1rem; color: var(--muted); font-size: 0.88rem; }\n    .modal { position: fixed; inset: 0; background: rgba(2, 6, 23, 0.72); display: grid; place-items: center; padding: 1rem; z-index: 10; }\n    .modal[hidden] { display: none; }\n    .modal .card { max-width: 400px; width: 100%; margin: 0; }\n    .modal input { width: 100%; margin: 0.3rem 0 0.8rem; padding: 0.65rem 0.9rem; border-radius: 10px; border: 1px solid var(--border); background: var(--surface-solid); color: var(--text); font: inherit; }\n    footer { text-align: center; color: var(--muted); font-size: 0.76rem; padding: 1.5rem 0 2rem; }\n  </style>\n</head>\n<body>\n  <div class=\"disclaimer\">\n    Informational &amp; educational analysis only — <strong>not financial advice</strong>. Verify figures against official NSE / audited company filings before investing.\n  </div>\n\n  <div class=\"wrap\">\n    <header>\n      <div class=\"brand\"><span class=\"dot\"></span> SokoLens <span class=\"badge\">NSE · Kenya</span></div>\n      <button class=\"badge\" id=\"passBtn\"></button>\n    </header>\n\n    <div class=\"controls\">\n      <input type=\"search\" id=\"searchInput\" placeholder=\"Search NSE ticker or company (e.g., SCOM, EQTY, KCB, KPLC)...\" />\n    </div>\n\n    <div class=\"pills\" id=\"sectorPills\"></div>\n    <div class=\"pills\" id=\"tickerPills\"></div>\n\n    <div class=\"card hero\" id=\"heroCard\"></div>\n\n    <div class=\"grid-ratios\" id=\"ratioGrid\"></div>\n\n    <div class=\"card\">\n      <h2 style=\"font-size:1.1rem; margin-bottom:0.65rem;\">3-Year Financial Matrix (KES Millions)</h2>\n      <div class=\"table-wrap\" id=\"matrixWrap\"></div>\n      <p class=\"sub-note\" id=\"matrixNote\"></p>\n    </div>\n\n    <div class=\"card\">\n      <h2 style=\"font-size:1.1rem; margin-bottom:0.65rem;\">Sector Peer Comparison</h2>\n      <div class=\"table-wrap\" id=\"peerWrap\"></div>\n    </div>\n\n    <div class=\"card\">\n      <h2 style=\"font-size:1.1rem; margin-bottom:0.65rem;\">NSE Corporate Disclosures &amp; Macro News</h2>\n      <div id=\"newsFeed\"></div>\n    </div>\n\n    <div class=\"card\">\n      <h2 style=\"font-size:1.1rem; margin-bottom:0.5rem;\">Quick Interpretation Guide</h2>\n      <p style=\"font-size:0.86rem; color:var(--muted);\">\n        <strong>P/E Ratio:</strong> Price paid per KES 1 of annual profit. Lower can signal value or slow growth.<br/>\n        <strong>P/B Ratio:</strong> Useful for banks—compares share price to book equity per share.<br/>\n        <strong>ROE %:</strong> Return generated on shareholders' equity (higher is generally stronger).<br/>\n        <strong>Dividend Yield %:</strong> Gross annual dividend ÷ share price (note <strong>5% resident WHT</strong> in Kenya).<br/>\n        <strong>Graham Number:</strong> √(22.5 × EPS × BVPS) — classic conservative valuation ceiling (N/A if EPS or BVPS ≤ 0).\n      </p>\n    </div>\n\n    <footer>SokoLens © 2026 · Built for Kenyan retail investors · Educational use only</footer>\n  </div>\n\n  <div class=\"modal\" id=\"payModal\" hidden>\n    <div class=\"card\">\n      <h2 style=\"font-size:1.15rem;\">SokoLens Pass · KES 1,250 / 30 days</h2>\n      <p class=\"sub-note\" style=\"margin-bottom:0.9rem;\">Unlocks the 3-year financial matrix and the NSE news feed. Pay with an M-Pesa prompt.</p>\n      <label class=\"sub-note\" for=\"payEmail\">Email</label>\n      <input id=\"payEmail\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\" />\n      <label class=\"sub-note\" for=\"payPhone\">M-Pesa number</label>\n      <input id=\"payPhone\" type=\"tel\" placeholder=\"0712 345 678\" autocomplete=\"tel\" />\n      <button class=\"btn\" id=\"payBtn\" onclick=\"startPay()\">Pay KES 1,250</button>\n      <button class=\"pill\" onclick=\"closePay()\">Close</button>\n      <p class=\"sub-note\" id=\"payMsg\" style=\"margin-top:0.7rem;\"></p>\n    </div>\n  </div>\n\n  <script>\n    let STOCKS = [], NEWS = [], PREMIUM = {}, PASS = null, TOKEN = null;\n\n    \n\n    let activeSector = \"All\";\n    let activeTicker = \"EQTY\";\n\n    const fmtNum = (n) => n.toLocaleString(\"en-KE\");\n    const yoy = (curr, prev) => ((curr - prev) / Math.abs(prev)) * 100;\n    const fmtYoy = (v) => `<span class=\"${v >= 0 ? 'pos' : 'neg'} mono\">${v >= 0 ? '+' : ''}${v.toFixed(1)}%</span>`;\n\n    function render() {\n      const sectors = [\"All\", ...new Set(STOCKS.map(s => s.sector))];\n      document.getElementById(\"sectorPills\").innerHTML = sectors.map(sec =>\n        `<button class=\"pill ${sec === activeSector ? 'active' : ''}\" onclick=\"activeSector='${sec}'; render();\">${sec}</button>`\n      ).join(\"\");\n\n      const q = document.getElementById(\"searchInput\").value.trim().toLowerCase();\n      const filtered = STOCKS.filter(s =>\n        (activeSector === \"All\" || s.sector === activeSector) &&\n        (!q || s.ticker.toLowerCase().includes(q) || s.name.toLowerCase().includes(q) || s.sector.toLowerCase().includes(q))\n      );\n\n      document.getElementById(\"tickerPills\").innerHTML = filtered.map(s =>\n        `<button class=\"pill ${s.ticker === activeTicker ? 'active' : ''}\" onclick=\"activeTicker='${s.ticker}'; render();\">${s.ticker}</button>`\n      ).join(\"\");\n\n      if (!STOCKS.length) { $(\"heroCard\").innerHTML = \"<p class=\\\"sub-note\\\">Loading market data…</p>\"; return; }\n      const stock = STOCKS.find(s => s.ticker === activeTicker) || filtered[0] || STOCKS[0];\n      activeTicker = stock.ticker;\n\n      document.getElementById(\"heroCard\").innerHTML = `\n        <div>\n          <div style=\"color:var(--emerald); font-weight:600; font-size:0.82rem;\">${stock.sector}</div>\n          <h1 style=\"font-size:1.65rem;\">${stock.name} <span class=\"mono\" style=\"color:var(--muted); font-size:1.1rem;\">(${stock.ticker})</span></h1>\n        </div>\n        <div style=\"text-align:right;\">\n          <div style=\"color:var(--muted); font-size:0.75rem;\">Share price · ${stock.asOf || \"\"}</div>\n          <div class=\"price mono\">KES ${stock.price.toFixed(2)}</div>\n        </div>\n      `;\n\n      const pe = stock.eps > 0 ? (stock.price / stock.eps).toFixed(2) + \"x\" : \"N/A\";\n      const pb = stock.bvps > 0 ? (stock.price / stock.bvps).toFixed(2) + \"x\" : \"N/A\";\n      const roe = stock.bvps > 0 ? ((stock.eps / stock.bvps) * 100).toFixed(1) + \"%\" : \"N/A\";\n      const dy = ((stock.dps / stock.price) * 100).toFixed(2) + \"%\";\n      const graham = (stock.eps > 0 && stock.bvps > 0) ? Math.sqrt(22.5 * stock.eps * stock.bvps) : null;\n      const grahamTxt = graham ? `KES ${graham.toFixed(2)}` : \"N/A\";\n      const grahamNote = graham ? `${stock.price < graham ? 'Below' : 'Above'} Graham ceiling by ${Math.abs(((stock.price - graham) / graham) * 100).toFixed(1)}%` : \"Requires positive EPS & BVPS\";\n\n      document.getElementById(\"ratioGrid\").innerHTML = `\n        <div class=\"ratio-card\"><div class=\"ratio-label\">P/E Ratio</div><div class=\"ratio-val mono\">${pe}</div><div class=\"ratio-note\">Price / EPS (${stock.eps != null ? \"KES \" + stock.eps.toFixed(2) : \"EPS n/a\"})</div></div>\n        <div class=\"ratio-card\"><div class=\"ratio-label\">P/B Ratio</div><div class=\"ratio-val mono\">${pb}</div><div class=\"ratio-note\">Price / BVPS (${stock.bvps != null ? \"KES \" + stock.bvps.toFixed(2) : \"BVPS being verified\"})</div></div>\n        <div class=\"ratio-card\"><div class=\"ratio-label\">ROE %</div><div class=\"ratio-val mono\">${roe}</div><div class=\"ratio-note\">EPS / BVPS proxy</div></div>\n        <div class=\"ratio-card\"><div class=\"ratio-label\">Gross Dividend Yield</div><div class=\"ratio-val mono\">${dy}</div><div class=\"ratio-note\">DPS KES ${stock.dps.toFixed(2)} · 5% resident WHT</div></div>\n        <div class=\"ratio-card\"><div class=\"ratio-label\">Graham Number</div><div class=\"ratio-val mono\">${grahamTxt}</div><div class=\"ratio-note\">${grahamNote}</div></div>\n      `;\n\n      const full = { ...stock, ...(PREMIUM[stock.ticker] || {}) };\n      ensurePremium(stock.ticker);\n      if (!full.rev) { $(\"matrixWrap\").innerHTML = (PASS && PREMIUM[stock.ticker] !== undefined) ? '<div class=\"locked\">Verified 3-year financials for this company are being added.</div>' : lockedHTML(\"The 3-year financial matrix\"); $(\"matrixNote\").textContent = \"\"; } else { const stock = full;\n      const revLabel = stock.sector === \"Banking\" ? \"Total Operating Income\" : \"Revenue\";\n      let bankRows = \"\";\n      if (stock.sector === \"Banking\" && stock.nii && stock.nfi) {\n        bankRows = `\n          <tr><td style=\"padding-left:1.25rem; color:var(--muted);\">↳ Net Interest Income (NII)</td><td class=\"mono\">${fmtNum(stock.nii[0])}</td><td class=\"mono\">${fmtNum(stock.nii[1])}</td><td class=\"mono\">${fmtNum(stock.nii[2])}</td><td>${fmtYoy(yoy(stock.nii[2], stock.nii[1]))}</td></tr>\n          <tr><td style=\"padding-left:1.25rem; color:var(--muted);\">↳ Non-Funded Income (NFI)</td><td class=\"mono\">${fmtNum(stock.nfi[0])}</td><td class=\"mono\">${fmtNum(stock.nfi[1])}</td><td class=\"mono\">${fmtNum(stock.nfi[2])}</td><td>${fmtYoy(yoy(stock.nfi[2], stock.nfi[1]))}</td></tr>\n        `;\n      }\n\n      document.getElementById(\"matrixWrap\").innerHTML = `\n        <table>\n          <thead><tr><th>Metric</th><th>FY 2023</th><th>FY 2024</th><th>FY 2025</th><th>YoY (24→25)</th></tr></thead>\n          <tbody>\n            <tr><td><strong>${revLabel}</strong></td><td class=\"mono\">${fmtNum(stock.rev[0])}</td><td class=\"mono\">${fmtNum(stock.rev[1])}</td><td class=\"mono\">${fmtNum(stock.rev[2])}</td><td>${fmtYoy(yoy(stock.rev[2], stock.rev[1]))}</td></tr>\n            ${bankRows}\n            <tr><td><strong>Net Profit (PAT)</strong></td><td class=\"mono\">${fmtNum(stock.pat[0])}</td><td class=\"mono\">${fmtNum(stock.pat[1])}</td><td class=\"mono\">${fmtNum(stock.pat[2])}</td><td>${fmtYoy(yoy(stock.pat[2], stock.pat[1]))}</td></tr>\n            <tr><td><strong>Operating Cash Flow</strong></td><td class=\"mono\">${fmtNum(stock.ocf[0])}</td><td class=\"mono\">${fmtNum(stock.ocf[1])}</td><td class=\"mono\">${fmtNum(stock.ocf[2])}</td><td>${fmtYoy(yoy(stock.ocf[2], stock.ocf[1]))}</td></tr>\n          </tbody>\n        </table>\n      `;\n      const ocfRatio = (stock.ocf[2] / stock.pat[2]).toFixed(2);\n      document.getElementById(\"matrixNote\").textContent = `Cash Conversion Check (FY 2025 OCF / Net Profit): ${ocfRatio}x.`; }\n\n      const peers = STOCKS.filter(s => s.sector === stock.sector);\n      document.getElementById(\"peerWrap\").innerHTML = `\n        <table>\n          <thead><tr><th>Ticker</th><th>Price</th><th>P/E</th><th>P/B</th><th>ROE %</th><th>Div Yield</th></tr></thead>\n          <tbody>\n            ${peers.map(p => `\n              <tr style=\"${p.ticker === stock.ticker ? 'background:rgba(16,185,129,0.08);' : ''}\">\n                <td><strong>${p.ticker}</strong></td>\n                <td class=\"mono\">KES ${p.price.toFixed(2)}</td>\n                <td class=\"mono\">${fx(p.price / p.eps, 2, \"x\")}</td>\n                <td class=\"mono\">${fx(p.price / p.bvps, 2, \"x\")}</td>\n                <td class=\"mono\">${fx((p.eps / p.bvps) * 100, 1, \"%\")}</td>\n                <td class=\"mono\">${((p.dps / p.price) * 100).toFixed(2)}%</td>\n              </tr>\n            `).join(\"\")}\n          </tbody>\n        </table>\n      `;\n\n      const relevantNews = NEWS.filter(n => n.sector === stock.sector || n.sector === \"Macro\");\n      document.getElementById(\"newsFeed\").innerHTML = !PASS ? lockedHTML(\"The NSE news feed\") : relevantNews.map(n => `\n        <div class=\"news-item\">\n          <div class=\"news-meta\">${n.tag} · ${n.sector} · ${n.date}</div>\n          <div style=\"font-size:0.9rem;\">${n.title}</div>\n        </div>\n      `).join(\"\");\n    }\n\n    const $ = (id) => document.getElementById(id);\n    const fx = (n, d, s = \"\") => (Number.isFinite(n) && n > 0 ? n.toFixed(d) + s : \"—\");\n    const load = (k) => { try { return localStorage.getItem(k); } catch { return null; } };\n    const store = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };\n    const api = async (path, opts = {}) => {\n      const r = await fetch(path, { ...opts, headers: { \"Content-Type\": \"application/json\", ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) } });\n      return { ok: r.ok, status: r.status, data: await r.json().catch(() => ({})) };\n    };\n    const lockedHTML = (what) => `<div class=\"locked\"><div>🔒 ${what} is part of the SokoLens Pass</div><button class=\"btn\" onclick=\"openPay()\">Unlock · KES 1,250 / 30 days</button></div>`;\n    TOKEN = load(\"soko_token\");\n\n    function updatePassBtn() {\n      const b = $(\"passBtn\");\n      b.textContent = PASS ? `Pass active · until ${new Date(PASS.expiresAt).toLocaleDateString(\"en-KE\", { day: \"numeric\", month: \"short\" })}` : \"Get Pass · KES 1,250/mo\";\n      b.onclick = PASS ? null : openPay;\n    }\n\n    const loading = new Set();\n    async function ensurePremium(t) {\n      if (!PASS || t in PREMIUM || loading.has(t)) return;\n      loading.add(t);\n      const r = await api(`/api/stock/${t}`);\n      loading.delete(t);\n      if (r.status === 402) return endPass();\n      PREMIUM[t] = r.ok ? r.data : null;\n      render();\n    }\n\n    function endPass() {\n      PASS = TOKEN = null; PREMIUM = {}; NEWS = []; store(\"soko_token\", null);\n      updatePassBtn(); render();\n    }\n\n    async function grant(token, expiresAt) {\n      TOKEN = token; PASS = { expiresAt };\n      store(\"soko_token\", token); store(\"soko_ref\", null);\n      const n = await api(\"/api/news\");\n      NEWS = n.ok ? n.data : [];\n      updatePassBtn(); render();\n    }\n\n    let pollTimer;\n    const openPay = () => { $(\"payMsg\").textContent = \"\"; $(\"payModal\").hidden = false; };\n    function closePay() { clearInterval(pollTimer); $(\"payBtn\").disabled = false; $(\"payModal\").hidden = true; }\n\n    async function startPay() {\n      const msg = $(\"payMsg\"), btn = $(\"payBtn\");\n      btn.disabled = true; msg.textContent = \"Sending M-Pesa prompt…\";\n      const r = await api(\"/api/pay/mpesa\", { method: \"POST\", body: JSON.stringify({ email: $(\"payEmail\").value.trim(), phone: $(\"payPhone\").value.trim() }) });\n      if (!r.ok) { msg.textContent = r.data.error || \"Could not start payment.\"; btn.disabled = false; return; }\n      store(\"soko_ref\", r.data.reference); // lets us recover access if the tab closes before confirmation\n      msg.textContent = r.data.message;\n      let tries = 0;\n      pollTimer = setInterval(async () => {\n        const s = await api(`/api/pay/status?reference=${encodeURIComponent(r.data.reference)}`);\n        if (s.data.paid) { clearInterval(pollTimer); await grant(s.data.token, s.data.expiresAt); closePay(); }\n        else if (++tries > 40) { clearInterval(pollTimer); btn.disabled = false; msg.textContent = \"No payment detected yet. If M-Pesa charged you, reopen this page in a minute and your pass will activate.\"; }\n      }, 3000);\n    }\n\n    async function init() {\n      STOCKS = await fetch(\"/api/stocks\").then((r) => r.json()).catch(() => []);\n      const ref = load(\"soko_ref\");\n      if (TOKEN) {\n        const v = await api(\"/api/auth/verify\");\n        v.ok && v.data.active ? await grant(TOKEN, v.data.expiresAt) : endPass();\n      } else if (ref) {\n        const s = await api(`/api/pay/status?reference=${encodeURIComponent(ref)}`);\n        if (s.data.paid) await grant(s.data.token, s.data.expiresAt); else if (s.status === 404) store(\"soko_ref\", null);\n      }\n      updatePassBtn(); render();\n    }\n\n    document.getElementById(\"searchInput\").addEventListener(\"input\", render);\n    init();\n  </script>\n</body>\n</html>\n";
const ADMIN = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"UTF-8\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n<meta name=\"robots\" content=\"noindex\" />\n<title>SokoLens Admin</title>\n<style>\n  :root { --bg:#060d1f; --surface:#0f1b34; --border:rgba(148,163,184,.16); --text:#f1f5f9; --muted:#94a3b8; --emerald:#10b981; }\n  * { box-sizing:border-box; margin:0; padding:0; }\n  body { font-family:system-ui,-apple-system,sans-serif; background:var(--bg); color:var(--text); padding:1.1rem; line-height:1.5; max-width:900px; margin:0 auto; }\n  h1 { font-size:1.3rem; margin-bottom:1rem; } h2 { font-size:1rem; margin:1.4rem 0 .6rem; }\n  .stats { display:grid; grid-template-columns:repeat(2,1fr); gap:.7rem; }\n  .stat,.box { background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:.9rem; }\n  .l,.m { color:var(--muted); font-size:.76rem; } .v { font-size:1.4rem; font-weight:700; color:var(--emerald); }\n  .wrap { overflow-x:auto; } table { width:100%; border-collapse:collapse; font-size:.85rem; }\n  th,td { text-align:left; padding:.55rem .5rem; border-bottom:1px solid var(--border); white-space:nowrap; }\n  th { color:var(--muted); font-size:.72rem; text-transform:uppercase; }\n  textarea { width:100%; font:inherit; padding:.65rem; border-radius:10px; border:1px solid var(--border); background:var(--bg); color:var(--text); }\n  input,button { font:inherit; padding:.6rem .9rem; border-radius:10px; border:1px solid var(--border); background:var(--bg); color:var(--text); }\n  button { background:var(--emerald); color:#04210f; font-weight:700; border:0; cursor:pointer; }\n  button.ghost { background:var(--surface); color:var(--muted); border:1px solid var(--border); }\n  #login { display:grid; gap:.7rem; max-width:340px; margin-top:2rem; } #err { color:#f43f5e; font-size:.85rem; }\n  [hidden] { display:none !important; }\n</style>\n</head>\n<body>\n  <h1>SokoLens Admin</h1>\n  <form id=\"login\" onsubmit=\"return signIn()\" hidden>\n    <input id=\"key\" type=\"password\" placeholder=\"Admin key\" autocomplete=\"current-password\" />\n    <button>Sign in</button><div id=\"err\"></div>\n  </form>\n  <div id=\"dash\" hidden>\n    <div class=\"stats\" id=\"stats\"></div>\n    <h2>Update prices</h2>\n    <div class=\"box\">\n      <p class=\"m\" style=\"margin-bottom:.5rem;\">One line per stock, like <b>EQTY 93.75</b>. All 14 are needed. Edit the numbers, set the date, tap Save.</p>\n      <textarea id=\"px\" rows=\"8\"></textarea>\n      <p style=\"margin-top:.6rem;display:flex;gap:.5rem;\"><input id=\"pxDate\" placeholder=\"18 Dec 2026\" style=\"width:9.5rem;\"><button onclick=\"savePrices()\">Save prices</button></p>\n      <p class=\"m\" id=\"pxMsg\"></p>\n    </div>\n    <h2>Active pass holders</h2>\n    <div class=\"box wrap\"><table><thead><tr><th>Subscriber</th><th>Last seen</th><th>Visits</th><th>Expires</th></tr></thead><tbody id=\"subs\"></tbody></table></div>\n    <h2>Recent payments</h2>\n    <div class=\"box wrap\"><table><thead><tr><th>Email</th><th>Paid</th><th>Reference</th></tr></thead><tbody id=\"ledger\"></tbody></table></div>\n    <p style=\"margin-top:1rem;display:flex;gap:.5rem;\"><button onclick=\"load()\">Refresh</button><button class=\"ghost\" onclick=\"signOut()\">Sign out</button></p>\n  </div>\n<script>\n  const $ = (id) => document.getElementById(id);\n  const esc = (s) => String(s ?? \"\").replace(/[&<>\"']/g, (c) => ({ \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\", '\"': \"&quot;\", \"'\": \"&#39;\" }[c]));\n  const fmt = (t) => t ? new Date(t).toLocaleString(\"en-KE\", { day: \"numeric\", month: \"short\", hour: \"2-digit\", minute: \"2-digit\" }) : \"—\";\n  const ago = (t) => { if (!t) return \"never\"; const m = Math.round((Date.now() - t) / 6e4); return m < 1 ? \"just now\" : m < 60 ? m + \" min ago\" : m < 1440 ? Math.round(m / 60) + \" h ago\" : Math.round(m / 1440) + \" d ago\"; };\n  const empty = (n) => `<tr><td colspan=\"${n}\" class=\"m\">Nothing yet.</td></tr>`;\n\n  function signIn() { sessionStorage.setItem(\"soko_admin\", $(\"key\").value.trim()); load(); return false; }\n  function signOut() { sessionStorage.removeItem(\"soko_admin\"); load(); }\n\n  async function load() {\n    const key = sessionStorage.getItem(\"soko_admin\");\n    $(\"login\").hidden = !!key; $(\"dash\").hidden = !key;\n    if (!key) return;\n    const r = await fetch(\"/api/admin/overview\", { headers: { Authorization: \"Bearer \" + key } });\n    if (!r.ok) { sessionStorage.removeItem(\"soko_admin\"); $(\"err\").textContent = \"Wrong admin key.\"; $(\"login\").hidden = false; $(\"dash\").hidden = true; return; }\n    const d = await r.json(), day = Date.now() - 864e5;\n    $(\"stats\").innerHTML = [[\"Active passes\", d.sessions.length], [\"Seen in 24h\", d.sessions.filter((s) => s.lastSeen > day).length], [\"Payments\", d.totals.payments], [\"Revenue\", \"KES \" + d.totals.revenueKES.toLocaleString(\"en-KE\")]]\n      .map(([l, v]) => `<div class=\"stat\"><div class=\"l\">${l}</div><div class=\"v\">${v}</div></div>`).join(\"\");\n    $(\"subs\").innerHTML = d.sessions.sort((a, b) => (b.lastSeen || 0) - (a.lastSeen || 0))\n      .map((s) => `<tr><td>${esc(s.email)}<div class=\"m\">${esc(s.phone)}</div></td><td>${ago(s.lastSeen)}</td><td>${s.visits || 0}</td><td>${fmt(s.expiresAt)}</td></tr>`).join(\"\") || empty(4);\n    $(\"ledger\").innerHTML = d.ledger.map((p) => `<tr><td>${esc(p.email)}</td><td>${fmt(p.paidAt)}</td><td class=\"m\">${esc(p.reference)}</td></tr>`).join(\"\") || empty(3);\n  }\n  async function fillPrices() {\n    if ($(\"px\").value) return;\n    const l = await fetch(\"/api/stocks\").then((r) => r.json()).catch(() => []);\n    if (l.length) { $(\"px\").value = l.map((s) => s.ticker + \" \" + s.price.toFixed(2)).join(\"\\n\"); $(\"pxDate\").value = l[0].asOf || \"\"; }\n  }\n  async function savePrices(force = false) {\n    const prices = {};\n    $(\"px\").value.split(\"\\n\").forEach((ln) => { const m = ln.trim().match(/^([A-Za-z]+)[\\s,:=]+([\\d.,]+)/); if (m) prices[m[1].toUpperCase()] = parseFloat(m[2].replace(/,/g, \"\")); });\n    const asOf = $(\"pxDate\").value.trim() || new Date().toLocaleDateString(\"en-GB\", { day: \"numeric\", month: \"short\", year: \"numeric\" });\n    const r = await fetch(\"/api/admin/prices\", { method: \"POST\", headers: { \"Content-Type\": \"application/json\", Authorization: \"Bearer \" + sessionStorage.getItem(\"soko_admin\") }, body: JSON.stringify({ prices, asOf, force }) });\n    const d = await r.json().catch(() => ({}));\n    if (r.status === 409 && confirm(\"Big change for \" + d.suspicious.join(\", \") + \". Save anyway?\")) return savePrices(true);\n    $(\"pxMsg\").textContent = r.ok ? \"Saved. The site now shows prices as of \" + asOf + \".\" : (d.error || \"Could not save.\");\n  }\n  load(); fillPrices();\n</script>\n</body>\n</html>\n";


const AMOUNT = 125000; // KES 1,250.00 in cents
const PASS_SEC = 30 * 24 * 60 * 60;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    // 1. Trigger M-Pesa STK Push via Paystack
    if (url.pathname === "/api/pay/mpesa" && request.method === "POST") {
      const { email, phone } = await request.json().catch(() => ({}));
      if (!/^[^\s@<>"\'&]+@[^\s@<>"\'&]+\.[^\s@<>"\'&]+$/.test(email || "") || !phone) {
        return json({ error: "Email and M-Pesa phone number are required." }, 400, cors);
      }

      const cleanPhone = String(phone).replace(/\s+/g, "").replace(/^0/, "+254").replace(/^254/, "+254");
      if (!/^\+254[17]\d{8}$/.test(cleanPhone)) {
        return json({ error: "Enter a valid Kenyan M-Pesa number, e.g. 0712 345 678." }, 400, cors);
      }
      const reference = `SOKO-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

      const paystackRes = await fetch("https://api.paystack.co/charge", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          amount: AMOUNT,
          currency: "KES",
          reference,
          mobile_money: {
            phone: cleanPhone,
            provider: "mpesa",
          },
        }),
      });

      const data = await paystackRes.json();
      if (!data.status) {
        return json({ error: data.message || "Failed to initiate M-Pesa prompt." }, 400, cors);
      }

      await env.SOKO.put(`pending:${reference}`, JSON.stringify({ email, phone: cleanPhone }), {
        expirationTtl: 900,
      });

      return json({
        reference,
        status: data.data?.status,
        message: data.data?.display_text || "Check your phone and enter your M-Pesa PIN.",
      }, 200, cors);
    }

    // 2. Paystack Webhook (Confirms payment & grants 30-day access)
    if (url.pathname === "/api/paystack/webhook" && request.method === "POST") {
      const rawBody = await request.text();
      const signature = request.headers.get("x-paystack-signature");

      const valid = await verifySignature(rawBody, signature, env.PAYSTACK_SECRET_KEY);
      if (!valid) return new Response("Invalid signature", { status: 401 });

      const event = JSON.parse(rawBody);
      const d = event.data || {};
      if (event.event === "charge.success" && d.currency === "KES" && d.amount >= AMOUNT) {
        await grantAccess(env, d.reference, d.customer?.email);
      }

      return new Response("OK", { status: 200 });
    }

    // 3. Frontend polls this after user enters M-Pesa PIN
    if (url.pathname === "/api/pay/status" && request.method === "GET") {
      const ref = url.searchParams.get("reference");
      if (!ref) return json({ paid: false }, 400, cors);

      const done = await env.SOKO.get(`paid:${ref}`, "json");
      if (done) return json({ paid: true, ...done }, 200, cors);

      // Only references this app issued can be redeemed
      if (!(await env.SOKO.get(`pending:${ref}`))) return json({ paid: false }, 404, cors);

      const verifyRes = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(ref)}`, {
        headers: { Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}` },
      });
      const v = await verifyRes.json();
      if (v.status && v.data?.status === "success" && v.data.currency === "KES" && v.data.amount >= AMOUNT) {
        return json({ paid: true, ...(await grantAccess(env, ref, v.data.customer?.email)) }, 200, cors);
      }
      return json({ paid: false }, 200, cors);
    }

    // 4. Verify an existing session token
    if (url.pathname === "/api/auth/verify" && request.method === "GET") {
      const auth = await requireAccess(request, env);
      if (!auth) return json({ active: false }, 401, cors);
      // Track usage: one write per page load, original expiry preserved
      const token = (request.headers.get("Authorization") || "").replace("Bearer ", "").trim();
      await env.SOKO.put(`session:${token}`, JSON.stringify({ ...auth, visits: (auth.visits || 0) + 1, lastSeen: Date.now() }), {
        expirationTtl: Math.max(60, Math.ceil((auth.expiresAt - Date.now()) / 1000)),
      });
      return json({ active: true, email: auth.email, expiresAt: auth.expiresAt }, 200, cors);
    }

    // 5a. Public snapshot: price + ratio inputs only (free tier)
    if (url.pathname === "/api/stocks" && request.method === "GET") {
      const live = (await env.SOKO.get("prices:latest", "json")) || {};
      return json(STOCKS.map(({ ticker, name, sector, asOf, price, eps, bvps, dps }) => ({ ticker, name, sector, asOf: live.asOf || asOf, price: live.prices?.[ticker] ?? price, eps, bvps, dps })), 200, cors);
    }

    // 5b. Pass-only data: 3-year financials and news
    if (url.pathname.startsWith("/api/stock/") || url.pathname === "/api/news") {
      const auth = await requireAccess(request, env);
      if (!auth) {
        return json({ error: "Active KES 1,250 monthly pass required." }, 402, cors);
      }
      if (url.pathname === "/api/news") return json(NEWS, 200, cors);
      const stock = STOCKS.find((s) => s.ticker === url.pathname.split("/").pop().toUpperCase());
      return stock ? json(stock, 200, cors) : json({ error: "Unknown ticker." }, 404, cors);
    }

    // 5c. Admin: update all share prices (no redeploy needed)
    if (url.pathname === "/api/admin/prices" && request.method === "POST") {
      const key = (request.headers.get("Authorization") || "").replace("Bearer ", "").trim();
      if (!env.ADMIN_KEY || !safeEqual(key, env.ADMIN_KEY)) return json({ error: "Unauthorized" }, 401, cors);
      const body = await request.json().catch(() => ({}));
      const p = body.prices || {};
      const missing = STOCKS.filter((s) => !(Number(p[s.ticker]) > 0)).map((s) => s.ticker);
      if (missing.length) return json({ error: "Missing or invalid prices: " + missing.join(", ") }, 400, cors);
      const prev = (await env.SOKO.get("prices:latest", "json"))?.prices || {};
      const odd = STOCKS.filter((s) => { const b = prev[s.ticker] ?? s.price; return Math.abs(Number(p[s.ticker]) - b) / b > 0.25; }).map((s) => s.ticker);
      if (odd.length && !body.force) return json({ error: "Large change", suspicious: odd }, 409, cors);
      const prices = Object.fromEntries(STOCKS.map((s) => [s.ticker, Number(p[s.ticker])]));
      await env.SOKO.put("prices:latest", JSON.stringify({ asOf: String(body.asOf || "").slice(0, 20), prices, updatedAt: Date.now() }));
      return json({ ok: true }, 200, cors);
    }

    // 6. Admin: who paid, who is using the app (needs ADMIN_KEY secret)
    if (url.pathname === "/api/admin/overview" && request.method === "GET") {
      const key = (request.headers.get("Authorization") || "").replace("Bearer ", "").trim();
      if (!env.ADMIN_KEY || !safeEqual(key, env.ADMIN_KEY)) return json({ error: "Unauthorized" }, 401, cors);
      const list = async (prefix) => (await env.SOKO.list({ prefix, limit: 1000 })).keys;
      const read = (keys) => Promise.all(keys.map((k) => env.SOKO.get(k.name, "json")));
      const [sKeys, lKeys] = [await list("session:"), await list("ledger:")];
      const sessions = (await read(sKeys)).filter(Boolean);
      const ledger = (await read(lKeys.slice(-100))).reverse();
      return json({ sessions, ledger, totals: { payments: lKeys.length, revenueKES: (lKeys.length * AMOUNT) / 100 } }, 200, cors);
    }

    const page = { "/": INDEX, "/index.html": INDEX, "/admin": ADMIN, "/admin.html": ADMIN }[url.pathname];
    if (page) return new Response(page, { headers: { "Content-Type": "text/html; charset=utf-8" } });

    return new Response("Not Found", { status: 404, headers: cors });
  },
};

async function requireAccess(request, env) {
  const header = request.headers.get("Authorization") || "";
  const token = header.replace("Bearer ", "").trim();
  if (!token) return null;

  const session = await env.SOKO.get(`session:${token}`, "json");
  if (!session || session.expiresAt < Date.now()) return null;
  return session;
}

async function verifySignature(body, signature, secret) {
  if (!signature || !secret) return false;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["sign"]
  );
  const sigBuf = await crypto.subtle.sign("HMAC", key, enc.encode(body));
  const computed = Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  if (computed.length !== signature.length) return false;
  let diff = 0;
  for (let i = 0; i < computed.length; i++) diff |= computed.charCodeAt(i) ^ signature.charCodeAt(i);
  return diff === 0;
}

function json(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...headers, "Content-Type": "application/json" },
  });
}

// Idempotent: webhook and status polling can both fire for the same payment
async function grantAccess(env, ref, email) {
  const existing = await env.SOKO.get(`paid:${ref}`, "json");
  if (existing) return existing;
  const token = crypto.randomUUID();
  const expiresAt = Date.now() + PASS_SEC * 1000;
  await env.SOKO.put(`paid:${ref}`, JSON.stringify({ token, expiresAt }), { expirationTtl: PASS_SEC });
  const pend = await env.SOKO.get(`pending:${ref}`, "json");
  const who = { email: email?.toLowerCase(), phone: pend?.phone || null, reference: ref };
  const paidAt = Date.now();
  await env.SOKO.put(`session:${token}`, JSON.stringify({ ...who, paidAt, expiresAt, visits: 0, lastSeen: null }), { expirationTtl: PASS_SEC });
  await env.SOKO.put(`ledger:${paidAt}:${ref}`, JSON.stringify({ ...who, paidAt })); // permanent payment record
  return { token, expiresAt };
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
