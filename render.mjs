// V4 Authoritative Broadsheet Front Page — Thursday, 26 November 2026 (1024x1024)
// Print-editorial palette, 4 large hero scenes + 8 crisp single-subject secondary scenes (12 bespoke artworks),
// high-craft cartographic world map, strictly ascending UTC timeline, zero-overlap pre-26 Nov date audit,
// and a clean 4x6 broadsheet ledger (36 independently verified dated stories across 9 regions & 16 fields).

import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(fileURLToPath(import.meta.url));
const scratchDir = join(rootDir, '..', 'build');
mkdirSync(scratchDir, { recursive: true });

// Dignified, cohesive print-editorial 9-region palette (muted archival inks, zero neon SaaS clutter)
const REGIONS = {
  NA: { label: 'N. AMERICA',   short: 'N.Am',    color: '#1C446E', bg: '#E7EFF6' },
  LA: { label: 'LATIN AM.',    short: 'LatAm',   color: '#5B3278', bg: '#F2ECF7' },
  EU: { label: 'EUROPE',       short: 'Eur',     color: '#185A55', bg: '#E6F2F1' },
  ME: { label: 'MIDDLE EAST',  short: 'ME',      color: '#9F2323', bg: '#FBECEC' },
  AF: { label: 'AFRICA',       short: 'Africa',  color: '#25603B', bg: '#E8F3EC' },
  CA: { label: 'CENTRAL ASIA', short: 'C.Asia',  color: '#49586B', bg: '#EDF1F5' },
  SA: { label: 'SOUTH ASIA',   short: 'S.Asia',  color: '#91254E', bg: '#F9EBF0' },
  EA: { label: 'E. & SE ASIA', short: 'E/SE',    color: '#965115', bg: '#F9F0E5' },
  OC: { label: 'OCEANIA',      short: 'Oceania', color: '#145D80', bg: '#E6F1F7' },
};
const GLOBAL_STYLE = { label: 'GLOBAL', color: '#152338', bg: '#E7ECF3' };

// 4 High-Craft Hero Editorial Illustrations (232x124 viewBox — bold 300px-legible visuals & clean callouts)
const HERO_SVGS = {
  gulf: `<svg viewBox="0 0 232 124" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0D1B2E"/><stop offset="62%" stop-color="#1D3654"/><stop offset="100%" stop-color="#4A3D46"/>
      </linearGradient>
      <radialGradient id="bGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFFFFF"/><stop offset="38%" stop-color="#FDE047"/>
        <stop offset="76%" stop-color="#F97316" stop-opacity="0.65"/><stop offset="100%" stop-color="#EF4444" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="jFire" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#FEF08A"/><stop offset="48%" stop-color="#F97316"/><stop offset="100%" stop-color="#DC2626" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="232" height="124" fill="url(#gSky)" rx="2"/>
    <path d="M104 29 A6 6 0 1 1 110 22 A4.8 4.8 0 1 0 104 29 Z" fill="#FDE68A" opacity="0.8"/>
    <circle cx="166" cy="96" r="24" fill="none" stroke="#7DD3FC" stroke-opacity="0.32" stroke-width="0.9" stroke-dasharray="3 2"/>
    <circle cx="166" cy="96" r="46" fill="none" stroke="#7DD3FC" stroke-opacity="0.22" stroke-width="0.9" stroke-dasharray="3 2"/>
    <path d="M0 95 Q55 88 115 95 T232 92 L232 124 L0 124 Z" fill="#C9A878"/>
    <path d="M0 103 Q85 97 165 104 T232 101 L232 124 L0 124 Z" fill="#A68252"/>
    <!-- Riyadh Skyline -->
    <g fill="#0E172A">
      <rect x="122" y="79" width="9" height="18"/>
      <polygon points="135,97 141,62 147,97"/><circle cx="141" cy="70" r="2.2" fill="#38BDF8"/>
      <rect x="150" y="73" width="10" height="24"/>
      <path d="M163 97 L163 50 L168 50 Q173 62 178 50 L183 50 L183 97 Z"/>
      <path d="M167.5 50 Q173 64 178.5 50 Z" fill="#1D3654"/>
      <rect x="187" y="70" width="11" height="27"/><rect x="201" y="78" width="9" height="19"/><rect x="213" y="83" width="11" height="14"/>
    </g>
    <g fill="#FDE68A" opacity="0.72">
      <rect x="153" y="77" width="2" height="2"/><rect x="153" y="83" width="2" height="2"/>
      <rect x="190" y="75" width="2" height="2"/><rect x="194" y="81" width="2" height="2"/>
      <rect x="166" y="72" width="2" height="12"/><rect x="178" y="72" width="2" height="12"/>
    </g>
    <path d="M40 88 Q88 19 134 37" fill="none" stroke="#FB7185" stroke-width="2.1" stroke-dasharray="4 2"/>
    <path d="M56 90 Q112 23 158 30" fill="none" stroke="#FB7185" stroke-width="2.1" stroke-dasharray="4 2"/>
    <path d="M164 96 Q150 66 134 37" fill="none" stroke="#7DD3FC" stroke-width="1.9"/>
    <path d="M170 96 Q165 62 158 30" fill="none" stroke="#7DD3FC" stroke-width="1.9"/>
    <circle cx="134" cy="37" r="14" fill="url(#bGlow)"/>
    <polygon points="134,28 136.5,34.5 143,37 136.5,39.5 134,46 131.5,39.5 125,37 131.5,34.5" fill="#FEF08A"/>
    <circle cx="158" cy="30" r="13" fill="url(#bGlow)"/>
    <polygon points="158,22 160.2,27.8 166,30 160.2,32.2 158,38 155.8,32.2 150,30 155.8,27.8" fill="#FEF08A"/>
    <!-- Jazan Refinery -->
    <g>
      <path d="M26 76 C14 60 22 42 46 35 C62 31 74 22 86 12 C62 14 34 24 18 44 C8 56 12 70 22 80 Z" fill="#1E293B" opacity="0.86"/>
      <ellipse cx="32" cy="83" rx="18" ry="14" fill="url(#jFire)"/>
      <rect x="12" y="75" width="7" height="22" fill="#0F172A"/><rect x="22" y="67" width="6" height="30" fill="#1E293B"/>
      <rect x="31" y="78" width="13" height="19" fill="#0F172A"/><ellipse cx="53" cy="89" rx="11" ry="8" fill="#334155"/>
      <rect x="42" y="89" width="22" height="8" fill="#334155"/>
      <path d="M22 86 Q29 70 37 86 Q31 90 22 86 Z" fill="#FEF08A"/>
    </g>
    <rect x="6" y="6" width="84" height="16" rx="2" fill="#9F2323"/>
    <text x="48" y="17" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="900" text-anchor="middle">JAZAN: 1 DEAD</text>
    <rect x="112" y="6" width="114" height="16" rx="2" fill="#38BDF8"/>
    <text x="169" y="17" fill="#0D1B2E" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="900" text-anchor="middle">RIYADH: 2 DOWNED</text>
    <text x="38" y="116" fill="#1E293B" font-family="Helvetica,Arial,sans-serif" font-size="8.4" font-weight="900" text-anchor="middle">JAZAN</text>
    <text x="168" y="116" fill="#1E293B" font-family="Helvetica,Arial,sans-serif" font-size="8.4" font-weight="900" text-anchor="middle">RIYADH</text>
  </svg>`,

  macys: `<svg viewBox="0 0 232 124" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="nSky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#152233"/><stop offset="58%" stop-color="#2C3E55"/><stop offset="100%" stop-color="#475569"/></linearGradient>
      <radialGradient id="balG" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#EF4444"/><stop offset="70%" stop-color="#9F2323"/><stop offset="100%" stop-color="#7F1D1D"/></radialGradient>
    </defs>
    <rect width="232" height="124" fill="url(#nSky)" rx="2"/>
    <path d="M-10 29 Q22 14 54 24 Q84 10 120 22 Q156 8 194 22 Q218 14 242 28 L242 0 L-10 0 Z" fill="#0D1624" opacity="0.58"/>
    <g stroke="#93C5FD" stroke-width="1.1" stroke-opacity="0.52">
      <line x1="18" y1="18" x2="5" y2="44"/><line x1="50" y1="14" x2="37" y2="40"/><line x1="84" y1="22" x2="71" y2="48"/>
      <line x1="186" y1="14" x2="173" y2="40"/><line x1="216" y1="26" x2="203" y2="52"/><line x1="34" y1="54" x2="21" y2="80"/>
      <line x1="168" y1="56" x2="155" y2="82"/>
    </g>
    <path d="M10 44 Q46 34 82 44 T132 37" fill="none" stroke="#E2E8F0" stroke-width="2.3" stroke-linecap="round" opacity="0.75"/>
    <path d="M16 58 Q56 49 92 58" fill="none" stroke="#CBD5E1" stroke-width="1.7" stroke-linecap="round" opacity="0.65"/>
    <g fill="#0D1624">
      <rect x="5" y="76" width="18" height="48"/><rect x="26" y="60" width="17" height="64"/><rect x="46" y="72" width="22" height="52"/>
      <rect x="148" y="64" width="14" height="60"/><polygon points="148,64 155,44 162,64"/><line x1="155" y1="36" x2="155" y2="44" stroke="#0D1624" stroke-width="1.6"/>
      <rect x="170" y="52" width="22" height="72"/><rect x="174" y="40" width="14" height="12"/><rect x="178" y="29" width="6" height="11"/><line x1="181" y1="16" x2="181" y2="29" stroke="#0D1624" stroke-width="2"/>
      <rect x="196" y="68" width="16" height="56"/><rect x="215" y="80" width="15" height="44"/>
    </g>
    <g transform="translate(119,50) rotate(21)">
      <ellipse cx="0" cy="0" rx="36" ry="25" fill="url(#balG)" stroke="#FCA5A5" stroke-width="1.4"/>
      <ellipse cx="-12" cy="-9" rx="10" ry="4.5" fill="#FFFFFF" opacity="0.22"/>
      <polygon points="0,-16 4.5,-5 16,-5 6.8,2 10,13 0,6.5 -10,13 -6.8,2 -16,-5 -4.5,-5" fill="#FDE047"/>
      <text x="0" y="20" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.8" font-weight="900" text-anchor="middle">100TH</text>
    </g>
    <line x1="97" y1="66" x2="73" y2="101" stroke="#F8FAFC" stroke-width="1.3" stroke-dasharray="2 1"/>
    <line x1="127" y1="73" x2="103" y2="101" stroke="#F8FAFC" stroke-width="1.3" stroke-dasharray="2 1"/>
    <rect x="0" y="101" width="232" height="23" fill="#14181F"/>
    <text x="116" y="116" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="9.2" font-weight="900" text-anchor="middle">1ST DELAY IN 100 YRS → SAT 28 NOV</text>
    <rect x="6" y="6" width="98" height="16" rx="2" fill="#F59E0B"/>
    <text x="55" y="17" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="900" text-anchor="middle">50–60 MPH GUSTS</text>
  </svg>`,

  markets: `<svg viewBox="0 0 232 124" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="mBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FCF9F2"/><stop offset="100%" stop-color="#ECE7DB"/></linearGradient>
    </defs>
    <rect width="232" height="124" fill="url(#mBg)" rx="2" stroke="#C8BFB0" stroke-width="1"/>
    <line x1="12" y1="42" x2="220" y2="42" stroke="#DCD5C7" stroke-width="0.8"/>
    <line x1="12" y1="64" x2="220" y2="64" stroke="#DCD5C7" stroke-width="0.8"/>
    <line x1="12" y1="86" x2="220" y2="86" stroke="#475569" stroke-width="1.2"/>
    <rect x="6" y="6" width="108" height="16" rx="2" fill="#152338"/>
    <text x="60" y="17" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.4" font-weight="900" text-anchor="middle">NYSE CLOSED (THU)</text>
    <rect x="119" y="6" width="107" height="16" rx="2" fill="#25603B"/>
    <text x="172.5" y="17" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.4" font-weight="900" text-anchor="middle">BRENT $96.57 (+2%)</text>
    <g font-family="Helvetica,Arial,sans-serif" text-anchor="middle">
      <rect x="15" y="38" width="33" height="48" rx="1.5" fill="#185A55"/>
      <text x="31.5" y="34.5" fill="#185A55" font-size="9.2" font-weight="900">+2.1%</text>
      <text x="31.5" y="96.5" fill="#14181F" font-size="8.6" font-weight="900">DAX</text>

      <rect x="57" y="45" width="33" height="41" rx="1.5" fill="#185A55"/>
      <text x="73.5" y="41.5" fill="#185A55" font-size="9.2" font-weight="900">+1.8%</text>
      <text x="73.5" y="96.5" fill="#14181F" font-size="8.6" font-weight="900">FTSE</text>

      <rect x="99" y="50" width="33" height="36" rx="1.5" fill="#185A55"/>
      <text x="115.5" y="46.5" fill="#185A55" font-size="9.2" font-weight="900">+1.6%</text>
      <text x="115.5" y="96.5" fill="#14181F" font-size="8.6" font-weight="900">CAC</text>

      <rect x="141" y="59" width="33" height="27" rx="1.5" fill="#1C446E"/>
      <text x="157.5" y="55.5" fill="#1C446E" font-size="9.2" font-weight="900">+1.2%</text>
      <text x="157.5" y="96.5" fill="#14181F" font-size="8.6" font-weight="900">HSI</text>

      <rect x="183" y="65" width="33" height="21" rx="1.5" fill="#1C446E"/>
      <text x="199.5" y="61.5" fill="#1C446E" font-size="9.2" font-weight="900">+0.9%</text>
      <text x="199.5" y="96.5" fill="#14181F" font-size="8.6" font-weight="900">N225</text>
    </g>
    <rect x="0" y="102" width="232" height="22" fill="#14181F"/>
    <text x="116" y="116" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="900" text-anchor="middle">GOLD &gt;$3,600 · CHINA REJECTS SEC. 301</text>
  </svg>`,

  ukeu: `<svg viewBox="0 0 232 124" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ukSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#112840"/><stop offset="100%" stop-color="#1C446E"/></linearGradient>
    </defs>
    <rect x="0" y="0" width="132" height="124" fill="url(#ukSky)" rx="2"/>
    <rect x="129" y="0" width="103" height="124" fill="#F2EDE1" rx="1"/>
    <line x1="129" y1="0" x2="129" y2="124" stroke="#B8AFA0" stroke-width="1.4"/>
    <!-- Big Ben -->
    <g>
      <rect x="14" y="54" width="22" height="46" fill="#E2E8F0"/>
      <polygon points="14,54 25,29 36,54" fill="#94A3B8"/>
      <circle cx="25" cy="65" r="7" fill="#FEF3C7" stroke="#0F172A" stroke-width="1.2"/>
      <line x1="25" y1="65" x2="25" y2="60" stroke="#0F172A" stroke-width="1.3"/>
      <line x1="25" y1="65" x2="29" y2="65" stroke="#0F172A" stroke-width="1.3"/>
    </g>
    <!-- EU Emblem -->
    <g transform="translate(97,63)">
      <circle r="20" fill="#1D4ED8" stroke="#93C5FD" stroke-width="1"/>
      <circle r="14" fill="none" stroke="#FDE047" stroke-width="2" stroke-dasharray="1.8 5.5"/>
      <text x="0" y="4" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="900" text-anchor="middle">EU</text>
    </g>
    <path d="M37 64 Q57 46 76 64" fill="none" stroke="#38BDF8" stroke-width="3"/>
    <rect x="14" y="100" width="104" height="17" rx="2" fill="#38BDF8"/>
    <text x="66" y="111.5" fill="#0D1B2E" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="900" text-anchor="middle">ETS + SPS BILL</text>
    <text x="66" y="19" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.8" font-weight="900" text-anchor="middle">UK–EU RESET</text>
    <!-- MoD Reserve Letter -->
    <g transform="translate(141,28)">
      <rect x="5" y="0" width="74" height="46" rx="2" fill="#E0D8C8" stroke="#64748B" stroke-width="1"/>
      <rect x="0" y="6" width="74" height="46" rx="2" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5"/>
      <polyline points="0,6 37,31 74,6" fill="none" stroke="#475569" stroke-width="1.4"/>
      <circle cx="37" cy="31" r="9" fill="#9F2323"/>
      <text x="37" y="34" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.2" font-weight="900" text-anchor="middle">MoD</text>
    </g>
    <text x="180" y="19" fill="#14181F" font-family="Helvetica,Arial,sans-serif" font-size="8.8" font-weight="900" text-anchor="middle">UK RESERVE</text>
    <rect x="135" y="92" width="91" height="25" rx="2" fill="#14181F"/>
    <text x="180.5" y="104" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.8" font-weight="900" text-anchor="middle">100K VETERANS</text>
    <text x="180.5" y="114" fill="#E2E8F0" font-family="Helvetica,Arial,sans-serif" font-size="7.2" font-weight="800" text-anchor="middle">SINCE COLD WAR</text>
  </svg>`
};

// 8 Clean, Bold Secondary Editorial SVGs (80x96 viewBox — iconic art + ONE large readable stat, zero micro-clutter!)
const CARD_SVGS = {
  kuwait: `<svg viewBox="0 0 80 96" xmlns="http://www.w3.org/2000/svg">
    <rect width="80" height="96" rx="2" fill="#142338"/>
    <path d="M0 71 Q40 67 80 71 L80 96 L0 96 Z" fill="#C9A878"/>
    <rect x="18" y="69" width="44" height="8" fill="#334155"/>
    <path d="M24 69 A16 16 0 0 1 56 69 Z" fill="#E2E8F0"/>
    <polygon points="8,24 26,31 15,36" fill="#F87171"/>
    <line x1="23" y1="32" x2="46" y2="53" stroke="#FB7185" stroke-width="1.8" stroke-dasharray="3 2"/>
    <polygon points="46,44 49,50 55,53 49,56 46,62 43,56 37,53 43,50" fill="#FDE047"/>
    <rect x="7" y="7" width="8" height="11" fill="#16A34A"/><rect x="15" y="7" width="8" height="11" fill="#FFFFFF"/><rect x="23" y="7" width="8" height="11" fill="#DC2626"/>
    <rect x="5" y="78" width="70" height="14" rx="2" fill="#14181F"/>
    <text x="40" y="88" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="900" text-anchor="middle">2 KILLED</text>
  </svg>`,

  kyiv: `<svg viewBox="0 0 80 96" xmlns="http://www.w3.org/2000/svg">
    <rect width="80" height="96" rx="2" fill="#102A4C"/>
    <rect x="0" y="69" width="80" height="27" fill="#EAB308"/>
    <path d="M7 69 L7 58 Q14 49 21 58 L21 69 Z" fill="#1E3A5F"/>
    <g stroke="#F8FAFC" stroke-width="1.6" fill="none">
      <line x1="43" y1="14" x2="29" y2="69"/><line x1="43" y1="14" x2="57" y2="69"/>
      <line x1="22" y1="28" x2="64" y2="28"/><line x1="26" y1="43" x2="60" y2="43"/>
      <line x1="32" y1="56" x2="54" y2="56"/>
    </g>
    <polygon points="62,8 51,26 59,26 52,42 71,22 63,22" fill="#EF4444" stroke="#FFFFFF" stroke-width="1"/>
    <text x="40" y="86" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="900" text-anchor="middle">GRID ALERT</text>
  </svg>`,

  bok: `<svg viewBox="0 0 80 96" xmlns="http://www.w3.org/2000/svg">
    <rect width="80" height="96" rx="2" fill="#FCF9F2" stroke="#C8BFB0"/>
    <rect x="0" y="0" width="80" height="20" fill="#965115"/>
    <text x="40" y="13.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.8" font-weight="900" text-anchor="middle">BOK RATE</text>
    <line x1="8" y1="74" x2="72" y2="74" stroke="#64748B" stroke-width="1.2"/>
    <polygon points="10,74 10,69 25,69 25,59 41,59 41,49 56,49 56,37 70,37 70,74" fill="#FDE68A" opacity="0.6"/>
    <polyline points="10,69 25,69 25,59 41,59 41,49 56,49 56,37 70,37" fill="none" stroke="#9F2323" stroke-width="3"/>
    <circle cx="70" cy="37" r="3.8" fill="#9F2323"/>
    <text x="40" y="33" fill="#9F2323" font-family="Helvetica,Arial,sans-serif" font-size="13.5" font-weight="900" text-anchor="middle">3.25%</text>
    <text x="40" y="88" fill="#14181F" font-family="Helvetica,Arial,sans-serif" font-size="8.4" font-weight="900" text-anchor="middle">+25 BPS (5–2)</text>
  </svg>`,

  india: `<svg viewBox="0 0 80 96" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="inSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D97706"/><stop offset="55%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#FEF3C7"/></linearGradient></defs>
    <rect width="80" height="96" rx="2" fill="url(#inSky)"/>
    <!-- Gateway of India iconic arch silhouette -->
    <g fill="#2C1B18">
      <rect x="8" y="36" width="64" height="38"/>
      <rect x="16" y="28" width="48" height="9"/>
      <path d="M12,36 Q16,28 20,36 Z"/><path d="M60,36 Q64,28 68,36 Z"/>
      <path d="M32,28 Q40,18 48,28 Z"/>
      <!-- Central grand arch -->
      <path d="M28,74 L28,53 Q40,40 52,53 L52,74 Z" fill="#FDE68A"/>
      <path d="M13,74 L13,58 Q18,52 23,58 L23,74 Z" fill="#F59E0B"/>
      <path d="M57,74 L57,58 Q62,52 67,58 L67,74 Z" fill="#F59E0B"/>
    </g>
    <!-- Tricolor accent bar + 26 NOV badge -->
    <rect x="0" y="74" width="80" height="22" fill="#91254E"/>
    <text x="40" y="84.5" fill="#FEF08A" font-family="Helvetica,Arial,sans-serif" font-size="8.8" font-weight="900" text-anchor="middle">26/11 · 18 YRS</text>
    <text x="40" y="93" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="800" text-anchor="middle">WB $500M DEAL</text>
  </svg>`,

  latam: `<svg viewBox="0 0 80 96" xmlns="http://www.w3.org/2000/svg">
    <rect width="80" height="96" rx="2" fill="#F4EFFA" stroke="#D2C4E4"/>
    <path d="M22,14 L50,12 L66,28 L55,48 L38,46 L24,34 Z" fill="#1D6B3B" stroke="#FFFFFF" stroke-width="0.9"/>
    <polygon points="44,21 54,30 44,39 34,30" fill="#FACC15"/><circle cx="44" cy="30" r="4.2" fill="#1D4ED8"/>
    <path d="M26,53 L45,55 L39,76 L27,80 L21,66 Z" fill="#38BDF8" stroke="#FFFFFF" stroke-width="0.9"/>
    <rect x="23" y="63" width="19" height="5" fill="#FFFFFF"/><circle cx="32.5" cy="65.5" r="2.2" fill="#F59E0B"/>
    <polyline points="8,54 28,49 41,53 58,46 72,48" fill="none" stroke="#DC2626" stroke-width="3"/>
    <rect x="5" y="78" width="70" height="14" rx="2" fill="#5B3278"/>
    <text x="40" y="88" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.8" font-weight="900" text-anchor="middle">ENVOY PULLED</text>
  </svg>`,

  cjeu: `<svg viewBox="0 0 80 96" xmlns="http://www.w3.org/2000/svg">
    <rect width="80" height="96" rx="2" fill="#E3F2F0" stroke="#9FCAC4"/>
    <g fill="#CBD5E1" opacity="0.85">
      <polygon points="8,36 27,26 46,36"/>
      <rect x="11" y="36" width="3.5" height="29"/><rect x="19" y="36" width="3.5" height="29"/>
      <rect x="27" y="36" width="3.5" height="29"/><rect x="35" y="36" width="3.5" height="29"/>
    </g>
    <path d="M0 72 Q26 60 50 70 T80 66 L80 96 L0 96 Z" fill="#65A30D"/>
    <line x1="50" y1="30" x2="50" y2="72" stroke="#14181F" stroke-width="2.6"/>
    <g transform="translate(50,30)" stroke="#185A55" stroke-width="2.8" stroke-linecap="round">
      <line x1="0" y1="0" x2="0" y2="-21"/><line x1="0" y1="0" x2="18" y2="10.5"/><line x1="0" y1="0" x2="-18" y2="10.5"/>
      <circle r="3.2" fill="#14181F" stroke="none"/>
    </g>
    <rect x="5" y="78" width="70" height="14" rx="2" fill="#185A55"/>
    <text x="40" y="88" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.2" font-weight="900" text-anchor="middle">CJEU C-325/25</text>
  </svg>`,

  space: `<svg viewBox="0 0 80 96" xmlns="http://www.w3.org/2000/svg">
    <rect width="80" height="96" rx="2" fill="#081026"/>
    <circle cx="12" cy="12" r="1" fill="#FFF"/><circle cx="68" cy="14" r="1.2" fill="#FFF"/><circle cx="52" cy="8" r="0.9" fill="#FFF"/>
    <path d="M0 73 Q40 57 80 73 L80 96 L0 96 Z" fill="#1D4ED8"/>
    <path d="M0 73 Q40 57 80 73" fill="none" stroke="#38BDF8" stroke-width="2.2"/>
    <g transform="translate(36,28)">
      <rect x="-26" y="-9" width="14" height="5.5" fill="#F59E0B"/><rect x="-26" y="3.5" width="14" height="5.5" fill="#F59E0B"/>
      <rect x="12" y="-9" width="14" height="5.5" fill="#F59E0B"/><rect x="12" y="3.5" width="14" height="5.5" fill="#F59E0B"/>
      <line x1="-26" y1="0" x2="26" y2="0" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="-9" y="-3" width="18" height="6" rx="1" fill="#F1F5F9"/>
      <line x1="0" y1="3" x2="0" y2="12" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="2 1"/>
      <circle cx="0" cy="16.5" r="3.6" fill="#FFFFFF"/>
    </g>
    <path d="M62 72 Q67 55 72 42" fill="none" stroke="#F97316" stroke-width="2"/>
    <polygon points="72,38 68,46 75,46" fill="#FFFFFF"/>
    <rect x="5" y="78" width="70" height="14" rx="2" fill="#145D80"/>
    <text x="40" y="88" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.1" font-weight="900" text-anchor="middle">ISS + NZ #101</text>
  </svg>`,

  chess: `<svg viewBox="0 0 80 96" xmlns="http://www.w3.org/2000/svg">
    <rect width="80" height="96" rx="2" fill="#182230"/>
    <g transform="translate(8,8)">
      <rect x="0" y="0" width="64" height="52" fill="#F5EFE6" stroke="#D97706" stroke-width="1.2"/>
      <rect x="0" y="0" width="16" height="13" fill="#334155"/><rect x="32" y="0" width="16" height="13" fill="#334155"/>
      <rect x="16" y="13" width="16" height="13" fill="#334155"/><rect x="48" y="13" width="16" height="13" fill="#334155"/>
      <rect x="0" y="26" width="16" height="13" fill="#334155"/><rect x="32" y="26" width="16" height="13" fill="#334155"/>
      <rect x="16" y="39" width="16" height="13" fill="#334155"/><rect x="48" y="39" width="16" height="13" fill="#334155"/>
      <g transform="translate(17,34)" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.1">
        <path d="M-5,8 L5,8 L3,-4 L-3,-4 Z"/><circle cx="0" cy="-7" r="3.4"/>
        <line x1="0" y1="-13" x2="0" y2="-9"/><line x1="-2.5" y1="-11" x2="2.5" y2="-11"/>
      </g>
      <g transform="translate(47,21)" fill="#0F172A" stroke="#FDE047" stroke-width="1">
        <path d="M-5,8 L5,8 L3,-4 L-3,-4 Z"/><circle cx="0" cy="-7" r="3.4"/>
        <line x1="0" y1="-13" x2="0" y2="-9"/><line x1="-2.5" y1="-11" x2="2.5" y2="-11"/>
      </g>
    </g>
    <rect x="6" y="64" width="68" height="27" rx="2" fill="#185A55"/>
    <text x="40" y="77.5" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="900" text-anchor="middle">1½ – 1½</text>
    <text x="40" y="87.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="800" text-anchor="middle">GAME 3 · GENEVA</text>
  </svg>`
};

// Every Map Pin strictly matches its Story Number & Exact Region Color 1-to-1!
const MAP_PINS = [
  { n: 35, x: 96,  y: 35, r: 'NA' },  // Canada Bill C-43
  { n: 2,  x: 138, y: 50, r: 'NA' },  // NYC Macy's 100th
  { n: 13, x: 112, y: 58, r: 'NA' },  // US NFL Thanksgiving
  { n: 36, x: 148, y: 98, r: 'LA' },  // Colombia-Peru gas
  { n: 9,  x: 176, y: 124, r: 'LA' }, // Brazil-Argentina envoy
  { n: 4,  x: 247, y: 37, r: 'EU' },  // UK-EU Reset & 100K Reserve
  { n: 10, x: 267, y: 42, r: 'EU' },  // CJEU Luxembourg
  { n: 12, x: 277, y: 53, r: 'EU' },  // Geneva World Chess G3
  { n: 6,  x: 312, y: 42, r: 'EU' },  // Ukraine Kyiv
  { n: 32, x: 242, y: 82, r: 'AF' },  // Senegal
  { n: 31, x: 274, y: 89, r: 'AF' },  // Nigeria Enugu
  { n: 30, x: 303, y: 104, r: 'AF' }, // DRC Ebola
  { n: 33, x: 298, y: 134, r: 'AF' }, // South Africa
  { n: 34, x: 307, y: 74, r: 'AF' },  // Egypt & Sudan
  { n: 15, x: 324, y: 61, r: 'ME' },  // Gaza / Lebanon
  { n: 5,  x: 348, y: 63, r: 'ME' },  // Kuwait
  { n: 1,  x: 342, y: 80, r: 'ME' },  // Saudi Riyadh / Jazan
  { n: 29, x: 380, y: 46, r: 'CA' },  // Central Asia
  { n: 26, x: 384, y: 66, r: 'SA' },  // Pakistan Polio
  { n: 8,  x: 400, y: 80, r: 'SA' },  // India 26 Nov
  { n: 22, x: 440, y: 56, r: 'EA' },  // China Beijing
  { n: 23, x: 428, y: 86, r: 'EA' },  // Thailand Bangkok
  { n: 24, x: 448, y: 105, r: 'EA' }, // Indonesia Bogor
  { n: 7,  x: 470, y: 52, r: 'EA' },  // South Korea BOK
  { n: 21, x: 492, y: 58, r: 'EA' },  // Japan Kyoto
  { n: 28, x: 478, y: 127, r: 'OC' }, // Australia
  { n: 11, x: 522, y: 137, r: 'OC' }, // NZ Rocket Lab & ISS
];

const HERO_CARDS = [
  {
    n: 1, r: 'ME', field: 'CONFLICT · ENERGY',
    title: 'Gulf Escalation: Riyadh Missiles Downed, Jazan Refinery Hit',
    body: 'Saudi coalition intercepts 2 Houthi ballistic missiles over Riyadh; separate strike hits Jazan refinery, killing 1 Nepali worker and halting units.',
    svg: HERO_SVGS.gulf,
  },
  {
    n: 2, r: 'NA', field: 'CLIMATE · CULTURE',
    title: 'East Coast Storm Delays 100th Macy’s Parade for First Time',
    body: '50–60 mph gusts, heavy rain and Mid-Atlantic power outages force NYC to move the centennial Thanksgiving parade to Saturday 28 Nov.',
    svg: HERO_SVGS.macys,
  },
  {
    n: 3, r: 'GLOBAL', field: 'MARKETS · TRADE',
    title: 'Global Relief Rally on US Holiday; China Rejects Tariffs',
    body: 'NYSE/Nasdaq closed for Thanksgiving. DAX +2.1%, FTSE +1.8%, CAC +1.6%, HSI +1.2%, Nikkei +0.9%. Brent $96.57 (+2%). China rejects US Sec. 301.',
    svg: HERO_SVGS.markets,
  },
  {
    n: 4, r: 'EU', field: 'DIPLOMACY · DEFENSE',
    title: 'UK–EU Reset Treaties & 100K Cold War Reserve',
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
    title: 'Zelensky Grid Alert & BBC Interview',
    body: 'After overnight Kyiv strikes, Zelensky warns of mass power-grid assault; criticizes Trump calling Putin "my friend."',
    svg: CARD_SVGS.kyiv,
  },
  {
    n: 7, r: 'EA', field: 'CENTRAL BANKS',
    title: 'Bank of Korea Hikes Rate to 3.25%',
    body: '5–2 vote (+25 bps) marks 3rd hike of 2026 on inflation & AI exports; KOSPI trims rally to close +0.29% (4,711).',
    svg: CARD_SVGS.bok,
  },
  {
    n: 8, r: 'SA', field: 'POLITICS · FINANCE',
    title: 'India Marks 26/11 & Wins $500M WB Deal',
    body: 'Nation marks Constitution Day & 18th anniversary of 26/11 attacks; World Bank approves $500M UPLIFT infra package.',
    svg: CARD_SVGS.india,
  },
  {
    n: 9, r: 'LA', field: 'DIPLOMACY',
    title: 'Brazil Pulls Argentina Envoy, Omits Milei',
    body: 'Brasilia permanently withdraws Amb. Bitelli & excludes Pres. Milei from Lula’s inauguration over election dispute.',
    svg: CARD_SVGS.latam,
  },
  {
    n: 10, r: 'EU', field: 'COURTS · ENERGY',
    title: 'EU Top Court Backs Wind Over Heritage',
    body: 'CJEU (Case C-325/25, Eneco Wind) rules EU emergency green-energy priority overrides local scenic refusals.',
    svg: CARD_SVGS.cjeu,
  },
  {
    n: 11, r: 'OC', field: 'SPACEFLIGHT',
    title: 'Progress 97 Docks at ISS; Electron #101',
    body: 'Roscosmos Progress 97 docks at ISS (12:08Z, 3t cargo); Rocket Lab #101 launches Synspective SAR sat (Thu EST).',
    svg: CARD_SVGS.space,
  },
  {
    n: 12, r: 'EU', field: 'WORLD CHESS',
    title: 'Gukesh & Sindarov Draw Chess Game 3',
    body: 'Geneva: Champion D. Gukesh holds Javokhir Sindarov in 60-move Berlin Defence endgame; match level 1½–1½.',
    svg: CARD_SVGS.chess,
  },
];

// 24 pure single-region verified dated stories (#13–#36 = 4 equal columns x 6 rows = 36 total stories!)
const LEDGER = [
  // Col 1 (North America, Middle East & Europe)
  { n: 13, r: 'NA', head: 'NFL Thanksgiving:', text: 'Three last-second finishes: Bears 39–35 Lions, Eagles 39–38 Cowboys, Bills 13–10 Chiefs.' },
  { n: 14, r: 'NA', head: 'Trump–Rutte Talks:', text: 'US President hosts NATO Chief Mark Rutte at Mar-a-Lago on Ukraine, Iran & defense spending.' },
  { n: 15, r: 'ME', head: 'Gaza & Lebanon:', text: 'Israeli strike in Deir al-Balah kills Hamas figure Khaled Abu Nada & 8; jets hit Jenta, Beqaa.' },
  { n: 16, r: 'EU', head: 'FIFA Cyberattack:', text: 'FIFA confirms criminal breach exposing limited internal business & personal data after claim.' },
  { n: 17, r: 'EU', head: 'UK BBC Inquiry:', text: 'Antisemitism adviser Lord John Mann opens formal BBC probe after Jewish staff whistleblower claims.' },
  { n: 18, r: 'EU', head: 'OLG Frankfurt:', text: 'German court (1 U 51/25) rules post-Brexit English Part 26A debt plans bind German creditors.' },
  // Col 2 (Europe Security/Sport & East/SE Asia)
  { n: 19, r: 'EU', head: 'Europe Security:', text: 'Latvia scrambles NATO jets over border drone; Germany arrests 2 in alleged synagogue plot; IISS alert.' },
  { n: 20, r: 'EU', head: 'UEFA Europa MD5:', text: 'AC Milan 4–2 Olympiacos, Juventus 4–1 Omonia, Crystal Palace 2–1 Sociedad, Marseille 1–0 Levski.' },
  { n: 21, r: 'EA', head: 'ASEAN+3 Kyoto:', text: 'China, Japan, Korea & ASEAN finance deputies launch cross-border digital payments working group.' },
  { n: 22, r: 'EA', head: 'China–ADB Talks:', text: 'Premier Li Qiang meets ADB Pres. Masato Kanda in Beijing, pledging regional connectivity & stability.' },
  { n: 23, r: 'EA', head: 'Bangkok Refinery:', text: 'Explosion & fire at Bangchak Phra Khanong refinery (07:45Z) injures 9 & halts production units.' },
  { n: 24, r: 'EA', head: 'West Java Mine:', text: 'Flooded unauthorized gold mine toll in Bogor, Indonesia climbs to at least 13 dead, 13 missing.' },
  // Col 3 (Tech, South Asia, Oceania, Central Asia & Africa)
  { n: 25, r: 'EA', head: 'AI Chips & Tidal:', text: 'US compute curbs delay Chinese AI models; ChipAgents & Renesas expand; Tidal bans 100% AI music.' },
  { n: 26, r: 'SA', head: 'Pakistan Polio:', text: 'NEOC confirms 10th wild poliovirus case of 2026 in Karak, KP—the district’s first in six years.' },
  { n: 27, r: 'SA', head: 'Asia Cup Cricket:', text: 'Rising Stars SF (Doha): Sri Lanka A beats India A by 8 wickets chasing 318 to reach the final.' },
  { n: 28, r: 'OC', head: 'Australia & Fiji:', text: 'Parliament passes FTA Consultation Bill 2026 & reviews Fiji pact; Sydney battles fire ant outbreak.' },
  { n: 29, r: 'CA', head: 'Central Asia:', text: 'Kyrgyzstan advances China power-import talks; Tashkent climate forum & Bishkek EU–UN gender pact.' },
  { n: 30, r: 'AF', head: 'DRC Health Alert:', text: 'Public Health Institute reports Bundibugyo Ebola outbreak tops 12,021 cases & 5,904 deaths in 8 provinces.' },
  // Col 4 (Africa & Americas)
  { n: 31, r: 'AF', head: 'Nigeria Drug Raid:', text: 'NDLEA dismantles Enugu meth lab, seizing 1,512 kg ($227M) & arresting 5 Mexicans plus 1 local.' },
  { n: 32, r: 'AF', head: 'Senegal Standoff:', text: 'Assembly votes 128–9 against Pres. Faye’s decree enacting rejected 2026 budget, stalling $2.2B IMF.' },
  { n: 33, r: 'AF', head: 'South Africa PPI:', text: 'Oct producer inflation jumps to 8.1% (from 6.2%) on fuel; Pres. Ramaphosa meets PEAC on growth.' },
  { n: 34, r: 'AF', head: 'Egypt & Sudan:', text: 'Central banks sign Cairo trade-settlement MOU; IOM reports 383,000+ displaced in Sudan’s Kordofan.' },
  { n: 35, r: 'NA', head: 'Canada & US Coast:', text: 'Ottawa tables Bill C-43 ($50B quake fund); coastal floods evacuate BC homes & king tides hit Calif.' },
  { n: 36, r: 'LA', head: 'Colombia–Peru Gas:', text: 'GEB & Cálidda sign MINEM pact bringing natural gas infrastructure to 15 Peruvian cities (1.2M+ people).' },
];

// Strictly ascending UTC timeline inside Thursday, 26 November 2026 (00:00–23:59 UTC)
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

  return `<svg viewBox="0 0 552 146" style="width:100%;height:146px;display:block;" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ocG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D7E4EE"/><stop offset="100%" stop-color="#E6EFF6"/></linearGradient>
    </defs>
    <rect width="552" height="146" fill="url(#ocG)" rx="2"/>
    <g stroke="#B6C9DA" stroke-width="0.6" stroke-dasharray="2 3">
      <line x1="0" y1="36.5" x2="552" y2="36.5"/><line x1="0" y1="73" x2="552" y2="73" stroke-dasharray="none" stroke-opacity="0.45"/>
      <line x1="0" y1="109.5" x2="552" y2="109.5"/><line x1="138" y1="0" x2="138" y2="146"/>
      <line x1="276" y1="0" x2="276" y2="146"/><line x1="414" y1="0" x2="414" y2="146"/>
    </g>
    <g fill="#ECE3D0" stroke="#998E78" stroke-width="0.85" stroke-linejoin="round">
      <path d="M18,28 C28,20 46,16 66,16 C86,16 112,20 132,26 C144,30 154,34 150,44 C146,52 134,58 124,66 C116,72 110,76 114,84 C118,88 122,90 126,92 C120,94 112,88 106,82 C98,74 90,68 82,66 C74,60 66,54 56,48 C44,44 30,42 22,36 Z"/>
      <path d="M158,12 C170,8 190,8 198,16 C200,24 188,32 176,34 C166,32 158,24 158,12 Z"/>
      <path d="M126,76 L138,76 L136,80 L126,79 Z"/>
      <path d="M130,90 C142,88 158,92 172,100 C186,108 196,114 192,124 C186,134 174,141 162,144 C154,144 150,135 146,124 C142,114 134,106 128,98 Z"/>
      <path d="M254,32 C264,22 278,16 294,18 C306,20 318,24 326,32 C328,42 322,50 312,54 C300,58 286,58 274,56 C262,56 250,56 248,48 C248,42 252,38 254,32 Z"/>
      <path d="M244,36 C249,33 254,36 254,44 C252,47 246,47 244,44 Z"/>
      <path d="M246,66 C262,60 282,60 302,64 C314,66 322,74 332,84 C336,92 328,104 322,116 C316,128 308,137 296,139 C286,137 280,125 276,113 C272,101 266,95 254,93 C242,89 236,79 242,71 Z"/>
      <path d="M334,115 C338,113 342,117 340,127 C336,129 332,125 334,115 Z"/>
      <path d="M322,58 C332,56 346,58 358,68 C362,74 352,84 342,84 C332,82 324,72 322,58 Z"/>
      <path d="M320,24 C354,16 406,16 456,20 C486,22 510,28 518,36 C514,44 500,50 486,56 C474,64 464,74 452,82 C442,88 434,92 426,88 C422,82 418,74 412,76 C406,82 400,92 394,90 C388,84 384,74 374,70 C362,66 348,62 332,54 C324,46 320,34 320,24 Z"/>
      <path d="M486,50 C492,48 498,54 494,64 C488,68 484,62 486,50 Z"/>
      <path d="M428,95 C444,97 462,101 474,107 C464,111 444,107 428,101 Z"/>
      <path d="M462,81 C468,81 472,87 470,93 C464,93 460,87 462,81 Z"/>
      <path d="M448,115 C464,109 486,111 500,121 C506,129 500,141 486,142 C470,142 454,139 446,129 Z"/>
      <path d="M518,133 C524,131 528,137 524,144 C518,144 516,139 518,133 Z"/>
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
    background: #F5F0E5;
    color: #14181F;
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

  /* BROADSHEET PRINT NAMEPLATE */
  .masthead {
    height: 66px;
    background: #141A26;
    color: #FFFFFF;
    border-radius: 3px;
    padding: 7px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 2px solid #D97706;
    border-bottom: 3.5px solid #D97706;
  }
  .mast-left { display: flex; flex-direction: column; gap: 1px; }
  .mast-kicker {
    font-size: 8.6px;
    font-weight: 800;
    letter-spacing: 1.8px;
    color: #FBBF24;
    text-transform: uppercase;
  }
  .mast-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 27.5px;
    font-weight: 900;
    letter-spacing: -0.35px;
    line-height: 1.04;
    color: #FFFFFF;
    white-space: nowrap;
  }
  .mast-title span { color: #FBBF24; }
  .mast-right {
    text-align: right;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
  }
  .mast-pills { display: flex; gap: 5px; }
  .pill {
    font-size: 9px;
    font-weight: 800;
    padding: 2px 7px;
    border-radius: 2px;
    background: #202B3F;
    border: 1px solid #3A4B69;
    color: #E2E8F0;
  }
  .pill.gold { background: #F59E0B; color: #141A26; border-color: #F59E0B; }
  .mast-sub { font-size: 8.6px; font-weight: 600; color: #CBD5E1; white-space: nowrap; }

  /* HERO ROW (4 Broadsheet Front-Page Panels) */
  .hero-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    height: 236px;
  }
  .hero-card {
    background: #FCF9F2;
    border: 1px solid #C8BFB0;
    border-top: 3.5px solid var(--rc);
    border-radius: 2px;
    padding: 5px 6px;
    display: flex;
    flex-direction: column;
    gap: 4px;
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
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    border-radius: 99px;
    background: var(--rc);
    color: #FFFFFF;
    font-size: 8.8px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .rtag {
    font-size: 7.6px;
    font-weight: 900;
    letter-spacing: 0.35px;
    color: var(--rc);
    background: var(--rbg);
    padding: 1px 4.5px;
    border-radius: 2px;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .field-tag {
    font-size: 7.3px;
    font-weight: 800;
    color: #556173;
    text-transform: uppercase;
    margin-left: auto;
    white-space: nowrap;
  }
  .hero-svg { width: 100%; height: 120px; line-height: 0; }
  .hero-svg svg { width: 100%; height: 120px; display: block; }
  .hero-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 13.4px;
    font-weight: 900;
    line-height: 1.12;
    color: #14181F;
  }
  .hero-body {
    font-size: 9px;
    line-height: 1.22;
    color: #242C38;
  }

  /* SECONDARY CARDS (2x4 Proven High-Legibility Grid) */
  .sec-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(2, 108px);
    gap: 6px 8px;
    height: 222px;
  }
  .sec-card {
    background: #FCF9F2;
    border: 1px solid #C8BFB0;
    border-left: 3.5px solid var(--rc);
    border-radius: 2px;
    padding: 5px;
    display: flex;
    gap: 6px;
    overflow: hidden;
  }
  .sec-svg { width: 78px; height: 95px; flex-shrink: 0; }
  .sec-svg svg { width: 78px; height: 95px; display: block; }
  .sec-content {
    display: flex;
    flex-direction: column;
    gap: 2.5px;
    min-width: 0;
  }
  .sec-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 11.4px;
    font-weight: 900;
    line-height: 1.12;
    color: #14181F;
  }
  .sec-body {
    font-size: 8.6px;
    line-height: 1.2;
    color: #242C38;
  }

  /* MIDDLE BAND: WORLD MAP + UTC TIMELINE + DATE AUDIT */
  .mid-row {
    display: grid;
    grid-template-columns: 564px 1fr;
    gap: 8px;
    height: 180px;
  }
  .panel {
    background: #FCF9F2;
    border: 1px solid #C8BFB0;
    border-radius: 2px;
    padding: 4px 7px;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .panel-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #DDD6C8;
    padding-bottom: 2.5px;
  }
  .panel-title {
    font-size: 8.9px;
    font-weight: 900;
    letter-spacing: 0.6px;
    color: #14181F;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .legend {
    display: flex;
    flex-wrap: nowrap;
    gap: 4.5px;
    font-size: 7.4px;
    font-weight: 800;
  }
  .leg-item { display: inline-flex; align-items: center; gap: 2px; color: #1F2937; }
  .leg-dot { width: 6.2px; height: 6.2px; border-radius: 50%; display: inline-block; }
  .right-stack {
    display: flex;
    flex-direction: column;
    gap: 5px;
    height: 180px;
  }
  .timeline-box {
    flex: 1;
    background: #FCF9F2;
    border: 1px solid #C8BFB0;
    border-radius: 2px;
    padding: 4px 8px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .tl-list { display: flex; flex-direction: column; gap: 1.6px; }
  .tl-item {
    display: flex;
    align-items: baseline;
    gap: 6px;
    font-size: 8.25px;
    line-height: 1.15;
    color: #14181F;
  }
  .tl-time {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 7.8px;
    font-weight: 800;
    color: #1C446E;
    background: #E7EFF6;
    padding: 0.5px 4px;
    border-radius: 2px;
    min-width: 42px;
    text-align: center;
    flex-shrink: 0;
  }
  .audit-box {
    height: 54px;
    background: #FEF9E7;
    border: 1px solid #D97706;
    border-left: 4px solid #B45309;
    border-radius: 2px;
    padding: 3.5px 8px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1.5px;
  }
  .audit-hdr {
    font-size: 8.1px;
    font-weight: 900;
    color: #92400E;
    letter-spacing: 0.45px;
    text-transform: uppercase;
  }
  .audit-text {
    font-size: 8px;
    line-height: 1.2;
    color: #78350F;
  }

  /* BOTTOM BROADSHEET LEDGER (24 clean single-region stories, 4x6 newspaper columns) */
  .ledger-box {
    flex: 1;
    background: #FCF9F2;
    border: 1px solid #C8BFB0;
    border-top: 2.5px solid #141A26;
    border-radius: 2px;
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
    border-right: 1px solid #E5DEC9;
    padding-right: 8px;
  }
  .ledger-col:last-child { border-right: none; padding-right: 0; }
  .l-item {
    display: flex;
    align-items: flex-start;
    gap: 4.5px;
    font-size: 8.65px;
    line-height: 1.22;
    color: #14181F;
    border-bottom: 0.5px solid #EAE3D5;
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
  .l-head { font-weight: 900; color: #14181F; }
</style>
</head>
<body>
<div class="page">
  <!-- BROADSHEET NAMEPLATE -->
  <header class="masthead">
    <div class="mast-left">
      <div class="mast-kicker">THE WORLD IN ONE DAY · VERIFIED GLOBAL BROADSHEET</div>
      <div class="mast-title">THURSDAY, <span>26 NOVEMBER 2026</span></div>
    </div>
    <div class="mast-right">
      <div class="mast-pills">
        <span class="pill gold">36 DATED STORIES</span>
        <span class="pill">12 SCENES</span>
        <span class="pill">9 REGIONS</span>
        <span class="pill">16 FIELDS</span>
      </div>
      <div class="mast-sub">00:00–23:59 UTC · US Markets Closed (Thanksgiving) · Multi-source verified</div>
    </div>
  </header>

  <!-- ROW 1: 4 HERO ILLUSTRATED PANELS -->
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

  <!-- ROW 2: 8 SECONDARY ILLUSTRATED CARDS (2x4) -->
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
          <span style="font-size:7.6px;font-weight:800;color:#556173">00:00–23:59Z</span>
        </div>
        <div class="tl-list">
          ${TIMELINE.map(item => `<div class="tl-item"><span class="tl-time">${item.t}</span><span>${item.label}</span></div>`).join('')}
        </div>
      </div>
      <div class="audit-box">
        <div class="audit-hdr">DATE AUDIT · EXCLUDED (OCCURRED BEFORE 26 NOV 2026)</div>
        <div class="audit-text"><b>25 Nov:</b> Shenzhou-24 launch &amp; Tiangong docking (00:18–03:56Z) · Cairo Al-Warraq tanker fire (~17:08Z) · Australia–Solomon Islands treaty · NFL Rams 26–13 Packers. <b>Earlier:</b> Hanoi blast (24 Nov) · COP31 close (20 Nov).</div>
      </div>
    </div>
  </section>

  <!-- ROW 4: ALSO ON 26 NOV 2026 — BROADSHEET BRIEFING LEDGER (24 ITEMS, 4x6 GRID) -->
  <section class="ledger-box">
    <div class="panel-hdr">
      <span class="panel-title">ALSO ON THURSDAY, 26 NOVEMBER 2026 — GLOBAL BRIEFING LEDGER (#13–#36)</span>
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
