// V2 Editorial Broadsheet Generator — Thursday, 26 November 2026 (1024x1024)
// Zero-network local HTML + bespoke multi-layered SVG editorial illustrations rendered via headless Chrome.

import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(fileURLToPath(import.meta.url));
const scratchDir = join(rootDir, '..', 'build');
mkdirSync(scratchDir, { recursive: true });

// Strictly 9 global regions — exact 1-to-1 match across Masthead, Cards, Map Pins, and Legend
const REGIONS = {
  NA: { label: 'N. AMERICA',   short: 'N.Am',    color: '#1D4E89', bg: '#E6EFF8' },
  LA: { label: 'LATIN AM.',    short: 'LatAm',   color: '#6D28D9', bg: '#F1EBFC' },
  EU: { label: 'EUROPE',       short: 'Eur',     color: '#0F766E', bg: '#E4F4F2' },
  ME: { label: 'MIDDLE EAST',  short: 'ME',      color: '#B91C1C', bg: '#FCEAEA' },
  AF: { label: 'AFRICA',       short: 'Africa',  color: '#15803D', bg: '#E6F5EC' },
  CA: { label: 'CENTRAL ASIA', short: 'C.Asia',  color: '#475569', bg: '#EDF1F6' },
  SA: { label: 'SOUTH ASIA',   short: 'S.Asia',  color: '#BE185D', bg: '#FCE8F1' },
  EA: { label: 'E. & SE ASIA', short: 'E/SE',    color: '#B45309', bg: '#FBF1E3' },
  OC: { label: 'OCEANIA',      short: 'Oceania', color: '#0369A1', bg: '#E4F2FA' },
};

// High-craft editorial SVG illustrations for Hero Scenes (232x122 viewBox)
const HERO_SVGS = {
  gulf: `<svg viewBox="0 0 232 122" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0B192C"/>
        <stop offset="55%" stop-color="#1A3250"/>
        <stop offset="100%" stop-color="#4A3D49"/>
      </linearGradient>
      <radialGradient id="blast1" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="35%" stop-color="#FDE047"/>
        <stop offset="75%" stop-color="#F97316" stop-opacity="0.7"/>
        <stop offset="100%" stop-color="#EF4444" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="jazanFire" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#FEF08A"/>
        <stop offset="45%" stop-color="#F97316"/>
        <stop offset="100%" stop-color="#DC2626" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="232" height="122" fill="url(#gSky)" rx="4"/>
    <!-- Subtle starfield & crescent moon -->
    <circle cx="94" cy="22" r="0.9" fill="#E2E8F0" opacity="0.7"/>
    <circle cx="118" cy="14" r="1.1" fill="#E2E8F0" opacity="0.7"/>
    <circle cx="212" cy="30" r="1" fill="#E2E8F0" opacity="0.7"/>
    <path d="M104 28 A6 6 0 1 1 110 21 A4.8 4.8 0 1 0 104 28 Z" fill="#FDE68A" opacity="0.8"/>
    <!-- Radar sweep rings centered on Riyadh air defense -->
    <circle cx="166" cy="96" r="24" fill="none" stroke="#38BDF8" stroke-opacity="0.32" stroke-width="0.9" stroke-dasharray="3 2"/>
    <circle cx="166" cy="96" r="46" fill="none" stroke="#38BDF8" stroke-opacity="0.24" stroke-width="0.9" stroke-dasharray="3 2"/>
    <circle cx="166" cy="96" r="68" fill="none" stroke="#38BDF8" stroke-opacity="0.16" stroke-width="0.9"/>
    <!-- Layered desert dunes -->
    <path d="M0 95 Q55 88 115 95 T232 92 L232 122 L0 122 Z" fill="#C9A572"/>
    <path d="M0 102 Q85 96 165 103 T232 100 L232 122 L0 122 Z" fill="#A47E4C"/>
    <!-- Riyadh Architectural Skyline (Kingdom Centre + Al Faisaliyah + towers) -->
    <g fill="#0E172A">
      <rect x="122" y="79" width="9" height="18"/>
      <polygon points="135,97 141,62 147,97"/>
      <circle cx="141" cy="70" r="2.2" fill="#38BDF8"/>
      <rect x="150" y="73" width="10" height="24"/>
      <path d="M163 97 L163 50 L168 50 Q173 62 178 50 L183 50 L183 97 Z"/>
      <path d="M167.5 50 Q173 64 178.5 50 Z" fill="#1A3250"/>
      <rect x="187" y="70" width="11" height="27"/>
      <rect x="201" y="78" width="9" height="19"/>
      <rect x="213" y="83" width="11" height="14"/>
    </g>
    <!-- City window lights -->
    <g fill="#FDE68A" opacity="0.7">
      <rect x="153" y="77" width="2" height="2"/><rect x="153" y="83" width="2" height="2"/>
      <rect x="190" y="75" width="2" height="2"/><rect x="194" y="81" width="2" height="2"/>
      <rect x="166" y="72" width="2" height="12"/><rect x="178" y="72" width="2" height="12"/>
    </g>
    <!-- Two incoming Houthi ballistic trajectories -->
    <path d="M40 88 Q88 18 134 36" fill="none" stroke="#FB7185" stroke-width="2" stroke-dasharray="4 2"/>
    <path d="M56 90 Q112 22 158 29" fill="none" stroke="#FB7185" stroke-width="2" stroke-dasharray="4 2"/>
    <!-- Interceptor launch plumes -->
    <path d="M164 96 Q150 66 134 36" fill="none" stroke="#7DD3FC" stroke-width="1.8"/>
    <path d="M170 96 Q165 62 158 29" fill="none" stroke="#7DD3FC" stroke-width="1.8"/>
    <!-- Interception starbursts with radial glow -->
    <circle cx="134" cy="36" r="14" fill="url(#blast1)"/>
    <polygon points="134,27 136.5,33.5 143,36 136.5,38.5 134,45 131.5,38.5 125,36 131.5,33.5" fill="#FEF08A"/>
    <circle cx="158" cy="29" r="13" fill="url(#blast1)"/>
    <polygon points="158,21 160.2,26.8 166,29 160.2,31.2 158,37 155.8,31.2 150,29 155.8,26.8" fill="#FEF08A"/>
    <!-- Jazan Refinery complex with billowing smoke & flame -->
    <g>
      <path d="M26 76 C14 60 22 42 46 35 C62 31 74 22 86 12 C62 14 34 24 18 44 C8 56 12 70 22 80 Z" fill="#1E293B" opacity="0.86"/>
      <path d="M32 76 C24 62 34 48 54 42 C64 38 72 32 78 25 C58 28 38 38 26 54 C20 62 22 72 28 78 Z" fill="#475569" opacity="0.55"/>
      <ellipse cx="32" cy="83" rx="18" ry="14" fill="url(#jazanFire)"/>
      <rect x="12" y="75" width="7" height="22" fill="#0F172A"/>
      <rect x="22" y="67" width="6" height="30" fill="#1E293B"/>
      <rect x="31" y="78" width="13" height="19" fill="#0F172A"/>
      <ellipse cx="53" cy="89" rx="11" ry="8" fill="#334155"/>
      <rect x="42" y="89" width="22" height="8" fill="#334155"/>
      <path d="M22 86 Q29 70 37 86 Q31 90 22 86 Z" fill="#FEF08A"/>
    </g>
    <!-- Crisp Callout Banners -->
    <rect x="6" y="6" width="88" height="15" rx="2" fill="#B91C1C"/>
    <text x="50" y="16.3" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="800" text-anchor="middle">JAZAN HIT · 1 DEAD</text>
    <rect x="114" y="6" width="112" height="15" rx="2" fill="#38BDF8"/>
    <text x="170" y="16.3" fill="#0B192C" font-family="Helvetica,Arial,sans-serif" font-size="8.1" font-weight="900" text-anchor="middle">RIYADH: 2 INTERCEPTED</text>
    <text x="36" y="114" fill="#1E293B" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="800" text-anchor="middle">JAZAN REFINERY</text>
    <text x="168" y="114" fill="#1E293B" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="800" text-anchor="middle">RIYADH SKYLINE</text>
  </svg>`,

  markets: `<svg viewBox="0 0 232 122" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="mktBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F8FAFC"/>
        <stop offset="100%" stop-color="#E6EEF5"/>
      </linearGradient>
      <linearGradient id="barEur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0D9488"/>
        <stop offset="100%" stop-color="#0F766E"/>
      </linearGradient>
      <linearGradient id="barAsia" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2563EB"/>
        <stop offset="100%" stop-color="#1D4E89"/>
      </linearGradient>
    </defs>
    <rect width="232" height="122" fill="url(#mktBg)" rx="4" stroke="#CBD5E1" stroke-width="1"/>
    <!-- Subtle rising market line backdrop -->
    <polyline points="12,74 44,64 78,68 118,52 162,48 218,32" fill="none" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="3 2"/>
    <line x1="12" y1="36" x2="220" y2="36" stroke="#DCE5EE" stroke-width="0.8"/>
    <line x1="12" y1="57" x2="220" y2="57" stroke="#DCE5EE" stroke-width="0.8"/>
    <line x1="12" y1="78" x2="220" y2="78" stroke="#64748B" stroke-width="1.2"/>
    <!-- Top badges -->
    <rect x="6" y="6" width="111" height="15" rx="2" fill="#1E3A5F"/>
    <text x="61.5" y="16.3" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="800" text-anchor="middle">NYSE CLOSED (HOLIDAY)</text>
    <rect x="122" y="6" width="104" height="15" rx="2" fill="#15803D"/>
    <text x="174" y="16.3" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="800" text-anchor="middle">BRENT $96.57 (+2%)</text>
    <!-- 5 Relief Rally Bars -->
    <g font-family="Helvetica,Arial,sans-serif" text-anchor="middle">
      <rect x="16" y="34" width="32" height="44" rx="2" fill="url(#barEur)"/>
      <text x="32" y="31" fill="#0F766E" font-size="8.6" font-weight="900">+2.1%</text>
      <text x="32" y="88" fill="#0F172A" font-size="8.2" font-weight="800">DAX</text>

      <rect x="57" y="40" width="32" height="38" rx="2" fill="url(#barEur)"/>
      <text x="73" y="37" fill="#0F766E" font-size="8.6" font-weight="900">+1.8%</text>
      <text x="73" y="88" fill="#0F172A" font-size="8.2" font-weight="800">FTSE</text>

      <rect x="98" y="45" width="32" height="33" rx="2" fill="url(#barEur)"/>
      <text x="114" y="42" fill="#0F766E" font-size="8.6" font-weight="900">+1.6%</text>
      <text x="114" y="88" fill="#0F172A" font-size="8.2" font-weight="800">CAC</text>

      <rect x="139" y="53" width="32" height="25" rx="2" fill="url(#barAsia)"/>
      <text x="155" y="50" fill="#1D4E89" font-size="8.6" font-weight="900">+1.2%</text>
      <text x="155" y="88" fill="#0F172A" font-size="8.2" font-weight="800">HSI</text>

      <rect x="180" y="59" width="32" height="19" rx="2" fill="url(#barAsia)"/>
      <text x="196" y="56" fill="#1D4E89" font-size="8.6" font-weight="900">+0.9%</text>
      <text x="196" y="88" fill="#0F172A" font-size="8.2" font-weight="800">N225</text>
    </g>
    <!-- Ticker footer -->
    <rect x="0" y="94" width="232" height="28" fill="#0F172A"/>
    <text x="116" y="106" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="800" text-anchor="middle">GOLD &gt;$3,600/oz · BTC &gt;$60.5K · KOSPI +0.3%</text>
    <text x="116" y="117" fill="#CBD5E1" font-family="Helvetica,Arial,sans-serif" font-size="7.6" font-weight="700" text-anchor="middle">CHINA REJECTS US SEC. 301 TARIFFS; NO RETALIATION</text>
  </svg>`,

  macys: `<svg viewBox="0 0 232 122" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="nycStorm" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#172536"/>
        <stop offset="55%" stop-color="#2E4057"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
      <radialGradient id="balloonGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#EF4444"/>
        <stop offset="70%" stop-color="#B91C1C"/>
        <stop offset="100%" stop-color="#7F1D1D"/>
      </radialGradient>
    </defs>
    <rect width="232" height="122" fill="url(#nycStorm)" rx="4"/>
    <!-- Storm clouds -->
    <path d="M-10 30 Q20 14 50 24 Q80 10 116 22 Q152 8 190 22 Q216 14 242 28 L242 0 L-10 0 Z" fill="#0F172A" opacity="0.55"/>
    <!-- Slanted storm rain -->
    <g stroke="#93C5FD" stroke-width="1" stroke-opacity="0.52">
      <line x1="18" y1="18" x2="5" y2="44"/><line x1="48" y1="14" x2="35" y2="40"/>
      <line x1="82" y1="22" x2="69" y2="48"/><line x1="184" y1="14" x2="171" y2="40"/>
      <line x1="216" y1="26" x2="203" y2="52"/><line x1="34" y1="54" x2="21" y2="80"/>
      <line x1="168" y1="56" x2="155" y2="82"/><line x1="210" y1="60" x2="197" y2="86"/>
    </g>
    <!-- Dramatic swirling wind ribbons -->
    <path d="M10 44 Q46 34 82 44 T132 37" fill="none" stroke="#E2E8F0" stroke-width="2.2" stroke-linecap="round" opacity="0.72"/>
    <path d="M16 58 Q56 49 92 58" fill="none" stroke="#CBD5E1" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
    <path d="M22 72 Q52 66 78 72" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" opacity="0.6"/>
    <!-- Detailed NYC Skyline (Empire State + Chrysler + Herald Square) -->
    <g fill="#0E172A">
      <rect x="5" y="76" width="18" height="46"/>
      <rect x="26" y="60" width="17" height="62"/>
      <rect x="46" y="72" width="22" height="50"/>
      <!-- Chrysler Building -->
      <rect x="148" y="64" width="14" height="58"/>
      <polygon points="148,64 155,44 162,64"/>
      <line x1="155" y1="36" x2="155" y2="44" stroke="#0E172A" stroke-width="1.6"/>
      <!-- Empire State Building -->
      <rect x="170" y="52" width="22" height="70"/>
      <rect x="174" y="40" width="14" height="12"/>
      <rect x="178" y="29" width="6" height="11"/>
      <line x1="181" y1="16" x2="181" y2="29" stroke="#0E172A" stroke-width="2"/>
      <rect x="196" y="68" width="16" height="54"/>
      <rect x="215" y="80" width="15" height="42"/>
    </g>
    <!-- Warm skyline windows -->
    <g fill="#FDE68A" opacity="0.55">
      <rect x="30" y="66" width="2" height="3"/><rect x="35" y="66" width="2" height="3"/>
      <rect x="175" y="58" width="2" height="3"/><rect x="181" y="58" width="2" height="3"/><rect x="186" y="58" width="2" height="3"/>
      <rect x="175" y="66" width="2" height="3"/><rect x="181" y="66" width="2" height="3"/>
    </g>
    <!-- Giant Macy's 100th Parade Balloon straining in gale -->
    <g transform="translate(120,49) rotate(21)">
      <ellipse cx="0" cy="0" rx="35" ry="24" fill="url(#balloonGrad)" stroke="#FCA5A5" stroke-width="1.4"/>
      <ellipse cx="-12" cy="-9" rx="10" ry="4.5" fill="#FFFFFF" opacity="0.22"/>
      <polygon points="0,-16 4.5,-5 16,-5 6.8,2 10,13 0,6.5 -10,13 -6.8,2 -16,-5 -4.5,-5" fill="#FDE047"/>
      <text x="0" y="19.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.2" font-weight="900" text-anchor="middle">100TH PARADE</text>
    </g>
    <!-- Taut handler tethers -->
    <line x1="98" y1="65" x2="74" y2="100" stroke="#F8FAFC" stroke-width="1.2" stroke-dasharray="2 1"/>
    <line x1="128" y1="72" x2="104" y2="100" stroke="#F8FAFC" stroke-width="1.2" stroke-dasharray="2 1"/>
    <circle cx="74" cy="98" r="2.2" fill="#FBBF24"/><circle cx="104" cy="98" r="2.2" fill="#FBBF24"/>
    <!-- Street footer + wind alert -->
    <rect x="0" y="100" width="232" height="22" fill="#0F172A"/>
    <text x="116" y="114" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="900" text-anchor="middle">1ST DELAY IN 100 YRS → SAT 28 NOV</text>
    <rect x="6" y="6" width="96" height="15" rx="2" fill="#F59E0B"/>
    <text x="54" y="16.3" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="900" text-anchor="middle">50–60 MPH GUSTS</text>
  </svg>`,

  ukeu: `<svg viewBox="0 0 232 122" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ukSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#102A43"/>
        <stop offset="100%" stop-color="#1E4E79"/>
      </linearGradient>
    </defs>
    <!-- Left side: UK-EU Reset Treaty -->
    <rect x="0" y="0" width="134" height="122" fill="url(#ukSky)" rx="4"/>
    <!-- Right side: UK MoD Cold War Reserve -->
    <rect x="130" y="0" width="102" height="122" fill="#F3EFE6" rx="2"/>
    <line x1="130" y1="0" x2="130" y2="122" stroke="#CBD5E1" stroke-width="1.5"/>
    <!-- Detailed Westminster Elizabeth Tower (Big Ben) -->
    <g>
      <rect x="14" y="54" width="22" height="46" fill="#E2E8F0"/>
      <rect x="12" y="51" width="26" height="4" fill="#CBD5E1"/>
      <polygon points="14,51 25,28 36,51" fill="#94A3B8"/>
      <line x1="25" y1="22" x2="25" y2="28" stroke="#FDE047" stroke-width="1.5"/>
      <circle cx="25" cy="65" r="7" fill="#FEF3C7" stroke="#0F172A" stroke-width="1.2"/>
      <line x1="25" y1="65" x2="25" y2="60" stroke="#0F172A" stroke-width="1.3"/>
      <line x1="25" y1="65" x2="29" y2="65" stroke="#0F172A" stroke-width="1.3"/>
      <rect x="18" y="76" width="3" height="20" fill="#94A3B8"/>
      <rect x="24" y="76" width="3" height="20" fill="#94A3B8"/>
      <rect x="30" y="76" width="3" height="20" fill="#94A3B8"/>
    </g>
    <!-- EU 12-star circle emblem -->
    <g transform="translate(99,63)">
      <circle r="20" fill="#1D4ED8" stroke="#93C5FD" stroke-width="1"/>
      <circle r="14" fill="none" stroke="#FDE047" stroke-width="2" stroke-dasharray="1.8 5.5"/>
      <text x="0" y="4" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="900" text-anchor="middle">EU</text>
    </g>
    <!-- Connecting diplomatic bridge arc -->
    <path d="M37 64 Q58 46 78 64" fill="none" stroke="#38BDF8" stroke-width="2.8"/>
    <path d="M37 68 Q58 52 78 68" fill="none" stroke="#FDE047" stroke-width="1.4" stroke-dasharray="3 2"/>
    <rect x="18" y="98" width="98" height="17" rx="2" fill="#38BDF8"/>
    <text x="67" y="109.5" fill="#0B192C" font-family="Helvetica,Arial,sans-serif" font-size="8.1" font-weight="900" text-anchor="middle">ETS + SPS RESET BILL</text>
    <text x="66" y="18" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.3" font-weight="900" text-anchor="middle">UK–EU TREATIES</text>
    <!-- Right side: Stacked MoD Reserve Dispatch Envelopes -->
    <g transform="translate(141,25)">
      <rect x="5" y="4" width="74" height="46" rx="2" fill="#E2DDD2" stroke="#64748B" stroke-width="1"/>
      <rect x="0" y="10" width="74" height="46" rx="2" fill="#FFFFFF" stroke="#334155" stroke-width="1.4"/>
      <polyline points="0,10 37,35 74,10" fill="none" stroke="#475569" stroke-width="1.3"/>
      <line x1="8" y1="48" x2="32" y2="48" stroke="#94A3B8" stroke-width="1.5"/>
      <circle cx="37" cy="35" r="8.5" fill="#B91C1C" stroke="#7F1D1D" stroke-width="1"/>
      <text x="37" y="38" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="6.8" font-weight="900" text-anchor="middle">MoD</text>
    </g>
    <text x="181" y="18" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="900" text-anchor="middle">UK RESERVE</text>
    <rect x="137" y="90" width="88" height="25" rx="2" fill="#0F172A"/>
    <text x="181" y="101.5" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="900" text-anchor="middle">100K VETERANS</text>
    <text x="181" y="111.5" fill="#CBD5E1" font-family="Helvetica,Arial,sans-serif" font-size="7" font-weight="700" text-anchor="middle">1ST SINCE COLD WAR</text>
  </svg>`
};

// Detailed Editorial Secondary Card SVGs (74x92 viewBox)
const CARD_SVGS = {
  kuwait: `<svg viewBox="0 0 74 92" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="kwSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0F1E36"/><stop offset="100%" stop-color="#334155"/></linearGradient></defs>
    <rect width="74" height="92" rx="3" fill="url(#kwSky)"/>
    <path d="M0 70 Q37 66 74 70 L74 92 L0 92 Z" fill="#C9A572"/>
    <!-- Radar array & bunker -->
    <rect x="16" y="68" width="42" height="8" rx="1" fill="#334155"/>
    <path d="M22 68 A15 15 0 0 1 52 68 Z" fill="#E2E8F0" stroke="#64748B" stroke-width="0.8"/>
    <line x1="37" y1="53" x2="37" y2="46" stroke="#CBD5E1" stroke-width="1.5"/>
    <!-- Delta-wing drone dive & burst -->
    <polygon points="8,22 25,29 14,34" fill="#F87171"/>
    <line x1="22" y1="30" x2="43" y2="52" stroke="#FB7185" stroke-width="1.6" stroke-dasharray="3 2"/>
    <polygon points="43,43 46,49 52,52 46,55 43,61 40,55 34,52 40,49" fill="#FDE047"/>
    <circle cx="43" cy="52" r="3" fill="#FFFFFF"/>
    <!-- Italian tricolor badge -->
    <rect x="6" y="6" width="7" height="10" fill="#16A34A"/>
    <rect x="13" y="6" width="7" height="10" fill="#FFFFFF"/>
    <rect x="20" y="6" width="7" height="10" fill="#DC2626"/>
    <rect x="5" y="76" width="64" height="12" rx="2" fill="#0F172A"/>
    <text x="37" y="84.5" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="7.2" font-weight="900" text-anchor="middle">2 KILLED</text>
  </svg>`,

  kyiv: `<svg viewBox="0 0 74 92" xmlns="http://www.w3.org/2000/svg">
    <rect width="74" height="92" rx="3" fill="#102A4C"/>
    <rect x="0" y="66" width="74" height="26" fill="#EAB308"/>
    <!-- Kyiv dome silhouette -->
    <path d="M7 66 L7 56 Q13 48 19 56 L19 66 Z" fill="#1E3A5F"/>
    <line x1="13" y1="45" x2="13" y2="51" stroke="#FDE047" stroke-width="1.2"/>
    <!-- Detailed high-voltage lattice pylon -->
    <g stroke="#F8FAFC" stroke-width="1.5" fill="none">
      <line x1="40" y1="14" x2="27" y2="66"/>
      <line x1="40" y1="14" x2="53" y2="66"/>
      <line x1="21" y1="27" x2="59" y2="27"/>
      <line x1="24" y1="41" x2="56" y2="41"/>
      <line x1="30" y1="54" x2="50" y2="54"/>
      <line x1="33" y1="27" x2="48" y2="41"/><line x1="47" y1="27" x2="32" y2="41"/>
    </g>
    <!-- Red lightning warning -->
    <polygon points="58,8 48,24 55,24 49,38 66,20 59,20" fill="#EF4444" stroke="#FFFFFF" stroke-width="0.9"/>
    <text x="37" y="81.5" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="900" text-anchor="middle">GRID ALERT</text>
  </svg>`,

  bok: `<svg viewBox="0 0 74 92" xmlns="http://www.w3.org/2000/svg">
    <rect width="74" height="92" rx="3" fill="#FFFDF8" stroke="#D6CFC2"/>
    <rect x="0" y="0" width="74" height="19" fill="#B45309"/>
    <text x="37" y="12.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="900" text-anchor="middle">BOK RATE</text>
    <!-- Subtle grid -->
    <line x1="7" y1="40" x2="67" y2="40" stroke="#E5E0D5" stroke-width="0.8"/>
    <line x1="7" y1="56" x2="67" y2="56" stroke="#E5E0D5" stroke-width="0.8"/>
    <line x1="7" y1="72" x2="67" y2="72" stroke="#94A3B8" stroke-width="1"/>
    <!-- Stepped rate staircase + shaded fill -->
    <polygon points="8,72 8,68 22,68 22,58 37,58 37,47 52,47 52,35 66,35 66,72" fill="#FDE68A" opacity="0.55"/>
    <polyline points="8,68 22,68 22,58 37,58 37,47 52,47 52,35 66,35" fill="none" stroke="#B91C1C" stroke-width="2.8"/>
    <circle cx="66" cy="35" r="3.5" fill="#B91C1C"/>
    <text x="38" y="30" fill="#B91C1C" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="900" text-anchor="middle">3.25%</text>
    <text x="37" y="85" fill="#1E293B" font-family="Helvetica,Arial,sans-serif" font-size="7.5" font-weight="800" text-anchor="middle">+25 BPS (5–2)</text>
  </svg>`,

  ebola: `<svg viewBox="0 0 74 92" xmlns="http://www.w3.org/2000/svg">
    <rect width="74" height="92" rx="3" fill="#2D0C12"/>
    <!-- Detailed DRC silhouette -->
    <path d="M22,20 L42,16 L54,26 L56,42 L48,58 L36,64 L26,54 L16,44 L18,30 Z" fill="#7F1D1D" stroke="#FCA5A5" stroke-width="1.2"/>
    <!-- Pulsing epicenter rings (Ituri & 8 provinces) -->
    <circle cx="46" cy="30" r="10" fill="#EF4444" opacity="0.45"/>
    <circle cx="46" cy="30" r="5.5" fill="#EF4444" opacity="0.85"/>
    <circle cx="46" cy="30" r="2.5" fill="#FEF08A"/>
    <circle cx="36" cy="44" r="5" fill="#EF4444" opacity="0.55"/>
    <circle cx="28" cy="36" r="3.5" fill="#F97316" opacity="0.65"/>
    <!-- Medical cross badge -->
    <rect x="6" y="7" width="12" height="4" fill="#FFFFFF"/>
    <rect x="10" y="3" width="4" height="12" fill="#FFFFFF"/>
    <rect x="5" y="67" width="64" height="21" rx="2" fill="#180609"/>
    <text x="37" y="77.5" fill="#FEF08A" font-family="Helvetica,Arial,sans-serif" font-size="9.8" font-weight="900" text-anchor="middle">12,021</text>
    <text x="37" y="85.8" fill="#FECACA" font-family="Helvetica,Arial,sans-serif" font-size="6.8" font-weight="800" text-anchor="middle">5,904 DEAD</text>
  </svg>`,

  latam: `<svg viewBox="0 0 74 92" xmlns="http://www.w3.org/2000/svg">
    <rect width="74" height="92" rx="3" fill="#F6F1FC" stroke="#D8C8EA"/>
    <!-- Brazil shape -->
    <path d="M20,14 L46,12 L62,28 L52,48 L36,46 L22,34 Z" fill="#15803D" stroke="#FFFFFF" stroke-width="0.8"/>
    <polygon points="41,21 51,30 41,39 31,30" fill="#FACC15"/>
    <circle cx="41" cy="30" r="4" fill="#1D4ED8"/>
    <!-- Argentina shape -->
    <path d="M24,52 L42,54 L36,75 L25,79 L19,65 Z" fill="#38BDF8" stroke="#FFFFFF" stroke-width="0.8"/>
    <rect x="21" y="62" width="18" height="5" fill="#FFFFFF"/>
    <circle cx="30" cy="64.5" r="2.2" fill="#F59E0B"/>
    <!-- Jagged red diplomatic rupture -->
    <polyline points="8,53 26,48 38,52 54,45 66,47" fill="none" stroke="#DC2626" stroke-width="2.8"/>
    <rect x="5" y="75" width="64" height="13" rx="2" fill="#6D28D9"/>
    <text x="37" y="84" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7" font-weight="900" text-anchor="middle">ENVOY PULLED</text>
  </svg>`,

  cjeu: `<svg viewBox="0 0 74 92" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="windSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#CFFAFE"/><stop offset="100%" stop-color="#E6F4F1"/></linearGradient></defs>
    <rect width="74" height="92" rx="3" fill="url(#windSky)" stroke="#99D5C9"/>
    <!-- Courthouse columns silhouette in back -->
    <g fill="#CBD5E1" opacity="0.8">
      <polygon points="8,36 26,26 44,36"/>
      <rect x="11" y="36" width="3" height="28"/><rect x="18" y="36" width="3" height="28"/>
      <rect x="25" y="36" width="3" height="28"/><rect x="32" y="36" width="3" height="28"/>
    </g>
    <!-- Wallonia green hills -->
    <path d="M0 70 Q24 58 46 68 T74 64 L74 92 L0 92 Z" fill="#65A30D"/>
    <!-- Main sleek wind turbine + secondary turbine -->
    <line x1="46" y1="30" x2="46" y2="70" stroke="#0F172A" stroke-width="2.4"/>
    <g transform="translate(46,30)" stroke="#0F766E" stroke-width="2.6" stroke-linecap="round">
      <line x1="0" y1="0" x2="0" y2="-20"/>
      <line x1="0" y1="0" x2="17" y2="10"/>
      <line x1="0" y1="0" x2="-17" y2="10"/>
      <circle r="3" fill="#0F172A" stroke="none"/>
    </g>
    <line x1="20" y1="48" x2="20" y2="68" stroke="#334155" stroke-width="1.5"/>
    <g transform="translate(20,48)" stroke="#0F766E" stroke-width="1.7" stroke-linecap="round">
      <line x1="0" y1="0" x2="0" y2="-11"/><line x1="0" y1="0" x2="9" y2="6"/><line x1="0" y1="0" x2="-9" y2="6"/>
    </g>
    <rect x="5" y="75" width="64" height="13" rx="2" fill="#0F766E"/>
    <text x="37" y="84" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.2" font-weight="900" text-anchor="middle">CJEU C-325/25</text>
  </svg>`,

  space: `<svg viewBox="0 0 74 92" xmlns="http://www.w3.org/2000/svg">
    <rect width="74" height="92" rx="3" fill="#070E24"/>
    <circle cx="12" cy="12" r="1" fill="#FFF"/><circle cx="62" cy="14" r="1.2" fill="#FFF"/>
    <circle cx="48" cy="8" r="0.9" fill="#FFF"/><circle cx="18" cy="36" r="0.9" fill="#FFF"/>
    <!-- Curved glowing Earth horizon -->
    <path d="M0 72 Q37 56 74 72 L74 92 L0 92 Z" fill="#1D4ED8"/>
    <path d="M0 72 Q37 56 74 72" fill="none" stroke="#38BDF8" stroke-width="2.2"/>
    <!-- Detailed ISS + Progress 97 docking -->
    <g transform="translate(34,28)">
      <rect x="-24" y="-9" width="13" height="5" fill="#F59E0B" stroke="#FDE68A" stroke-width="0.5"/>
      <rect x="-24" y="3" width="13" height="5" fill="#F59E0B" stroke="#FDE68A" stroke-width="0.5"/>
      <rect x="11" y="-9" width="13" height="5" fill="#F59E0B" stroke="#FDE68A" stroke-width="0.5"/>
      <rect x="11" y="3" width="13" height="5" fill="#F59E0B" stroke="#FDE68A" stroke-width="0.5"/>
      <line x1="-24" y1="0" x2="24" y2="0" stroke="#94A3B8" stroke-width="1.4"/>
      <rect x="-9" y="-3" width="18" height="6" rx="1" fill="#F1F5F9"/>
      <line x1="0" y1="3" x2="0" y2="12" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="2 1"/>
      <circle cx="0" cy="16" r="3.4" fill="#FFFFFF"/>
      <line x1="-6" y1="16" x2="6" y2="16" stroke="#38BDF8" stroke-width="1.2"/>
    </g>
    <!-- Electron #101 orbital launch arc -->
    <path d="M58 70 Q63 54 67 42" fill="none" stroke="#F97316" stroke-width="1.8"/>
    <polygon points="67,38 64,45 70,45" fill="#FFFFFF"/>
    <rect x="5" y="75" width="64" height="13" rx="2" fill="#0369A1"/>
    <text x="37" y="84" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.1" font-weight="900" text-anchor="middle">ISS + NZ #101</text>
  </svg>`,

  chess: `<svg viewBox="0 0 74 92" xmlns="http://www.w3.org/2000/svg">
    <rect width="74" height="92" rx="3" fill="#182230"/>
    <!-- Classic 4x4 editorial chessboard -->
    <g transform="translate(7,8)">
      <rect x="0" y="0" width="60" height="48" fill="#F5EFE6" stroke="#D97706" stroke-width="1.2"/>
      <rect x="0" y="0" width="15" height="12" fill="#334155"/><rect x="30" y="0" width="15" height="12" fill="#334155"/>
      <rect x="15" y="12" width="15" height="12" fill="#334155"/><rect x="45" y="12" width="15" height="12" fill="#334155"/>
      <rect x="0" y="24" width="15" height="12" fill="#334155"/><rect x="30" y="24" width="15" height="12" fill="#334155"/>
      <rect x="15" y="36" width="15" height="12" fill="#334155"/><rect x="45" y="36" width="15" height="12" fill="#334155"/>
      <!-- Sculpted White King + Black King silhouettes -->
      <g transform="translate(16,32)" fill="#FFFFFF" stroke="#0F172A" stroke-width="1">
        <path d="M-5,8 L5,8 L3,-4 L-3,-4 Z"/><circle cx="0" cy="-7" r="3.2"/>
        <line x1="0" y1="-13" x2="0" y2="-9"/><line x1="-2.5" y1="-11" x2="2.5" y2="-11"/>
      </g>
      <g transform="translate(45,20)" fill="#0F172A" stroke="#FDE047" stroke-width="0.9">
        <path d="M-5,8 L5,8 L3,-4 L-3,-4 Z"/><circle cx="0" cy="-7" r="3.2"/>
        <line x1="0" y1="-13" x2="0" y2="-9"/><line x1="-2.5" y1="-11" x2="2.5" y2="-11"/>
      </g>
    </g>
    <!-- Match score banner -->
    <rect x="6" y="60" width="62" height="27" rx="2" fill="#0F766E"/>
    <text x="37" y="72.5" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="900" text-anchor="middle">1½ – 1½</text>
    <text x="37" y="83" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="6.8" font-weight="800" text-anchor="middle">GAME 3 · 60 MOVES</text>
  </svg>`
};

// Every single Map Pin uses the EXACT same region code & color as its Card/Ledger item!
const MAP_PINS = [
  { n: 34, x: 96,  y: 35, r: 'NA' },  // Canada Bill C-43
  { n: 3,  x: 140, y: 50, r: 'NA' },  // NYC Macy's 100th
  { n: 13, x: 112, y: 58, r: 'NA' },  // US NFL Thanksgiving & Trump-Rutte
  { n: 35, x: 148, y: 98, r: 'LA' },  // Colombia-Peru gas
  { n: 9,  x: 176, y: 124, r: 'LA' }, // Brazil-Argentina envoy
  { n: 4,  x: 248, y: 37, r: 'EU' },  // UK-EU Reset & Reserve
  { n: 10, x: 267, y: 42, r: 'EU' },  // CJEU Luxembourg
  { n: 12, x: 278, y: 53, r: 'EU' },  // Geneva World Chess G3
  { n: 6,  x: 312, y: 42, r: 'EU' },  // Ukraine Kyiv
  { n: 31, x: 242, y: 82, r: 'AF' },  // Senegal
  { n: 30, x: 274, y: 89, r: 'AF' },  // Nigeria Enugu
  { n: 8,  x: 303, y: 104, r: 'AF' }, // DRC Ebola
  { n: 32, x: 298, y: 134, r: 'AF' }, // South Africa
  { n: 33, x: 307, y: 74, r: 'AF' },  // Egypt & Sudan
  { n: 14, x: 324, y: 61, r: 'ME' },  // Gaza / Lebanon
  { n: 5,  x: 348, y: 63, r: 'ME' },  // Kuwait
  { n: 1,  x: 342, y: 80, r: 'ME' },  // Saudi Riyadh / Jazan
  { n: 28, x: 380, y: 46, r: 'CA' },  // Kyrgyzstan / Uzbekistan
  { n: 25, x: 384, y: 66, r: 'SA' },  // Pakistan
  { n: 24, x: 400, y: 80, r: 'SA' },  // India
  { n: 2,  x: 440, y: 56, r: 'EA' },  // China tariff rebuttal & Asia-Europe rally
  { n: 21, x: 428, y: 86, r: 'EA' },  // Thailand Bangkok
  { n: 22, x: 448, y: 105, r: 'EA' }, // Indonesia Bogor
  { n: 7,  x: 470, y: 52, r: 'EA' },  // South Korea BOK
  { n: 19, x: 492, y: 58, r: 'EA' },  // Japan Kyoto
  { n: 27, x: 478, y: 127, r: 'OC' }, // Australia
  { n: 11, x: 522, y: 138, r: 'OC' }, // NZ Rocket Lab & ISS
];

const HERO_CARDS = [
  {
    n: 1, r: 'ME', field: 'CONFLICT · ENERGY',
    title: 'Gulf Escalation: Riyadh Missiles Intercepted, Jazan Refinery Hit',
    body: 'Saudi coalition downs 2 Houthi ballistic missiles over Riyadh; strike hits Jazan refinery, killing 1 Nepali worker and halting units.',
    svg: HERO_SVGS.gulf,
  },
  {
    n: 2, r: 'EA', field: 'MARKETS · TRADE',
    title: 'Asia & Europe Rally on US Holiday; China Rejects Tariff Plan',
    body: 'NYSE closed (Thanksgiving). DAX +2.1%, FTSE +1.8%, HSI +1.2%, Nikkei +0.9%. Brent $96.57 (+2%). China rejects US Sec. 301 plan.',
    svg: HERO_SVGS.markets,
  },
  {
    n: 3, r: 'NA', field: 'CLIMATE · CULTURE',
    title: 'East Coast Storm Delays 100th Macy’s Parade for First Time',
    body: '50–60 mph gusts, heavy rain and Mid-Atlantic outages force NYC to move the centennial Thanksgiving parade to Saturday 28 Nov.',
    svg: HERO_SVGS.macys,
  },
  {
    n: 4, r: 'EU', field: 'DIPLOMACY · DEFENSE',
    title: 'UK–EU Reset Treaties Published; UK Contacts 100K Reservists',
    body: 'UK tables European Partnership Bill (ETS carbon link & SPS food pact); MoD writes to ~100,000 veterans for first time since Cold War.',
    svg: HERO_SVGS.ukeu,
  },
];

const SECONDARY_CARDS = [
  {
    n: 5, r: 'ME', field: 'CONFLICT',
    title: 'Kuwait Drone Strike Kills 2 Italian Techs',
    body: 'Air-defense site hit; 2 Rheinmetall staff killed. Kuwait & Italy blame Iran [CLAIM: Tehran denies, seeks probe].',
    svg: CARD_SVGS.kuwait,
  },
  {
    n: 6, r: 'EU', field: 'WAR · DIPLOMACY',
    title: 'Zelensky Warns of Mass Grid Strike, Slams Trump',
    body: 'After overnight Kyiv utility strikes, Zelensky warns of major grid assault; in BBC interview slams calling Putin "my friend."',
    svg: CARD_SVGS.kyiv,
  },
  {
    n: 7, r: 'EA', field: 'CENTRAL BANKS',
    title: 'Bank of Korea Hikes Rate to 3.25% (5–2)',
    body: 'Third hike of 2026 to 2-yr high on sticky inflation & AI-chip exports; KOSPI trims rally to +0.29% (4,711).',
    svg: CARD_SVGS.bok,
  },
  {
    n: 8, r: 'AF', field: 'PUBLIC HEALTH',
    title: 'DRC Bundibugyo Ebola Tops 12,021 Cases',
    body: 'Health institute confirms 12,021 cases & 5,904 deaths across 8 provinces—second-deadliest outbreak in history.',
    svg: CARD_SVGS.ebola,
  },
  {
    n: 9, r: 'LA', field: 'DIPLOMACY',
    title: 'Brazil Pulls Argentina Envoy, Excludes Milei',
    body: 'Brasilia permanently withdraws Amb. Bitelli & omits Milei from Lula’s Jan 5 inauguration over election row.',
    svg: CARD_SVGS.latam,
  },
  {
    n: 10, r: 'EU', field: 'COURTS · ENERGY',
    title: 'EU Top Court Backs Wind Over Scenic Bans',
    body: 'CJEU (C-325/25, Eneco Wind) rules EU emergency green-energy priority extends over local heritage blocks.',
    svg: CARD_SVGS.cjeu,
  },
  {
    n: 11, r: 'OC', field: 'SPACEFLIGHT',
    title: 'Progress 97 Docks at ISS; Rocket Lab #101',
    body: 'Roscosmos Progress 97 docks at ISS (12:08Z, 3t cargo); Rocket Lab Electron #101 orbits SAR sat from NZ (Thu EST).',
    svg: CARD_SVGS.space,
  },
  {
    n: 12, r: 'EU', field: 'WORLD CHESS',
    title: 'Gukesh & Sindarov Draw Chess Game 3',
    body: 'Geneva: Defending champion D. Gukesh holds Javokhir Sindarov in 60-move Berlin Defence endgame (level 1½–1½).',
    svg: CARD_SVGS.chess,
  },
];

// 24 balanced ledger items (#13-#36 = 4 equal columns x 6 rows = 36 verified dated stories!)
const LEDGER = [
  // Col 1 (Americas & Middle East)
  { n: 13, r: 'NA', head: 'US Holiday & NATO:', text: 'NFL Thanksgiving: Bears 39–35, Eagles 39–38, Bills 13–10; Trump hosts NATO Chief Rutte at Mar-a-Lago.' },
  { n: 14, r: 'ME', head: 'Gaza & Lebanon:', text: 'Israeli strike in Deir al-Balah kills Hamas figure Khaled Abu Nada & 8 others; jets hit Beqaa Valley (Jenta).' },
  { n: 15, r: 'EU', head: 'FIFA Cyberattack:', text: 'FIFA confirms criminal breach exposing limited internal business & personal data after hacker group claim.' },
  { n: 16, r: 'EU', head: 'UK BBC Inquiry:', text: 'Antisemitism adviser Lord John Mann opens formal BBC probe after Jewish staff whistleblower allegations.' },
  { n: 17, r: 'EU', head: 'German Courts & Plot:', text: 'OLG Frankfurt (1 U 51/25) recognizes English Part 26A debt plans; police arrest 2 over Cologne plot.' },
  { n: 18, r: 'EU', head: 'NATO & Sabotage:', text: 'Latvia scrambles NATO jets after border drone breach; IISS warns Russian rail/energy sabotage risk rises.' },
  // Col 2 (East & Southeast Asia)
  { n: 19, r: 'EA', head: 'ASEAN+3 Kyoto:', text: 'China, Japan, Korea & ASEAN finance deputies launch cross-border digital payments & stablecoin group.' },
  { n: 20, r: 'EA', head: 'China–ADB Talks:', text: 'Premier Li Qiang meets ADB Pres. Masato Kanda in Beijing, pledging multilateral connectivity & stability.' },
  { n: 21, r: 'EA', head: 'Bangkok Refinery:', text: 'Explosion & fire at Bangchak Phra Khanong refinery (07:45Z) injures 9 and halts production units.' },
  { n: 22, r: 'EA', head: 'West Java Mine:', text: 'Flooded unauthorized gold mine toll in Bogor, Indonesia climbs to at least 13 dead with 13 still missing.' },
  { n: 23, r: 'EA', head: 'AI Chips & Music:', text: 'US compute curbs delay Chinese AI models; ChipAgents & Renesas expand; Tidal bans 100% AI music.' },
  { n: 24, r: 'SA', head: 'India 26 Nov:', text: 'Marks Constitution Day & 18th 26/11 tribute; World Bank approves $500M UPLIFT infra financing.' },
  // Col 3 (South Asia, Oceania, Central Asia & Africa)
  { n: 25, r: 'SA', head: 'Pakistan Polio:', text: 'NEOC confirms 10th wild poliovirus case of 2026 in Karak, KP—the district’s first case in six years.' },
  { n: 26, r: 'SA', head: 'Asia Cup Cricket:', text: 'Rising Stars SF (Doha): Sri Lanka A beats India A by 8 wickets chasing 318 to advance to final.' },
  { n: 27, r: 'OC', head: 'Australia & Pacific:', text: 'Parliament passes FTA Consultation Bill 2026 & reviews Fiji pact; Sydney battles red fire ant outbreak.' },
  { n: 28, r: 'CA', head: 'Kyrgyzstan Grid:', text: 'Bishkek advances Qingdao talks to import Chinese electricity by Dec 2027 to curb winter deficits.' },
  { n: 29, r: 'CA', head: 'Central Asia UN:', text: 'Tashkent hosts regional climate early-warning forum; Bishkek launches EU–UN “CHANGE” gender pact.' },
  { n: 30, r: 'AF', head: 'Nigeria Drug Raid:', text: 'NDLEA dismantles Enugu meth lab, seizing 1,512 kg ($227M) & arresting 5 Mexican specialists plus 1 local.' },
  // Col 4 (Africa, Americas & Europe Sport)
  { n: 31, r: 'AF', head: 'Senegal Standoff:', text: 'Assembly votes 128–9 against Pres. Faye’s decree enacting rejected 2026 budget, stalling $2.2B IMF.' },
  { n: 32, r: 'AF', head: 'South Africa PPI:', text: 'Oct producer inflation jumps to 8.1% (from 6.2%) on fuel; Pres. Ramaphosa meets PEAC on growth.' },
  { n: 33, r: 'AF', head: 'Egypt & Sudan:', text: 'Central banks sign Cairo trade-settlement MOU; IOM reports 383,000+ displaced from Sudan’s Kordofan.' },
  { n: 34, r: 'NA', head: 'Canada & West Coast:', text: 'Ottawa tables Bill C-43 ($50B quake insurance); BC coastal floods & record California king tides hit.' },
  { n: 35, r: 'LA', head: 'Colombia–Peru Gas:', text: 'GEB & Cálidda sign MINEM pact bringing natural gas infrastructure to 15 Peruvian cities (1.2M+ people).' },
  { n: 36, r: 'EU', head: 'UEFA Europa MD5:', text: 'AC Milan 4–2 Olympiacos, Juventus 4–1 Omonia, Crystal Palace 2–1 Sociedad, Marseille 1–0 Levski.' },
];

// Strictly ascending chronological UTC timeline inside Thursday, 26 November 2026 (00:00–23:59 UTC)
const TIMELINE = [
  { t: '01:00Z', label: 'Seoul: Bank of Korea hikes benchmark rate +25 bps to 3.25% (5–2)' },
  { t: '07:45Z', label: 'Bangkok: Bangchak Phra Khanong oil refinery blast injures 9' },
  { t: '08:30Z', label: 'Luxembourg: CJEU C-325/25 backs wind energy over scenic bans' },
  { t: '11:00Z', label: 'London: UK tables European Partnership Bill & EU reset texts' },
  { t: '12:08Z', label: 'Orbit: Roscosmos Progress 97 cargo craft docks at ISS (3t)' },
  { t: '14:00Z', label: 'Geneva: Gukesh & Sindarov draw World Chess Game 3 (1½–1½)' },
  { t: '16:30Z', label: 'Europe close: DAX +2.1%, FTSE +1.8%, CAC +1.6% (NYSE closed)' },
  { t: '17:30Z', label: 'US: NFL Thanksgiving games begin; NYC storm delays Macy’s 100th' },
];

function buildWorldMapSvg() {
  const pinsSvg = MAP_PINS.map(p => {
    const col = REGIONS[p.r].color;
    return `<g transform="translate(${p.x},${p.y})">
      <circle r="7.4" fill="${col}" stroke="#FFFFFF" stroke-width="1.35"/>
      <text y="2.7" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="900" text-anchor="middle">${p.n}</text>
    </g>`;
  }).join('');

  return `<svg viewBox="0 0 552 148" style="width:100%;height:148px;display:block;" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D5E4F0"/>
        <stop offset="100%" stop-color="#E4EEF6"/>
      </linearGradient>
    </defs>
    <rect width="552" height="148" fill="url(#oceanGrad)" rx="3"/>
    <!-- Subtle lat/lon graticule -->
    <g stroke="#B4C9DC" stroke-width="0.6" stroke-dasharray="2 3">
      <line x1="0" y1="37" x2="552" y2="37"/>
      <line x1="0" y1="74" x2="552" y2="74" stroke-dasharray="none" stroke-opacity="0.5"/>
      <line x1="0" y1="111" x2="552" y2="111"/>
      <line x1="138" y1="0" x2="138" y2="148"/>
      <line x1="276" y1="0" x2="276" y2="148"/>
      <line x1="414" y1="0" x2="414" y2="148"/>
    </g>
    <!-- Smooth, detailed cartographic continent coastlines -->
    <g fill="#ECE4D2" stroke="#9C927C" stroke-width="0.85" stroke-linejoin="round">
      <!-- North & Central America -->
      <path d="M18,28 C28,20 46,16 66,16 C86,16 112,20 132,26 C144,30 154,34 150,44 C146,52 134,58 124,66 C116,72 110,76 114,84 C118,88 122,90 126,92 C120,94 112,88 106,82 C98,74 90,68 82,66 C74,60 66,54 56,48 C44,44 30,42 22,36 Z"/>
      <!-- Greenland -->
      <path d="M158,12 C170,8 190,8 198,16 C200,24 188,32 176,34 C166,32 158,24 158,12 Z"/>
      <!-- Cuba / Caribbean -->
      <path d="M126,76 L138,76 L136,80 L126,79 Z"/>
      <!-- South America -->
      <path d="M130,90 C142,88 158,92 172,100 C186,108 196,114 192,124 C186,134 174,142 162,146 C154,146 150,136 146,124 C142,114 134,106 128,98 Z"/>
      <!-- Scandinavia & Continental Europe -->
      <path d="M254,32 C264,22 278,16 294,18 C306,20 318,24 326,32 C328,42 322,50 312,54 C300,58 286,58 274,56 C262,56 250,56 248,48 C248,42 252,38 254,32 Z"/>
      <!-- UK & Ireland -->
      <path d="M244,36 C249,33 254,36 254,44 C252,47 246,47 244,44 Z"/>
      <!-- Africa -->
      <path d="M246,66 C262,60 282,60 302,64 C314,66 322,74 332,84 C336,92 328,104 322,116 C316,128 308,138 296,140 C286,138 280,126 276,114 C272,102 266,96 254,94 C242,90 236,80 242,72 Z"/>
      <!-- Madagascar -->
      <path d="M334,116 C338,114 342,118 340,128 C336,130 332,126 334,116 Z"/>
      <!-- Arabian Peninsula -->
      <path d="M322,58 C332,56 346,58 358,68 C362,74 352,84 342,84 C332,82 324,72 322,58 Z"/>
      <!-- Russia, Central, South & East Asia -->
      <path d="M320,24 C354,16 406,16 456,20 C486,22 510,28 518,36 C514,44 500,50 486,56 C474,64 464,74 452,82 C442,88 434,92 426,88 C422,82 418,74 412,76 C406,82 400,92 394,90 C388,84 384,74 374,70 C362,66 348,62 332,54 C324,46 320,34 320,24 Z"/>
      <!-- Japan -->
      <path d="M486,50 C492,48 498,54 494,64 C488,68 484,62 486,50 Z"/>
      <!-- Maritime SE Asia / Indonesia / Philippines -->
      <path d="M428,96 C444,98 462,102 474,108 C464,112 444,108 428,102 Z"/>
      <path d="M462,82 C468,82 472,88 470,94 C464,94 460,88 462,82 Z"/>
      <!-- Australia -->
      <path d="M448,116 C464,110 486,112 500,122 C506,130 500,142 486,144 C470,144 454,140 446,130 Z"/>
      <!-- New Zealand -->
      <path d="M518,134 C524,132 528,138 524,146 C518,146 516,140 518,134 Z"/>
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
    background: #F6F1E7;
    color: #111827;
    font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 9px 12px 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  /* MASTHEAD */
  .masthead {
    height: 64px;
    background: linear-gradient(135deg, #0B1526 0%, #15253E 100%);
    color: #FFFFFF;
    border-radius: 5px;
    padding: 7px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 3.5px solid #D97706;
    box-shadow: 0 1px 3px rgba(15,23,42,0.18);
  }
  .mast-left {
    display: flex;
    flex-direction: column;
    gap: 1.5px;
  }
  .mast-kicker {
    font-size: 8.8px;
    font-weight: 800;
    letter-spacing: 1.6px;
    color: #FBBF24;
    text-transform: uppercase;
  }
  .mast-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 29px;
    font-weight: 900;
    letter-spacing: -0.4px;
    line-height: 1.02;
    color: #FFFFFF;
  }
  .mast-title span {
    color: #FBBF24;
  }
  .mast-right {
    text-align: right;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
  }
  .mast-pills {
    display: flex;
    gap: 5px;
  }
  .pill {
    font-size: 9.2px;
    font-weight: 800;
    padding: 2.5px 7px;
    border-radius: 3px;
    background: #1E293B;
    border: 1px solid #334155;
    color: #E2E8F0;
  }
  .pill.gold {
    background: #F59E0B;
    color: #0F172A;
    border-color: #F59E0B;
  }
  .mast-sub {
    font-size: 8.9px;
    font-weight: 600;
    color: #CBD5E1;
  }

  /* HERO ROW */
  .hero-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    height: 234px;
  }
  .hero-card {
    background: #FFFDF9;
    border: 1px solid #D1C8B8;
    border-top: 3.5px solid var(--rc);
    border-radius: 4px;
    padding: 5px 6px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .card-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
  }
  .pin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    border-radius: 99px;
    background: var(--rc);
    color: #FFFFFF;
    font-size: 9px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .rtag {
    font-size: 7.8px;
    font-weight: 800;
    letter-spacing: 0.35px;
    color: var(--rc);
    background: var(--rbg);
    padding: 1.5px 5px;
    border-radius: 2px;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .field-tag {
    font-size: 7.4px;
    font-weight: 800;
    color: #64748B;
    text-transform: uppercase;
    letter-spacing: 0.25px;
    margin-left: auto;
    white-space: nowrap;
  }
  .hero-svg {
    width: 100%;
    height: 118px;
    line-height: 0;
  }
  .hero-svg svg {
    width: 100%;
    height: 118px;
    display: block;
  }
  .hero-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 13px;
    font-weight: 900;
    line-height: 1.13;
    color: #0F172A;
  }
  .hero-body {
    font-size: 9.1px;
    line-height: 1.23;
    color: #1F2937;
  }

  /* SECONDARY CARDS (2x4) */
  .sec-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(2, 105px);
    gap: 6px 8px;
    height: 216px;
  }
  .sec-card {
    background: #FFFDF9;
    border: 1px solid #D1C8B8;
    border-left: 3.5px solid var(--rc);
    border-radius: 4px;
    padding: 5px;
    display: flex;
    gap: 6px;
    overflow: hidden;
  }
  .sec-svg {
    width: 74px;
    height: 92px;
    flex-shrink: 0;
  }
  .sec-svg svg {
    width: 74px;
    height: 92px;
    display: block;
  }
  .sec-content {
    display: flex;
    flex-direction: column;
    gap: 2.5px;
    min-width: 0;
  }
  .sec-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 11.2px;
    font-weight: 900;
    line-height: 1.12;
    color: #0F172A;
  }
  .sec-body {
    font-size: 8.5px;
    line-height: 1.2;
    color: #1F2937;
  }

  /* MIDDLE BAND: WORLD MAP + TIMELINE + DATE AUDIT */
  .mid-row {
    display: grid;
    grid-template-columns: 564px 1fr;
    gap: 8px;
    height: 182px;
  }
  .panel {
    background: #FFFDF9;
    border: 1px solid #D1C8B8;
    border-radius: 4px;
    padding: 5px 7px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .panel-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #E5DFD2;
    padding-bottom: 3px;
  }
  .panel-title {
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 0.65px;
    color: #0F172A;
    text-transform: uppercase;
  }
  .legend {
    display: flex;
    flex-wrap: nowrap;
    gap: 4.5px;
    font-size: 7.4px;
    font-weight: 800;
  }
  .leg-item {
    display: inline-flex;
    align-items: center;
    gap: 2.5px;
    color: #1F2937;
  }
  .leg-dot {
    width: 6.5px;
    height: 6.5px;
    border-radius: 50%;
    display: inline-block;
  }
  .right-stack {
    display: flex;
    flex-direction: column;
    gap: 5px;
    height: 182px;
  }
  .timeline-box {
    flex: 1;
    background: #FFFDF9;
    border: 1px solid #D1C8B8;
    border-radius: 4px;
    padding: 4px 8px;
    display: flex;
    flex-direction: column;
    gap: 2.5px;
  }
  .tl-list {
    display: flex;
    flex-direction: column;
    gap: 1.8px;
  }
  .tl-item {
    display: flex;
    align-items: baseline;
    gap: 6px;
    font-size: 8.2px;
    line-height: 1.15;
    color: #111827;
  }
  .tl-time {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 7.8px;
    font-weight: 800;
    color: #1D4E89;
    background: #E6EFF8;
    padding: 0.5px 4px;
    border-radius: 2px;
    min-width: 42px;
    text-align: center;
    flex-shrink: 0;
  }
  .audit-box {
    height: 54px;
    background: #FFFBEB;
    border: 1px solid #F59E0B;
    border-left: 4px solid #D97706;
    border-radius: 4px;
    padding: 4px 8px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1.5px;
  }
  .audit-hdr {
    font-size: 8.2px;
    font-weight: 900;
    color: #92400E;
    letter-spacing: 0.45px;
    text-transform: uppercase;
  }
  .audit-text {
    font-size: 8px;
    line-height: 1.22;
    color: #78350F;
  }

  /* BOTTOM LEDGER */
  .ledger-box {
    flex: 1;
    background: #FFFDF9;
    border: 1px solid #D1C8B8;
    border-top: 2.5px solid #0F172A;
    border-radius: 4px;
    padding: 5px 8px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .ledger-cols {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 4px 9px;
    flex: 1;
  }
  .ledger-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2px;
  }
  .l-item {
    display: flex;
    align-items: flex-start;
    gap: 4px;
    font-size: 8.35px;
    line-height: 1.18;
    color: #111827;
    border-bottom: 0.5px solid #ECE6DA;
    padding-bottom: 2px;
  }
  .l-item:last-child { border-bottom: none; padding-bottom: 0; }
  .l-pin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 15px;
    height: 13px;
    border-radius: 2px;
    background: var(--rc);
    color: #FFFFFF;
    font-size: 7.5px;
    font-weight: 900;
    margin-top: 1px;
    flex-shrink: 0;
  }
  .l-head {
    font-weight: 900;
    color: #0F172A;
  }
</style>
</head>
<body>
<div class="page">
  <!-- MASTHEAD -->
  <header class="masthead">
    <div class="mast-left">
      <div class="mast-kicker">GLOBAL DAILY FRONT PAGE · ONE DAY’S VERIFIED WORLD NEWS</div>
      <div class="mast-title">THURSDAY, <span>26 NOVEMBER 2026</span></div>
    </div>
    <div class="mast-right">
      <div class="mast-pills">
        <span class="pill gold">36 DATED STORIES</span>
        <span class="pill">9 REGIONS</span>
        <span class="pill">16 FIELDS</span>
        <span class="pill">00:00–23:59 UTC</span>
      </div>
      <div class="mast-sub">US Markets Closed (Thanksgiving) · Multi-source verified · Claims explicitly labelled</div>
    </div>
  </header>

  <!-- ROW 1: 4 HERO SCENES -->
  <section class="hero-grid">
    ${HERO_CARDS.map(c => {
      const reg = REGIONS[c.r];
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

  <!-- ROW 2: 8 SECONDARY ILLUSTRATED CARDS -->
  <section class="sec-grid">
    ${SECONDARY_CARDS.map(c => {
      const reg = REGIONS[c.r];
      return `<article class="sec-card" style="--rc:${reg.color};--rbg:${reg.bg}">
        <div class="sec-svg">${c.svg}</div>
        <div class="sec-content">
          <div class="card-meta">
            <span class="pin">${c.n}</span>
            <span class="rtag">${reg.label}</span>
          </div>
          <h3 class="sec-title">${c.title}</h3>
          <p class="sec-body">${c.body}</p>
        </div>
      </article>`;
    }).join('')}
  </section>

  <!-- ROW 3: WORLD MAP + CHRONOLOGICAL UTC TIMELINE + DATE AUDIT -->
  <section class="mid-row">
    <div class="panel">
      <div class="panel-hdr">
        <span class="panel-title" style="white-space:nowrap">WORLD STORY MAP (26 NOV)</span>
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
          <span style="font-size:7.6px;font-weight:800;color:#64748B">00:00–23:59Z</span>
        </div>
        <div class="tl-list">
          ${TIMELINE.map(item => `<div class="tl-item"><span class="tl-time">${item.t}</span><span>${item.label}</span></div>`).join('')}
        </div>
      </div>
      <div class="audit-box">
        <div class="audit-hdr">DATE AUDIT · EXCLUDED (OCCURRED BEFORE 26 NOV 2026)</div>
        <div class="audit-text"><b>25 Nov:</b> Shenzhou-24 launch &amp; Tiangong docking (00:18–03:56Z) · Cairo Al-Warraq tanker fire (~17:08Z) · Australia–Solomon Islands treaty signing · NFL Rams 26–13 Packers. <b>Earlier:</b> Hanoi blast (24 Nov) · COP31 Antalya close (20 Nov).</div>
      </div>
    </div>
  </section>

  <!-- ROW 4: ALSO ON 26 NOV 2026 LEDGER (24 VERIFIED ITEMS, 4x6 SYMMETRIC GRID) -->
  <section class="ledger-box">
    <div class="panel-hdr">
      <span class="panel-title">ALSO ON THURSDAY, 26 NOVEMBER 2026 — GLOBAL BRIEFING LEDGER (#13–#36)</span>
      <span style="font-size:7.8px;font-weight:700;color:#475569">Conflict · Courts · Cyber · Finance · Energy · Tech/AI · Health · Climate · Crime · Sport</span>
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
