// V3 Broadsheet Editorial Front Page — Thursday, 26 November 2026 (1024x1024)
// 38 verified stories across 9 regions & 16 fields: 4 hero scenes + 10 wide secondary illustrated scenes
// (14 single-subject bespoke vector artworks), smooth world map, strictly ascending UTC timeline,
// zero-overlap pre-26 Nov date audit, and a spacious 4x6 broadsheet briefing ledger.

import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(fileURLToPath(import.meta.url));
const scratchDir = join(rootDir, '..', 'build');
mkdirSync(scratchDir, { recursive: true });

// Cohesive archival-print 9-region palette (exact 1:1 across Masthead, Cards, Map Pins, Legend)
const REGIONS = {
  NA: { label: 'N. AMERICA',   short: 'N.Am',    color: '#1B4978', bg: '#E6EFF8' },
  LA: { label: 'LATIN AM.',    short: 'LatAm',   color: '#5E2B8A', bg: '#F2EBF9' },
  EU: { label: 'EUROPE',       short: 'Eur',     color: '#13605B', bg: '#E4F3F1' },
  ME: { label: 'MIDDLE EAST',  short: 'ME',      color: '#A62020', bg: '#FCEAEA' },
  AF: { label: 'AFRICA',       short: 'Africa',  color: '#1D6B3B', bg: '#E6F4EB' },
  CA: { label: 'CENTRAL ASIA', short: 'C.Asia',  color: '#465870', bg: '#ECF0F5' },
  SA: { label: 'SOUTH ASIA',   short: 'S.Asia',  color: '#9F1E52', bg: '#FAEAF1' },
  EA: { label: 'E. & SE ASIA', short: 'E/SE',    color: '#A2500F', bg: '#FAF0E2' },
  OC: { label: 'OCEANIA',      short: 'Oceania', color: '#0E5F8A', bg: '#E4F1F8' },
};
const GLOBAL_STYLE = { label: 'GLOBAL', color: '#17253B', bg: '#E5EAF2' };

// 4 Large Hero Editorial Illustrations (232x122 viewBox)
const HERO_SVGS = {
  gulf: `<svg viewBox="0 0 232 122" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0B182B"/><stop offset="60%" stop-color="#1A3250"/><stop offset="100%" stop-color="#4B3B45"/>
      </linearGradient>
      <radialGradient id="bGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFFFFF"/><stop offset="35%" stop-color="#FDE047"/>
        <stop offset="75%" stop-color="#F97316" stop-opacity="0.65"/><stop offset="100%" stop-color="#EF4444" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="jFire" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#FEF08A"/><stop offset="45%" stop-color="#F97316"/><stop offset="100%" stop-color="#DC2626" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="232" height="122" fill="url(#gSky)" rx="3"/>
    <path d="M104 28 A6 6 0 1 1 110 21 A4.8 4.8 0 1 0 104 28 Z" fill="#FDE68A" opacity="0.8"/>
    <circle cx="166" cy="96" r="24" fill="none" stroke="#38BDF8" stroke-opacity="0.32" stroke-width="0.9" stroke-dasharray="3 2"/>
    <circle cx="166" cy="96" r="46" fill="none" stroke="#38BDF8" stroke-opacity="0.24" stroke-width="0.9" stroke-dasharray="3 2"/>
    <circle cx="166" cy="96" r="68" fill="none" stroke="#38BDF8" stroke-opacity="0.16" stroke-width="0.9"/>
    <path d="M0 95 Q55 88 115 95 T232 92 L232 122 L0 122 Z" fill="#C9A572"/>
    <path d="M0 102 Q85 96 165 103 T232 100 L232 122 L0 122 Z" fill="#A47E4C"/>
    <!-- Riyadh Skyline -->
    <g fill="#0D1626">
      <rect x="122" y="79" width="9" height="18"/>
      <polygon points="135,97 141,62 147,97"/><circle cx="141" cy="70" r="2.2" fill="#38BDF8"/>
      <rect x="150" y="73" width="10" height="24"/>
      <path d="M163 97 L163 50 L168 50 Q173 62 178 50 L183 50 L183 97 Z"/>
      <path d="M167.5 50 Q173 64 178.5 50 Z" fill="#1A3250"/>
      <rect x="187" y="70" width="11" height="27"/><rect x="201" y="78" width="9" height="19"/><rect x="213" y="83" width="11" height="14"/>
    </g>
    <g fill="#FDE68A" opacity="0.72">
      <rect x="153" y="77" width="2" height="2"/><rect x="153" y="83" width="2" height="2"/>
      <rect x="190" y="75" width="2" height="2"/><rect x="194" y="81" width="2" height="2"/>
      <rect x="166" y="72" width="2" height="12"/><rect x="178" y="72" width="2" height="12"/>
    </g>
    <path d="M40 88 Q88 18 134 36" fill="none" stroke="#FB7185" stroke-width="2" stroke-dasharray="4 2"/>
    <path d="M56 90 Q112 22 158 29" fill="none" stroke="#FB7185" stroke-width="2" stroke-dasharray="4 2"/>
    <path d="M164 96 Q150 66 134 36" fill="none" stroke="#7DD3FC" stroke-width="1.8"/>
    <path d="M170 96 Q165 62 158 29" fill="none" stroke="#7DD3FC" stroke-width="1.8"/>
    <circle cx="134" cy="36" r="14" fill="url(#bGlow)"/>
    <polygon points="134,27 136.5,33.5 143,36 136.5,38.5 134,45 131.5,38.5 125,36 131.5,33.5" fill="#FEF08A"/>
    <circle cx="158" cy="29" r="13" fill="url(#bGlow)"/>
    <polygon points="158,21 160.2,26.8 166,29 160.2,31.2 158,37 155.8,31.2 150,29 155.8,26.8" fill="#FEF08A"/>
    <!-- Jazan Refinery -->
    <g>
      <path d="M26 76 C14 60 22 42 46 35 C62 31 74 22 86 12 C62 14 34 24 18 44 C8 56 12 70 22 80 Z" fill="#1E293B" opacity="0.86"/>
      <ellipse cx="32" cy="83" rx="18" ry="14" fill="url(#jFire)"/>
      <rect x="12" y="75" width="7" height="22" fill="#0F172A"/><rect x="22" y="67" width="6" height="30" fill="#1E293B"/>
      <rect x="31" y="78" width="13" height="19" fill="#0F172A"/><ellipse cx="53" cy="89" rx="11" ry="8" fill="#334155"/>
      <rect x="42" y="89" width="22" height="8" fill="#334155"/>
      <path d="M22 86 Q29 70 37 86 Q31 90 22 86 Z" fill="#FEF08A"/>
    </g>
    <rect x="6" y="6" width="88" height="15" rx="2" fill="#A62020"/>
    <text x="50" y="16.3" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="900" text-anchor="middle">JAZAN HIT · 1 DEAD</text>
    <rect x="114" y="6" width="112" height="15" rx="2" fill="#38BDF8"/>
    <text x="170" y="16.3" fill="#0B182B" font-family="Helvetica,Arial,sans-serif" font-size="8.1" font-weight="900" text-anchor="middle">RIYADH: 2 INTERCEPTED</text>
    <text x="38" y="114" fill="#1E293B" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="900" text-anchor="middle">JAZAN REFINERY</text>
    <text x="168" y="114" fill="#1E293B" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="900" text-anchor="middle">RIYADH SKYLINE</text>
  </svg>`,

  markets: `<svg viewBox="0 0 232 122" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="mBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FAF8F3"/><stop offset="100%" stop-color="#E8EDF3"/></linearGradient>
      <linearGradient id="bEur" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#148078"/><stop offset="100%" stop-color="#13605B"/></linearGradient>
      <linearGradient id="bAsia" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2563EB"/><stop offset="100%" stop-color="#1B4978"/></linearGradient>
    </defs>
    <rect width="232" height="122" fill="url(#mBg)" rx="3" stroke="#C9C0AE" stroke-width="1"/>
    <line x1="12" y1="36" x2="220" y2="36" stroke="#D8E0EA" stroke-width="0.8"/>
    <line x1="12" y1="57" x2="220" y2="57" stroke="#D8E0EA" stroke-width="0.8"/>
    <line x1="12" y1="78" x2="220" y2="78" stroke="#475569" stroke-width="1.2"/>
    <rect x="6" y="6" width="112" height="15" rx="2" fill="#17253B"/>
    <text x="62" y="16.3" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="900" text-anchor="middle">NYSE CLOSED (HOLIDAY)</text>
    <rect x="122" y="6" width="104" height="15" rx="2" fill="#1D6B3B"/>
    <text x="174" y="16.3" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="900" text-anchor="middle">BRENT $96.57 (+2%)</text>
    <g font-family="Helvetica,Arial,sans-serif" text-anchor="middle">
      <rect x="16" y="34" width="32" height="44" rx="2" fill="url(#bEur)"/>
      <text x="32" y="31" fill="#13605B" font-size="8.8" font-weight="900">+2.1%</text>
      <text x="32" y="88" fill="#0F172A" font-size="8.4" font-weight="900">DAX</text>

      <rect x="57" y="40" width="32" height="38" rx="2" fill="url(#bEur)"/>
      <text x="73" y="37" fill="#13605B" font-size="8.8" font-weight="900">+1.8%</text>
      <text x="73" y="88" fill="#0F172A" font-size="8.4" font-weight="900">FTSE</text>

      <rect x="98" y="45" width="32" height="33" rx="2" fill="url(#bEur)"/>
      <text x="114" y="42" fill="#13605B" font-size="8.8" font-weight="900">+1.6%</text>
      <text x="114" y="88" fill="#0F172A" font-size="8.4" font-weight="900">CAC</text>

      <rect x="139" y="53" width="32" height="25" rx="2" fill="url(#bAsia)"/>
      <text x="155" y="50" fill="#1B4978" font-size="8.8" font-weight="900">+1.2%</text>
      <text x="155" y="88" fill="#0F172A" font-size="8.4" font-weight="900">HSI</text>

      <rect x="180" y="59" width="32" height="19" rx="2" fill="url(#bAsia)"/>
      <text x="196" y="56" fill="#1B4978" font-size="8.8" font-weight="900">+0.9%</text>
      <text x="196" y="88" fill="#0F172A" font-size="8.4" font-weight="900">N225</text>
    </g>
    <rect x="0" y="94" width="232" height="28" fill="#131A26"/>
    <text x="116" y="106" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="900" text-anchor="middle">GOLD &gt;$3,600/oz · BTC &gt;$60.5K · KOSPI +0.3%</text>
    <text x="116" y="117" fill="#CBD5E1" font-family="Helvetica,Arial,sans-serif" font-size="7.6" font-weight="800" text-anchor="middle">CHINA REJECTS US SEC. 301 TARIFFS; NO RETALIATION</text>
  </svg>`,

  macys: `<svg viewBox="0 0 232 122" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="nSky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#172436"/><stop offset="55%" stop-color="#2D3F56"/><stop offset="100%" stop-color="#475569"/></linearGradient>
      <radialGradient id="balG" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#EF4444"/><stop offset="70%" stop-color="#A62020"/><stop offset="100%" stop-color="#7F1D1D"/></radialGradient>
    </defs>
    <rect width="232" height="122" fill="url(#nSky)" rx="3"/>
    <path d="M-10 30 Q20 14 50 24 Q80 10 116 22 Q152 8 190 22 Q216 14 242 28 L242 0 L-10 0 Z" fill="#0F172A" opacity="0.55"/>
    <g stroke="#93C5FD" stroke-width="1" stroke-opacity="0.55">
      <line x1="18" y1="18" x2="5" y2="44"/><line x1="48" y1="14" x2="35" y2="40"/><line x1="82" y1="22" x2="69" y2="48"/>
      <line x1="184" y1="14" x2="171" y2="40"/><line x1="216" y1="26" x2="203" y2="52"/><line x1="34" y1="54" x2="21" y2="80"/>
      <line x1="168" y1="56" x2="155" y2="82"/><line x1="210" y1="60" x2="197" y2="86"/>
    </g>
    <path d="M10 44 Q46 34 82 44 T132 37" fill="none" stroke="#E2E8F0" stroke-width="2.2" stroke-linecap="round" opacity="0.72"/>
    <path d="M16 58 Q56 49 92 58" fill="none" stroke="#CBD5E1" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
    <g fill="#0E172A">
      <rect x="5" y="76" width="18" height="46"/><rect x="26" y="60" width="17" height="62"/><rect x="46" y="72" width="22" height="50"/>
      <rect x="148" y="64" width="14" height="58"/><polygon points="148,64 155,44 162,64"/><line x1="155" y1="36" x2="155" y2="44" stroke="#0E172A" stroke-width="1.6"/>
      <rect x="170" y="52" width="22" height="70"/><rect x="174" y="40" width="14" height="12"/><rect x="178" y="29" width="6" height="11"/><line x1="181" y1="16" x2="181" y2="29" stroke="#0E172A" stroke-width="2"/>
      <rect x="196" y="68" width="16" height="54"/><rect x="215" y="80" width="15" height="42"/>
    </g>
    <g fill="#FDE68A" opacity="0.58">
      <rect x="30" y="66" width="2" height="3"/><rect x="35" y="66" width="2" height="3"/>
      <rect x="175" y="58" width="2" height="3"/><rect x="181" y="58" width="2" height="3"/><rect x="186" y="58" width="2" height="3"/>
    </g>
    <g transform="translate(119,49) rotate(21)">
      <ellipse cx="0" cy="0" rx="35" ry="24" fill="url(#balG)" stroke="#FCA5A5" stroke-width="1.4"/>
      <ellipse cx="-12" cy="-9" rx="10" ry="4.5" fill="#FFFFFF" opacity="0.22"/>
      <polygon points="0,-16 4.5,-5 16,-5 6.8,2 10,13 0,6.5 -10,13 -6.8,2 -16,-5 -4.5,-5" fill="#FDE047"/>
      <text x="0" y="19.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.2" font-weight="900" text-anchor="middle">100TH PARADE</text>
    </g>
    <line x1="97" y1="65" x2="73" y2="100" stroke="#F8FAFC" stroke-width="1.2" stroke-dasharray="2 1"/>
    <line x1="127" y1="72" x2="103" y2="100" stroke="#F8FAFC" stroke-width="1.2" stroke-dasharray="2 1"/>
    <rect x="0" y="100" width="232" height="22" fill="#131A26"/>
    <text x="116" y="114" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="900" text-anchor="middle">1ST DELAY IN 100 YRS → SAT 28 NOV</text>
    <rect x="6" y="6" width="96" height="15" rx="2" fill="#F59E0B"/>
    <text x="54" y="16.3" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="900" text-anchor="middle">50–60 MPH GUSTS</text>
  </svg>`,

  ebola: `<svg viewBox="0 0 232 122" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ebBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#290A10"/><stop offset="100%" stop-color="#4A121C"/></linearGradient>
      <radialGradient id="epG" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FEF08A"/><stop offset="45%" stop-color="#EF4444"/><stop offset="100%" stop-color="#EF4444" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="232" height="122" fill="url(#ebBg)" rx="3"/>
    <!-- Left half: Detailed DRC Map with 8-province spread -->
    <g transform="translate(8,8)">
      <path d="M24,18 L52,12 L74,24 L78,52 L66,74 L46,84 L32,70 L14,56 L18,34 Z" fill="#7F1D1D" stroke="#FCA5A5" stroke-width="1.3"/>
      <!-- Ituri epicenter & spreading clusters -->
      <circle cx="64" cy="30" r="16" fill="url(#epG)"/>
      <circle cx="52" cy="48" r="10" fill="url(#epG)" opacity="0.8"/>
      <circle cx="38" cy="36" r="8" fill="url(#epG)" opacity="0.7"/>
      <circle cx="48" cy="64" r="7" fill="url(#epG)" opacity="0.65"/>
      <circle cx="64" cy="30" r="3" fill="#FFFFFF"/>
      <!-- Medical cross badge -->
      <rect x="0" y="4" width="14" height="4.5" fill="#FFFFFF"/><rect x="4.75" y="-0.75" width="4.5" height="14" fill="#FFFFFF"/>
      <text x="46" y="96" fill="#FECACA" font-family="Helvetica,Arial,sans-serif" font-size="7.8" font-weight="800" text-anchor="middle">8 OF 26 PROVINCES</text>
    </g>
    <!-- Right half: Epidemic Surge Sparkline & Verified Toll (zero overlap) -->
    <g transform="translate(106,10)">
      <rect x="0" y="0" width="118" height="86" rx="3" fill="#18060A" stroke="#7F1D1D" stroke-width="1"/>
      <text x="59" y="13" fill="#FCA5A5" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="800" text-anchor="middle">BUNDIBUGYO · MAY–NOV</text>
      <!-- Clean upper sparkline band y:18..36 -->
      <path d="M10,36 Q42,35 72,27 T108,18 L108,37 L10,37 Z" fill="#DC2626" opacity="0.38"/>
      <path d="M10,36 Q42,35 72,27 T108,18" fill="none" stroke="#FDE047" stroke-width="2"/>
      <circle cx="108" cy="18" r="2.8" fill="#FEF08A"/>
      <text x="59" y="55" fill="#FEF08A" font-family="Helvetica,Arial,sans-serif" font-size="16.5" font-weight="900" text-anchor="middle">12,021</text>
      <text x="59" y="65.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="800" text-anchor="middle">CONFIRMED CASES</text>
      <line x1="12" y1="70" x2="106" y2="70" stroke="#7F1D1D" stroke-width="1"/>
      <text x="59" y="81.5" fill="#FCA5A5" font-family="Helvetica,Arial,sans-serif" font-size="9.2" font-weight="900" text-anchor="middle">5,904 DEATHS</text>
    </g>
    <rect x="106" y="100" width="118" height="16" rx="2" fill="#B91C1C"/>
    <text x="165" y="111" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.8" font-weight="900" text-anchor="middle">2ND-DEADLIEST IN HISTORY</text>
  </svg>`
};

// 10 Wide Landscape Secondary Editorial Illustrations (184x54 viewBox — ONE clear subject per scene!)
const SEC_SVGS = {
  ukeu: `<svg viewBox="0 0 184 54" xmlns="http://www.w3.org/2000/svg">
    <rect width="184" height="54" rx="2.5" fill="#12304D"/>
    <!-- Big Ben left -->
    <rect x="14" y="20" width="14" height="34" fill="#E2E8F0"/>
    <polygon points="14,20 21,6 28,20" fill="#94A3B8"/>
    <circle cx="21" cy="28" r="4.5" fill="#FEF3C7" stroke="#0F172A" stroke-width="0.9"/>
    <!-- EU circle right -->
    <g transform="translate(154,27)">
      <circle r="15" fill="#1D4ED8" stroke="#93C5FD" stroke-width="0.9"/>
      <circle r="10.5" fill="none" stroke="#FDE047" stroke-width="1.6" stroke-dasharray="1.5 4.2"/>
      <text y="3.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.5" font-weight="900" text-anchor="middle">EU</text>
    </g>
    <!-- Treaty bridge & scroll -->
    <path d="M30 29 Q88 10 138 29" fill="none" stroke="#38BDF8" stroke-width="2.6"/>
    <rect x="46" y="24" width="84" height="19" rx="2" fill="#38BDF8"/>
    <text x="88" y="36.5" fill="#0B182B" font-family="Helvetica,Arial,sans-serif" font-size="8.4" font-weight="900" text-anchor="middle">ETS + SPS BILL</text>
    <text x="88" y="13" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="7.2" font-weight="800" text-anchor="middle">UK–EU RESET TREATIES</text>
  </svg>`,

  reserve: `<svg viewBox="0 0 184 54" xmlns="http://www.w3.org/2000/svg">
    <rect width="184" height="54" rx="2.5" fill="#EFEAE0" stroke="#C9C0AE"/>
    <!-- Stacked official envelopes -->
    <g transform="translate(12,7)">
      <rect x="5" y="0" width="54" height="34" rx="2" fill="#DED7C8" stroke="#64748B" stroke-width="0.9"/>
      <rect x="0" y="5" width="54" height="34" rx="2" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.3"/>
      <polyline points="0,5 27,23 54,5" fill="none" stroke="#475569" stroke-width="1.2"/>
      <circle cx="27" cy="23" r="6.5" fill="#A62020"/>
      <text x="27" y="25.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="5.6" font-weight="900" text-anchor="middle">MoD</text>
    </g>
    <rect x="78" y="7" width="98" height="23" rx="2" fill="#131A26"/>
    <text x="127" y="22.5" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="900" text-anchor="middle">100,000 LETTERS</text>
    <text x="127" y="42.5" fill="#1E293B" font-family="Helvetica,Arial,sans-serif" font-size="7.8" font-weight="900" text-anchor="middle">1ST SINCE COLD WAR</text>
  </svg>`,

  kuwait: `<svg viewBox="0 0 184 54" xmlns="http://www.w3.org/2000/svg">
    <rect width="184" height="54" rx="2.5" fill="#142338"/>
    <path d="M0 40 Q92 36 184 40 L184 54 L0 54 Z" fill="#C9A572"/>
    <!-- Radar dome -->
    <path d="M40 40 A14 14 0 0 1 68 40 Z" fill="#E2E8F0"/>
    <rect x="36" y="40" width="36" height="5" fill="#334155"/>
    <!-- Drone dive -->
    <polygon points="10,12 26,18 16,23" fill="#F87171"/>
    <line x1="23" y1="19" x2="50" y2="30" stroke="#FB7185" stroke-width="1.5" stroke-dasharray="3 2"/>
    <polygon points="50,22 53,27 59,29 53,31 50,36 47,31 41,29 47,27" fill="#FDE047"/>
    <!-- Italian tricolor + text -->
    <rect x="86" y="8" width="6" height="11" fill="#16A34A"/><rect x="92" y="8" width="6" height="11" fill="#FFFFFF"/><rect x="98" y="8" width="6" height="11" fill="#DC2626"/>
    <text x="142" y="16.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="900" text-anchor="middle">2 ITALIANS KILLED</text>
    <rect x="86" y="23" width="90" height="13" rx="2" fill="#A62020"/>
    <text x="131" y="32" fill="#FEF08A" font-family="Helvetica,Arial,sans-serif" font-size="7.2" font-weight="900" text-anchor="middle">CLAIM: IRAN DENIES</text>
    <text x="92" y="50.5" fill="#1E293B" font-family="Helvetica,Arial,sans-serif" font-size="7.2" font-weight="900" text-anchor="middle">KUWAIT AIR-DEFENSE SITE · RHEINMETALL</text>
  </svg>`,

  kyiv: `<svg viewBox="0 0 184 54" xmlns="http://www.w3.org/2000/svg">
    <rect width="184" height="54" rx="2.5" fill="#102A4C"/>
    <rect x="0" y="40" width="184" height="14" fill="#EAB308"/>
    <!-- Power pylon -->
    <g stroke="#F8FAFC" stroke-width="1.4" fill="none">
      <line x1="34" y1="6" x2="22" y2="40"/><line x1="34" y1="6" x2="46" y2="40"/>
      <line x1="16" y1="16" x2="52" y2="16"/><line x1="20" y1="28" x2="48" y2="28"/>
    </g>
    <polygon points="56,5 48,18 54,18 49,30 64,15 58,15" fill="#EF4444" stroke="#FFFFFF" stroke-width="0.7"/>
    <!-- BBC broadcast badge -->
    <rect x="76" y="7" width="100" height="27" rx="2" fill="#1E3A5F" stroke="#38BDF8" stroke-width="0.8"/>
    <text x="126" y="18.5" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="900" text-anchor="middle">GRID STRIKE ALERT</text>
    <text x="126" y="29.5" fill="#E2E8F0" font-family="Helvetica,Arial,sans-serif" font-size="7.5" font-weight="800" text-anchor="middle">BBC INTERVIEW · KYIV</text>
    <text x="92" y="49.5" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="7.6" font-weight="900" text-anchor="middle">ZELENSKY SLAMS TRUMP OVER PUTIN REMARK</text>
  </svg>`,

  bok: `<svg viewBox="0 0 184 54" xmlns="http://www.w3.org/2000/svg">
    <rect width="184" height="54" rx="2.5" fill="#FFFDF8" stroke="#C9C0AE"/>
    <line x1="10" y1="44" x2="108" y2="44" stroke="#64748B" stroke-width="1"/>
    <polygon points="12,44 12,38 34,38 34,30 58,30 58,21 82,21 82,12 104,12 104,44" fill="#FDE68A" opacity="0.6"/>
    <polyline points="12,38 34,38 34,30 58,30 58,21 82,21 82,12 104,12" fill="none" stroke="#A62020" stroke-width="2.6"/>
    <circle cx="104" cy="12" r="3.2" fill="#A62020"/>
    <rect x="114" y="6" width="64" height="42" rx="2" fill="#A2500F"/>
    <text x="146" y="23" fill="#FEF08A" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="900" text-anchor="middle">3.25%</text>
    <text x="146" y="34" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.5" font-weight="800" text-anchor="middle">+25 BPS (5–2)</text>
    <text x="146" y="43.5" fill="#FDE68A" font-family="Helvetica,Arial,sans-serif" font-size="6.8" font-weight="800" text-anchor="middle">3RD HIKE OF ’26</text>
    <text x="41" y="13" fill="#1E293B" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="900" text-anchor="middle">BANK OF KOREA</text>
  </svg>`,

  latam: `<svg viewBox="0 0 184 54" xmlns="http://www.w3.org/2000/svg">
    <rect width="184" height="54" rx="2.5" fill="#F5EFFB" stroke="#D1C1E5"/>
    <!-- Brazil flag block left -->
    <rect x="8" y="8" width="44" height="28" rx="2" fill="#15803D"/>
    <polygon points="30,12 46,22 30,32 14,22" fill="#FACC15"/>
    <circle cx="30" cy="22" r="5" fill="#1D4ED8"/>
    <!-- Argentina flag block right -->
    <rect x="132" y="8" width="44" height="28" rx="2" fill="#38BDF8"/>
    <rect x="132" y="17.5" width="44" height="9" fill="#FFFFFF"/>
    <circle cx="154" cy="22" r="3.2" fill="#F59E0B"/>
    <!-- Rupture bolt in center -->
    <line x1="56" y1="22" x2="128" y2="22" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 3"/>
    <polygon points="92,10 84,22 92,22 86,34 100,20 92,20" fill="#DC2626"/>
    <rect x="8" y="39" width="168" height="12" rx="2" fill="#5E2B8A"/>
    <text x="92" y="47.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.8" font-weight="900" text-anchor="middle">ENVOY PULLED · MILEI OMITTED</text>
  </svg>`,

  cjeu: `<svg viewBox="0 0 184 54" xmlns="http://www.w3.org/2000/svg">
    <rect width="184" height="54" rx="2.5" fill="#E3F4F1" stroke="#99D5C9"/>
    <path d="M0 40 Q54 30 112 38 T184 35 L184 54 L0 54 Z" fill="#65A30D"/>
    <!-- Two wind turbines -->
    <line x1="34" y1="19" x2="34" y2="42" stroke="#0F172A" stroke-width="2"/>
    <g transform="translate(34,19)" stroke="#13605B" stroke-width="2.2" stroke-linecap="round">
      <line x1="0" y1="0" x2="0" y2="-13"/><line x1="0" y1="0" x2="11" y2="6.5"/><line x1="0" y1="0" x2="-11" y2="6.5"/>
    </g>
    <line x1="62" y1="25" x2="62" y2="42" stroke="#334155" stroke-width="1.5"/>
    <g transform="translate(62,25)" stroke="#13605B" stroke-width="1.6" stroke-linecap="round">
      <line x1="0" y1="0" x2="0" y2="-9"/><line x1="0" y1="0" x2="8" y2="4.5"/><line x1="0" y1="0" x2="-8" y2="4.5"/>
    </g>
    <rect x="82" y="7" width="94" height="28" rx="2" fill="#13605B"/>
    <text x="129" y="19" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="900" text-anchor="middle">CJEU C-325/25</text>
    <text x="129" y="30" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="800" text-anchor="middle">WIND &gt; SCENIC BANS</text>
    <text x="92" y="49.5" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="900" text-anchor="middle">ENECO WIND BELGIUM · EU PRIORITY RULING</text>
  </svg>`,

  space: `<svg viewBox="0 0 184 54" xmlns="http://www.w3.org/2000/svg">
    <rect width="184" height="54" rx="2.5" fill="#070F24"/>
    <circle cx="14" cy="10" r="0.9" fill="#FFF"/><circle cx="78" cy="8" r="1" fill="#FFF"/><circle cx="168" cy="12" r="1.1" fill="#FFF"/>
    <path d="M0 44 Q92 31 184 44 L184 54 L0 54 Z" fill="#1D4ED8"/>
    <path d="M0 44 Q92 31 184 44" fill="none" stroke="#38BDF8" stroke-width="1.8"/>
    <!-- ISS + Progress 97 docking left -->
    <g transform="translate(46,20)">
      <rect x="-24" y="-7" width="12" height="4" fill="#F59E0B"/><rect x="-24" y="3" width="12" height="4" fill="#F59E0B"/>
      <rect x="12" y="-7" width="12" height="4" fill="#F59E0B"/><rect x="12" y="3" width="12" height="4" fill="#F59E0B"/>
      <line x1="-24" y1="0" x2="24" y2="0" stroke="#94A3B8" stroke-width="1.2"/>
      <rect x="-9" y="-2.5" width="18" height="5" rx="1" fill="#F1F5F9"/>
      <line x1="0" y1="2.5" x2="0" y2="10" stroke="#38BDF8" stroke-width="1.4" stroke-dasharray="2 1"/>
      <circle cx="0" cy="13" r="2.8" fill="#FFFFFF"/>
    </g>
    <!-- Rocket Lab #101 launch arc right -->
    <path d="M138 40 Q148 24 162 12" fill="none" stroke="#F97316" stroke-width="2"/>
    <polygon points="164,9 158,15 164,16" fill="#FFFFFF"/>
    <text x="112" y="17" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="900" text-anchor="middle">ISS 12:08Z</text>
    <text x="112" y="27" fill="#93C5FD" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="800" text-anchor="middle">NZ #101 SAR</text>
    <text x="92" y="50.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.3" font-weight="900" text-anchor="middle">PROGRESS 97 (3t) · ROCKET LAB ELECTRON</text>
  </svg>`,

  chess: `<svg viewBox="0 0 184 54" xmlns="http://www.w3.org/2000/svg">
    <rect width="184" height="54" rx="2.5" fill="#182230"/>
    <!-- Left mini chessboard -->
    <g transform="translate(8,7)">
      <rect width="56" height="40" fill="#F5EFE6" stroke="#D97706" stroke-width="1.1"/>
      <rect x="0" y="0" width="14" height="10" fill="#334155"/><rect x="28" y="0" width="14" height="10" fill="#334155"/>
      <rect x="14" y="10" width="14" height="10" fill="#334155"/><rect x="42" y="10" width="14" height="10" fill="#334155"/>
      <rect x="0" y="20" width="14" height="10" fill="#334155"/><rect x="28" y="20" width="14" height="10" fill="#334155"/>
      <rect x="14" y="30" width="14" height="10" fill="#334155"/><rect x="42" y="30" width="14" height="10" fill="#334155"/>
      <circle cx="15" cy="25" r="4" fill="#FFFFFF" stroke="#0F172A" stroke-width="1"/>
      <circle cx="41" cy="15" r="4" fill="#0F172A" stroke="#FDE047" stroke-width="0.9"/>
    </g>
    <rect x="72" y="7" width="104" height="40" rx="2" fill="#13605B"/>
    <text x="124" y="22.5" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="900" text-anchor="middle">1½ – 1½</text>
    <text x="124" y="33.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.6" font-weight="900" text-anchor="middle">GUKESH vs SINDAROV</text>
    <text x="124" y="42.5" fill="#CCFBF1" font-family="Helvetica,Arial,sans-serif" font-size="6.8" font-weight="800" text-anchor="middle">GENEVA · GAME 3 (60 MOVES)</text>
  </svg>`,

  nfl: `<svg viewBox="0 0 184 54" xmlns="http://www.w3.org/2000/svg">
    <rect width="184" height="54" rx="2.5" fill="#14452F"/>
    <!-- Yard lines -->
    <g stroke="#4ADE80" stroke-opacity="0.35" stroke-width="1">
      <line x1="22" y1="0" x2="22" y2="54"/><line x1="162" y1="0" x2="162" y2="54"/>
    </g>
    <rect x="12" y="5" width="160" height="44" rx="2.5" fill="#0E291C" stroke="#4ADE80" stroke-width="1"/>
    <text x="92" y="15.5" fill="#86EFAC" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="900" text-anchor="middle">NFL THANKSGIVING TRIPLEHEADER</text>
    <text x="92" y="26.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="900" text-anchor="middle">CHI 39–35 DET · PHI 39–38 DAL</text>
    <text x="92" y="38.5" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.8" font-weight="900" text-anchor="middle">BUF 13–10 KC (57-YD FG)</text>
    <text x="92" y="46.5" fill="#A7F3D0" font-family="Helvetica,Arial,sans-serif" font-size="6.4" font-weight="800" text-anchor="middle">THREE LAST-SECOND FINISHES</text>
  </svg>`
};

// Every single Map Pin matches its Story Number & Exact Region Color 1-to-1!
const MAP_PINS = [
  { n: 36, x: 96,  y: 34, r: 'NA' },  // Canada Bill C-43
  { n: 3,  x: 138, y: 49, r: 'NA' },  // NYC Macy's 100th
  { n: 14, x: 112, y: 58, r: 'NA' },  // US NFL Thanksgiving
  { n: 37, x: 148, y: 97, r: 'LA' },  // Colombia-Peru gas
  { n: 10, x: 176, y: 123, r: 'LA' }, // Brazil-Argentina envoy
  { n: 5,  x: 247, y: 36, r: 'EU' },  // UK-EU Reset
  { n: 11, x: 267, y: 41, r: 'EU' },  // CJEU Luxembourg
  { n: 13, x: 277, y: 52, r: 'EU' },  // Geneva Chess G3
  { n: 8,  x: 312, y: 41, r: 'EU' },  // Ukraine Kyiv
  { n: 34, x: 242, y: 81, r: 'AF' },  // Senegal
  { n: 33, x: 274, y: 88, r: 'AF' },  // Nigeria Enugu
  { n: 4,  x: 303, y: 103, r: 'AF' }, // DRC Ebola
  { n: 35, x: 298, y: 133, r: 'AF' }, // South Africa
  { n: 38, x: 307, y: 73, r: 'AF' },  // Egypt & Sudan
  { n: 16, x: 324, y: 60, r: 'ME' },  // Gaza / Lebanon
  { n: 7,  x: 348, y: 62, r: 'ME' },  // Kuwait
  { n: 1,  x: 342, y: 79, r: 'ME' },  // Saudi Riyadh / Jazan
  { n: 32, x: 380, y: 45, r: 'CA' },  // Kyrgyzstan / Uzbekistan
  { n: 29, x: 384, y: 65, r: 'SA' },  // Pakistan
  { n: 28, x: 400, y: 79, r: 'SA' },  // India
  { n: 24, x: 440, y: 55, r: 'EA' },  // China Beijing
  { n: 25, x: 428, y: 85, r: 'EA' },  // Thailand Bangkok
  { n: 26, x: 448, y: 104, r: 'EA' }, // Indonesia Bogor
  { n: 9,  x: 470, y: 51, r: 'EA' },  // South Korea BOK
  { n: 23, x: 492, y: 57, r: 'EA' },  // Japan Kyoto
  { n: 31, x: 478, y: 126, r: 'OC' }, // Australia
  { n: 12, x: 522, y: 136, r: 'OC' }, // NZ Rocket Lab / ISS
];

const HERO_CARDS = [
  {
    n: 1, r: 'ME', field: 'CONFLICT · ENERGY',
    title: 'Gulf Escalation: Riyadh Missiles Intercepted, Jazan Refinery Hit',
    body: 'Saudi coalition downs 2 Houthi ballistic missiles over Riyadh; strike hits Jazan refinery, killing 1 Nepali worker & halting units.',
    svg: HERO_SVGS.gulf,
  },
  {
    n: 2, r: 'GLOBAL', field: 'MARKETS · TRADE',
    title: 'Global Relief Rally on US Holiday; China Rejects Tariff Plan',
    body: 'NYSE closed (Thanksgiving). DAX +2.1%, FTSE +1.8%, CAC +1.6%, HSI +1.2%, Nikkei +0.9%. Brent $96.57 (+2%). China condemns Sec. 301.',
    svg: HERO_SVGS.markets,
  },
  {
    n: 3, r: 'NA', field: 'CLIMATE · CULTURE',
    title: 'East Coast Storm Delays 100th Macy’s Parade for First Time',
    body: '50–60 mph gusts, heavy rain & Mid-Atlantic power outages force NYC to move the centennial parade from Thu 26 Nov to Sat 28 Nov.',
    svg: HERO_SVGS.macys,
  },
  {
    n: 4, r: 'AF', field: 'PUBLIC HEALTH',
    title: 'DRC Bundibugyo Ebola Outbreak Surpasses 12,021 Cases',
    body: 'National Public Health Institute confirms 12,021 cases & 5,904 deaths across 8 provinces—second-deadliest Ebola outbreak in history.',
    svg: HERO_SVGS.ebola,
  },
];

// 10 single-focus wide illustrated secondary cards (#5–#14, crisp untruncated headlines)
const SECONDARY_CARDS = [
  { n: 5,  r: 'EU', title: 'UK–EU Reset Treaties',         body: 'UK tables European Partnership Bill linking ETS carbon & SPS food rules.', svg: SEC_SVGS.ukeu },
  { n: 6,  r: 'EU', title: 'UK Calls 100K Reservists',     body: 'MoD writes to Strategic Reserve veterans for first time since Cold War.', svg: SEC_SVGS.reserve },
  { n: 7,  r: 'ME', title: 'Kuwait Drone Kills 2 Techs',   body: 'Rheinmetall site hit; Kuwait & Italy blame Iran [CLAIM: Tehran denies].', svg: SEC_SVGS.kuwait },
  { n: 8,  r: 'EU', title: 'Zelensky Grid Alert & BBC',    body: 'Warns of major grid strike after Kyiv hits; slams Trump Putin remark.', svg: SEC_SVGS.kyiv },
  { n: 9,  r: 'EA', title: 'Bank of Korea Hikes 3.25%',    body: '5–2 vote (+25 bps) on inflation & AI exports; KOSPI closes +0.29%.', svg: SEC_SVGS.bok },
  { n: 10, r: 'LA', title: 'Brazil Pulls Argentina Envoy', body: 'Amb. Bitelli withdrawn permanently; Milei omitted from Lula Jan 5 oath.', svg: SEC_SVGS.latam },
  { n: 11, r: 'EU', title: 'EU Court Backs Wind Power',    body: 'CJEU (C-325/25) rules green-energy priority overrides scenic refusals.', svg: SEC_SVGS.cjeu },
  { n: 12, r: 'OC', title: 'ISS Docking & Rocket Lab',     body: 'Progress 97 docks (12:08Z, 3t); Electron #101 orbits SAR sat (Thu EST).', svg: SEC_SVGS.space },
  { n: 13, r: 'EU', title: 'World Chess Game 3 Drawn',     body: 'Gukesh & Sindarov draw 60-move Berlin endgame; title match level 1½–1½.', svg: SEC_SVGS.chess },
  { n: 14, r: 'NA', title: 'NFL Thanksgiving Thrillers',   body: 'Bears edge Lions 39–35, Eagles stun Cowboys 39–38, Bills top Chiefs 13–10.', svg: SEC_SVGS.nfl },
];

// 24 clean, single-region verified stories (#15–#38 = 4 equal columns x 6 rows = 38 total stories!)
const LEDGER = [
  // Col 1 (North America, Middle East & Europe)
  { n: 15, r: 'NA', head: 'Trump–Rutte Talks:', text: 'US President hosts NATO Chief Mark Rutte at Mar-a-Lago on Ukraine, Iran & alliance spending.' },
  { n: 16, r: 'ME', head: 'Gaza & Lebanon:', text: 'Israeli strike in Deir al-Balah kills Hamas figure Khaled Abu Nada & 8; jets hit Jenta, Beqaa.' },
  { n: 17, r: 'EU', head: 'UEFA Europa MD5:', text: 'AC Milan 4–2 Olympiacos, Juventus 4–1 Omonia, Crystal Palace 2–1 Sociedad, Marseille 1–0 Levski.' },
  { n: 18, r: 'EU', head: 'FIFA Cyberattack:', text: 'FIFA confirms criminal breach exposing limited internal business & personal data after claim.' },
  { n: 19, r: 'EU', head: 'UK BBC Inquiry:', text: 'Antisemitism adviser Lord John Mann opens formal BBC probe after staff whistleblower claims.' },
  { n: 20, r: 'EU', head: 'OLG Frankfurt:', text: 'German court (1 U 51/25) rules post-Brexit English Part 26A debt plans bind German creditors.' },
  // Col 2 (Europe Security & East/SE Asia)
  { n: 21, r: 'EU', head: 'NATO & Sabotage:', text: 'Latvia scrambles NATO jets after border drone breach; IISS warns Russian sabotage risk rises.' },
  { n: 22, r: 'EU', head: 'Germany Arrests:', text: 'Prosecutors arrest 2 Iraqis in Heidelberg & Cologne over suspected pro-Iran synagogue plot.' },
  { n: 23, r: 'EA', head: 'ASEAN+3 Kyoto:', text: 'China, Japan, Korea & ASEAN finance deputies launch cross-border digital payments working group.' },
  { n: 24, r: 'EA', head: 'China–ADB Talks:', text: 'Premier Li Qiang meets ADB Pres. Masato Kanda in Beijing, pledging regional economic stability.' },
  { n: 25, r: 'EA', head: 'Bangkok Refinery:', text: 'Blast & fire at Bangchak Phra Khanong refinery (07:45Z) injures 9 and halts production units.' },
  { n: 26, r: 'EA', head: 'West Java Mine:', text: 'Flooded unauthorized gold mine toll in Bogor, Indonesia climbs to at least 13 dead, 13 missing.' },
  // Col 3 (Tech, South Asia, Oceania & Central Asia)
  { n: 27, r: 'EA', head: 'AI Curbs & Tidal:', text: 'US compute curbs delay Chinese AI models; ChipAgents expands; Tidal bans 100% AI music.' },
  { n: 28, r: 'SA', head: 'India 26 Nov:', text: 'Marks Constitution Day & 18th 26/11 tribute; World Bank approves $500M UPLIFT infra financing.' },
  { n: 29, r: 'SA', head: 'Pakistan Polio:', text: 'NEOC confirms 10th wild poliovirus case of 2026 in Karak, KP—the district’s first in six years.' },
  { n: 30, r: 'SA', head: 'Asia Cup Cricket:', text: 'Rising Stars SF (Doha): Sri Lanka A beats India A by 8 wickets chasing 318 to reach final.' },
  { n: 31, r: 'OC', head: 'Australia & Fiji:', text: 'Parliament passes FTA Consultation Bill 2026 & reviews Fiji pact; Sydney battles fire ants.' },
  { n: 32, r: 'CA', head: 'Central Asia:', text: 'Kyrgyzstan advances China power-import talks; Tashkent climate forum & Bishkek EU–UN pact.' },
  // Col 4 (Africa & Americas)
  { n: 33, r: 'AF', head: 'Nigeria Drug Raid:', text: 'NDLEA busts Enugu meth lab, seizing 1,512 kg ($227M) & arresting 5 Mexicans plus 1 local.' },
  { n: 34, r: 'AF', head: 'Senegal Standoff:', text: 'Assembly votes 128–9 against Pres. Faye’s decree enacting rejected 2026 budget, stalling IMF.' },
  { n: 35, r: 'AF', head: 'South Africa PPI:', text: 'Oct producer inflation jumps to 8.1% (from 6.2%) on fuel; Pres. Ramaphosa meets PEAC.' },
  { n: 36, r: 'NA', head: 'Canada & US Coast:', text: 'Ottawa tables Bill C-43 ($50B quake insurance); BC coastal floods & California king tides hit.' },
  { n: 37, r: 'LA', head: 'Colombia–Peru Gas:', text: 'GEB & Cálidda sign MINEM pact bringing natural gas to 15 Peruvian cities (1.2M+ residents).' },
  { n: 38, r: 'AF', head: 'Egypt & Sudan:', text: 'Central banks sign Cairo trade-settlement MOU; IOM reports 383,000+ displaced in Kordofan.' },
];

// Strictly ascending UTC timeline inside Thursday, 26 November 2026 (00:00–23:59 UTC)
const TIMELINE = [
  { t: '01:00Z', label: 'Seoul: Bank of Korea hikes rate +25 bps to 3.25% (5–2 vote)' },
  { t: '07:45Z', label: 'Bangkok: Bangchak Phra Khanong oil refinery blast injures 9' },
  { t: '08:30Z', label: 'Luxembourg: CJEU C-325/25 backs wind energy over scenic bans' },
  { t: '11:00Z', label: 'London: UK tables European Partnership Bill & EU reset texts' },
  { t: '12:08Z', label: 'Orbit: Roscosmos Progress 97 cargo craft docks at ISS (3t)' },
  { t: '14:00Z', label: 'Geneva: Gukesh & Sindarov draw World Chess Game 3 (1½–1½)' },
  { t: '16:30Z', label: 'Europe close: DAX +2.1%, FTSE +1.8%, CAC +1.6% (NYSE closed)' },
  { t: '17:30Z', label: 'US: NFL Thanksgiving games open; storm delays Macy’s 100th' },
];

function buildWorldMapSvg() {
  const pinsSvg = MAP_PINS.map(p => {
    const col = REGIONS[p.r].color;
    return `<g transform="translate(${p.x},${p.y})">
      <circle r="7.2" fill="${col}" stroke="#FFFFFF" stroke-width="1.3"/>
      <text y="2.6" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.2" font-weight="900" text-anchor="middle">${p.n}</text>
    </g>`;
  }).join('');

  return `<svg viewBox="0 0 552 144" style="width:100%;height:144px;display:block;" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ocG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D4E2EE"/><stop offset="100%" stop-color="#E4EDF5"/></linearGradient>
    </defs>
    <rect width="552" height="144" fill="url(#ocG)" rx="2.5"/>
    <g stroke="#B4C7DA" stroke-width="0.6" stroke-dasharray="2 3">
      <line x1="0" y1="36" x2="552" y2="36"/><line x1="0" y1="72" x2="552" y2="72" stroke-dasharray="none" stroke-opacity="0.45"/>
      <line x1="0" y1="108" x2="552" y2="108"/><line x1="138" y1="0" x2="138" y2="144"/>
      <line x1="276" y1="0" x2="276" y2="144"/><line x1="414" y1="0" x2="414" y2="144"/>
    </g>
    <g fill="#EBE2CE" stroke="#968B74" stroke-width="0.85" stroke-linejoin="round">
      <path d="M18,27 C28,19 46,15 66,15 C86,15 112,19 132,25 C144,29 154,33 150,43 C146,51 134,57 124,65 C116,71 110,75 114,83 C118,87 122,89 126,91 C120,93 112,87 106,81 C98,73 90,67 82,65 C74,59 66,53 56,47 C44,43 30,41 22,35 Z"/>
      <path d="M158,11 C170,7 190,7 198,15 C200,23 188,31 176,33 C166,31 158,23 158,11 Z"/>
      <path d="M126,75 L138,75 L136,79 L126,78 Z"/>
      <path d="M130,89 C142,87 158,91 172,99 C186,107 196,113 192,123 C186,133 174,140 162,143 C154,143 150,134 146,123 C142,113 134,105 128,97 Z"/>
      <path d="M254,31 C264,21 278,15 294,17 C306,19 318,23 326,31 C328,41 322,49 312,53 C300,57 286,57 274,55 C262,55 250,55 248,47 C248,41 252,37 254,31 Z"/>
      <path d="M244,35 C249,32 254,35 254,43 C252,46 246,46 244,43 Z"/>
      <path d="M246,65 C262,59 282,59 302,63 C314,65 322,73 332,83 C336,91 328,103 322,115 C316,127 308,136 296,138 C286,136 280,124 276,112 C272,100 266,94 254,92 C242,88 236,78 242,70 Z"/>
      <path d="M334,114 C338,112 342,116 340,126 C336,128 332,124 334,114 Z"/>
      <path d="M322,57 C332,55 346,57 358,67 C362,73 352,83 342,83 C332,81 324,71 322,57 Z"/>
      <path d="M320,23 C354,15 406,15 456,19 C486,21 510,27 518,35 C514,43 500,49 486,55 C474,63 464,73 452,81 C442,87 434,91 426,87 C422,81 418,73 412,75 C406,81 400,91 394,89 C388,83 384,73 374,69 C362,65 348,61 332,53 C324,45 320,33 320,23 Z"/>
      <path d="M486,49 C492,47 498,53 494,63 C488,67 484,61 486,49 Z"/>
      <path d="M428,94 C444,96 462,100 474,106 C464,110 444,106 428,100 Z"/>
      <path d="M462,80 C468,80 472,86 470,92 C464,92 460,86 462,80 Z"/>
      <path d="M448,114 C464,108 486,110 500,120 C506,128 500,140 486,141 C470,141 454,138 446,128 Z"/>
      <path d="M518,132 C524,130 528,136 524,143 C518,143 516,138 518,132 Z"/>
    </g>
    ${pinsSvg}
  </svg>`;
}

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F4EFE4;
    color: #131A26;
    font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 9px 12px 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  /* BROADSHEET MASTHEAD */
  .masthead {
    height: 62px;
    background: linear-gradient(135deg, #0D1626 0%, #192942 100%);
    color: #FFFFFF;
    border-radius: 4px;
    padding: 6px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 3.5px solid #C87D14;
  }
  .mast-left { display: flex; flex-direction: column; gap: 1px; }
  .mast-kicker {
    font-size: 8.6px;
    font-weight: 800;
    letter-spacing: 1.7px;
    color: #FBBF24;
    text-transform: uppercase;
  }
  .mast-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 31px;
    font-weight: 900;
    letter-spacing: -0.4px;
    line-height: 1.0;
    color: #FFFFFF;
  }
  .mast-title span { color: #FBBF24; }
  .mast-right {
    text-align: right;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
  }
  .mast-pills { display: flex; gap: 4.5px; }
  .pill {
    font-size: 8.9px;
    font-weight: 800;
    padding: 2px 6.5px;
    border-radius: 2.5px;
    background: #1E2D44;
    border: 1px solid #354A6B;
    color: #E2E8F0;
  }
  .pill.gold { background: #F59E0B; color: #0D1626; border-color: #F59E0B; }
  .mast-sub { font-size: 8.7px; font-weight: 600; color: #CBD5E1; }

  /* HERO ROW (4 Large Scenes) */
  .hero-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 7px;
    height: 230px;
  }
  .hero-card {
    background: #FFFDF8;
    border: 1px solid #C9C0AE;
    border-top: 3.5px solid var(--rc);
    border-radius: 3px;
    padding: 5px 6px;
    display: flex;
    flex-direction: column;
    gap: 3.5px;
  }
  .card-meta {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .pin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 15.5px;
    height: 15.5px;
    padding: 0 3.5px;
    border-radius: 99px;
    background: var(--rc);
    color: #FFFFFF;
    font-size: 8.6px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .rtag {
    font-size: 7.5px;
    font-weight: 900;
    letter-spacing: 0.3px;
    color: var(--rc);
    background: var(--rbg);
    padding: 1px 4.5px;
    border-radius: 2px;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .field-tag {
    font-size: 7.2px;
    font-weight: 800;
    color: #64748B;
    text-transform: uppercase;
    margin-left: auto;
    white-space: nowrap;
  }
  .hero-svg { width: 100%; height: 118px; line-height: 0; }
  .hero-svg svg { width: 100%; height: 118px; display: block; }
  .hero-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 13px;
    font-weight: 900;
    line-height: 1.12;
    color: #0D1626;
  }
  .hero-body {
    font-size: 8.9px;
    line-height: 1.22;
    color: #1F2937;
  }

  /* SECONDARY ROW (10 Wide-Scene Illustrated Cards, 2x5 grid) */
  .sec-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    grid-template-rows: repeat(2, 108px);
    gap: 6px;
    height: 222px;
  }
  .sec-card {
    background: #FFFDF8;
    border: 1px solid #C9C0AE;
    border-top: 2.5px solid var(--rc);
    border-radius: 3px;
    padding: 4px 5px;
    display: flex;
    flex-direction: column;
    gap: 2.5px;
    overflow: hidden;
  }
  .sec-svg { width: 100%; height: 52px; line-height: 0; }
  .sec-svg svg { width: 100%; height: 52px; display: block; }
  .sec-head-row {
    display: flex;
    align-items: center;
    gap: 3.5px;
  }
  .sec-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 9.8px;
    font-weight: 900;
    line-height: 1.1;
    color: #0D1626;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .sec-body {
    font-size: 8.1px;
    line-height: 1.18;
    color: #1F2937;
  }

  /* MIDDLE BAND: WORLD MAP + TIMELINE + DATE AUDIT */
  .mid-row {
    display: grid;
    grid-template-columns: 564px 1fr;
    gap: 7px;
    height: 176px;
  }
  .panel {
    background: #FFFDF8;
    border: 1px solid #C9C0AE;
    border-radius: 3px;
    padding: 4px 6px;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .panel-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #DFD8C8;
    padding-bottom: 2.5px;
  }
  .panel-title {
    font-size: 8.8px;
    font-weight: 900;
    letter-spacing: 0.6px;
    color: #0D1626;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .legend {
    display: flex;
    flex-wrap: nowrap;
    gap: 4.5px;
    font-size: 7.3px;
    font-weight: 800;
  }
  .leg-item { display: inline-flex; align-items: center; gap: 2px; color: #1F2937; }
  .leg-dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
  .right-stack {
    display: flex;
    flex-direction: column;
    gap: 5px;
    height: 176px;
  }
  .timeline-box {
    flex: 1;
    background: #FFFDF8;
    border: 1px solid #C9C0AE;
    border-radius: 3px;
    padding: 4px 7px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .tl-list { display: flex; flex-direction: column; gap: 1.4px; }
  .tl-item {
    display: flex;
    align-items: baseline;
    gap: 5.5px;
    font-size: 8.1px;
    line-height: 1.14;
    color: #131A26;
  }
  .tl-time {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 7.7px;
    font-weight: 800;
    color: #1B4978;
    background: #E6EFF8;
    padding: 0.5px 3.5px;
    border-radius: 2px;
    min-width: 41px;
    text-align: center;
    flex-shrink: 0;
  }
  .audit-box {
    height: 52px;
    background: #FFFBEB;
    border: 1px solid #D97706;
    border-left: 4px solid #B45309;
    border-radius: 3px;
    padding: 3.5px 7px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1.5px;
  }
  .audit-hdr {
    font-size: 8px;
    font-weight: 900;
    color: #92400E;
    letter-spacing: 0.45px;
    text-transform: uppercase;
  }
  .audit-text {
    font-size: 7.9px;
    line-height: 1.2;
    color: #78350F;
  }

  /* BOTTOM BROADSHEET LEDGER (24 clean stories, 4x6 spacious grid) */
  .ledger-box {
    flex: 1;
    background: #FFFDF8;
    border: 1px solid #C9C0AE;
    border-top: 2.5px solid #0D1626;
    border-radius: 3px;
    padding: 5px 8px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .ledger-cols {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 4px 10px;
    flex: 1;
  }
  .ledger-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2.5px;
    border-right: 1px solid #EAE3D5;
    padding-right: 8px;
  }
  .ledger-col:last-child { border-right: none; padding-right: 0; }
  .l-item {
    display: flex;
    align-items: flex-start;
    gap: 4.5px;
    font-size: 8.55px;
    line-height: 1.22;
    color: #131A26;
    border-bottom: 0.5px solid #EDE7DA;
    padding-bottom: 3px;
  }
  .l-item:last-child { border-bottom: none; padding-bottom: 0; }
  .l-pin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 15.5px;
    height: 13.5px;
    border-radius: 2px;
    background: var(--rc);
    color: #FFFFFF;
    font-size: 7.6px;
    font-weight: 900;
    margin-top: 1px;
    flex-shrink: 0;
  }
  .l-head { font-weight: 900; color: #0D1626; }
</style>
</head>
<body>
<div class="page">
  <!-- MASTHEAD -->
  <header class="masthead">
    <div class="mast-left">
      <div class="mast-kicker">WORLD DAILY BROADSHEET · ONE DAY’S VERIFIED GLOBAL NEWS</div>
      <div class="mast-title">THURSDAY, <span>26 NOVEMBER 2026</span></div>
    </div>
    <div class="mast-right">
      <div class="mast-pills">
        <span class="pill gold">38 DATED STORIES</span>
        <span class="pill">14 SCENES</span>
        <span class="pill">9 REGIONS</span>
        <span class="pill">16 FIELDS</span>
      </div>
      <div class="mast-sub">00:00–23:59 UTC · US Markets Closed (Thanksgiving) · Multi-source verified · Claims labelled</div>
    </div>
  </header>

  <!-- ROW 1: 4 HERO ILLUSTRATED SCENES -->
  <section class="hero-grid">
    ${HERO_CARDS.map(c => {
      const reg = c.r === 'GLOBAL' ? GLOBAL_STYLE : REGIONS[c.r];
      return `<article class="hero-card" style="--rc:${reg.color};--rbg:${reg.bg}">
        <div class="card-meta">
          <span class="pin">${c.n}</span>
          <span class="rtag">${reg.label}</span>
          <span class="field-tag">${c.field}</span>
        </div>
        <div class="hero-svg">${c.svg}</div>
        <h2 class="hero-title">${c.title}</h2>
        <p class="hero-body">${c.body}</p>
      </article>`;
    }).join('')}
  </section>

  <!-- ROW 2: 10 WIDE ILLUSTRATED SECONDARY SCENES (2x5 GRID) -->
  <section class="sec-grid">
    ${SECONDARY_CARDS.map(c => {
      const reg = REGIONS[c.r];
      return `<article class="sec-card" style="--rc:${reg.color};--rbg:${reg.bg}">
        <div class="sec-svg">${c.svg}</div>
        <div class="sec-head-row">
          <span class="pin">${c.n}</span>
          <h3 class="sec-title">${c.title}</h3>
        </div>
        <p class="sec-body">${c.body}</p>
      </article>`;
    }).join('')}
  </section>

  <!-- ROW 3: WORLD MAP + UTC TIMELINE + DATE AUDIT -->
  <section class="mid-row">
    <div class="panel">
      <div class="panel-hdr">
        <span class="panel-title">WORLD STORY MAP (26 NOV)</span>
        <div class="legend">
          ${Object.values(REGIONS).map(reg => `<span class="leg-item"><i class="leg-dot" style="background:${reg.color}"></i>${reg.short}</span>`).join('')}
        </div>
      </div>
      ${buildWorldMapSvg()}
    </div>
    <div class="right-stack">
      <div class="timeline-box">
        <div class="panel-hdr">
          <span class="panel-title">CHRONOLOGICAL UTC TIMELINE · 26 NOV 2026</span>
          <span style="font-size:7.5px;font-weight:800;color:#64748B">00:00–23:59Z</span>
        </div>
        <div class="tl-list">
          ${TIMELINE.map(item => `<div class="tl-item"><span class="tl-time">${item.t}</span><span>${item.label}</span></div>`).join('')}
        </div>
      </div>
      <div class="audit-box">
        <div class="audit-hdr">DATE AUDIT · EXCLUDED (OCCURRED BEFORE 26 NOV 2026)</div>
        <div class="audit-text"><b>25 Nov:</b> Shenzhou-24 launch &amp; Tiangong docking (00:18–03:56Z) · Cairo Al-Warraq tanker fire (~17:08Z) · Australia–Solomon Islands pact · NFL Rams 26–13 Packers. <b>Earlier:</b> Hanoi blast (24 Nov) · COP31 close (20 Nov).</div>
      </div>
    </div>
  </section>

  <!-- ROW 4: ALSO ON 26 NOV 2026 — BROADSHEET BRIEFING LEDGER (24 ITEMS, 4x6 GRID) -->
  <section class="ledger-box">
    <div class="panel-hdr">
      <span class="panel-title">ALSO ON THURSDAY, 26 NOVEMBER 2026 — GLOBAL BRIEFING LEDGER (#15–#38)</span>
      <span style="font-size:7.8px;font-weight:700;color:#475569">Diplomacy · Conflict · Courts · Cyber · Finance · Energy · Tech/AI · Health · Climate · Crime · Sport</span>
    </div>
    <div class="ledger-cols">
      ${[LEDGER.slice(0, 6), LEDGER.slice(6, 12), LEDGER.slice(12, 18), LEDGER.slice(18, 24)].map(col => `
        <div class="ledger-col">
          ${col.map(item => {
            const reg = REGIONS[item.r];
            return `<div class="l-item" style="--rc:${reg.color}">
              <span class="l-pin">${item.n}</span>
              <span><b class="l-head">${item.head}</b> ${item.text}</span>
            </div>`;
          }).join('')}
        </div>
      `).join('')}
    </div>
  </section>
</div>
</body>
</html>`;

const htmlPath = join(scratchDir, 'poster.html');
const rawPngPath = join(scratchDir, 'entry_raw.png');
const outPngPath = join(rootDir, 'entry.png');
const preview300Path = join(scratchDir, 'preview_300.png');

writeFileSync(htmlPath, html, 'utf8');

const chromeBin = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
execFileSync(chromeBin, [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1024,1024',
  `--screenshot=${rawPngPath}`,
  `file://${htmlPath}`,
], { stdio: 'inherit' });

execFileSync('python3', ['-c', `
from PIL import Image
import os
im = Image.open(${JSON.stringify(rawPngPath)}).convert('RGB')
assert im.size == (1024, 1024), f'Unexpected size: {im.size}'
im.save(${JSON.stringify(outPngPath)}, 'PNG', optimize=True, compress_level=9)
sz = os.path.getsize(${JSON.stringify(outPngPath)})
if sz > 1048576:
    q = im.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    q.save(${JSON.stringify(outPngPath)}, 'PNG', optimize=True, compress_level=9)
    sz = os.path.getsize(${JSON.stringify(outPngPath)})
print('Saved entry.png:', im.size, sz, 'bytes')
prev = im.resize((300, 300), Image.Resampling.LANCZOS)
prev.save(${JSON.stringify(preview300Path)}, 'PNG', optimize=True)
print('Saved preview_300.png:', prev.size)
`], { stdio: 'inherit' });

const st = statSync(outPngPath);
console.log(`Done: ${outPngPath} (${st.size} bytes)`);
