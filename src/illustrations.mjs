/**
 * Eight unified 5-color editorial screenprint SVG illustrations (240x112)
 * tailored specifically to Saturday, 28 November 2026 headlines.
 * Palette: Ink Navy (#122036), Warm Ivory (#F7F0E2), Crimson (#C83728),
 * Editorial Amber (#E5A436), Print Teal (#1D6E68).
 */

function toSvgUri(svgMarkup) {
  return `data:image/svg+xml;base64,${Buffer.from(svgMarkup.trim(), 'utf8').toString('base64')}`;
}

const RAW_SCENES = {
  // 01: Russia claims 1,000+ drones downed; Ukraine grid strikes
  ukraine: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 112">
    <rect width="240" height="112" fill="#122036" />
    <circle cx="72" cy="60" r="46" fill="none" stroke="#1D6E68" stroke-width="1.3" opacity="0.7" />
    <circle cx="72" cy="60" r="30" fill="none" stroke="#1D6E68" stroke-width="1.2" opacity="0.8" />
    <circle cx="72" cy="60" r="14" fill="none" stroke="#E5A436" stroke-width="1.4" />
    <line x1="20" y1="60" x2="124" y2="60" stroke="#1D6E68" stroke-width="1" opacity="0.55" />
    <line x1="72" y1="12" x2="72" y2="108" stroke="#1D6E68" stroke-width="1" opacity="0.55" />
    <path d="M72,60 L108,30 A46,46 0 0,1 118,60 Z" fill="#1D6E68" opacity="0.32" />
    <!-- Delta drones swarm -->
    <polygon points="48,30 62,38 48,43 52,37" fill="#F7F0E2" stroke="#C83728" stroke-width="1.2" />
    <polygon points="88,24 106,33 88,39 93,32" fill="#E5A436" stroke="#122036" stroke-width="1" />
    <polygon points="116,44 134,52 116,58 121,51" fill="#F7F0E2" stroke="#C83728" stroke-width="1.2" />
    <polygon points="34,74 50,82 34,88 38,81" fill="#E5A436" />
    <!-- Interceptor burst -->
    <line x1="72" y1="60" x2="124" y2="50" stroke="#C83728" stroke-width="2" stroke-dasharray="4 2" />
    <polygon points="124,42 127,48 134,48 128,52 130,59 124,55 118,59 120,52 114,48 121,48" fill="#C83728" />
    <!-- Power grid pylon right -->
    <g stroke="#F7F0E2" stroke-width="2.2" fill="none">
      <path d="M188,22 L172,102 M188,22 L204,102" />
      <line x1="162" y1="38" x2="214" y2="38" />
      <line x1="168" y1="58" x2="208" y2="58" />
      <path d="M178,72 L198,58 M198,72 L178,58 M175,92 L201,76 M201,92 L175,76" stroke-width="1.4" />
    </g>
    <!-- Lightning strike -->
    <polygon points="210,16 196,42 206,42 192,68 218,38 207,38" fill="#E5A436" stroke="#C83728" stroke-width="1.2" />
    <rect x="0" y="98" width="240" height="14" fill="#0B1626" />
    <path d="M150,98 L164,86 L228,86 L240,98 Z" fill="#1B314E" />
  </svg>`,

  // 02: Gaza clinic strike (MSF) & Red Sea ship hijacking (MV Marsa Virgo)
  gaza: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 112">
    <rect width="240" height="112" fill="#F4EAD7" />
    <!-- Left panel: Gaza clinic medical emblem -->
    <rect x="0" y="0" width="114" height="112" fill="#1C314A" />
    <path d="M0,90 L22,90 L22,64 L44,64 L44,78 L66,78 L66,56 L92,56 L92,84 L114,84 L114,112 L0,112 Z" fill="#122036" />
    <circle cx="56" cy="48" r="26" fill="#F7F0E2" stroke="#C83728" stroke-width="3.2" />
    <rect x="49" y="32" width="14" height="32" rx="1.5" fill="#C83728" />
    <rect x="40" y="41" width="32" height="14" rx="1.5" fill="#C83728" />
    <!-- Warning pulse -->
    <path d="M22,22 L38,34 M90,22 L74,34" stroke="#E5A436" stroke-width="2.4" stroke-linecap="round" />
    <!-- Divider -->
    <rect x="112" y="0" width="4" height="112" fill="#E5A436" />
    <!-- Right panel: Red Sea container ship MV Marsa Virgo -->
    <rect x="116" y="0" width="124" height="74" fill="#F4EAD7" />
    <circle cx="212" cy="24" r="14" fill="#E5A436" />
    <!-- Ship hull & containers -->
    <polygon points="126,68 228,68 218,84 134,84" fill="#122036" />
    <rect x="136" y="54" width="16" height="14" fill="#C83728" stroke="#122036" stroke-width="1.2" />
    <rect x="154" y="54" width="16" height="14" fill="#1D6E68" stroke="#122036" stroke-width="1.2" />
    <rect x="172" y="54" width="16" height="14" fill="#E5A436" stroke="#122036" stroke-width="1.2" />
    <rect x="145" y="42" width="16" height="12" fill="#1D6E68" stroke="#122036" stroke-width="1.2" />
    <rect x="163" y="42" width="16" height="12" fill="#C83728" stroke="#122036" stroke-width="1.2" />
    <rect x="194" y="44" width="18" height="24" fill="#F7F0E2" stroke="#122036" stroke-width="1.6" />
    <rect x="198" y="48" width="10" height="5" fill="#122036" />
    <!-- Red Sea waves -->
    <rect x="116" y="78" width="124" height="34" fill="#1D6E68" />
    <path d="M116,86 Q132,79 148,86 T180,86 T212,86 T240,86" fill="none" stroke="#F7F0E2" stroke-width="2" />
    <path d="M116,98 Q132,91 148,98 T180,98 T212,98 T240,98" fill="none" stroke="#122036" stroke-width="2" opacity="0.6" />
  </svg>`,

  // 03: Afghan Kunar school blast & Delhi smog PM2.5 201
  southasia: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 112">
    <rect width="240" height="112" fill="#E8D8BC" />
    <!-- Mountain range backdrop -->
    <polygon points="0,84 42,40 86,74 122,46 122,112 0,112" fill="#2A425E" />
    <polygon points="0,92 34,62 72,92 122,68 122,112 0,112" fill="#122036" />
    <!-- Schoolhouse & blast plume -->
    <circle cx="66" cy="48" r="22" fill="#C83728" opacity="0.88" />
    <circle cx="52" cy="40" r="14" fill="#E5A436" opacity="0.9" />
    <circle cx="78" cy="36" r="11" fill="#F7F0E2" opacity="0.85" />
    <rect x="28" y="72" width="54" height="28" fill="#F7F0E2" stroke="#122036" stroke-width="2" />
    <polygon points="24,72 55,56 86,72" fill="#C83728" stroke="#122036" stroke-width="1.8" />
    <rect x="48" y="82" width="14" height="18" fill="#122036" />
    <!-- Divider -->
    <rect x="120" y="0" width="4" height="112" fill="#122036" />
    <!-- Right side: Delhi India Gate in amber haze + PM2.5 gauge -->
    <rect x="124" y="0" width="116" height="112" fill="#D99B38" />
    <rect x="124" y="0" width="116" height="58" fill="#E9BE6B" opacity="0.7" />
    <!-- Haze bands -->
    <rect x="124" y="64" width="116" height="9" fill="#F7F0E2" opacity="0.35" />
    <rect x="124" y="80" width="116" height="8" fill="#F7F0E2" opacity="0.28" />
    <!-- India Gate silhouette -->
    <path d="M150,104 L150,42 L144,42 L144,34 L214,34 L214,42 L208,42 L208,104 L192,104 L192,68 A13,13 0 0,0 166,68 L166,104 Z" fill="#122036" />
    <rect x="154" y="26" width="50" height="8" fill="#122036" />
    <!-- PM2.5 pill -->
    <rect x="142" y="8" width="76" height="18" rx="3" fill="#C83728" stroke="#122036" stroke-width="1.4" />
    <text x="180" y="20.5" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="900" fill="#FFFFFF">PM2.5 · 201</text>
  </svg>`,

  // 04: Taiwan 9-in-1 local elections (DPP 10 seats, KMT holds Taipei)
  taiwan: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 112">
    <rect width="240" height="112" fill="#142942" />
    <!-- Sunburst subtle stripes -->
    <circle cx="56" cy="56" r="46" fill="#1D6E68" opacity="0.22" />
    <!-- Stylized Taiwan island silhouette (distinctive leaf profile) -->
    <path d="M62,14 L70,22 L68,42 L61,68 L54,96 L48,92 L43,72 L45,46 L52,24 Z" fill="#E5A436" stroke="#F7F0E2" stroke-width="2.2" stroke-linejoin="round" />
    <circle cx="62" cy="24" r="4.2" fill="#122036" stroke="#F7F0E2" stroke-width="1.5" />
    <circle cx="53" cy="52" r="4.5" fill="#1D6E68" stroke="#F7F0E2" stroke-width="1.5" />
    <circle cx="51" cy="78" r="4.5" fill="#1D6E68" stroke="#F7F0E2" stroke-width="1.5" />
    <!-- Ballot box -->
    <rect x="108" y="48" width="60" height="48" rx="3" fill="#F7F0E2" stroke="#122036" stroke-width="2.2" />
    <rect x="122" y="54" width="32" height="5" rx="1" fill="#122036" />
    <!-- Ballot paper dropping in -->
    <rect x="126" y="20" width="24" height="34" fill="#FFFFFF" stroke="#122036" stroke-width="1.8" transform="rotate(-7 138 37)" />
    <path d="M132,36 L137,41 L146,29" fill="none" stroke="#C83728" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
    <!-- Seat jump bar chart right -->
    <rect x="184" y="66" width="16" height="30" fill="#6F8FAF" stroke="#F7F0E2" stroke-width="1.3" />
    <rect x="206" y="34" width="18" height="62" fill="#1D6E68" stroke="#F7F0E2" stroke-width="1.6" />
    <text x="215" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="900" fill="#E5A436">10</text>
    <text x="192" y="61" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="800" fill="#D2E0EE">5</text>
    <line x1="178" y1="96" x2="230" y2="96" stroke="#F7F0E2" stroke-width="1.6" />
  </svg>`,

  // 05: CPTPP Hanoi ministerial selects Japan office + 3 entry talks
  cptpp: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 112">
    <rect width="240" height="112" fill="#F5ECDC" />
    <!-- Pacific curved globe grid -->
    <ellipse cx="120" cy="60" rx="108" ry="48" fill="#16304D" stroke="#122036" stroke-width="2" />
    <ellipse cx="120" cy="60" rx="64" ry="48" fill="none" stroke="#2D557E" stroke-width="1.2" />
    <line x1="12" y1="60" x2="228" y2="60" stroke="#2D557E" stroke-width="1.2" />
    <!-- Trade arcs to Japan Hub -->
    <path d="M52,72 Q98,26 164,42" fill="none" stroke="#E5A436" stroke-width="2.6" />
    <path d="M84,88 Q128,60 164,42" fill="none" stroke="#39BDB1" stroke-width="2.4" />
    <path d="M36,46 Q102,20 164,42" fill="none" stroke="#C83728" stroke-width="2.2" stroke-dasharray="4 2" />
    <path d="M132,84 Q152,66 164,42" fill="none" stroke="#39BDB1" stroke-width="2.4" />
    <!-- Nodes: UAE, Hanoi, Indonesia, Philippines -->
    <circle cx="36" cy="46" r="6" fill="#C83728" stroke="#F7F0E2" stroke-width="1.6" />
    <circle cx="52" cy="72" r="7" fill="#E5A436" stroke="#122036" stroke-width="1.6" />
    <circle cx="84" cy="88" r="6" fill="#1D8A82" stroke="#F7F0E2" stroke-width="1.6" />
    <circle cx="132" cy="84" r="6" fill="#1D8A82" stroke="#F7F0E2" stroke-width="1.6" />
    <!-- Japan Hub Star Badge -->
    <circle cx="164" cy="42" r="18" fill="#F7F0E2" stroke="#C83728" stroke-width="2.6" />
    <circle cx="164" cy="42" r="8.5" fill="#C83728" />
    <rect x="134" y="64" width="76" height="16" rx="2.5" fill="#E5A436" stroke="#122036" stroke-width="1.2" />
    <text x="172" y="75.5" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="900" fill="#122036">JAPAN 2027</text>
  </svg>`,

  // 06: Australia Victoria state election landslide (Jess Wilson, 12-yr shift)
  victoria: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 112">
    <rect width="240" height="112" fill="#152A44" />
    <!-- Southern Cross stars -->
    <polygon points="24,20 26,25 31,25 27,28 28,33 24,30 20,33 21,28 17,25 22,25" fill="#E5A436" />
    <circle cx="38" cy="34" r="2.2" fill="#F7F0E2" />
    <circle cx="18" cy="42" r="2" fill="#F7F0E2" />
    <!-- Australia outline with Victoria highlighted in crimson/amber -->
    <path d="M36,56 L54,34 L76,26 L88,34 L94,20 L108,38 L116,58 L108,82 L90,88 L76,74 L58,78 L38,76 Z" fill="#E7D7B7" stroke="#122036" stroke-width="2" stroke-linejoin="round" />
    <path d="M88,73 L109,74 L106,86 L90,88 Z" fill="#C83728" stroke="#F7F0E2" stroke-width="1.8" />
    <!-- Parliament columns & swing gauge -->
    <g transform="translate(132, 22)">
      <polygon points="46,0 92,18 0,18" fill="#E5A436" stroke="#122036" stroke-width="1.8" />
      <rect x="6" y="18" width="80" height="6" fill="#F7F0E2" />
      <rect x="12" y="24" width="10" height="44" fill="#F7F0E2" />
      <rect x="30" y="24" width="10" height="44" fill="#F7F0E2" />
      <rect x="52" y="24" width="10" height="44" fill="#F7F0E2" />
      <rect x="70" y="24" width="10" height="44" fill="#F7F0E2" />
      <rect x="2" y="68" width="88" height="8" fill="#1D6E68" />
    </g>
    <!-- Flip banner -->
    <rect x="132" y="8" width="94" height="16" rx="2.5" fill="#C83728" />
    <text x="179" y="19.5" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="900" fill="#FFFFFF">12-YR FLIP</text>
  </svg>`,

  // 07: ITLOS 18-3 Falklands Sea Lion oil ruling & Bolivia El Nino
  falklands: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 112">
    <rect width="240" height="112" fill="#F4EAD7" />
    <!-- Ocean backdrop -->
    <rect x="0" y="62" width="240" height="50" fill="#163252" />
    <path d="M0,74 Q24,66 48,74 T96,74 T144,74 T192,74 T240,74" fill="none" stroke="#1D8A82" stroke-width="2.4" />
    <path d="M0,90 Q24,82 48,90 T96,90 T144,90 T192,90 T240,90" fill="none" stroke="#E5A436" stroke-width="1.8" opacity="0.7" />
    <!-- Offshore oil rig (Sea Lion field) right -->
    <g stroke="#122036" stroke-width="2" fill="none">
      <rect x="148" y="48" width="66" height="14" fill="#E5A436" />
      <line x1="158" y1="62" x2="154" y2="104" stroke="#F7F0E2" stroke-width="3" />
      <line x1="204" y1="62" x2="208" y2="104" stroke="#F7F0E2" stroke-width="3" />
      <polygon points="172,48 182,12 192,48" fill="#122036" />
      <line x1="164" y1="48" x2="164" y2="30" />
      <rect x="196" y="34" width="14" height="14" fill="#1D6E68" />
    </g>
    <!-- Gas flare -->
    <path d="M164,28 Q160,18 166,12 Q172,18 164,28 Z" fill="#C83728" />
    <!-- ITLOS Scales of Justice left -->
    <line x1="66" y1="16" x2="66" y2="86" stroke="#122036" stroke-width="3.2" />
    <rect x="46" y="84" width="40" height="8" rx="2" fill="#E5A436" stroke="#122036" stroke-width="1.6" />
    <line x1="28" y1="34" x2="104" y2="24" stroke="#122036" stroke-width="2.8" />
    <path d="M28,34 L18,54 L38,54 Z" fill="#1D6E68" stroke="#122036" stroke-width="1.4" />
    <path d="M104,24 L94,44 L114,44 Z" fill="#C83728" stroke="#122036" stroke-width="1.4" />
    <rect x="16" y="8" width="62" height="16" rx="2.5" fill="#122036" />
    <text x="47" y="19.5" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9.8" font-weight="900" fill="#E5A436">VOTE 18-3</text>
  </svg>`,

  // 08: Uganda launches Africa's first mRNA Ebola vaccine trial + Kobe silicon spheres
  uganda: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 112">
    <rect width="240" height="112" fill="#10253A" />
    <!-- Africa silhouette subtle left backdrop -->
    <path d="M22,18 L54,18 L66,34 L76,46 L62,74 L50,98 L38,94 L32,68 L18,54 L14,34 Z" fill="#1B3A57" stroke="#2D5B84" stroke-width="1.4" />
    <!-- Uganda highlight dot -->
    <circle cx="58" cy="54" r="6" fill="#E5A436" stroke="#F7F0E2" stroke-width="1.8" />
    <!-- mRNA helix waves center -->
    <path d="M78,34 Q102,12 126,34 T174,34" fill="none" stroke="#E5A436" stroke-width="3.2" stroke-linecap="round" />
    <path d="M78,74 Q102,96 126,74 T174,74" fill="none" stroke="#36B5AA" stroke-width="3.2" stroke-linecap="round" />
    <line x1="92" y1="26" x2="92" y2="82" stroke="#F7F0E2" stroke-width="2" opacity="0.8" />
    <line x1="112" y1="26" x2="112" y2="82" stroke="#F7F0E2" stroke-width="2" opacity="0.8" />
    <line x1="138" y1="42" x2="138" y2="66" stroke="#F7F0E2" stroke-width="2" opacity="0.8" />
    <line x1="158" y1="30" x2="158" y2="78" stroke="#F7F0E2" stroke-width="2" opacity="0.8" />
    <!-- Vaccine vial right -->
    <rect x="190" y="34" width="28" height="54" rx="4" fill="#F7F0E2" stroke="#122036" stroke-width="2" />
    <rect x="196" y="22" width="16" height="12" fill="#C83728" stroke="#122036" stroke-width="1.6" />
    <rect x="192" y="54" width="24" height="20" fill="#1D6E68" />
    <rect x="201" y="58" width="6" height="12" fill="#FFFFFF" />
    <rect x="198" y="61" width="12" height="6" fill="#FFFFFF" />
    <!-- Kobe silicon-sphere structural color shimmer accents -->
    <circle cx="206" cy="12" r="5" fill="#36B5AA" stroke="#F7F0E2" stroke-width="1.1" />
    <circle cx="220" cy="18" r="4.2" fill="#E5A436" stroke="#F7F0E2" stroke-width="1.1" />
    <circle cx="226" cy="30" r="3.6" fill="#C83728" stroke="#F7F0E2" stroke-width="1.1" />
    <!-- mRNA badge -->
    <rect x="78" y="88" width="96" height="16" rx="2.5" fill="#1D6E68" stroke="#F7F0E2" stroke-width="1.1" />
    <text x="126" y="99.5" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="900" fill="#FFFFFF">mRNA-1469 TRIAL</text>
  </svg>`,
};

export function getIllustrationUris() {
  const out = {};
  for (const [key, svg] of Object.entries(RAW_SCENES)) {
    out[key] = toSvgUri(svg);
  }
  return out;
}
