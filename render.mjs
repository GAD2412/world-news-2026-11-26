// V6 Final Masterpiece Broadsheet — Thursday, 26 November 2026 (1024x1024)
// Elevated museum-grade print illustration depth across all 12 bespoke editorial scenes,
// National Geographic-style cartographic world map with continent typography & compass rose,
// razor-neutral wire-service phrasing, maximum 300px headline contrast, 36 verified dated stories
// spanning all 9 global regions & 16 fields, strictly ascending UTC timeline & zero-overlap date audit.

import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(fileURLToPath(import.meta.url));
const scratchDir = join(rootDir, '..', 'build');
mkdirSync(scratchDir, { recursive: true });

const REGIONS = {
  NA: { label: 'N. AMERICA',   short: 'N.Am',    color: '#194069' },
  LA: { label: 'LATIN AM.',    short: 'LatAm',   color: '#582F75' },
  EU: { label: 'EUROPE',       short: 'Eur',     color: '#145550' },
  ME: { label: 'MIDDLE EAST',  short: 'ME',      color: '#9E1F1F' },
  AF: { label: 'AFRICA',       short: 'Africa',  color: '#1F5B37' },
  CA: { label: 'CENTRAL ASIA', short: 'C.Asia',  color: '#435468' },
  SA: { label: 'SOUTH ASIA',   short: 'S.Asia',  color: '#8E204B' },
  EA: { label: 'E. & SE ASIA', short: 'E/SE',    color: '#944B10' },
  OC: { label: 'OCEANIA',      short: 'Oceania', color: '#10587C' },
};
const GLOBAL_STYLE = { label: 'GLOBAL', color: '#131E30' };

// 4 Cinematic Print-Editorial Hero Scenes (238x132 viewBox)
const HERO_SVGS = {
  gulf: `<svg viewBox="0 0 238 132" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#091324"/><stop offset="56%" stop-color="#1A3250"/><stop offset="100%" stop-color="#563F46"/>
      </linearGradient>
      <radialGradient id="bGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFFFFF"/><stop offset="34%" stop-color="#FDE047"/>
        <stop offset="72%" stop-color="#F97316" stop-opacity="0.72"/><stop offset="100%" stop-color="#EF4444" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="jFire" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#FEF08A"/><stop offset="45%" stop-color="#F97316"/><stop offset="100%" stop-color="#DC2626" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="238" height="132" fill="url(#gSky)"/>
    <g stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="0.6">
      <line x1="0" y1="14" x2="238" y2="14"/><line x1="0" y1="28" x2="238" y2="28"/><line x1="0" y1="42" x2="238" y2="42"/>
    </g>
    <path d="M106 30 A6.5 6.5 0 1 1 113 22 A5.2 5.2 0 1 0 106 30 Z" fill="#FDE68A" opacity="0.88"/>
    <circle cx="170" cy="102" r="26" fill="none" stroke="#7DD3FC" stroke-opacity="0.36" stroke-width="1" stroke-dasharray="3 2"/>
    <circle cx="170" cy="102" r="50" fill="none" stroke="#7DD3FC" stroke-opacity="0.24" stroke-width="1" stroke-dasharray="3 2"/>
    <circle cx="170" cy="102" r="74" fill="none" stroke="#7DD3FC" stroke-opacity="0.14" stroke-width="1"/>
    <path d="M0 101 Q58 93 120 101 T238 98 L238 132 L0 132 Z" fill="#CFAF7E"/>
    <path d="M0 110 Q90 103 170 111 T238 108 L238 132 L0 132 Z" fill="#A68250"/>
    <!-- Riyadh Skyline -->
    <g fill="#0C1524">
      <rect x="124" y="84" width="10" height="20"/>
      <polygon points="138,104 144.5,66 151,104"/><circle cx="144.5" cy="74" r="2.3" fill="#38BDF8"/>
      <rect x="154" y="77" width="10" height="27"/>
      <path d="M167 104 L167 52 L172 52 Q177.5 65 183 52 L188 52 L188 104 Z"/>
      <path d="M171.5 52 Q177.5 67 183.5 52 Z" fill="#1A3250"/>
      <rect x="192" y="74" width="12" height="30"/><rect x="207" y="82" width="10" height="22"/><rect x="220" y="88" width="12" height="16"/>
    </g>
    <g fill="#FDE68A" opacity="0.8">
      <rect x="157" y="82" width="2" height="2.5"/><rect x="157" y="89" width="2" height="2.5"/>
      <rect x="196" y="79" width="2" height="2.5"/><rect x="200" y="86" width="2" height="2.5"/>
      <rect x="170" y="76" width="2" height="13"/><rect x="183" y="76" width="2" height="13"/>
    </g>
    <path d="M40 94 Q90 19 138 38" fill="none" stroke="#FB7185" stroke-width="2.2" stroke-dasharray="4 2"/>
    <path d="M56 96 Q116 24 162 30" fill="none" stroke="#FB7185" stroke-width="2.2" stroke-dasharray="4 2"/>
    <path d="M168 103 Q154 70 138 38" fill="none" stroke="#7DD3FC" stroke-width="2"/>
    <path d="M174 103 Q169 66 162 30" fill="none" stroke="#7DD3FC" stroke-width="2"/>
    <circle cx="138" cy="38" r="15" fill="url(#bGlow)"/>
    <polygon points="138,28 140.8,35.2 148,38 140.8,40.8 138,48 135.2,40.8 128,38 135.2,35.2" fill="#FEF08A"/>
    <circle cx="162" cy="30" r="14" fill="url(#bGlow)"/>
    <polygon points="162,21 164.5,27.5 171,30 164.5,32.5 162,39 159.5,32.5 153,30 159.5,27.5" fill="#FEF08A"/>
    <!-- Jazan Refinery -->
    <g>
      <path d="M27 81 C14 64 23 44 48 36 C65 32 77 22 90 12 C64 14 35 25 18 47 C8 60 12 75 23 85 Z" fill="#1E293B" opacity="0.88"/>
      <ellipse cx="33" cy="89" rx="19" ry="15" fill="url(#jFire)"/>
      <rect x="12" y="80" width="7" height="24" fill="#0F172A"/><rect x="22" y="71" width="6.5" height="33" fill="#1E293B"/>
      <rect x="31" y="83" width="14" height="21" fill="#0F172A"/><ellipse cx="55" cy="95" rx="11.5" ry="8.5" fill="#334155"/>
      <rect x="43.5" y="95" width="23" height="9" fill="#334155"/>
      <path d="M22 92 Q30 74 38 92 Q31 96 22 92 Z" fill="#FEF08A"/>
    </g>
    <rect x="6" y="6" width="88" height="17" rx="1.5" fill="#9E1F1F"/>
    <text x="50" y="17.8" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="9.2" font-weight="900" text-anchor="middle">JAZAN: 1 DEAD</text>
    <rect x="114" y="6" width="118" height="17" rx="1.5" fill="#38BDF8"/>
    <text x="173" y="17.8" fill="#091324" font-family="Helvetica,Arial,sans-serif" font-size="9.1" font-weight="900" text-anchor="middle">RIYADH: 2 DOWNED</text>
    <text x="38" y="123" fill="#14181F" font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="900" text-anchor="middle">JAZAN</text>
    <text x="172" y="123" fill="#14181F" font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="900" text-anchor="middle">RIYADH</text>
  </svg>`,

  macys: `<svg viewBox="0 0 238 132" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="nSky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#121E2F"/><stop offset="56%" stop-color="#293C53"/><stop offset="100%" stop-color="#475569"/></linearGradient>
      <radialGradient id="balG" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#EF4444"/><stop offset="68%" stop-color="#9E1F1F"/><stop offset="100%" stop-color="#7F1D1D"/></radialGradient>
    </defs>
    <rect width="238" height="132" fill="url(#nSky)"/>
    <path d="M-10 30 Q22 14 55 25 Q86 10 124 23 Q160 8 198 23 Q222 14 248 29 L248 0 L-10 0 Z" fill="#0C1522" opacity="0.62"/>
    <g stroke="#93C5FD" stroke-width="1.2" stroke-opacity="0.54">
      <line x1="18" y1="18" x2="4" y2="46"/><line x1="52" y1="14" x2="38" y2="42"/><line x1="86" y1="22" x2="72" y2="50"/>
      <line x1="190" y1="14" x2="176" y2="42"/><line x1="220" y1="26" x2="206" y2="54"/><line x1="34" y1="56" x2="20" y2="84"/>
      <line x1="172" y1="58" x2="158" y2="86"/>
    </g>
    <path d="M10 46 Q48 35 84 46 T136 39" fill="none" stroke="#E2E8F0" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
    <path d="M16 61 Q58 51 95 61" fill="none" stroke="#CBD5E1" stroke-width="1.8" stroke-linecap="round" opacity="0.68"/>
    <g fill="#0C1522">
      <rect x="5" y="80" width="19" height="52"/><rect x="27" y="63" width="18" height="69"/><rect x="48" y="76" width="23" height="56"/>
      <rect x="152" y="67" width="14" height="65"/><polygon points="152,67 159,46 166,67"/><line x1="159" y1="38" x2="159" y2="46" stroke="#0C1522" stroke-width="1.6"/>
      <rect x="174" y="54" width="23" height="78"/><rect x="178" y="42" width="15" height="12"/><rect x="182" y="31" width="7" height="11"/><line x1="185.5" y1="17" x2="185.5" y2="31" stroke="#0C1522" stroke-width="2"/>
      <rect x="201" y="72" width="17" height="60"/><rect x="221" y="84" width="16" height="48"/>
    </g>
    <g fill="#FDE68A" opacity="0.62">
      <rect x="31" y="69" width="2.5" height="3"/><rect x="37" y="69" width="2.5" height="3"/>
      <rect x="179" y="60" width="2.5" height="3"/><rect x="185" y="60" width="2.5" height="3"/><rect x="191" y="60" width="2.5" height="3"/>
    </g>
    <g transform="translate(122,53) rotate(20)">
      <ellipse cx="0" cy="0" rx="39" ry="27" fill="url(#balG)" stroke="#FCA5A5" stroke-width="1.5"/>
      <ellipse cx="-13" cy="-10" rx="11" ry="5" fill="#FFFFFF" opacity="0.24"/>
      <polygon points="0,-18 5,-6 18,-6 7.5,2.2 11,14.5 0,7.2 -11,14.5 -7.5,2.2 -18,-6 -5,-6" fill="#FDE047"/>
      <text x="0" y="22" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="900" text-anchor="middle">100TH</text>
    </g>
    <line x1="99" y1="70" x2="74" y2="107" stroke="#F8FAFC" stroke-width="1.4" stroke-dasharray="2 1"/>
    <line x1="130" y1="78" x2="105" y2="107" stroke="#F8FAFC" stroke-width="1.4" stroke-dasharray="2 1"/>
    <rect x="0" y="107" width="238" height="25" fill="#131924"/>
    <text x="119" y="123" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="9.6" font-weight="900" text-anchor="middle">1ST DELAY IN 100 YRS → SAT 28 NOV</text>
    <rect x="6" y="6" width="104" height="17" rx="1.5" fill="#F59E0B"/>
    <text x="58" y="17.8" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="9.1" font-weight="900" text-anchor="middle">50–60 MPH GUSTS</text>
  </svg>`,

  markets: `<svg viewBox="0 0 238 132" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="mBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FCF9F2"/><stop offset="100%" stop-color="#EAE3D5"/></linearGradient>
    </defs>
    <rect width="238" height="132" fill="url(#mBg)" stroke="#C8BFB0" stroke-width="1"/>
    <line x1="12" y1="44" x2="226" y2="44" stroke="#D8D0C2" stroke-width="0.9"/>
    <line x1="12" y1="68" x2="226" y2="68" stroke="#D8D0C2" stroke-width="0.9"/>
    <line x1="12" y1="92" x2="226" y2="92" stroke="#475569" stroke-width="1.3"/>
    <rect x="6" y="6" width="112" height="17" rx="1.5" fill="#131E30"/>
    <text x="62" y="17.8" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.9" font-weight="900" text-anchor="middle">NYSE CLOSED (THU)</text>
    <rect x="122" y="6" width="110" height="17" rx="1.5" fill="#1F5B37"/>
    <text x="177" y="17.8" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.9" font-weight="900" text-anchor="middle">BRENT $96.57 (+2%)</text>
    <g font-family="Helvetica,Arial,sans-serif" text-anchor="middle">
      <rect x="16" y="40" width="34" height="52" rx="1.5" fill="#145550"/>
      <text x="33" y="36" fill="#145550" font-size="9.8" font-weight="900">+2.1%</text>
      <text x="33" y="103" fill="#14181F" font-size="9.2" font-weight="900">DAX</text>

      <rect x="59" y="47" width="34" height="45" rx="1.5" fill="#145550"/>
      <text x="76" y="43" fill="#145550" font-size="9.8" font-weight="900">+1.8%</text>
      <text x="76" y="103" fill="#14181F" font-size="9.2" font-weight="900">FTSE</text>

      <rect x="102" y="53" width="34" height="39" rx="1.5" fill="#145550"/>
      <text x="119" y="49" fill="#145550" font-size="9.8" font-weight="900">+1.6%</text>
      <text x="119" y="103" fill="#14181F" font-size="9.2" font-weight="900">CAC</text>

      <rect x="145" y="62" width="34" height="30" rx="1.5" fill="#194069"/>
      <text x="162" y="58" fill="#194069" font-size="9.8" font-weight="900">+1.2%</text>
      <text x="162" y="103" fill="#14181F" font-size="9.2" font-weight="900">HSI</text>

      <rect x="188" y="69" width="34" height="23" rx="1.5" fill="#194069"/>
      <text x="205" y="65" fill="#194069" font-size="9.8" font-weight="900">+0.9%</text>
      <text x="205" y="103" fill="#14181F" font-size="9.2" font-weight="900">N225</text>
    </g>
    <rect x="0" y="108" width="238" height="24" fill="#131924"/>
    <text x="119" y="123" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="900" text-anchor="middle">GOLD &gt;$3,600 · CHINA REJECTS US TARIFFS</text>
  </svg>`,

  ukeu: `<svg viewBox="0 0 238 132" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ukSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0E2338"/><stop offset="100%" stop-color="#194069"/></linearGradient>
      <linearGradient id="modBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E7DFCE"/><stop offset="100%" stop-color="#D7CCB6"/></linearGradient>
    </defs>
    <rect x="0" y="0" width="136" height="132" fill="url(#ukSky)"/>
    <rect x="133" y="0" width="105" height="132" fill="url(#modBg)"/>
    <!-- Subtle tactical map grid on MoD Reserve side -->
    <g stroke="#B8AC96" stroke-width="0.6" opacity="0.65">
      <line x1="133" y1="32" x2="238" y2="32"/><line x1="133" y1="64" x2="238" y2="64"/>
      <line x1="168" y1="0" x2="168" y2="96"/><line x1="204" y1="0" x2="204" y2="96"/>
    </g>
    <line x1="133" y1="0" x2="133" y2="132" stroke="#9C907C" stroke-width="1.6"/>
    <!-- Westminster Palace & Big Ben -->
    <g>
      <rect x="6" y="84" width="38" height="22" fill="#94A3B8" opacity="0.5"/>
      <rect x="14" y="56" width="23" height="50" fill="#E2E8F0"/>
      <polygon points="14,56 25.5,30 37,56" fill="#94A3B8"/>
      <line x1="25.5" y1="23" x2="25.5" y2="30" stroke="#FDE047" stroke-width="1.6"/>
      <circle cx="25.5" cy="68" r="7.5" fill="#FEF3C7" stroke="#0F172A" stroke-width="1.2"/>
      <line x1="25.5" y1="68" x2="25.5" y2="62.5" stroke="#0F172A" stroke-width="1.4"/>
      <line x1="25.5" y1="68" x2="30" y2="68" stroke="#0F172A" stroke-width="1.4"/>
    </g>
    <!-- EU 12-star Emblem -->
    <g transform="translate(100,67)">
      <circle r="21" fill="#1D4ED8" stroke="#93C5FD" stroke-width="1"/>
      <circle r="15" fill="none" stroke="#FDE047" stroke-width="2.1" stroke-dasharray="1.8 5.8"/>
      <text x="0" y="4.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="900" text-anchor="middle">EU</text>
    </g>
    <path d="M38 68 Q59 48 79 68" fill="none" stroke="#38BDF8" stroke-width="3.2"/>
    <path d="M38 72 Q59 54 79 72" fill="none" stroke="#FDE047" stroke-width="1.2" stroke-dasharray="3 2"/>
    <rect x="10" y="106" width="116" height="19" rx="1.5" fill="#38BDF8"/>
    <text x="68" y="118.5" fill="#0D1B2E" font-family="Helvetica,Arial,sans-serif" font-size="8.8" font-weight="900" text-anchor="middle">CARBON &amp; FOOD PACT</text>
    <text x="68" y="20" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="9.4" font-weight="900" text-anchor="middle">UK–EU RESET</text>
    <!-- Fanned Official MoD Reserve Dispatch Envelopes -->
    <g transform="translate(143,29)">
      <rect x="8" y="-3" width="74" height="46" rx="1.5" fill="#CFC4AE" stroke="#574E3E" stroke-width="0.9" transform="rotate(4 45 20)"/>
      <rect x="4" y="2" width="74" height="46" rx="1.5" fill="#E8E1D3" stroke="#475569" stroke-width="1"/>
      <rect x="0" y="7" width="74" height="46" rx="1.5" fill="#FFFFFF" stroke="#14181F" stroke-width="1.5"/>
      <polyline points="0,7 37,32 74,7" fill="none" stroke="#334155" stroke-width="1.4"/>
      <line x1="8" y1="45" x2="32" y2="45" stroke="#94A3B8" stroke-width="1.5"/>
      <circle cx="37" cy="32" r="9.5" fill="#9E1F1F" stroke="#5C1111" stroke-width="1"/>
      <text x="37" y="35.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.6" font-weight="900" text-anchor="middle">MoD</text>
    </g>
    <text x="185" y="19" fill="#14181F" font-family="Helvetica,Arial,sans-serif" font-size="9.2" font-weight="900" text-anchor="middle">UK RESERVE</text>
    <rect x="139" y="98" width="93" height="27" rx="1.5" fill="#131924"/>
    <text x="185.5" y="111" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="9.3" font-weight="900" text-anchor="middle">100K VETERANS</text>
    <text x="185.5" y="121.5" fill="#E2E8F0" font-family="Helvetica,Arial,sans-serif" font-size="7.5" font-weight="800" text-anchor="middle">SINCE COLD WAR</text>
  </svg>`
};

// 8 Richly Layered Secondary Editorial Illustrations (86x100 viewBox)
const CARD_SVGS = {
  kuwait: `<svg viewBox="0 0 86 100" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="kwG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0C192C"/><stop offset="100%" stop-color="#293E59"/></linearGradient></defs>
    <rect width="86" height="100" fill="url(#kwG)"/>
    <path d="M0 73 Q43 68 86 73 L86 100 L0 100 Z" fill="#CFAF7E"/>
    <rect x="18" y="71" width="50" height="8.5" fill="#334155"/>
    <path d="M25 71 A18 18 0 0 1 61 71 Z" fill="#E2E8F0" stroke="#64748B" stroke-width="0.9"/>
    <line x1="43" y1="53" x2="43" y2="45" stroke="#94A3B8" stroke-width="1.6"/>
    <polygon points="8,24 28,31 16,37" fill="#F87171"/>
    <line x1="25" y1="32" x2="50" y2="54" stroke="#FB7185" stroke-width="2" stroke-dasharray="3 2"/>
    <polygon points="50,44 53,51 60,54 53,57 50,64 47,57 40,54 47,51" fill="#FDE047"/>
    <circle cx="50" cy="54" r="3.2" fill="#FFFFFF"/>
    <rect x="7" y="7" width="9" height="12" fill="#16A34A"/><rect x="16" y="7" width="9" height="12" fill="#FFFFFF"/><rect x="25" y="7" width="9" height="12" fill="#DC2626"/>
    <rect x="5" y="80" width="76" height="16" rx="1.5" fill="#131924"/>
    <text x="43" y="91.5" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="9.5" font-weight="900" text-anchor="middle">2 KILLED</text>
  </svg>`,

  kyiv: `<svg viewBox="0 0 86 100" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="kvG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0B1E38"/><stop offset="100%" stop-color="#1E3A5F"/></linearGradient></defs>
    <rect width="86" height="100" fill="url(#kvG)"/>
    <rect x="0" y="72" width="86" height="28" fill="#EAB308"/>
    <!-- Kyiv St. Sophia golden dome & darkened blocks -->
    <rect x="4" y="56" width="12" height="16" fill="#0E1B30"/>
    <path d="M10 56 Q16 44 22 56 Z" fill="#F59E0B"/><line x1="16" y1="41" x2="16" y2="46" stroke="#FDE047" stroke-width="1.3"/>
    <rect x="68" y="52" width="14" height="20" fill="#0E1B30"/>
    <rect x="71" y="57" width="2.5" height="3" fill="#FDE68A" opacity="0.6"/><rect x="76" y="63" width="2.5" height="3" fill="#FDE68A" opacity="0.6"/>
    <!-- Detailed lattice transmission tower -->
    <g stroke="#F8FAFC" stroke-width="1.7" fill="none">
      <line x1="45" y1="14" x2="31" y2="72"/><line x1="45" y1="14" x2="59" y2="72"/>
      <line x1="23" y1="29" x2="67" y2="29"/><line x1="27" y1="45" x2="63" y2="45"/>
      <line x1="33" y1="59" x2="57" y2="59"/>
      <line x1="36" y1="29" x2="54" y2="45"/><line x1="54" y1="29" x2="36" y2="45"/>
    </g>
    <polygon points="68,8 56,27 64,27 57,44 77,23 69,23" fill="#EF4444" stroke="#FFFFFF" stroke-width="1"/>
    <text x="43" y="90" fill="#0F172A" font-family="Helvetica,Arial,sans-serif" font-size="9.8" font-weight="900" text-anchor="middle">GRID ALERT</text>
  </svg>`,

  bok: `<svg viewBox="0 0 86 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="86" height="100" fill="#FBF6EA" stroke="#C8BFB0"/>
    <rect x="0" y="0" width="86" height="21" fill="#944B10"/>
    <text x="43" y="14.2" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="9.4" font-weight="900" text-anchor="middle">BOK RATE</text>
    <!-- Subtle Namsan Seoul Tower silhouette watermark -->
    <g fill="#E6DCC8">
      <path d="M12 77 Q30 62 48 77 Z"/><rect x="28.5" y="42" width="3" height="24"/>
      <rect x="25" y="46" width="10" height="5" rx="1"/><line x1="30" y1="35" x2="30" y2="42" stroke="#E6DCC8" stroke-width="1.5"/>
    </g>
    <line x1="8" y1="77" x2="78" y2="77" stroke="#64748B" stroke-width="1.3"/>
    <polygon points="10,77 10,70 26,70 26,60 44,60 44,50 60,50 60,38 76,38 76,77" fill="#F59E0B" opacity="0.28"/>
    <polyline points="10,70 26,70 26,60 44,60 44,50 60,50 60,38 76,38" fill="none" stroke="#9E1F1F" stroke-width="3.2"/>
    <circle cx="76" cy="38" r="4" fill="#9E1F1F"/>
    <text x="45" y="34.5" fill="#9E1F1F" font-family="Helvetica,Arial,sans-serif" font-size="14.5" font-weight="900" text-anchor="middle">3.25%</text>
    <text x="43" y="92" fill="#14181F" font-family="Helvetica,Arial,sans-serif" font-size="9.2" font-weight="900" text-anchor="middle">+25 BPS (5–2)</text>
  </svg>`,

  india: `<svg viewBox="0 0 86 100" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="inSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#C25E0A"/><stop offset="52%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#FEF3C7"/></linearGradient></defs>
    <rect width="86" height="100" fill="url(#inSky)"/>
    <!-- Glowing sun behind Gateway of India -->
    <circle cx="43" cy="60" r="19" fill="#FEF08A" opacity="0.55"/>
    <g fill="#281715">
      <rect x="8" y="36" width="70" height="40"/>
      <rect x="17" y="27" width="52" height="10"/>
      <path d="M12,36 Q16.5,27 21,36 Z"/><path d="M65,36 Q69.5,27 74,36 Z"/>
      <path d="M34,27 Q43,16 52,27 Z"/>
      <path d="M30,76 L30,54 Q43,40 56,54 L56,76 Z" fill="#FDE68A"/>
      <path d="M14,76 L14,59 Q19.5,53 25,59 L25,76 Z" fill="#F59E0B"/>
      <path d="M61,76 L61,59 Q66.5,53 72,59 L72,76 Z" fill="#F59E0B"/>
    </g>
    <rect x="0" y="76" width="86" height="24" fill="#8E204B"/>
    <text x="43" y="87.5" fill="#FEF08A" font-family="Helvetica,Arial,sans-serif" font-size="9.4" font-weight="900" text-anchor="middle">26/11 · 18 YRS</text>
    <text x="43" y="96.8" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8" font-weight="900" text-anchor="middle">$500M WB DEAL</text>
  </svg>`,

  latam: `<svg viewBox="0 0 86 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="86" height="100" fill="#F2ECF7" stroke="#CDBEE0"/>
    <!-- Subtle South America backdrop -->
    <path d="M18,12 C38,8 62,16 74,34 C76,52 58,72 44,86 C32,84 24,62 16,44 C10,28 12,18 18,12 Z" fill="#E4D9F2"/>
    <path d="M23,14 L54,12 L71,29 L59,50 L41,48 L25,35 Z" fill="#1F5B37" stroke="#FFFFFF" stroke-width="0.9"/>
    <polygon points="47,21 58,31 47,41 36,31" fill="#FACC15"/><circle cx="47" cy="31" r="4.5" fill="#1D4ED8"/>
    <path d="M28,55 L49,57 L42,79 L29,83 L22,68 Z" fill="#38BDF8" stroke="#FFFFFF" stroke-width="0.9"/>
    <rect x="24" y="65" width="21" height="5.5" fill="#FFFFFF"/><circle cx="34.5" cy="67.8" r="2.4" fill="#F59E0B"/>
    <polyline points="8,56 30,51 44,55 62,48 78,50" fill="none" stroke="#DC2626" stroke-width="3.2"/>
    <rect x="5" y="80" width="76" height="16" rx="1.5" fill="#582F75"/>
    <text x="43" y="91.2" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.6" font-weight="900" text-anchor="middle">ENVOY PULLED</text>
  </svg>`,

  cjeu: `<svg viewBox="0 0 86 100" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D2EEF0"/><stop offset="100%" stop-color="#EEF8F6"/></linearGradient></defs>
    <rect width="86" height="100" fill="url(#cSky)" stroke="#9FCAC4"/>
    <!-- Classical marble courthouse facade -->
    <g fill="#CBD5E1">
      <polygon points="6,36 28,24 50,36"/>
      <rect x="10" y="36" width="4" height="32"/><rect x="19" y="36" width="4" height="32"/>
      <rect x="28" y="36" width="4" height="32"/><rect x="37" y="36" width="4" height="32"/>
    </g>
    <!-- Sunlit Wallonia hills -->
    <path d="M0 72 Q28 58 56 70 T86 64 L86 100 L0 100 Z" fill="#65A30D"/>
    <path d="M0 78 Q40 68 86 76 L86 100 L0 100 Z" fill="#4D7C0F"/>
    <!-- Twin wind turbines -->
    <line x1="56" y1="30" x2="56" y2="74" stroke="#14181F" stroke-width="2.8"/>
    <g transform="translate(56,30)" stroke="#145550" stroke-width="3" stroke-linecap="round">
      <line x1="0" y1="0" x2="0" y2="-22"/><line x1="0" y1="0" x2="19" y2="11"/><line x1="0" y1="0" x2="-19" y2="11"/>
      <circle r="3.4" fill="#14181F" stroke="none"/>
    </g>
    <line x1="25" y1="48" x2="25" y2="72" stroke="#334155" stroke-width="1.6"/>
    <g transform="translate(25,48)" stroke="#145550" stroke-width="1.8" stroke-linecap="round">
      <line x1="0" y1="0" x2="0" y2="-11"/><line x1="0" y1="0" x2="9.5" y2="5.5"/><line x1="0" y1="0" x2="-9.5" y2="5.5"/>
    </g>
    <rect x="5" y="80" width="76" height="16" rx="1.5" fill="#145550"/>
    <text x="43" y="91.2" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.8" font-weight="900" text-anchor="middle">EU WIND WIN</text>
  </svg>`,

  space: `<svg viewBox="0 0 86 100" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="eGlow" cx="50%" cy="100%" r="75%"><stop offset="0%" stop-color="#38BDF8" stop-opacity="0.7"/><stop offset="100%" stop-color="#070E24" stop-opacity="0"/></radialGradient></defs>
    <rect width="86" height="100" fill="#070E24"/>
    <rect width="86" height="80" fill="url(#eGlow)"/>
    <circle cx="13" cy="12" r="1.1" fill="#FFF"/><circle cx="72" cy="14" r="1.3" fill="#FFF"/><circle cx="55" cy="8" r="1" fill="#FFF"/>
    <path d="M0 75 Q43 58 86 75 L86 100 L0 100 Z" fill="#1D4ED8"/>
    <path d="M0 75 Q43 58 86 75" fill="none" stroke="#7DD3FC" stroke-width="2.5"/>
    <g transform="translate(38,29)">
      <rect x="-28" y="-9.5" width="15" height="6" fill="#F59E0B" stroke="#FDE68A" stroke-width="0.5"/>
      <rect x="-28" y="3.5" width="15" height="6" fill="#F59E0B" stroke="#FDE68A" stroke-width="0.5"/>
      <rect x="13" y="-9.5" width="15" height="6" fill="#F59E0B" stroke="#FDE68A" stroke-width="0.5"/>
      <rect x="13" y="3.5" width="15" height="6" fill="#F59E0B" stroke="#FDE68A" stroke-width="0.5"/>
      <line x1="-28" y1="0" x2="28" y2="0" stroke="#94A3B8" stroke-width="1.6"/>
      <rect x="-10" y="-3.2" width="20" height="6.4" rx="1" fill="#F1F5F9"/>
      <line x1="0" y1="3.2" x2="0" y2="12.5" stroke="#38BDF8" stroke-width="1.7" stroke-dasharray="2 1"/>
      <circle cx="0" cy="17.5" r="3.8" fill="#FFFFFF"/>
    </g>
    <path d="M67 74 Q72 56 77 43" fill="none" stroke="#F97316" stroke-width="2.3"/>
    <polygon points="77,38 73,47 80,47" fill="#FFFFFF"/>
    <rect x="5" y="80" width="76" height="16" rx="1.5" fill="#10587C"/>
    <text x="43" y="91.2" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="8.8" font-weight="900" text-anchor="middle">ISS + NZ #101</text>
  </svg>`,

  chess: `<svg viewBox="0 0 86 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="86" height="100" fill="#16202E"/>
    <g transform="translate(9,7)">
      <rect x="0" y="0" width="68" height="54" fill="#F5EFE6" stroke="#D97706" stroke-width="1.4"/>
      <rect x="0" y="0" width="17" height="13.5" fill="#334155"/><rect x="34" y="0" width="17" height="13.5" fill="#334155"/>
      <rect x="17" y="13.5" width="17" height="13.5" fill="#334155"/><rect x="51" y="13.5" width="17" height="13.5" fill="#334155"/>
      <rect x="0" y="27" width="17" height="13.5" fill="#334155"/><rect x="34" y="27" width="17" height="13.5" fill="#334155"/>
      <rect x="17" y="40.5" width="17" height="13.5" fill="#334155"/><rect x="51" y="40.5" width="17" height="13.5" fill="#334155"/>
      <g transform="translate(18,35)" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.2">
        <path d="M-5.5,8.5 L5.5,8.5 L3.2,-4.5 L-3.2,-4.5 Z"/><circle cx="0" cy="-7.5" r="3.6"/>
        <line x1="0" y1="-14" x2="0" y2="-9.5"/><line x1="-2.8" y1="-11.5" x2="2.8" y2="-11.5"/>
      </g>
      <g transform="translate(50,22)" fill="#0F172A" stroke="#FDE047" stroke-width="1.1">
        <path d="M-5.5,8.5 L5.5,8.5 L3.2,-4.5 L-3.2,-4.5 Z"/><circle cx="0" cy="-7.5" r="3.6"/>
        <line x1="0" y1="-14" x2="0" y2="-9.5"/><line x1="-2.8" y1="-11.5" x2="2.8" y2="-11.5"/>
      </g>
    </g>
    <rect x="6" y="66" width="74" height="29" rx="1.5" fill="#145550"/>
    <text x="43" y="80.5" fill="#FDE047" font-family="Helvetica,Arial,sans-serif" font-size="13.5" font-weight="900" text-anchor="middle">1½ – 1½</text>
    <text x="43" y="91.5" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.8" font-weight="900" text-anchor="middle">GAME 3 · GENEVA</text>
  </svg>`
};

const MAP_PINS = [
  { n: 35, x: 96,  y: 34, r: 'NA' },
  { n: 2,  x: 138, y: 49, r: 'NA' },
  { n: 13, x: 112, y: 58, r: 'NA' },
  { n: 36, x: 148, y: 97, r: 'LA' },
  { n: 9,  x: 176, y: 123, r: 'LA' },
  { n: 4,  x: 247, y: 36, r: 'EU' },
  { n: 10, x: 267, y: 41, r: 'EU' },
  { n: 12, x: 277, y: 52, r: 'EU' },
  { n: 6,  x: 312, y: 41, r: 'EU' },
  { n: 32, x: 242, y: 81, r: 'AF' },
  { n: 31, x: 274, y: 88, r: 'AF' },
  { n: 30, x: 303, y: 103, r: 'AF' },
  { n: 33, x: 298, y: 133, r: 'AF' },
  { n: 34, x: 307, y: 73, r: 'AF' },
  { n: 15, x: 324, y: 60, r: 'ME' },
  { n: 5,  x: 348, y: 62, r: 'ME' },
  { n: 1,  x: 342, y: 79, r: 'ME' },
  { n: 29, x: 380, y: 45, r: 'CA' },
  { n: 26, x: 384, y: 65, r: 'SA' },
  { n: 8,  x: 400, y: 79, r: 'SA' },
  { n: 22, x: 440, y: 55, r: 'EA' },
  { n: 23, x: 428, y: 85, r: 'EA' },
  { n: 24, x: 448, y: 104, r: 'EA' },
  { n: 7,  x: 470, y: 51, r: 'EA' },
  { n: 21, x: 492, y: 57, r: 'EA' },
  { n: 28, x: 478, y: 126, r: 'OC' },
  { n: 11, x: 522, y: 136, r: 'OC' },
];

const HERO_CARDS = [
  {
    n: 1, r: 'ME', field: 'CONFLICT · ENERGY',
    title: 'Riyadh Missiles Downed; Jazan Refinery Hit',
    body: 'Saudi air defenses intercept 2 Houthi ballistic missiles over Riyadh; strike hits Jazan refinery, killing 1 Nepali worker.',
    svg: HERO_SVGS.gulf,
  },
  {
    n: 2, r: 'NA', field: 'STORM · CULTURE',
    title: 'Storm Delays 100th Macy’s Parade for First Time',
    body: '50–60 mph gusts & East Coast rain force NYC to move the centennial Thanksgiving parade to Saturday 28 Nov.',
    svg: HERO_SVGS.macys,
  },
  {
    n: 3, r: 'GLOBAL', field: 'MARKETS · TRADE',
    title: 'Global Rally on US Holiday; China Rejects Tariffs',
    body: 'NYSE closed. DAX +2.1%, FTSE +1.8%, CAC +1.6%, HSI +1.2%, Nikkei +0.9%; Brent $96.57. China rejects US 20% tariff plan.',
    svg: HERO_SVGS.markets,
  },
  {
    n: 4, r: 'EU', field: 'DIPLOMACY · DEFENSE',
    title: 'UK–EU Reset Treaties & 100K Reserve Letters',
    body: 'UK tables bill linking EU carbon & food rules; Defense Ministry contacts ~100,000 veterans for first time since Cold War.',
    svg: HERO_SVGS.ukeu,
  },
];

const SECONDARY_CARDS = [
  {
    n: 5, r: 'ME',
    title: 'Kuwait Drone Kills 2 Italian Techs',
    body: 'Air-defense site hit; 2 Rheinmetall staff killed. Kuwait & Italy blame Iran [CLAIM: Tehran denies].',
    svg: CARD_SVGS.kuwait,
  },
  {
    n: 6, r: 'EU',
    title: 'Zelensky Grid Alert & BBC Interview',
    body: 'Warns of major power-grid assault after Kyiv strikes; criticizes Trump calling Putin "my friend."',
    svg: CARD_SVGS.kyiv,
  },
  {
    n: 7, r: 'EA',
    title: 'Bank of Korea Hikes Rate to 3.25%',
    body: '5–2 vote (+25 bps) marks 3rd hike of 2026 on inflation & AI exports; KOSPI closes +0.29%.',
    svg: CARD_SVGS.bok,
  },
  {
    n: 8, r: 'SA',
    title: 'India Marks 26/11 & $500M WB Deal',
    body: 'Marks Constitution Day & 18th 26/11 anniversary; World Bank backs $500M infrastructure package.',
    svg: CARD_SVGS.india,
  },
  {
    n: 9, r: 'LA',
    title: 'Brazil Pulls Envoy, Omits Milei',
    body: 'Brasilia permanently withdraws Amb. Bitelli & omits Pres. Milei from Lula’s inauguration.',
    svg: CARD_SVGS.latam,
  },
  {
    n: 10, r: 'EU',
    title: 'EU Court Backs Wind Over Heritage',
    body: 'Top EU court (Case C-325/25) rules green-energy priority overrides local scenic wind refusals.',
    svg: CARD_SVGS.cjeu,
  },
  {
    n: 11, r: 'OC',
    title: 'ISS Docking & Rocket Lab #101',
    body: 'Progress 97 docks at ISS (12:08Z, 3t cargo); NZ Electron #101 orbits Japanese radar satellite.',
    svg: CARD_SVGS.space,
  },
  {
    n: 12, r: 'EU',
    title: 'World Chess Game 3 Drawn (1½–1½)',
    body: 'Geneva: Defending champion Gukesh holds Sindarov in 60-move Berlin Defence endgame.',
    svg: CARD_SVGS.chess,
  },
];

// 24 razor-neutral, wire-service single-region stories (#13–#36 = 36 total verified stories)
const LEDGER = [
  // Col 1
  { n: 13, r: 'NA', head: 'NFL Thanksgiving:', text: 'Three last-second finishes: Bears 39–35 Lions, Eagles 39–38 Cowboys, Bills 13–10 Chiefs.' },
  { n: 14, r: 'NA', head: 'Trump–Rutte Talks:', text: 'US President hosts NATO Chief Mark Rutte in Florida on Ukraine, Iran & defense spending.' },
  { n: 15, r: 'ME', head: 'Gaza & Lebanon:', text: 'Israeli strike in central Gaza kills Hamas figure Khaled Abu Nada & 8; jets hit Beqaa Valley.' },
  { n: 16, r: 'EU', head: 'FIFA Cyberattack:', text: 'World football body confirms breach exposing limited internal business & personal data.' },
  { n: 17, r: 'EU', head: 'UK BBC Inquiry:', text: 'Government antisemitism adviser Lord John Mann opens formal BBC probe after staff complaints.' },
  { n: 18, r: 'EU', head: 'Frankfurt Court:', text: 'German appeals court rules post-Brexit English corporate debt-restructuring plans bind creditors.' },
  // Col 2
  { n: 19, r: 'EU', head: 'Europe Security:', text: 'Latvia scrambles NATO jets over border drone; Germany arrests 2 in alleged synagogue plot.' },
  { n: 20, r: 'EU', head: 'UEFA Europa League:', text: 'Matchday 5: AC Milan 4–2 Olympiacos, Juventus 4–1 Omonia, Crystal Palace 2–1 Sociedad.' },
  { n: 21, r: 'EA', head: 'ASEAN+3 Kyoto:', text: 'China, Japan, S. Korea & ASEAN finance deputies launch cross-border digital payments group.' },
  { n: 22, r: 'EA', head: 'China–ADB Talks:', text: 'Premier Li Qiang meets Asian Development Bank chief Masato Kanda in Beijing on trade.' },
  { n: 23, r: 'EA', head: 'Bangkok Refinery:', text: 'Blast & fire at Bangchak oil refinery in Bangkok (07:45Z) injures 9 and halts units.' },
  { n: 24, r: 'EA', head: 'West Java Mine:', text: 'Flooded illegal gold mine toll in Bogor, Indonesia reaches at least 13 dead, 13 missing.' },
  // Col 3
  { n: 25, r: 'EA', head: 'AI Chips & Tidal:', text: 'US compute curbs delay Chinese AI models; ChipAgents expands; Tidal bans 100% AI music.' },
  { n: 26, r: 'SA', head: 'Pakistan Polio:', text: 'Health agency confirms 10th wild poliovirus case of 2026 in Karak—district’s first in 6 years.' },
  { n: 27, r: 'SA', head: 'Asia Cup Cricket:', text: 'Rising Stars semi-final (Doha): Sri Lanka A beats India A by 8 wickets chasing 318.' },
  { n: 28, r: 'OC', head: 'Australia & Fiji:', text: 'Parliament passes trade-pact consultation law & reviews Fiji alliance; Sydney tackles fire ants.' },
  { n: 29, r: 'CA', head: 'Central Asia:', text: 'Kyrgyzstan advances China power-import talks; Tashkent climate forum & Bishkek UN gender pact.' },
  { n: 30, r: 'AF', head: 'Africa Health & DRC:', text: 'UNAIDS warns aid cuts threaten HIV care in 5 African nations; DRC summons Uganda’s top envoy.' },
  // Col 4
  { n: 31, r: 'AF', head: 'Nigeria Drug Raid:', text: 'Anti-drug agency dismantles Enugu meth lab, seizing 1,512 kg ($227M) & arresting 5 Mexicans.' },
  { n: 32, r: 'AF', head: 'Senegal Standoff:', text: 'Assembly votes 128–9 against Pres. Faye’s decree enacting rejected 2026 budget, stalling IMF.' },
  { n: 33, r: 'AF', head: 'South Africa PPI:', text: 'Oct producer inflation rises to 8.1% (from 6.2%) on fuel; Pres. Ramaphosa reviews reforms.' },
  { n: 34, r: 'AF', head: 'Egypt & Sudan:', text: 'Central banks sign Cairo trade-settlement pact; UN agency reports 383,000+ fled Kordofan.' },
  { n: 35, r: 'NA', head: 'Canada & US Coast:', text: 'Ottawa tables Bill C-43 ($50B quake fund); coastal floods hit BC & king tides hit California.' },
  { n: 36, r: 'LA', head: 'Colombia–Peru Gas:', text: 'Colombian & Peruvian utilities sign ministry pact bringing natural gas to 15 Peruvian cities.' },
];

const TIMELINE = [
  { t: '01:00Z', label: 'Seoul: Bank of Korea hikes benchmark rate +25 bps to 3.25% (5–2)' },
  { t: '07:45Z', label: 'Bangkok: Bangchak Phra Khanong oil refinery blast injures 9' },
  { t: '08:30Z', label: 'Luxembourg: Top EU court backs renewable priority over scenic bans' },
  { t: '11:00Z', label: 'London: UK tables European Partnership Bill & EU reset treaties' },
  { t: '12:08Z', label: 'Orbit: Roscosmos Progress 97 cargo craft docks at ISS (3t cargo)' },
  { t: '14:00Z', label: 'Geneva: Gukesh & Sindarov draw World Chess Game 3 (1½–1½)' },
  { t: '16:30Z', label: 'Europe close: DAX +2.1%, FTSE +1.8%, CAC +1.6% (NYSE closed)' },
  { t: '17:30Z', label: 'US: NFL Thanksgiving tripleheader begins; storm delays Macy’s 100th' },
];

function buildWorldMapSvg() {
  const pinsSvg = MAP_PINS.map(p => {
    const col = REGIONS[p.r].color;
    return `<g transform="translate(${p.x},${p.y})">
      <circle r="7.4" fill="${col}" stroke="#FFFFFF" stroke-width="1.35"/>
      <text y="2.7" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="7.4" font-weight="900" text-anchor="middle">${p.n}</text>
    </g>`;
  }).join('');

  return `<svg viewBox="0 0 552 144" style="width:100%;height:144px;display:block;" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ocG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D5E3EE"/><stop offset="100%" stop-color="#E6EFF6"/></linearGradient>
    </defs>
    <rect width="552" height="144" fill="url(#ocG)"/>
    <g stroke="#B4C7D8" stroke-width="0.6" stroke-dasharray="2 3">
      <line x1="0" y1="36" x2="552" y2="36"/><line x1="0" y1="72" x2="552" y2="72" stroke-dasharray="none" stroke-opacity="0.48"/>
      <line x1="0" y1="108" x2="552" y2="108"/><line x1="138" y1="0" x2="138" y2="144"/>
      <line x1="276" y1="0" x2="276" y2="144"/><line x1="414" y1="0" x2="414" y2="144"/>
    </g>
    <!-- Cartographic Landmasses -->
    <g fill="#ECE3D0" stroke="#928670" stroke-width="0.85" stroke-linejoin="round">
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
    <!-- Subtle Cartographic Labels (zero overlap with pins) & Compass Rose -->
    <g fill="#6E6553" font-family="Georgia,serif" font-size="6.1" font-weight="700" letter-spacing="1.0" opacity="0.72">
      <text x="34" y="34">N. AMERICA</text>
      <text x="196" y="133">S. AMERICA</text>
      <text x="276" y="25">EUROPE</text>
      <text x="255" y="71">AFRICA</text>
      <text x="412" y="32">ASIA</text>
      <text x="415" y="139">OCEANIA</text>
    </g>
    <g transform="translate(26,120)" stroke="#7089A0" stroke-width="0.9" fill="none" opacity="0.78">
      <circle r="11" stroke-dasharray="1.5 1.5"/>
      <polygon points="0,-10 2.5,-2.5 0,0 -2.5,-2.5" fill="#194069" stroke="none"/>
      <polygon points="0,10 2.5,2.5 0,0 -2.5,2.5" fill="#7089A0" stroke="none"/>
      <line x1="-9" y1="0" x2="9" y2="0"/>
      <text x="0" y="-12.5" fill="#194069" stroke="none" font-family="Helvetica,Arial,sans-serif" font-size="6" font-weight="900" text-anchor="middle">N</text>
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
    background: #F9F5EB;
    color: #0D1118;
    font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 8px 12px 9px 12px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  /* CLASSIC BROADSHEET NAMEPLATE */
  .masthead {
    height: 66px;
    background: #121824;
    color: #FFFFFF;
    padding: 6px 14px;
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
    letter-spacing: 2px;
    color: #FBBF24;
    text-transform: uppercase;
  }
  .mast-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 30.5px;
    font-weight: 900;
    letter-spacing: -0.45px;
    line-height: 1.02;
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
    font-weight: 900;
    padding: 2px 7px;
    background: #1D273B;
    border: 1px solid #3D4F6F;
    color: #E2E8F0;
  }
  .pill.gold { background: #F59E0B; color: #121824; border-color: #F59E0B; }
  .mast-sub { font-size: 8.7px; font-weight: 700; color: #CBD5E1; white-space: nowrap; }

  /* SEAMLESS BROADSHEET HERO BAND */
  .hero-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    height: 243px;
    border-bottom: 2px solid #121824;
    padding-bottom: 5px;
  }
  .hero-col {
    padding: 0 7px;
    border-right: 1px solid #C8BFB0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .hero-col:first-child { padding-left: 0; }
  .hero-col:last-child { padding-right: 0; border-right: none; }
  .meta-line {
    display: flex;
    align-items: center;
    gap: 4.5px;
    border-bottom: 1.5px solid var(--rc);
    padding-bottom: 2.5px;
  }
  .pin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 16.5px;
    height: 16.5px;
    padding: 0 4px;
    border-radius: 99px;
    background: var(--rc);
    color: #FFFFFF;
    font-size: 9px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .rlabel {
    font-size: 8.2px;
    font-weight: 900;
    letter-spacing: 0.5px;
    color: var(--rc);
    text-transform: uppercase;
    white-space: nowrap;
  }
  .flabel {
    font-size: 7.4px;
    font-weight: 800;
    color: #556173;
    text-transform: uppercase;
    margin-left: auto;
    white-space: nowrap;
  }
  .hero-svg { width: 100%; height: 130px; line-height: 0; }
  .hero-svg svg { width: 100%; height: 130px; display: block; }
  .hero-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 14.5px;
    font-weight: 900;
    line-height: 1.09;
    color: #0B0F17;
  }
  .hero-body {
    font-size: 9.7px;
    line-height: 1.21;
    color: #1D2430;
  }

  /* SEAMLESS SECONDARY BAND (2 Rows x 4 Columns) */
  .sec-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(2, 108px);
    height: 223px;
    border-bottom: 2px solid #121824;
    padding-bottom: 5px;
  }
  .sec-cell {
    padding: 4px 7px;
    border-right: 1px solid #C8BFB0;
    border-bottom: 1px solid #D8D0C2;
    display: flex;
    gap: 6.5px;
    overflow: hidden;
  }
  .sec-cell:nth-child(4n+1) { padding-left: 0; }
  .sec-cell:nth-child(4n) { padding-right: 0; border-right: none; }
  .sec-cell:nth-child(n+5) { border-bottom: none; padding-top: 5px; padding-bottom: 0; }
  .sec-svg { width: 84px; height: 98px; flex-shrink: 0; }
  .sec-svg svg { width: 84px; height: 98px; display: block; }
  .sec-text {
    display: flex;
    flex-direction: column;
    gap: 2.5px;
    min-width: 0;
  }
  .sec-meta { display: flex; align-items: center; gap: 4px; }
  .sec-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 12.2px;
    font-weight: 900;
    line-height: 1.09;
    color: #0B0F17;
  }
  .sec-body {
    font-size: 9.1px;
    line-height: 1.19;
    color: #1D2430;
  }

  /* MIDDLE BAND: CARTOGRAPHIC WORLD MAP + TIMELINE + DATE AUDIT */
  .mid-row {
    display: grid;
    grid-template-columns: 562px 1fr;
    gap: 10px;
    height: 174px;
    border-bottom: 2px solid #121824;
    padding-bottom: 5px;
  }
  .map-col {
    display: flex;
    flex-direction: column;
    gap: 3px;
    border-right: 1px solid #C8BFB0;
    padding-right: 10px;
  }
  .sec-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #C8BFB0;
    padding-bottom: 2px;
  }
  .sec-hdr-title {
    font-size: 9.1px;
    font-weight: 900;
    letter-spacing: 0.7px;
    color: #0B0F17;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .legend {
    display: flex;
    flex-wrap: nowrap;
    gap: 4.5px;
    font-size: 7.4px;
    font-weight: 900;
  }
  .leg-item { display: inline-flex; align-items: center; gap: 2px; color: #0B0F17; }
  .leg-dot { width: 6.2px; height: 6.2px; border-radius: 50%; display: inline-block; }

  .right-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 4px;
    height: 168px;
  }
  .tl-list { display: flex; flex-direction: column; gap: 1.5px; margin-top: 2px; }
  .tl-item {
    display: flex;
    align-items: baseline;
    gap: 6px;
    font-size: 8.35px;
    line-height: 1.15;
    color: #0D1118;
  }
  .tl-time {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 7.9px;
    font-weight: 900;
    color: #194069;
    background: #E6EFF7;
    padding: 0.5px 4px;
    min-width: 42px;
    text-align: center;
    flex-shrink: 0;
  }
  .audit-box {
    background: #FDF5DE;
    border: 1px solid #C87D14;
    border-left: 4px solid #A86414;
    padding: 3px 7px;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .audit-hdr {
    font-size: 8.1px;
    font-weight: 900;
    color: #8A4608;
    letter-spacing: 0.45px;
    text-transform: uppercase;
  }
  .audit-text {
    font-size: 8px;
    line-height: 1.18;
    color: #6B3606;
  }

  /* BOTTOM BROADSHEET LEDGER (24 Wire-Service Single-Region Stories, 4x6 Columns) */
  .ledger-band {
    flex: 1;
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
    gap: 2px;
    border-right: 1px solid #C8BFB0;
    padding-right: 8px;
  }
  .ledger-col:last-child { border-right: none; padding-right: 0; }
  .l-item {
    display: flex;
    align-items: flex-start;
    gap: 4.5px;
    font-size: 8.8px;
    line-height: 1.21;
    color: #0D1118;
    border-bottom: 0.5px solid #DFD7C8;
    padding-bottom: 2.5px;
  }
  .l-item:last-child { border-bottom: none; padding-bottom: 0; }
  .l-pin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 16px;
    height: 14px;
    background: var(--rc);
    color: #FFFFFF;
    font-size: 7.8px;
    font-weight: 900;
    margin-top: 1px;
    flex-shrink: 0;
  }
  .l-head { font-weight: 900; color: #0B0F17; }
</style>
</head>
<body>
<div class="page">
  <header class="masthead">
    <div class="mast-left">
      <div class="mast-kicker">THE WORLD IN ONE DAY · VERIFIED DAILY BROADSHEET</div>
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

  <section class="hero-grid">
    ${HERO_CARDS.map(c => {
      const reg = c.r === 'GLOBAL' ? GLOBAL_STYLE : REGIONS[c.r];
      return `<article class="hero-col" style="--rc:${reg.color}">
        <div class="meta-line">
          <span class="pin">${c.n}</span>
          <span class="rlabel">${reg.label}</span>
          <span class="flabel">${c.field}</span>
        </div>
        <div class="hero-svg">${c.svg}</div>
        <h2 class="hero-title">${c.title}</h2>
        <p class="hero-body">${c.body}</p>
      </article>`;
    }).join('')}
  </section>

  <section class="sec-grid">
    ${SECONDARY_CARDS.map(c => {
      const reg = REGIONS[c.r];
      return `<article class="sec-cell" style="--rc:${reg.color}">
        <div class="sec-svg">${c.svg}</div>
        <div class="sec-text">
          <div class="sec-meta">
            <span class="pin">${c.n}</span>
            <span class="rlabel">${reg.label}</span>
          </div>
          <h3 class="sec-title">${c.title}</h3>
          <p class="sec-body">${c.body}</p>
        </div>
      </article>`;
    }).join('')}
  </section>

  <section class="mid-row">
    <div class="map-col">
      <div class="sec-hdr">
        <span class="sec-hdr-title">WORLD STORY MAP (26 NOV)</span>
        <div class="legend">
          ${Object.values(REGIONS).map(reg => `<span class="leg-item"><i class="leg-dot" style="background:${reg.color}"></i>${reg.short}</span>`).join('')}
        </div>
      </div>
      ${buildWorldMapSvg()}
    </div>
    <div class="right-col">
      <div>
        <div class="sec-hdr">
          <span class="sec-hdr-title">CHRONOLOGICAL UTC TIMELINE · 26 NOV 2026</span>
          <span style="font-size:7.6px;font-weight:900;color:#556173">00:00–23:59Z</span>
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

  <section class="ledger-band">
    <div class="sec-hdr">
      <span class="sec-hdr-title">ALSO ON THURSDAY, 26 NOVEMBER 2026 — GLOBAL BRIEFING LEDGER (#13–#36)</span>
      <span style="font-size:7.9px;font-weight:800;color:#475569">Diplomacy · Conflict · Courts · Cyber · Finance · Energy · Tech/AI · Health · Climate · Crime · Sport</span>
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
