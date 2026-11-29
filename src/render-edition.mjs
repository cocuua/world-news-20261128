/**
 * Editorial front-page renderer for 28 November 2026 World News Atlas (1024x1024).
 * Layout:
 *   1. Crisp dark-navy masthead naming Saturday, 28 November 2026 (clear at 300px)
 *   2. Single-focal global hotspot map centerpiece with 8 numbered primary pins + 4 secondary pins
 *   3. Spacious 2x4 grid of 8 illustrated story cards (15 verified stories across 6 continents)
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getIllustrationUris } from './illustrations.mjs';
import { buildWorldMapSvg } from './world-map.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function buildEditionHtml(data, artMap) {
  const mapSvg = buildWorldMapSvg(data.mapPins, data.secondaryPins);
  const cardsHtml = data.cards
    .map(
      (card) => `
      <article class="card" style="--accent: ${card.accent}">
        <div class="card-head">
          <span class="c-num">${escapeHtml(card.num)}</span>
          <span class="c-region">${escapeHtml(card.region)}</span>
          <span class="c-metric">${escapeHtml(card.metric)}</span>
        </div>
        <div class="card-art">
          <img src="${artMap[card.id]}" alt="${escapeHtml(card.title)}" />
        </div>
        <div class="card-body">
          <h2>${escapeHtml(card.title)}</h2>
          <p>${escapeHtml(card.summary)}</p>
        </div>
        <div class="card-foot">${escapeHtml(card.keywords)}</div>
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
    padding: 12px 14px 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background: linear-gradient(180deg, #FBF6EC 0%, #EFE4D1 100%);
    border: 4px solid #122036;
  }

  /* 1. Masthead */
  .masthead {
    background: #122036;
    color: #FFFFFF;
    padding: 9px 15px 8px;
    border-bottom: 5px solid #C83728;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }
  .m-left {
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .kicker {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.8px;
    color: #E5A436;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .date-row {
    display: flex;
    align-items: baseline;
    gap: 10px;
  }
  .date-main {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 38px;
    font-weight: 900;
    letter-spacing: 0.4px;
    line-height: 1.02;
    color: #FFFFFF;
    white-space: nowrap;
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
    flex-shrink: 0;
  }
  .m-badge {
    background: #C83728;
    color: #FFFFFF;
    font-size: 13.5px;
    font-weight: 900;
    letter-spacing: 1.5px;
    padding: 4px 12px;
    border-radius: 2px;
    white-space: nowrap;
  }
  .m-sub {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.6px;
    color: #E4D6BD;
    white-space: nowrap;
  }

  /* 2. Centerpiece Global Hotspot Map */
  .map-hero {
    width: 100%;
    height: 314px;
    border: 2.5px solid #122036;
    box-shadow: 3px 3px 0 rgba(18, 32, 54, 0.88);
    overflow: hidden;
    background: #0C1B2E;
    flex-shrink: 0;
  }
  .map-hero svg {
    width: 100%;
    height: 100%;
    display: block;
  }

  /* 3. Spacious 2x4 Illustrated Cards Grid */
  .grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 10px 10px;
    min-height: 0;
  }
  .card {
    background: #FFFDF8;
    border: 2px solid #122036;
    box-shadow: 2.5px 2.5px 0 rgba(18, 32, 54, 0.85);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .card-head {
    background: #122036;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 4px 6px;
    border-bottom: 3px solid var(--accent);
    flex-shrink: 0;
  }
  .c-num {
    background: var(--accent);
    color: #FFFFFF;
    font-size: 10.5px;
    font-weight: 900;
    padding: 1px 5px;
    border-radius: 2px;
    line-height: 1.2;
  }
  .c-region {
    font-size: 9.2px;
    font-weight: 800;
    letter-spacing: 0.4px;
    color: #E5D7BF;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .c-metric {
    margin-left: auto;
    font-size: 9.2px;
    font-weight: 900;
    color: #122036;
    background: #F4EDE0;
    padding: 1px 5px;
    border-radius: 2px;
    white-space: nowrap;
  }
  .card-art {
    height: 120px;
    width: 100%;
    overflow: hidden;
    background: #122036;
    border-bottom: 1.5px solid #122036;
    flex-shrink: 0;
  }
  .card-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .card-body {
    flex: 1;
    padding: 7px 8px 4px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-height: 0;
  }
  .card-body h2 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 14.8px;
    font-weight: 900;
    line-height: 1.16;
    color: #122036;
  }
  .card-body p {
    font-size: 12.1px;
    line-height: 1.26;
    color: #26364D;
    font-weight: 500;
  }
  .card-foot {
    padding: 4px 8px;
    background: #EFE4D1;
    border-top: 1.5px solid #D3C1A3;
    font-size: 9.2px;
    font-weight: 900;
    letter-spacing: 0.45px;
    color: #122036;
    text-transform: uppercase;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
    <section class="map-hero" aria-label="World News Hotspot Map">
      ${mapSvg}
    </section>
    <section class="grid">
      ${cardsHtml}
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

function renderThumbPreview(entryPngPath, previewDir) {
  const dataUri = `data:image/png;base64,${fs.readFileSync(entryPngPath).toString('base64')}`;
  const thumbHtml = `<!DOCTYPE html><html><body style="margin:0;padding:0;overflow:hidden;background:#000;"><img src="${dataUri}" width="300" height="300" style="display:block;" /></body></html>`;
  const thumbHtmlPath = path.join(previewDir, 'thumb.html');
  const thumbPngPath = path.join(previewDir, 'thumb-300.png');
  fs.writeFileSync(thumbHtmlPath, thumbHtml, 'utf8');
  renderWithChrome(thumbHtmlPath, thumbPngPath, 300, 300);
  return thumbPngPath;
}

function main() {
  const data = JSON.parse(fs.readFileSync(path.join(HERE, 'stories.json'), 'utf8'));
  const artMap = getIllustrationUris();
  const html = buildEditionHtml(data, artMap);

  const previewDir = path.join(REPO, 'preview');
  fs.mkdirSync(previewDir, { recursive: true });
  const htmlPath = path.join(previewDir, 'edition.html');
  fs.writeFileSync(htmlPath, html, 'utf8');

  const outPngPath = path.join(REPO, 'entry.png');
  renderWithChrome(htmlPath, outPngPath, 1024, 1024);
  const thumbPngPath = renderThumbPreview(outPngPath, previewDir);

  const sizeBytes = fs.statSync(outPngPath).size;
  console.log(`Rendered ${outPngPath} (${sizeBytes.toLocaleString('en-US')} bytes, ${(sizeBytes / 1024).toFixed(1)} KiB)`);
  console.log(`Rendered 300px preview ${thumbPngPath}`);
}

main();
