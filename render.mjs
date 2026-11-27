// Editorial broadsheet generator for Thursday, 26 November 2026 world news (1024x1024)
// Zero-network local HTML + hand-crafted SVG scenes rendered via headless Chrome.

import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(fileURLToPath(import.meta.url));
const scratchDir = join(rootDir, '..', 'build');
mkdirSync(scratchDir, { recursive: true });

const REGIONS = {
  ME: { label: 'MIDDLE EAST', color: '#B4382A', bg: '#FCEBE8' },
  GL: { label: 'GLOBAL', color: '#1E4E79', bg: '#E6F0F8' },
  NA: { label: 'N. AMERICA', color: '#24588A', bg: '#E7F0FA' },
  EU: { label: 'EUROPE', color: '#1F5E5B', bg: '#E5F4F2' },
  EA: { label: 'E. & SE ASIA', color: '#8A4F16', bg: '#FBF0E4' },
  SA: { label: 'SOUTH ASIA', color: '#9E3D58', bg: '#FAEAF0' },
  AF: { label: 'SUB-SAH. AFRICA', color: '#2E6A3E', bg: '#E8F5EC' },
  NF: { label: 'N. AFRICA', color: '#6E5A1E', bg: '#F7F2E2' },
  LA: { label: 'LATIN AMERICA', color: '#6B3E8C', bg: '#F2EBF8' },
  CA: { label: 'CENTRAL ASIA', color: '#4B5B7C', bg: '#EBF0F7' },
  OC: { label: 'OCEANIA & SPACE', color: '#166B8A', bg: '#E4F3F8' },
};

// Bespoke hand-crafted SVG illustrations for Hero Scenes (232x124 viewBox)
const HERO_SVGS = {
  gulf: `<svg viewBox="0 0 232 124" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gulfSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0E1E34"/>
        <stop offset="65%" stop-color="#1E3552"/>
        <stop offset="100%" stop-color="#3F4452"/>
      </linearGradient>
      <linearGradient id="fireGlow" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#F97316"/>
        <stop offset="60%" stop-color="#EF4444"/>
        <stop offset="100%" stop-color="#FDE047" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="232" height="124" fill="url(#gulfSky)" rx="4"/>
    <!-- Radar rings -->
    <circle cx="166" cy="96" r="24" fill="none" stroke="#38BDF8" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="3 2"/>
    <circle cx="166" cy="96" r="46" fill="none" stroke="#38BDF8" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="3 2"/>
    <circle cx="166" cy="96" r="68" fill="none" stroke="#38BDF8" stroke-opacity="0.14" stroke-width="1"/>
    <!-- Desert ground -->
    <path d="M0 98 Q65 92 120 97 T232 95 L232 124 L0 124 Z" fill="#C9A878"/>
    <path d="M0 105 Q90 100 160 105 T232 103 L232 124 L0 124 Z" fill="#A88454"/>
    <!-- Riyadh Skyline (Kingdom Centre + towers) -->
    <g fill="#0F172A">
      <rect x="132" y="76" width="10" height="22"/>
      <rect x="145" y="68" width="12" height="30"/>
      <path d="M161 98 L161 52 L166 52 Q170 63 174 52 L179 52 L179 98 Z"/>
      <path d="M165 52 Q170 65 175 52 Z" fill="#1E3552"/>
      <rect x="183" y="72" width="11" height="26"/>
      <rect x="197" y="80" width="9" height="18"/>
    </g>
    <!-- Two intercepted ballistic arcs over Riyadh -->
    <path d="M36 92 Q90 12 135 34" fill="none" stroke="#FB7185" stroke-width="2" stroke-dasharray="4 2"/>
    <path d="M52 94 Q112 22 158 26" fill="none" stroke="#FB7185" stroke-width="2" stroke-dasharray="4 2"/>
    <path d="M166 96 L135 34" fill="none" stroke="#38BDF8" stroke-width="1.6"/>
    <path d="M166 96 L158 26" fill="none" stroke="#38BDF8" stroke-width="1.6"/>
    <!-- Interception starbursts -->
    <g transform="translate(135,34)">
      <polygon points="0,-9 2.5,-2.5 9,0 2.5,2.5 0,9 -2.5,2.5 -9,0 -2.5,-2.5" fill="#FDE047"/>
      <circle r="3.5" fill="#FFFFFF"/>
    </g>
    <g transform="translate(158,26)">
      <polygon points="0,-8 2.2,-2.2 8,0 2.2,2.2 0,8 -2.2,2.2 -8,0 -2.2,-2.2" fill="#FDE047"/>
      <circle r="3" fill="#FFFFFF"/>
    </g>
    <!-- Jazan Refinery left side + smoke plume -->
    <g>
      <path d="M22 76 C12 62 24 44 44 38 C56 35 66 28 74 18 C54 20 32 28 18 46 C10 56 12 69 20 78 Z" fill="#1F2937" opacity="0.82"/>
      <ellipse cx="30" cy="83" rx="16" ry="12" fill="url(#fireGlow)"/>
      <rect x="14" y="78" width="7" height="21" fill="#1E293B"/>
      <rect x="24" y="72" width="6" height="27" fill="#334155"/>
      <rect x="33" y="81" width="14" height="18" fill="#1E293B"/>
      <rect x="49" y="85" width="16" height="14" rx="2" fill="#475569"/>
      <path d="M22 86 Q28 72 34 86 Q30 89 22 86 Z" fill="#FDE047"/>
    </g>
    <!-- Labels -->
    <rect x="6" y="6" width="88" height="15" rx="2" fill="#B4382A"/>
    <text x="50" y="16.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="800" text-anchor="middle">JAZAN HIT · 1 DEAD</text>
    <rect x="114" y="6" width="112" height="15" rx="2" fill="#0EA5E9"/>
    <text x="170" y="16.5" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="8.1" font-weight="800" text-anchor="middle">RIYADH: 2 INTERCEPTED</text>
    <text x="166" y="114" fill="#1E293B" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="700" text-anchor="middle">RIYADH AIR DEFENSE</text>
    <text x="34" y="114" fill="#1E293B" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="700" text-anchor="middle">JAZAN</text>
  </svg>`,

  markets: `<svg viewBox="0 0 232 124" xmlns="http://www.w3.org/2000/svg">
    <rect width="232" height="124" fill="#F3F7FB" rx="4" stroke="#CBD5E1" stroke-width="1"/>
    <!-- Grid lines -->
    <line x1="12" y1="30" x2="220" y2="30" stroke="#DCE6F0" stroke-width="0.8" stroke-dasharray="2 2"/>
    <line x1="12" y1="54" x2="220" y2="54" stroke="#DCE6F0" stroke-width="0.8" stroke-dasharray="2 2"/>
    <line x1="12" y1="78" x2="220" y2="78" stroke="#94A3B8" stroke-width="1"/>
    <!-- Top badges -->
    <rect x="6" y="6" width="110" height="15" rx="2" fill="#1E3A5F"/>
    <text x="61" y="16.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="800" text-anchor="middle">NYSE/NASDAQ CLOSED</text>
    <rect x="122" y="6" width="104" height="15" rx="2" fill="#15803D"/>
    <text x="174" y="16.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="800" text-anchor="middle">BRENT $96.57 (+2%)</text>
    <!-- 5 Relief Rally Bars -->
    <g font-family="Helvetica,Arial,sans-serif" text-anchor="middle">
      <!-- DAX +2.1% -->
      <rect x="16" y="34" width="32" height="44" rx="2" fill="#0F766E"/>
      <text x="32" y="31" fill="#0F766E" font-size="8.5" font-weight="800">+2.1%</text>
      <text x="32" y="88" fill="#0F172A" font-size="8" font-weight="800">DAX</text>
      <!-- FTSE +1.8% -->
      <rect x="57" y="40" width="32" height="38" rx="2" fill="#15803D"/>
      <text x="73" y="37" fill="#15803D" font-size="8.5" font-weight="800">+1.8%</text>
      <text x="73" y="88" fill="#0F172A" font-size="8" font-weight="800">FTSE</text>
      <!-- CAC +1.6% -->
      <rect x="98" y="45" width="32" height="33" rx="2" fill="#16A34A"/>
      <text x="114" y="42" fill="#15803D" font-size="8.5" font-weight="800">+1.6%</text>
      <text x="114" y="88" fill="#0F172A" font-size="8" font-weight="800">CAC</text>
      <!-- HSI +1.19% -->
      <rect x="139" y="53" width="32" height="25" rx="2" fill="#2563EB"/>
      <text x="155" y="50" fill="#1D4ED8" font-size="8.5" font-weight="800">+1.2%</text>
      <text x="155" y="88" fill="#0F172A" font-size="8" font-weight="800">HSI</text>
      <!-- Nikkei +0.86% -->
      <rect x="180" y="60" width="32" height="18" rx="2" fill="#3B82F6"/>
      <text x="196" y="57" fill="#1D4ED8" font-size="8.5" font-weight="800">+0.9%</text>
      <text x="196" y="88" fill="#0F172A" font-size="8" font-weight="800">N225</text>
    </g>
    <!-- Bottom strip -->
    <rect x="0" y="96" width="232" height="28" rx="0" fill="#0F172A"/>
    <text x="116" y="108" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="800" text-anchor="middle">GOLD &gt;$3,600/oz · BTC &gt;$60.5K · KOSPI +0.3%</text>
    <text x="116" y="119" fill="#CBD5E1" font-family="Helvetica,Arial,sans-serif" font-size="7.6" font-weight="700" text-anchor="middle">CHINA REJECTS US SEC. 301 TARIFFS; NO RETALIATION</text>
  </svg>`,

  macys: `<svg viewBox="0 0 232 124" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="stormSky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1E293B"/>
        <stop offset="60%" stop-color="#334155"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
    </defs>
    <rect width="232" height="124" fill="url(#stormSky)" rx="4"/>
    <!-- Driving rain -->
    <g stroke="#93C5FD" stroke-width="1" stroke-opacity="0.55">
      <line x1="20" y1="18" x2="8" y2="42"/><line x1="55" y1="12" x2="43" y2="36"/>
      <line x1="95" y1="20" x2="83" y2="44"/><line x1="190" y1="14" x2="178" y2="38"/>
      <line x1="218" y1="28" x2="206" y2="52"/><line x1="36" y1="54" x2="24" y2="78"/>
      <line x1="175" y1="54" x2="163" y2="78"/>
    </g>
    <!-- Wind gust curves -->
    <path d="M12 46 Q46 38 78 46 T128 40" fill="none" stroke="#E2E8F0" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
    <path d="M18 60 Q58 52 94 60" fill="none" stroke="#CBD5E1" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
    <!-- NYC Skyline silhouette -->
    <g fill="#0F172A">
      <rect x="6" y="78" width="18" height="46"/>
      <rect x="27" y="64" width="16" height="60"/>
      <rect x="46" y="74" width="22" height="50"/>
      <!-- Empire State -->
      <rect x="172" y="54" width="20" height="70"/>
      <rect x="176" y="42" width="12" height="12"/>
      <rect x="180" y="30" width="4" height="12"/>
      <line x1="182" y1="18" x2="182" y2="30" stroke="#0F172A" stroke-width="2"/>
      <rect x="196" y="70" width="16" height="54"/>
      <rect x="214" y="82" width="14" height="42"/>
    </g>
    <!-- Giant tilted Macy's parade star balloon blown sideways -->
    <g transform="translate(128,48) rotate(22)">
      <ellipse cx="0" cy="0" rx="34" ry="24" fill="#DC2626" stroke="#FCA5A5" stroke-width="1.5"/>
      <polygon points="0,-16 4.5,-5 16,-5 6.8,2 10,13 0,6.5 -10,13 -6.8,2 -16,-5 -4.5,-5" fill="#FDE047"/>
      <text x="0" y="20" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7" font-weight="800" text-anchor="middle">100TH</text>
    </g>
    <!-- Taut tether lines -->
    <line x1="106" y1="64" x2="84" y2="104" stroke="#F8FAFC" stroke-width="1.2" stroke-dasharray="2 1"/>
    <line x1="138" y1="71" x2="114" y2="104" stroke="#F8FAFC" stroke-width="1.2" stroke-dasharray="2 1"/>
    <!-- Street base + banner -->
    <rect x="0" y="102" width="232" height="22" fill="#0F172A"/>
    <text x="116" y="116" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="800" text-anchor="middle">1ST DELAY IN 100 YRS → SAT 28 NOV</text>
    <rect x="6" y="6" width="96" height="15" rx="2" fill="#F59E0B"/>
    <text x="54" y="16.5" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="800" text-anchor="middle">50–60 MPH GUSTS</text>
  </svg>`,

  ukeu: `<svg viewBox="0 0 232 124" xmlns="http://www.w3.org/2000/svg">
    <rect width="232" height="124" fill="#EEF4F3" rx="4" stroke="#CBD5E1" stroke-width="1"/>
    <!-- Left panel: UK-EU Reset Treaty -->
    <rect x="0" y="0" width="136" height="124" fill="#173A5E" rx="4"/>
    <rect x="128" y="0" width="104" height="124" fill="#EFECE4"/>
    <!-- Big Ben silhouette -->
    <g fill="#E2E8F0">
      <rect x="14" y="54" width="20" height="52"/>
      <polygon points="14,54 24,34 34,54"/>
      <circle cx="24" cy="64" r="6" fill="#FDE047"/>
      <line x1="24" y1="64" x2="24" y2="60" stroke="#0F172A" stroke-width="1.2"/>
      <line x1="24" y1="64" x2="27" y2="64" stroke="#0F172A" stroke-width="1.2"/>
    </g>
    <!-- EU Stars ring -->
    <g transform="translate(100,66)">
      <circle r="19" fill="#1D4ED8" stroke="#FDE047" stroke-width="1.5" stroke-dasharray="3 3"/>
      <text x="0" y="3.5" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="900" text-anchor="middle">EU</text>
    </g>
    <!-- Bridge connecting UK & EU -->
    <path d="M35 66 Q58 50 80 66" fill="none" stroke="#38BDF8" stroke-width="3"/>
    <rect x="28" y="76" width="76" height="15" rx="2" fill="#0EA5E9"/>
    <text x="66" y="86.5" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="800" text-anchor="middle">ETS + SPS BILL</text>
    <text x="66" y="20" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.5" font-weight="800" text-anchor="middle">UK–EU RESET TEXTS</text>
    <!-- Right panel: 100k Strategic Reserve Letter -->
    <g transform="translate(142,26)">
      <rect x="0" y="8" width="76" height="50" rx="3" fill="#FFFFFF" stroke="#475569" stroke-width="1.5"/>
      <polyline points="0,8 38,34 76,8" fill="none" stroke="#475569" stroke-width="1.5"/>
      <circle cx="38" cy="34" r="8" fill="#B4382A"/>
      <text x="38" y="37" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="6.5" font-weight="800" text-anchor="middle">MoD</text>
    </g>
    <rect x="136" y="92" width="88" height="24" rx="2" fill="#1F2937"/>
    <text x="180" y="103" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="800" text-anchor="middle">100K VETERANS</text>
    <text x="180" y="113" fill="#E2E8F0" font-family="Helvetica,Arial,sans-serif" font-size="7" font-weight="700" text-anchor="middle">1ST SINCE COLD WAR</text>
    <text x="180" y="19" fill="#1F2937" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="800" text-anchor="middle">UK RESERVE</text>
  </svg>`
};

// Bespoke Secondary Card SVGs (78x94 viewBox)
const CARD_SVGS = {
  kuwait: `<svg viewBox="0 0 78 94" xmlns="http://www.w3.org/2000/svg">
    <rect width="78" height="94" rx="3" fill="#1B263B"/>
    <path d="M0 74 L78 74 L78 94 L0 94 Z" fill="#C9A878"/>
    <!-- Radar dome -->
    <path d="M22 74 A16 16 0 0 1 54 74 Z" fill="#E2E8F0"/>
    <rect x="18" y="74" width="40" height="7" fill="#475569"/>
    <!-- Drone approaching -->
    <polygon points="10,20 28,27 16,32" fill="#F87171"/>
    <line x1="25" y1="28" x2="43" y2="54" stroke="#FB7185" stroke-width="1.6" stroke-dasharray="3 2"/>
    <polygon points="43,46 46,52 52,55 46,58 43,64 40,58 34,55 40,52" fill="#FDE047"/>
    <!-- Italian tricolor bar -->
    <rect x="6" y="8" width="8" height="10" fill="#16A34A"/>
    <rect x="14" y="8" width="8" height="10" fill="#FFFFFF"/>
    <rect x="22" y="8" width="8" height="10" fill="#DC2626"/>
    <text x="39" y="88" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="7.5" font-weight="800" text-anchor="middle">2 KILLED</text>
  </svg>`,

  kyiv: `<svg viewBox="0 0 78 94" xmlns="http://www.w3.org/2000/svg">
    <rect width="78" height="94" rx="3" fill="#16325B"/>
    <rect x="0" y="68" width="78" height="26" fill="#EAB308"/>
    <!-- Power pylon -->
    <g stroke="#F8FAFC" stroke-width="1.6" fill="none">
      <line x1="39" y1="16" x2="26" y2="68"/>
      <line x1="39" y1="16" x2="52" y2="68"/>
      <line x1="20" y1="30" x2="58" y2="30"/>
      <line x1="24" y1="45" x2="54" y2="45"/>
      <line x1="30" y1="58" x2="48" y2="58"/>
    </g>
    <!-- Red warning bolt -->
    <polygon points="56,10 47,26 54,26 48,40 64,22 57,22" fill="#EF4444" stroke="#FFFFFF" stroke-width="0.8"/>
    <text x="39" y="83" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="900" text-anchor="middle">GRID ALERT</text>
  </svg>`,

  bok: `<svg viewBox="0 0 78 94" xmlns="http://www.w3.org/2000/svg">
    <rect width="78" height="94" rx="3" fill="#F8FAFC" stroke="#CBD5E1"/>
    <rect x="0" y="0" width="78" height="20" fill="#8A4F16"/>
    <text x="39" y="13" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="800" text-anchor="middle">BOK RATE</text>
    <!-- Stepped rate staircase -->
    <polyline points="8,72 22,72 22,60 38,60 38,48 54,48 54,34 70,34" fill="none" stroke="#B4382A" stroke-width="3"/>
    <circle cx="70" cy="34" r="3.5" fill="#B4382A"/>
    <text x="42" y="29" fill="#B4382A" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="900" text-anchor="middle">3.25%</text>
    <text x="39" y="86" fill="#334155" font-family="Helvetica,Arial,sans-serif" font-size="7.5" font-weight="800" text-anchor="middle">+25 BPS (5–2)</text>
  </svg>`,

  ebola: `<svg viewBox="0 0 78 94" xmlns="http://www.w3.org/2000/svg">
    <rect width="78" height="94" rx="3" fill="#3B1219"/>
    <!-- Stylized DRC polygon -->
    <path d="M22,22 L46,18 L58,32 L54,58 L40,66 L26,56 L18,40 Z" fill="#7F1D1D" stroke="#FCA5A5" stroke-width="1.2"/>
    <circle cx="46" cy="36" r="8" fill="#EF4444" opacity="0.7"/>
    <circle cx="46" cy="36" r="3.5" fill="#FEF08A"/>
    <circle cx="36" cy="46" r="5" fill="#EF4444" opacity="0.6"/>
    <!-- Medical cross -->
    <rect x="8" y="8" width="12" height="4" fill="#FFFFFF"/>
    <rect x="12" y="4" width="4" height="12" fill="#FFFFFF"/>
    <text x="39" y="80" fill="#FEF08A" font-family="Helvetica,Arial,sans-serif" font-size="9.5" font-weight="900" text-anchor="middle">12,021</text>
    <text x="39" y="90" fill="#FECACA" font-family="Helvetica,Arial,sans-serif" font-size="7" font-weight="700" text-anchor="middle">5,904 DEAD</text>
  </svg>`,

  latam: `<svg viewBox="0 0 78 94" xmlns="http://www.w3.org/2000/svg">
    <rect width="78" height="94" rx="3" fill="#F5F0FA" stroke="#D8C8EA"/>
    <!-- Brazil top-right -->
    <path d="M22,14 L56,16 L66,34 L50,52 L32,46 L20,30 Z" fill="#15803D"/>
    <polygon points="43,24 53,33 43,42 33,33" fill="#FACC15"/>
    <!-- Argentina bottom-left -->
    <path d="M24,52 L42,56 L36,80 L24,84 L18,68 Z" fill="#38BDF8"/>
    <circle cx="30" cy="68" r="3.5" fill="#FACC15"/>
    <!-- Red diplomatic rupture line -->
    <line x1="10" y1="54" x2="68" y2="46" stroke="#DC2626" stroke-width="3"/>
    <rect x="10" y="76" width="58" height="13" rx="2" fill="#6B3E8C"/>
    <text x="39" y="85" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7" font-weight="800" text-anchor="middle">ENVOY PULLED</text>
  </svg>`,

  cjeu: `<svg viewBox="0 0 78 94" xmlns="http://www.w3.org/2000/svg">
    <rect width="78" height="94" rx="3" fill="#E6F4F1" stroke="#99D5C9"/>
    <!-- Rolling hills -->
    <path d="M0 74 Q24 62 46 72 T78 68 L78 94 L0 94 Z" fill="#65A30D"/>
    <!-- Wind turbine -->
    <line x1="39" y1="36" x2="39" y2="74" stroke="#0F172A" stroke-width="2.5"/>
    <g transform="translate(39,36)" stroke="#0F766E" stroke-width="2.6" stroke-linecap="round">
      <line x1="0" y1="0" x2="0" y2="-22"/>
      <line x1="0" y1="0" x2="19" y2="11"/>
      <line x1="0" y1="0" x2="-19" y2="11"/>
      <circle r="3" fill="#0F172A" stroke="none"/>
    </g>
    <rect x="6" y="77" width="66" height="13" rx="2" fill="#1F5E5B"/>
    <text x="39" y="86" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.2" font-weight="800" text-anchor="middle">CJEU C-325/25</text>
  </svg>`,

  space: `<svg viewBox="0 0 78 94" xmlns="http://www.w3.org/2000/svg">
    <rect width="78" height="94" rx="3" fill="#0B132B"/>
    <!-- Stars -->
    <circle cx="14" cy="14" r="1" fill="#FFF"/><circle cx="64" cy="18" r="1.2" fill="#FFF"/>
    <circle cx="52" cy="10" r="0.9" fill="#FFF"/><circle cx="22" cy="34" r="0.9" fill="#FFF"/>
    <!-- Earth limb -->
    <path d="M0 74 Q39 58 78 74 L78 94 L0 94 Z" fill="#1D4ED8"/>
    <path d="M0 74 Q39 58 78 74" fill="none" stroke="#38BDF8" stroke-width="2"/>
    <!-- ISS Solar panels + Progress 97 docking -->
    <g transform="translate(36,30)">
      <rect x="-24" y="-8" width="14" height="5" fill="#F59E0B"/>
      <rect x="-24" y="3" width="14" height="5" fill="#F59E0B"/>
      <rect x="10" y="-8" width="14" height="5" fill="#F59E0B"/>
      <rect x="10" y="3" width="14" height="5" fill="#F59E0B"/>
      <rect x="-10" y="-3" width="20" height="6" rx="1" fill="#E2E8F0"/>
      <line x1="0" y1="3" x2="0" y2="12" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="2 1"/>
      <circle cx="0" cy="16" r="3.5" fill="#F8FAFC"/>
    </g>
    <!-- Electron #101 launch arc -->
    <path d="M62 72 Q66 54 70 42" fill="none" stroke="#F97316" stroke-width="1.8"/>
    <polygon points="70,38 67,45 73,45" fill="#FFFFFF"/>
    <text x="39" y="86" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.2" font-weight="800" text-anchor="middle">ISS + NZ #101</text>
  </svg>`,

  sport: `<svg viewBox="0 0 78 94" xmlns="http://www.w3.org/2000/svg">
    <rect width="78" height="94" rx="3" fill="#1E293B"/>
    <!-- Top half: 4x3 mini chessboard -->
    <g transform="translate(9,7)">
      <rect x="0" y="0" width="60" height="36" fill="#F8FAFC"/>
      <rect x="0" y="0" width="15" height="12" fill="#334155"/><rect x="30" y="0" width="15" height="12" fill="#334155"/>
      <rect x="15" y="12" width="15" height="12" fill="#334155"/><rect x="45" y="12" width="15" height="12" fill="#334155"/>
      <rect x="0" y="24" width="15" height="12" fill="#334155"/><rect x="30" y="24" width="15" height="12" fill="#334155"/>
      <rect x="10" y="9" width="40" height="18" rx="2" fill="#0F172A" opacity="0.9"/>
      <text x="30" y="21.5" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="900" text-anchor="middle">1½–1½</text>
    </g>
    <!-- Bottom half: NFL Thanksgiving scoreboard -->
    <rect x="6" y="48" width="66" height="40" rx="2" fill="#14532D" stroke="#4ADE80" stroke-width="1"/>
    <text x="39" y="59" fill="#86EFAC" font-family="Helvetica,Arial,sans-serif" font-size="6.8" font-weight="800" text-anchor="middle">NFL THANKSGIVING</text>
    <text x="39" y="69" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="800" text-anchor="middle">CHI 39–35 DET</text>
    <text x="39" y="78" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="800" text-anchor="middle">PHI 39–38 DAL</text>
    <text x="39" y="86" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="800" text-anchor="middle">BUF 13–10 KC</text>
  </svg>`
};

// World Map Pins (placed cleanly across 552x150 map canvas with zero overlap)
const MAP_PINS = [
  { n: 34, x: 92,  y: 36, r: 'NA' },  // Canada
  { n: 3,  x: 136, y: 52, r: 'NA' },  // NYC Macy's
  { n: 12, x: 112, y: 61, r: 'NA' },  // NFL US
  { n: 35, x: 146, y: 100, r: 'LA' }, // Colombia/Peru
  { n: 9,  x: 174, y: 125, r: 'LA' }, // Brazil/Argentina
  { n: 4,  x: 249, y: 38, r: 'EU' },  // UK
  { n: 10, x: 269, y: 44, r: 'EU' },  // EU/CJEU
  { n: 15, x: 280, y: 56, r: 'EU' },  // Switzerland FIFA/Chess
  { n: 6,  x: 312, y: 44, r: 'EU' },  // Ukraine
  { n: 31, x: 242, y: 82, r: 'AF' },  // Senegal
  { n: 30, x: 274, y: 89, r: 'AF' },  // Nigeria
  { n: 8,  x: 302, y: 104, r: 'AF' }, // DRC Ebola
  { n: 32, x: 298, y: 135, r: 'AF' }, // South Africa
  { n: 33, x: 306, y: 74, r: 'NF' },  // Egypt/Sudan
  { n: 13, x: 324, y: 62, r: 'ME' },  // Gaza/Lebanon
  { n: 5,  x: 348, y: 63, r: 'ME' },  // Kuwait
  { n: 1,  x: 342, y: 80, r: 'ME' },  // Saudi Riyadh/Jazan
  { n: 28, x: 378, y: 48, r: 'CA' },  // Kyrgyzstan/Uzbekistan
  { n: 25, x: 382, y: 66, r: 'SA' },  // Pakistan
  { n: 24, x: 398, y: 80, r: 'SA' },  // India
  { n: 2,  x: 438, y: 58, r: 'EA' },  // China/Global markets
  { n: 21, x: 428, y: 86, r: 'EA' },  // Thailand
  { n: 22, x: 446, y: 104, r: 'EA' }, // Indonesia
  { n: 7,  x: 468, y: 54, r: 'EA' },  // South Korea
  { n: 19, x: 488, y: 60, r: 'EA' },  // Japan Kyoto
  { n: 27, x: 478, y: 128, r: 'OC' }, // Australia
  { n: 11, x: 522, y: 138, r: 'OC' }, // NZ Rocket Lab / Space
];

const HERO_CARDS = [
  {
    n: 1, r: 'ME', field: 'CONFLICT · ENERGY',
    title: 'Gulf Escalation: Riyadh Missiles Intercepted, Jazan Refinery Hit',
    body: 'Saudi coalition downs 2 Houthi ballistic missiles over Riyadh; strike hits Jazan refinery, killing 1 Nepali worker and halting units.',
    svg: HERO_SVGS.gulf,
  },
  {
    n: 2, r: 'GL', field: 'MARKETS · TRADE',
    title: 'Global Relief Rally on US Holiday; China Rejects Tariff Plan',
    body: 'NYSE closed for Thanksgiving. DAX +2.1%, FTSE +1.8%, HSI +1.2%, Nikkei +0.9%. Brent $96.57 (+2%). China rejects US Sec. 301 plan.',
    svg: HERO_SVGS.markets,
  },
  {
    n: 3, r: 'NA', field: 'CLIMATE · CULTURE',
    title: 'East Coast Storm Delays 100th Macy’s Parade for First Time',
    body: '50–60 mph gusts, heavy rain and Mid-Atlantic power outages force NYC to move the centennial parade to Saturday 28 Nov.',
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
    body: 'After overnight Kyiv strikes, Zelensky warns of larger grid assault; in BBC interview slams calling Putin "my friend."',
    svg: CARD_SVGS.kyiv,
  },
  {
    n: 7, r: 'EA', field: 'CENTRAL BANKS',
    title: 'Bank of Korea Hikes Rate to 3.25% (5–2)',
    body: 'Third hike of 2026 to 2-yr high on inflation & AI-chip exports; KOSPI trims rally to +0.29% (4,711).',
    svg: CARD_SVGS.bok,
  },
  {
    n: 8, r: 'AF', field: 'PUBLIC HEALTH',
    title: 'DRC Bundibugyo Ebola Tops 12,021 Cases',
    body: 'Health institute confirms 12,021 cases & 5,904 deaths across 8 provinces as conflict hampers containment.',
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
    body: 'CJEU (C-325/25, Eneco Wind) rules EU emergency green-energy priority overrides local heritage blocks.',
    svg: CARD_SVGS.cjeu,
  },
  {
    n: 11, r: 'OC', field: 'SPACEFLIGHT',
    title: 'Progress 97 Docks at ISS; Rocket Lab #101',
    body: 'Progress 97 docks at ISS (12:08Z, 3t cargo); Electron #101 launches Synspective SAR sat from NZ (19:15 EST).',
    svg: CARD_SVGS.space,
  },
  {
    n: 12, r: 'EU', field: 'WORLD SPORT',
    title: 'World Chess G3 Drawn; NFL Thanksgiving',
    body: 'Geneva: Gukesh & Sindarov draw 60-move Game 3 (1½–1½). NFL: Bears 39–35, Eagles 39–38, Bills 13–10.',
    svg: CARD_SVGS.sport,
  },
];

// 24 balanced ledger items (4 columns x 6 rows = 36 total verified dated stories!)
const LEDGER = [
  // Col 1 (Middle East & Europe)
  { n: 13, r: 'ME', head: 'Gaza Strike:', text: 'Israeli airstrike in Deir al-Balah kills senior Hamas politburo member Khaled Abu Nada & 8 others.' },
  { n: 14, r: 'ME', head: 'Lebanon Front:', text: 'Israeli airstrikes hit Hezbollah sites in Beqaa Valley (Jenta) & southern Lebanon despite truce.' },
  { n: 15, r: 'EU', head: 'FIFA Cyberattack:', text: 'FIFA confirms breach exposing limited internal business & personal data after hacker claim.' },
  { n: 16, r: 'EU', head: 'UK BBC Inquiry:', text: 'Antisemitism adviser Lord John Mann opens formal BBC probe after staff whistleblower accounts.' },
  { n: 17, r: 'EU', head: 'German Court:', text: 'OLG Frankfurt (1 U 51/25) rules post-Brexit English Part 26A debt plans bind German creditors.' },
  { n: 18, r: 'EU', head: 'EU Sabotage Risk:', text: 'IISS warns Russian-directed rail & energy sabotage raises mass-casualty risk across Europe.' },
  // Col 2 (East, SE & South Asia)
  { n: 19, r: 'EA', head: 'ASEAN+3 Kyoto:', text: 'China, Japan, Korea & ASEAN finance deputies launch cross-border digital payments working group.' },
  { n: 20, r: 'EA', head: 'China–ADB Talks:', text: 'Premier Li Qiang meets ADB Pres. Masato Kanda in Beijing, pledging regional economic stability.' },
  { n: 21, r: 'EA', head: 'Bangkok Refinery:', text: 'Blast & fire at Bangchak Phra Khanong refinery (07:45Z) injures 9 and halts production units.' },
  { n: 22, r: 'EA', head: 'West Java Mine:', text: 'Flooded illegal gold mine toll in Bogor, Indonesia climbs to at least 13 dead with 13 missing.' },
  { n: 23, r: 'EA', head: 'AI Chip Curbs:', text: 'US compute curbs & anti-distillation delay Chinese AI models; ChipAgents & Renesas expand globally.' },
  { n: 24, r: 'SA', head: 'India 26 Nov:', text: 'Marks Constitution Day & 18th 26/11 tribute; World Bank approves $500M UPLIFT infra financing.' },
  // Col 3 (South Asia, Oceania & Central Asia)
  { n: 25, r: 'SA', head: 'Pakistan Polio:', text: 'NEOC confirms 10th wild poliovirus case of 2026 in Karak, KP—the district’s first in six years.' },
  { n: 26, r: 'SA', head: 'Asia Cup Cricket:', text: 'Rising Stars SF (Doha): Sri Lanka A beats India A by 8 wickets chasing 318 to reach final.' },
  { n: 27, r: 'OC', head: 'Australia & Pacific:', text: 'Parliament passes FTA Consultation Bill 2026 & reviews Fiji pact; Sydney battles fire ant outbreak.' },
  { n: 28, r: 'CA', head: 'Kyrgyzstan Grid:', text: 'Bishkek advances Qingdao talks to import Chinese electricity by Dec 2027 to curb winter deficits.' },
  { n: 29, r: 'CA', head: 'Central Asia UN:', text: 'Tashkent hosts regional climate early-warning forum; Bishkek launches EU–UN “CHANGE” gender pact.' },
  { n: 30, r: 'AF', head: 'Nigeria Drug Raid:', text: 'NDLEA busts Enugu meth lab, seizing 1,512 kg ($227M) & arresting 5 Mexican specialists plus 1 local.' },
  // Col 4 (Africa, Americas & Europe Sport)
  { n: 31, r: 'AF', head: 'Senegal Standoff:', text: 'Assembly votes 128–9 against Pres. Faye’s decree enacting rejected 2026 budget, stalling $2.2B IMF.' },
  { n: 32, r: 'AF', head: 'South Africa PPI:', text: 'Oct producer inflation jumps to 8.1% (from 6.2%) on fuel; Pres. Ramaphosa meets PEAC on growth.' },
  { n: 33, r: 'NF', head: 'Egypt & Sudan:', text: 'Central banks sign Cairo trade-settlement MOU; IOM reports 383,000+ displaced in Sudan’s Kordofan.' },
  { n: 34, r: 'NA', head: 'Canada Bill C-43:', text: 'Ottawa tables Budget bill with $50B earthquake insurance facility; coastal floods hit BC homes.' },
  { n: 35, r: 'LA', head: 'Colombia–Peru Gas:', text: 'GEB & Cálidda sign MINEM pact bringing natural gas to 15 Peruvian cities (1.2M+ residents).' },
  { n: 36, r: 'EU', head: 'UEFA Europa MD5:', text: 'AC Milan 4–2 Olympiacos, Juventus 4–1 Omonia, Crystal Palace 2–1 Sociedad, Marseille 1–0 Levski.' },
];

const TIMELINE = [
  { t: '01:00Z', label: 'Seoul: Bank of Korea hikes rate +25 bps to 3.25% (5–2)' },
  { t: '07:45Z', label: 'Bangkok: Bangchak Phra Khanong refinery blast injures 9' },
  { t: '08:30Z', label: 'Luxembourg: CJEU C-325/25 backs wind power priority' },
  { t: '11:00Z', label: 'London: UK tables European Partnership Bill & EU texts' },
  { t: '12:08Z', label: 'Orbit: Roscosmos Progress 97 docks at ISS (3t cargo)' },
  { t: '14:00Z', label: 'Geneva: Gukesh & Sindarov draw Chess Game 3 (1½–1½)' },
  { t: '17:30Z', label: 'US: Thanksgiving NFL tripleheader; Macy’s delayed to Sat' },
  { t: '00:15Z*', label: 'NZ (19:15 EST Thu): Rocket Lab Electron #101 orbits SAR' },
];

function buildWorldMapSvg() {
  const pinsSvg = MAP_PINS.map(p => {
    const col = REGIONS[p.r].color;
    return `<g transform="translate(${p.x},${p.y})">
      <circle r="7.5" fill="${col}" stroke="#FFFFFF" stroke-width="1.3"/>
      <text y="2.8" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.5" font-weight="800" text-anchor="middle">${p.n}</text>
    </g>`;
  }).join('');

  return `<svg viewBox="0 0 552 150" style="width:100%;height:150px;display:block;" xmlns="http://www.w3.org/2000/svg">
    <rect width="552" height="150" fill="#D9E6F0" rx="3"/>
    <!-- Subtle graticule -->
    <g stroke="#B8CDE0" stroke-width="0.6" stroke-dasharray="2 3">
      <line x1="0" y1="40" x2="552" y2="40"/>
      <line x1="0" y1="79" x2="552" y2="79"/>
      <line x1="0" y1="118" x2="552" y2="118"/>
      <line x1="138" y1="0" x2="138" y2="158"/>
      <line x1="276" y1="0" x2="276" y2="158"/>
      <line x1="414" y1="0" x2="414" y2="158"/>
    </g>
    <!-- Clean stylized world landmass silhouettes -->
    <g fill="#EBE3D0" stroke="#A69C86" stroke-width="0.8" stroke-linejoin="round">
      <!-- North America -->
      <path d="M22,26 L56,18 L94,20 L128,28 L152,38 L146,56 L124,68 L108,80 L118,90 L108,92 L94,80 L84,68 L62,58 L42,46 Z"/>
      <!-- Greenland -->
      <path d="M162,12 L192,10 L198,26 L174,34 L160,24 Z"/>
      <!-- South America -->
      <path d="M126,92 L154,94 L182,108 L194,122 L176,144 L158,154 L148,144 L142,122 L126,104 Z"/>
      <!-- Europe -->
      <path d="M248,32 L274,24 L308,22 L328,34 L322,52 L296,58 L272,58 L254,54 L246,44 Z"/>
      <!-- UK/Ireland -->
      <path d="M246,38 L254,36 L256,48 L246,48 Z"/>
      <!-- Africa -->
      <path d="M246,66 L282,62 L314,68 L334,84 L326,108 L314,132 L294,142 L278,128 L270,104 L248,96 L238,80 Z"/>
      <!-- Madagascar -->
      <path d="M336,118 L342,116 L340,130 L334,128 Z"/>
      <!-- Middle East & Asia -->
      <path d="M320,56 L346,58 L360,72 L346,84 L330,78 Z"/>
      <path d="M318,24 L388,18 L466,22 L512,34 L498,54 L474,64 L452,82 L428,90 L414,74 L396,90 L382,76 L356,68 L328,54 Z"/>
      <!-- Japan -->
      <path d="M484,52 L496,54 L492,68 L482,66 Z"/>
      <!-- SE Asia / Indonesia -->
      <path d="M428,96 L464,102 L472,110 L438,108 Z"/>
      <path d="M462,84 L472,86 L470,96 L460,94 Z"/>
      <!-- Australia -->
      <path d="M448,118 L488,116 L504,128 L496,144 L466,144 L448,134 Z"/>
      <!-- New Zealand -->
      <path d="M518,136 L528,138 L524,150 L514,148 Z"/>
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
    background: #FAF7F0;
    color: #111827;
    font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  /* MASTHEAD */
  .masthead {
    height: 62px;
    background: #0F172A;
    color: #FFFFFF;
    border-radius: 5px;
    padding: 7px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 3px solid #D97706;
  }
  .mast-left {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .mast-kicker {
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 1.5px;
    color: #FBBF24;
    text-transform: uppercase;
  }
  .mast-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 27px;
    font-weight: 900;
    letter-spacing: -0.3px;
    line-height: 1.05;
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
    font-size: 9px;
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
    background: #FFFFFF;
    border: 1px solid #D6CFC2;
    border-top: 3px solid var(--rc);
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
    letter-spacing: 0.4px;
    color: var(--rc);
    background: var(--rbg);
    padding: 1.5px 5px;
    border-radius: 2px;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .field-tag {
    font-size: 7.5px;
    font-weight: 700;
    color: #64748B;
    text-transform: uppercase;
    letter-spacing: 0.3px;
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
    font-size: 12.6px;
    font-weight: 800;
    line-height: 1.15;
    color: #0F172A;
  }
  .hero-body {
    font-size: 9.1px;
    line-height: 1.24;
    color: #334155;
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
    background: #FFFFFF;
    border: 1px solid #D6CFC2;
    border-left: 3px solid var(--rc);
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
    font-size: 10.9px;
    font-weight: 800;
    line-height: 1.13;
    color: #0F172A;
  }
  .sec-body {
    font-size: 8.5px;
    line-height: 1.21;
    color: #334155;
  }

  /* MIDDLE BAND: WORLD MAP + TIMELINE + DATE AUDIT */
  .mid-row {
    display: grid;
    grid-template-columns: 564px 1fr;
    gap: 8px;
    height: 184px;
  }
  .panel {
    background: #FFFFFF;
    border: 1px solid #D6CFC2;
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
    border-bottom: 1px solid #E5E0D5;
    padding-bottom: 3px;
  }
  .panel-title {
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 0.7px;
    color: #0F172A;
    text-transform: uppercase;
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    font-size: 7.4px;
    font-weight: 800;
  }
  .leg-item {
    display: inline-flex;
    align-items: center;
    gap: 2.5px;
    color: #334155;
  }
  .leg-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    display: inline-block;
  }
  .right-stack {
    display: flex;
    flex-direction: column;
    gap: 5px;
    height: 184px;
  }
  .timeline-box {
    flex: 1;
    background: #FFFFFF;
    border: 1px solid #D6CFC2;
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
    color: #1E293B;
  }
  .tl-time {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 7.8px;
    font-weight: 800;
    color: #1E4E79;
    background: #E6F0F8;
    padding: 0.5px 4px;
    border-radius: 2px;
    min-width: 44px;
    text-align: center;
    flex-shrink: 0;
  }
  .audit-box {
    height: 55px;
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
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }
  .audit-text {
    font-size: 8px;
    line-height: 1.24;
    color: #78350F;
  }

  /* BOTTOM LEDGER */
  .ledger-box {
    flex: 1;
    background: #FFFFFF;
    border: 1px solid #D6CFC2;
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
    gap: 2.5px;
  }
  .l-item {
    display: flex;
    align-items: flex-start;
    gap: 4px;
    font-size: 8.3px;
    line-height: 1.18;
    color: #1F2937;
    border-bottom: 0.5px solid #EFECE4;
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
    font-weight: 800;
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
        <span class="pill">10 REGIONS</span>
        <span class="pill">16 FIELDS</span>
        <span class="pill">00:00–23:59 UTC</span>
      </div>
      <div class="mast-sub">US Markets Closed (Thanksgiving) · Multi-source verified · Claims clearly labelled</div>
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
        <span class="panel-title">GLOBAL STORY MAP (26 NOV 2026)</span>
        <div class="legend">
          <span class="leg-item"><i class="leg-dot" style="background:#24588A"></i>N.Am</span>
          <span class="leg-item"><i class="leg-dot" style="background:#6B3E8C"></i>LatAm</span>
          <span class="leg-item"><i class="leg-dot" style="background:#1F5E5B"></i>Eur</span>
          <span class="leg-item"><i class="leg-dot" style="background:#B4382A"></i>ME</span>
          <span class="leg-item"><i class="leg-dot" style="background:#2E6A3E"></i>Africa</span>
          <span class="leg-item"><i class="leg-dot" style="background:#4B5B7C"></i>C.Asia</span>
          <span class="leg-item"><i class="leg-dot" style="background:#9E3D58"></i>S.Asia</span>
          <span class="leg-item"><i class="leg-dot" style="background:#8A4F16"></i>E/SE Asia</span>
          <span class="leg-item"><i class="leg-dot" style="background:#166B8A"></i>Oceania</span>
        </div>
      </div>
      ${buildWorldMapSvg()}
    </div>
    <div class="right-stack">
      <div class="timeline-box">
        <div class="panel-hdr">
          <span class="panel-title">CHRONOLOGICAL UTC TIMELINE · 26 NOV 2026</span>
          <span style="font-size:7.6px;font-weight:700;color:#64748B">*Thu evening EST</span>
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

// Optimize PNG cleanly via Python PIL (palette-free crisp lossless PNG or quantized if > 1 MiB) and generate 300x300 preview
execFileSync('python3', ['-c', `
from PIL import Image
im = Image.open(${JSON.stringify(rawPngPath)}).convert('RGB')
assert im.size == (1024, 1024), f'Unexpected size: {im.size}'
im.save(${JSON.stringify(outPngPath)}, 'PNG', optimize=True, compress_level=9)
import os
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
