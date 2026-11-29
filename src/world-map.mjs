/**
 * Custom editorial world map SVG generator for the 28 November 2026 global news atlas.
 * Equirectangular projection tuned to 992x310 with stylized print-atlas landmasses,
 * graticule grid, numbered pulse markers, and collision-free callout pills.
 */

const MAP_W = 992;
const MAP_H = 310;

// Map geographic bounds: lon [-168, 178], lat [-58, 76]
function project(lon, lat) {
  const x = ((lon + 168) / 346) * (MAP_W - 24) + 12;
  const y = ((76 - lat) / 134) * (MAP_H - 22) + 11;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function polyPath(coords) {
  return (
    coords
      .map(([lon, lat], idx) => {
        const [x, y] = project(lon, lat);
        return `${idx === 0 ? 'M' : 'L'}${x},${y}`;
      })
      .join(' ') + ' Z'
  );
}

// Hand-crafted simplified editorial world atlas polygons [lon, lat]
const LANDMASSES = [
  // North America + Central America
  [
    [-166, 65], [-156, 71], [-140, 70], [-126, 70], [-110, 68], [-94, 64],
    [-82, 62], [-78, 53], [-64, 58], [-55, 52], [-60, 45], [-70, 42],
    [-76, 35], [-81, 25], [-84, 30], [-90, 29], [-97, 26], [-96, 19],
    [-87, 21], [-83, 10], [-78, 8], [-82, 8], [-92, 15], [-105, 20],
    [-112, 29], [-117, 33], [-124, 42], [-125, 49], [-136, 58], [-152, 60],
    [-162, 56], [-166, 61],
  ],
  // Greenland
  [
    [-52, 60], [-42, 60], [-22, 70], [-20, 76], [-45, 76], [-62, 73], [-56, 66],
  ],
  // Cuba & Caribbean accent
  [[-85, 22], [-74, 20], [-75, 22], [-84, 23]],
  // South America
  [
    [-78, 9], [-71, 11], [-61, 10], [-50, 1], [-35, -6], [-38, -14],
    [-41, -22], [-49, -27], [-53, -34], [-63, -41], [-67, -54], [-73, -53],
    [-75, -43], [-72, -30], [-71, -18], [-81, -5], [-79, 2],
  ],
  // Falkland Islands marker landmass
  [[-61, -51.5], [-57.8, -51.5], [-57.8, -52.5], [-61, -52.5]],
  // UK & Ireland
  [[-6, 50], [1.5, 51], [1, 55], [-4, 58.5], [-6.5, 55]],
  // Continental Europe + Scandinavia
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 58],
    [5, 61], [15, 68], [28, 71], [32, 69], [28, 60], [21, 55], [14, 54],
    [22, 46], [28, 41], [24, 37], [19, 40], [16, 38], [12, 42], [9, 44],
    [4, 43], [-1, 37], [-6, 36],
  ],
  // Africa
  [
    [-17, 15], [-13, 28], [-6, 36], [10, 37], [11, 33], [24, 32], [33, 31],
    [39, 21], [43, 12], [51, 12], [47, 4], [41, -2], [40, -15], [35, -24],
    [28, -33], [18, -35], [14, -22], [12, -12], [9, 4], [2, 6], [-8, 5],
    [-16, 11],
  ],
  // Madagascar
  [[44, -25], [47, -25], [50, -13], [48, -13], [44, -20]],
  // Eurasia (Russia + Middle East + Asia)
  [
    [28, 41], [36, 36], [35, 31], [39, 22], [44, 13], [59, 22], [56, 26],
    [49, 30], [57, 26], [67, 25], [73, 19], [77, 8], [81, 15], [88, 22],
    [93, 21], [98, 16], [100, 7], [104, 2], [104, 10], [109, 12], [107, 21],
    [114, 22], [121, 25], [122, 31], [120, 36], [126, 38], [129, 35],
    [129, 41], [136, 44], [141, 53], [150, 59], [162, 60], [174, 65],
    [176, 68], [156, 71], [132, 72], [105, 75], [82, 73], [60, 70],
    [42, 68], [32, 69], [28, 60], [29, 52], [30, 46],
  ],
  // Sri Lanka
  [[79.8, 9.5], [81.8, 7.5], [80.5, 6], [79.8, 7.5]],
  // Taiwan
  [[120.2, 22.0], [121.8, 25.2], [122.0, 24.4], [121.0, 22.0]],
  // Japan
  [[130, 31], [134, 34], [140, 36], [141, 41], [145, 44], [143, 45], [139, 40], [135, 36], [130, 33]],
  // Philippines
  [[120, 18], [123, 14], [126, 7], [123, 7], [121, 13]],
  // Sumatra & Java
  [[95, 5], [105, -6], [115, -8], [114, -9], [104, -7], [96, 2]],
  // Borneo
  [[109, 2], [117, 6], [118, -3], [112, -3]],
  // New Guinea
  [[131, -1], [141, -3], [150, -10], [145, -8], [135, -5]],
  // Australia (refined Cape York + Great Australian Bight)
  [
    [114, -22], [122, -17], [130, -12], [136, -12], [136, -15], [141, -16],
    [142.5, -11], [146, -18], [153.5, -27], [150.5, -37], [146, -39],
    [140.5, -38], [137, -35], [131, -31.5], [123, -34], [115, -34.5], [113, -26],
  ],
  // Tasmania
  [[144.8, -41], [148.2, -41], [147, -43.5], [145.5, -43]],
  // New Zealand
  [[167, -46], [174, -41], [178, -37], [175, -35], [172, -40], [168, -44]],
];

const TONES = {
  crimson: { fill: '#C83728', stroke: '#FFD7CF', pillBg: '#7A1B12' },
  amber: { fill: '#E5A436', stroke: '#FFF0CC', pillBg: '#6B4208' },
  teal: { fill: '#1D8A82', stroke: '#C6F4EF', pillBg: '#0E4844' },
};

function escapeXml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function buildWorldMapSvg(mapPins, secondaryPins) {
  const graticuleLines = [];
  for (let lon = -150; lon <= 150; lon += 30) {
    const [x1, y1] = project(lon, 76);
    const [x2, y2] = project(lon, -58);
    graticuleLines.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#27476B" stroke-width="0.7" stroke-opacity="0.55" />`,
    );
  }
  for (let lat = -40; lat <= 60; lat += 20) {
    const [x1, y1] = project(-168, lat);
    const [x2, y2] = project(178, lat);
    const isEq = lat === 0;
    graticuleLines.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${isEq ? '#E5A436' : '#27476B'}" stroke-width="${isEq ? '0.9' : '0.7'}" stroke-opacity="${isEq ? '0.45' : '0.55'}" ${isEq ? 'stroke-dasharray="4 4"' : ''} />`,
    );
  }

  const landSvg = LANDMASSES.map(
    (poly) =>
      `<path d="${polyPath(poly)}" fill="#E7D7B7" stroke="#9B8762" stroke-width="1" stroke-linejoin="round" />`,
  ).join('\n');

  // Subtle trade/conflict arcs connecting key story hubs (CPTPP Hanoi->Tokyo, Kyiv->Moscow)
  const [hx, hy] = project(105.8, 21.0);
  const [tx, ty] = project(139.7, 35.7);
  const [kx, ky] = project(30.5, 50.4);
  const [mx, my] = project(37.6, 55.7);
  const arcsSvg = `
    <path d="M${hx},${hy} Q${(hx + tx) / 2 - 6},${Math.min(hy, ty) - 16} ${tx},${ty}" fill="none" stroke="#36B5AA" stroke-width="1.6" stroke-dasharray="3 3" opacity="0.9" />
    <circle cx="${hx}" cy="${hy}" r="3" fill="#36B5AA" stroke="#0C1B2E" stroke-width="1" />
    <path d="M${kx},${ky} Q${(kx + mx) / 2},${Math.min(ky, my) - 14} ${mx},${my}" fill="none" stroke="#FF6A5B" stroke-width="1.6" stroke-dasharray="3 2" opacity="0.9" />
  `;

  // Secondary pins with explicit collision-free coordinates
  const secondarySvg = secondaryPins
    .map((pin) => {
      const [px, py] = project(pin.lon, pin.lat);
      const textW = Math.round(pin.label.length * 6.0 + 14);
      const boxX = Math.max(8, Math.min(MAP_W - textW - 8, pin.boxX));
      const boxY = Math.max(8, Math.min(MAP_H - 38, pin.boxY));
      const targetX = px < boxX ? boxX : px > boxX + textW ? boxX + textW : boxX + textW / 2;
      const targetY = boxY + 8;
      return `
        <line x1="${px}" y1="${py}" x2="${targetX.toFixed(1)}" y2="${targetY.toFixed(1)}" stroke="#C9D8E8" stroke-width="1.1" stroke-opacity="0.78" />
        <circle cx="${px}" cy="${py}" r="3.4" fill="#F4EDE0" stroke="#122036" stroke-width="1.2" />
        <rect x="${boxX.toFixed(1)}" y="${boxY.toFixed(1)}" width="${textW}" height="16" rx="2.5" fill="#0E2036" fill-opacity="0.92" stroke="#7E9EC0" stroke-width="1" />
        <text x="${(boxX + textW / 2).toFixed(1)}" y="${(boxY + 11.2).toFixed(1)}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.8" font-weight="800" letter-spacing="0.4" fill="#EEF4FA">${escapeXml(pin.label)}</text>
      `;
    })
    .join('\n');

  // Primary 8 numbered pins with explicit collision-free callout pills
  const primarySvg = mapPins
    .map((pin) => {
      const [px, py] = project(pin.lon, pin.lat);
      const tone = TONES[pin.tone] || TONES.crimson;
      const labelW = Math.round(pin.label.length * 6.95 + 34);
      const boxX = Math.max(8, Math.min(MAP_W - labelW - 10, pin.boxX));
      const boxY = Math.max(8, Math.min(MAP_H - 42, pin.boxY));
      const anchorX = px < boxX ? boxX : px > boxX + labelW ? boxX + labelW : boxX + labelW / 2;
      const anchorY = py < boxY ? boxY : py > boxY + 21 ? boxY + 21 : boxY + 10.5;

      return `
        <line x1="${px}" y1="${py}" x2="${anchorX.toFixed(1)}" y2="${anchorY.toFixed(1)}" stroke="#0B1829" stroke-width="3.2" stroke-opacity="0.72" />
        <line x1="${px}" y1="${py}" x2="${anchorX.toFixed(1)}" y2="${anchorY.toFixed(1)}" stroke="${tone.stroke}" stroke-width="1.6" stroke-opacity="0.95" />
        <circle cx="${px}" cy="${py}" r="11.5" fill="${tone.fill}" fill-opacity="0.25" />
        <circle cx="${px}" cy="${py}" r="6.8" fill="${tone.fill}" stroke="#FFF8EB" stroke-width="1.8" />
        <text x="${px}" y="${(py + 3.1).toFixed(1)}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.8" font-weight="900" fill="#FFFFFF">${pin.num}</text>
        <g>
          <rect x="${boxX.toFixed(1)}" y="${boxY.toFixed(1)}" width="${labelW}" height="21" rx="3" fill="${tone.pillBg}" stroke="${tone.stroke}" stroke-width="1.25" />
          <rect x="${(boxX + 2).toFixed(1)}" y="${(boxY + 2).toFixed(1)}" width="17" height="17" rx="2" fill="${tone.fill}" />
          <text x="${(boxX + 10.5).toFixed(1)}" y="${(boxY + 14).toFixed(1)}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.4" font-weight="900" fill="#FFFFFF">${pin.num}</text>
          <text x="${(boxX + 24).toFixed(1)}" y="${(boxY + 14).toFixed(1)}" font-family="Segoe UI, Arial, sans-serif" font-size="10.1" font-weight="900" letter-spacing="0.35" fill="#FFFFFF">${escapeXml(pin.label)}</text>
        </g>
      `;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MAP_W} ${MAP_H}" width="${MAP_W}" height="${MAP_H}">
  <defs>
    <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#193352" />
      <stop offset="55%" stop-color="#12263F" />
      <stop offset="100%" stop-color="#0C1B2E" />
    </linearGradient>
    <radialGradient id="vignette" cx="50%" cy="48%" r="65%">
      <stop offset="60%" stop-color="#000000" stop-opacity="0" />
      <stop offset="100%" stop-color="#060E18" stop-opacity="0.45" />
    </radialGradient>
  </defs>
  <rect width="${MAP_W}" height="${MAP_H}" fill="url(#oceanGrad)" />
  ${graticuleLines.join('\n')}
  ${landSvg}
  ${arcsSvg}
  <rect width="${MAP_W}" height="${MAP_H}" fill="url(#vignette)" />
  ${secondarySvg}
  ${primarySvg}
  <!-- Legend bar bottom-left -->
  <g transform="translate(12, 282)">
    <rect x="0" y="0" width="356" height="21" rx="3" fill="#0B1829" fill-opacity="0.9" stroke="#395B82" stroke-width="1" />
    <circle cx="14" cy="10.5" r="4.5" fill="#C83728" />
    <text x="23" y="14" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="800" fill="#F4EDE0">CONFLICT / SECURITY</text>
    <circle cx="143" cy="10.5" r="4.5" fill="#E5A436" />
    <text x="152" y="14" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="800" fill="#F4EDE0">POLLS / CRISIS</text>
    <circle cx="242" cy="10.5" r="4.5" fill="#1D8A82" />
    <text x="251" y="14" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="800" fill="#F4EDE0">TRADE · LAW · SCI</text>
  </g>
  <!-- Stamp bottom-right -->
  <g transform="translate(756, 282)">
    <rect x="0" y="0" width="224" height="21" rx="3" fill="#0B1829" fill-opacity="0.9" stroke="#395B82" stroke-width="1" />
    <text x="112" y="14" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="800" letter-spacing="0.6" fill="#E5A436">GLOBAL DISPATCH · 28 NOV 2026</text>
  </g>
</svg>`;
}
