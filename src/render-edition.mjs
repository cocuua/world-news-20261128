/**
 * World News Visual Edition v2 renderer (1024x1024).
 * Pure unified 5-color Economist/Monocle screenprint editorial front page:
 *   1. High-contrast navy masthead naming Saturday, 28 November 2026 (clear at 300px)
 *   2. Full-width 3-beat Hero AI screenprint centerpiece (Ukraine, Gaza MSF, Red Sea)
 *   3. Dual mid-tier AI screenprint features (APAC Elections & CPTPP; ITLOS 18-3 & Africa mRNA)
 *   4. Six spacious large-type print dispatch cards covering South/SE Asia, Europe, Americas & Science
 * Zero SVG style clash, zero microscopic text, deterministic output strictly under 1 MiB.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MAX_BYTES = 1_048_576;

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function toDataUri(relPath) {
  const abs = path.join(REPO, relPath);
  const buf = fs.readFileSync(abs);
  const ext = path.extname(abs).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : 'image/jpeg';
  return `data:${mime};base64,${buf.toString('base64')}`;
}

export function buildEditionHtml(data) {
  const heroUri = toDataUri(data.heroTriptych.image);
  const heroPanelsHtml = data.heroTriptych.panels
    .map(
      (p) => `
      <div class="hero-caption" style="--accent: ${p.accent}; --metric-fg: ${p.darkText ? '#122036' : '#FFFFFF'}">
        <div class="hc-top">
          <span class="hc-tag">${escapeHtml(p.tag)}</span>
          <span class="hc-metric">${escapeHtml(p.metric)}</span>
        </div>
        <h3>${escapeHtml(p.headline)}</h3>
        <p>${escapeHtml(p.note)}</p>
      </div>`,
    )
    .join('\n');

  const midHtml = data.midFeatures
    .map((m) => {
      const uri = toDataUri(m.image);
      const badgesHtml = m.badges
        .map(
          (b) =>
            `<span class="mid-badge" style="background:${b.bg};color:${b.dark ? '#122036' : '#FFFFFF'}">${escapeHtml(b.label)}</span>`,
        )
        .join('');
      return `
      <article class="mid-card" style="--accent: ${m.accent}">
        <div class="mid-bar">${badgesHtml}</div>
        <div class="mid-art">
          <img src="${uri}" alt="${escapeHtml(m.title)}" style="object-position: ${m.objPos}" />
        </div>
        <div class="mid-body">
          <h2>${escapeHtml(m.title)}</h2>
          <p>${escapeHtml(m.summary)}</p>
        </div>
      </article>`;
    })
    .join('\n');

  const briefsHtml = data.briefCards
    .map(
      (b) => `
      <article class="brief" style="--accent: ${b.accent}; --metric-fg: ${b.darkText ? '#122036' : '#FFFFFF'}">
        <div class="b-head">
          <span class="b-region">${escapeHtml(b.region)}</span>
          <span class="b-metric">${escapeHtml(b.metric)}</span>
        </div>
        <div class="b-body">
          <h3>${escapeHtml(b.title)}</h3>
          <p>${escapeHtml(b.summary)}</p>
        </div>
        <div class="b-foot">${escapeHtml(b.keywords)}</div>
      </article>`,
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F4ECE0;
    color: #122036;
    font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .sheet {
    width: 1024px;
    height: 1024px;
    padding: 11px 13px 11px;
    display: flex;
    flex-direction: column;
    gap: 9px;
    background: linear-gradient(180deg, #FBF6EC 0%, #EFE4D1 100%);
    border: 4px solid #122036;
  }

  /* 1. Masthead */
  .masthead {
    background: #122036;
    color: #FFFFFF;
    padding: 8px 14px 7px;
    border-bottom: 5px solid #C83728;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }
  .m-left { display: flex; flex-direction: column; gap: 1px; }
  .kicker {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.8px;
    color: #E5A436;
    text-transform: uppercase;
  }
  .date-row { display: flex; align-items: baseline; gap: 10px; }
  .date-main {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 39px;
    font-weight: 900;
    letter-spacing: 0.4px;
    line-height: 1.0;
    color: #FFFFFF;
  }
  .weekday-tag {
    font-size: 13px;
    font-weight: 900;
    letter-spacing: 1.4px;
    color: #122036;
    background: #E5A436;
    padding: 2px 8px;
    border-radius: 2px;
    transform: translateY(-4px);
  }
  .m-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
  }
  .m-badge {
    background: #C83728;
    color: #FFFFFF;
    font-size: 14px;
    font-weight: 900;
    letter-spacing: 1.5px;
    padding: 4px 12px;
    border-radius: 2px;
  }
  .m-sub {
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 0.6px;
    color: #E4D6BD;
  }

  /* 2. Full-width Hero Triptych */
  .hero {
    border: 2.5px solid #122036;
    box-shadow: 3px 3px 0 rgba(18, 32, 54, 0.88);
    background: #122036;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    flex-shrink: 0;
  }
  .hero-art {
    width: 100%;
    height: 248px;
    overflow: hidden;
    background: #122036;
  }
  .hero-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .hero-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    background: #122036;
    border-top: 3px solid #E5A436;
  }
  .hero-caption {
    padding: 7px 10px 7px;
    border-right: 1.5px solid #2A4364;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .hero-caption:last-child { border-right: none; }
  .hc-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .hc-tag {
    font-size: 10px;
    font-weight: 900;
    letter-spacing: 0.7px;
    color: #E5A436;
  }
  .hc-metric {
    background: var(--accent);
    color: var(--metric-fg, #FFFFFF);
    font-size: 10px;
    font-weight: 900;
    padding: 1.5px 6px;
    border-radius: 2px;
    letter-spacing: 0.4px;
  }
  .hero-caption h3 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 14.5px;
    font-weight: 900;
    line-height: 1.15;
    color: #FFFFFF;
  }
  .hero-caption p {
    font-size: 11.4px;
    line-height: 1.22;
    color: #D7E1EC;
    font-weight: 500;
  }

  /* 3. Mid Dual AI Feature Cards */
  .mid-row {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    flex-shrink: 0;
  }
  .mid-card {
    background: #FFFDF8;
    border: 2px solid #122036;
    box-shadow: 2.5px 2.5px 0 rgba(18, 32, 54, 0.86);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .mid-bar {
    background: #122036;
    border-bottom: 3px solid var(--accent);
    padding: 4.5px 7px;
    display: flex;
    align-items: center;
    gap: 5px;
    flex-shrink: 0;
  }
  .mid-art {
    width: 100%;
    height: 174px;
    overflow: hidden;
    border-bottom: 1.5px solid #122036;
    background: #122036;
  }
  .mid-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .mid-badge {
    font-size: 9.8px;
    font-weight: 900;
    letter-spacing: 0.45px;
    padding: 2px 6.5px;
    border-radius: 2px;
    white-space: nowrap;
  }
  .mid-body {
    padding: 7px 10px 7px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .mid-body h2 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 15px;
    font-weight: 900;
    line-height: 1.15;
    color: #122036;
  }
  .mid-body p {
    font-size: 11.7px;
    line-height: 1.24;
    color: #27374F;
    font-weight: 500;
  }

  /* 4. Bottom 2x3 High-Legibility Dispatch Cards */
  .brief-grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 9px 10px;
    min-height: 0;
  }
  .brief {
    background: #FFFDF8;
    border: 2px solid #122036;
    box-shadow: 2.5px 2.5px 0 rgba(18, 32, 54, 0.84);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .b-head {
    background: #122036;
    border-bottom: 3px solid var(--accent);
    padding: 4px 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    flex-shrink: 0;
  }
  .b-region {
    font-size: 10.2px;
    font-weight: 800;
    letter-spacing: 0.5px;
    color: #E7DAC2;
    white-space: nowrap;
  }
  .b-metric {
    background: var(--accent);
    color: var(--metric-fg, #FFFFFF);
    font-size: 10.2px;
    font-weight: 900;
    padding: 1.5px 6px;
    border-radius: 2px;
    white-space: nowrap;
  }
  .b-body {
    flex: 1;
    padding: 6px 9px 4px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-height: 0;
  }
  .b-body h3 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 15.6px;
    font-weight: 900;
    line-height: 1.14;
    color: #122036;
  }
  .b-body p {
    font-size: 12.1px;
    line-height: 1.24;
    color: #26364D;
    font-weight: 500;
  }
  .b-foot {
    background: #EFE4D1;
    border-top: 1.5px solid #D3C1A3;
    padding: 3.5px 9px;
    font-size: 9.8px;
    font-weight: 900;
    letter-spacing: 0.55px;
    color: #122036;
    text-transform: uppercase;
    flex-shrink: 0;
  }
</style>
</head>
<body>
  <main class="sheet">
    <header class="masthead">
      <div class="m-left">
        <div class="kicker">${escapeHtml(data.edition.kicker)}</div>
        <div class="date-row">
          <h1 class="date-main">${escapeHtml(data.edition.dateDisplay)}</h1>
          <span class="weekday-tag">${escapeHtml(data.edition.weekday)}</span>
        </div>
      </div>
      <div class="m-right">
        <div class="m-badge">${escapeHtml(data.edition.badge)}</div>
        <div class="m-sub">${escapeHtml(data.edition.subBadge)}</div>
      </div>
    </header>

    <section class="hero">
      <div class="hero-art">
        <img src="${heroUri}" alt="Global Security Triptych" style="object-position: ${data.heroTriptych.objPos}" />
      </div>
      <div class="hero-strip">
        ${heroPanelsHtml}
      </div>
    </section>

    <section class="mid-row">
      ${midHtml}
    </section>

    <section class="brief-grid">
      ${briefsHtml}
    </section>
  </main>
</body>
</html>`;
}

function renderWithChrome(htmlPath, outPngPath, width, height) {
  const fileUrl = `file:///${htmlPath.replaceAll('\\', '/')}`;
  const res = spawnSync(
    CHROME,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      `--window-size=${width},${height}`,
      `--screenshot=${outPngPath}`,
      fileUrl,
    ],
    { encoding: 'utf8', timeout: 30000 },
  );
  if (res.status !== 0) {
    throw new Error(`Chrome render failed (exit ${res.status}): ${res.stderr}`);
  }
}

function compressToJpegViaChrome(pngPath, outPath, quality = 0.92) {
  const pngUri = `data:image/png;base64,${fs.readFileSync(pngPath).toString('base64')}`;
  const converterHtml = `<!DOCTYPE html><html><body style="margin:0"><canvas id="c" width="1024" height="1024"></canvas><script>
    const img = new Image();
    img.onload = () => {
      const c = document.getElementById('c');
      c.getContext('2d').drawImage(img, 0, 0, 1024, 1024);
      document.title = 'DONE:' + c.toDataURL('image/jpeg', ${quality});
    };
    img.src = ${JSON.stringify(pngUri)};
  </script></body></html>`;
  const previewDir = path.join(REPO, 'preview');
  const htmlFile = path.join(previewDir, 'to-jpeg.html');
  fs.writeFileSync(htmlFile, converterHtml, 'utf8');
  const res = spawnSync(
    CHROME,
    ['--headless=new', '--disable-gpu', '--dump-dom', `file:///${htmlFile.replaceAll('\\', '/')}`],
    { encoding: 'utf8', timeout: 30000, maxBuffer: 16 * 1024 * 1024 },
  );
  const match = res.stdout.match(/DONE:data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/);
  if (!match) throw new Error('Failed to encode high-quality JPEG via Chrome canvas');
  fs.writeFileSync(outPath, Buffer.from(match[1], 'base64'));
}

function renderThumbPreview(entryPath, previewDir) {
  const buf = fs.readFileSync(entryPath);
  const isJpeg = buf[0] === 0xff && buf[1] === 0xd8;
  const dataUri = `data:${isJpeg ? 'image/jpeg' : 'image/png'};base64,${buf.toString('base64')}`;
  const thumbHtml = `<!DOCTYPE html><html><body style="margin:0;padding:0;overflow:hidden;background:#000;"><img src="${dataUri}" width="300" height="300" style="display:block;" /></body></html>`;
  const thumbHtmlPath = path.join(previewDir, 'thumb.html');
  const thumbPngPath = path.join(previewDir, 'thumb-300.png');
  fs.writeFileSync(thumbHtmlPath, thumbHtml, 'utf8');
  renderWithChrome(thumbHtmlPath, thumbPngPath, 300, 300);
  return thumbPngPath;
}

function main() {
  const data = JSON.parse(fs.readFileSync(path.join(HERE, 'stories.json'), 'utf8'));
  const html = buildEditionHtml(data);

  const previewDir = path.join(REPO, 'preview');
  fs.mkdirSync(previewDir, { recursive: true });
  const htmlPath = path.join(previewDir, 'edition-v2.html');
  fs.writeFileSync(htmlPath, html, 'utf8');

  const rawPngPath = path.join(previewDir, 'raw-v2.png');
  const outEntryPath = path.join(REPO, 'entry.png');
  renderWithChrome(htmlPath, rawPngPath, 1024, 1024);

  const pngBytes = fs.statSync(rawPngPath).size;
  if (pngBytes <= MAX_BYTES) {
    fs.copyFileSync(rawPngPath, outEntryPath);
    console.log(`Kept lossless PNG: ${outEntryPath} (${pngBytes.toLocaleString('en-US')} bytes, ${(pngBytes / 1024).toFixed(1)} KiB)`);
  } else {
    compressToJpegViaChrome(rawPngPath, outEntryPath, 0.93);
    let finalBytes = fs.statSync(outEntryPath).size;
    if (finalBytes > MAX_BYTES) {
      compressToJpegViaChrome(rawPngPath, outEntryPath, 0.88);
      finalBytes = fs.statSync(outEntryPath).size;
    }
    console.log(`PNG was ${(pngBytes / 1024).toFixed(1)} KiB (>1 MiB); encoded high-quality JPEG as entry.png (${finalBytes.toLocaleString('en-US')} bytes, ${(finalBytes / 1024).toFixed(1)} KiB)`);
  }

  const thumbPngPath = renderThumbPreview(outEntryPath, previewDir);
  console.log(`Rendered 300px preview ${thumbPngPath}`);
}

main();
