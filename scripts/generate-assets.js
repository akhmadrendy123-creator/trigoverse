import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('public/assets');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

function createCharacterSvg({ name, color, eyeGlow, pose, badge, expression }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600">
  <defs>
    <linearGradient id="suitGrad_${name}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="50%" stop-color="#1e293b" />
      <stop offset="100%" stop-color="#020617" />
    </linearGradient>
    <linearGradient id="neon_${name}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${color}" />
      <stop offset="100%" stop-color="#38bdf8" />
    </linearGradient>
    <filter id="glow_${name}" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Aura / Wings if flying -->
  ${pose === 'terbang' ? `
    <path d="M 50 350 Q 120 280 180 320 Q 120 420 50 350 Z" fill="${color}" opacity="0.6" filter="url(#glow_${name})" />
    <path d="M 350 350 Q 280 280 220 320 Q 280 420 350 350 Z" fill="${color}" opacity="0.6" filter="url(#glow_${name})" />
    <circle cx="200" cy="380" r="140" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="8 6" opacity="0.4" />
  ` : ''}

  <!-- Torso & Cyber Armor -->
  <path d="M 120 300 L 200 260 L 280 300 L 260 520 L 140 520 Z" fill="url(#suitGrad_${name})" stroke="#334155" stroke-width="3" />
  <path d="M 160 300 L 200 340 L 240 300 L 225 460 L 175 460 Z" fill="#090d16" stroke="${color}" stroke-width="2" />
  <circle cx="200" cy="370" r="18" fill="#0284c7" filter="url(#glow_${name})" />
  <circle cx="200" cy="370" r="10" fill="#e0f2fe" />

  <!-- Shoulder Armor -->
  <path d="M 90 310 L 130 280 L 140 340 L 95 360 Z" fill="#1e293b" stroke="${color}" stroke-width="2" />
  <path d="M 310 310 L 270 280 L 260 340 L 305 360 Z" fill="#1e293b" stroke="${color}" stroke-width="2" />

  <!-- Neck -->
  <rect x="175" y="220" width="50" height="50" rx="6" fill="#1e293b" />
  <line x1="180" y1="240" x2="220" y2="240" stroke="${color}" stroke-width="2" opacity="0.7" />

  <!-- Head / Hair -->
  <ellipse cx="200" cy="180" rx="55" ry="65" fill="#fbcfe8" />
  
  <!-- Character Hair & Face styling -->
  ${name.includes('mikael') ? `
    <!-- Mikael messy spiky cyber hair (blue-tinted slate) -->
    <path d="M 140 180 Q 140 110 200 110 Q 260 110 260 180 C 255 140 230 130 200 135 C 170 130 145 150 140 180 Z" fill="#1e1b4b" />
    <path d="M 160 120 L 180 80 L 195 120 L 225 75 L 235 125 Z" fill="#312e81" />
  ` : name.includes('kaela') ? `
    <!-- Kaela sleek ponytail / hair with neon ribbons -->
    <path d="M 140 180 Q 140 100 200 100 Q 260 100 260 180 C 250 130 220 125 200 130 C 180 125 150 130 140 180 Z" fill="#4c0519" />
    <path d="M 130 180 L 115 320 L 135 340 L 145 220 Z" fill="#881337" />
    <path d="M 270 180 L 285 320 L 265 340 L 255 220 Z" fill="#881337" />
  ` : `
    <!-- Jenderal commander cap & hologram styling -->
    <path d="M 130 140 L 270 140 L 260 100 L 140 100 Z" fill="#0f172a" stroke="${color}" stroke-width="3" />
    <rect x="180" y="110" width="40" height="15" fill="#eab308" />
  `}

  <!-- Cyber Eyepiece / Visor -->
  <path d="M 160 170 Q 200 160 240 170 L 245 190 Q 200 180 155 190 Z" fill="#020617" stroke="${color}" stroke-width="2" filter="url(#glow_${name})" />
  <circle cx="180" cy="180" r="4" fill="${eyeGlow}" />
  <circle cx="220" cy="180" r="4" fill="${eyeGlow}" />
  
  <!-- Expression details -->
  ${expression === 'nguap' ? `
    <ellipse cx="200" cy="210" rx="12" ry="16" fill="#450a0a" stroke="#f43f5e" stroke-width="2" />
    <text x="240" y="150" font-family="sans-serif" font-size="28" fill="#38bdf8" font-weight="bold">Zzz...</text>
  ` : expression === 'murung' ? `
    <path d="M 185 215 Q 200 205 215 215" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
    <path d="M 170 165 L 190 172" stroke="#475569" stroke-width="2" />
    <path d="M 230 165 L 210 172" stroke="#475569" stroke-width="2" />
  ` : expression === 'senyum' ? `
    <path d="M 185 205 Q 200 220 215 205" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" />
  ` : `
    <line x1="185" y1="210" x2="215" y2="210" stroke="#334155" stroke-width="3" stroke-linecap="round" />
  `}

  <!-- Badge / Name tag -->
  <rect x="130" y="540" width="140" height="36" rx="6" fill="#020617" stroke="${color}" stroke-width="2" />
  <text x="200" y="564" font-family="'Orbitron', monospace, sans-serif" font-size="14" fill="#ffffff" font-weight="bold" text-anchor="middle" letter-spacing="2">
    ${badge}
  </text>
</svg>`;
}

function createBackgroundSvg({ type, title, subtitle }) {
  if (type === 'kelas') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#0b132b" />
          <stop offset="50%" stop-color="#1c2541" />
          <stop offset="100%" stop-color="#0a0908" />
        </linearGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#bgGrad)" />
      <!-- Futuristic Window looking at futuristic oceanic towers -->
      <polygon points="150,100 1770,100 1680,680 240,680" fill="#030712" stroke="#0ea5e9" stroke-width="3" opacity="0.7"/>
      <!-- Grid -->
      <g stroke="#1e293b" stroke-width="1" opacity="0.6">
        ${Array.from({ length: 15 }).map((_, i) => `<line x1="0" y1="${i * 72}" x2="1920" y2="${i * 72}" />`).join('')}
        ${Array.from({ length: 25 }).map((_, i) => `<line x1="${i * 80}" y1="0" x2="${i * 80}" y2="1080" />`).join('')}
      </g>
      <!-- Hologram Board -->
      <rect x="560" y="160" width="800" height="420" rx="16" fill="#0284c7" fill-opacity="0.12" stroke="#38bdf8" stroke-width="3" />
      <text x="960" y="240" font-family="'Orbitron', sans-serif" font-size="32" fill="#38bdf8" text-anchor="middle" font-weight="bold">OCEANIC ACADEMY - TRIGONOMETRY 101</text>
      <text x="960" y="320" font-family="monospace" font-size="28" fill="#67e8f9" text-anchor="middle">sin²θ + cos²θ = 1</text>
      <text x="960" y="380" font-family="monospace" font-size="26" fill="#a5f3fc" text-anchor="middle">tan θ = sin θ / cos θ  |  SOH - CAH - TOA</text>
      <text x="960" y="460" font-family="monospace" font-size="22" fill="#94a3b8" text-anchor="middle">Fase Dasar: Proyeksi Sudut &amp; Vektor Radar Laut</text>
      <!-- Desks silhouettes -->
      <path d="M 0 780 L 1920 780 L 1920 1080 L 0 1080 Z" fill="#030712" />
      <line x1="0" y1="780" x2="1920" y2="780" stroke="#0ea5e9" stroke-width="4" />
    </svg>`;
  }

  if (type === 'hitam') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
      <rect width="1920" height="1080" fill="#050508" />
      <g stroke="#dc2626" stroke-width="2" opacity="0.35">
        ${Array.from({ length: 12 }).map((_, i) => `<circle cx="960" cy="540" r="${(i + 1) * 75}" fill="none" stroke-dasharray="12 12" />`).join('')}
        <line x1="0" y1="540" x2="1920" y2="540" />
        <line x1="960" y1="0" x2="960" y2="1080" />
      </g>
      <rect x="460" y="440" width="1000" height="200" rx="12" fill="#7f1d1d" fill-opacity="0.3" stroke="#ef4444" stroke-width="3" />
      <text x="960" y="525" font-family="'Orbitron', sans-serif" font-size="44" fill="#ef4444" text-anchor="middle" font-weight="900" letter-spacing="6">ALERT LEVEL OMEGA</text>
      <text x="960" y="585" font-family="monospace" font-size="22" fill="#fca5a5" text-anchor="middle">ENCRYPTED QUANTUM FREQUENCY OVERRIDE DETECTED</text>
    </svg>`;
  }

  if (type === 'hologram') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
      <defs>
        <radialGradient id="holoGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stop-color="#0369a1" stop-opacity="0.4" />
          <stop offset="60%" stop-color="#0f172a" stop-opacity="0.9" />
          <stop offset="100%" stop-color="#020617" />
        </radialGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#holoGlow)" />
      <!-- Radar grid -->
      <circle cx="960" cy="540" r="400" fill="none" stroke="#0ea5e9" stroke-width="2" opacity="0.4" />
      <circle cx="960" cy="540" r="260" fill="none" stroke="#0ea5e9" stroke-width="1.5" stroke-dasharray="8 8" opacity="0.5" />
      <circle cx="960" cy="540" r="130" fill="none" stroke="#0ea5e9" stroke-width="1" opacity="0.6" />
      <!-- Oil Rig Aegis Ocean-X wireframe representation -->
      <g stroke="#38bdf8" stroke-width="3" fill="none" opacity="0.7">
        <polygon points="960,300 840,460 1080,460" />
        <polygon points="840,460 760,650 1160,650 1080,460" />
        <line x1="960" y1="240" x2="960" y2="300" stroke-width="6" />
        <line x1="760" y1="650" x2="720" y2="760" />
        <line x1="1160" y1="650" x2="1200" y2="760" />
        <line x1="960" y1="650" x2="960" y2="760" />
        <line x1="680" y1="760" x2="1240" y2="760" stroke-width="5" stroke="#ef4444" />
      </g>
      <text x="960" y="810" font-family="'Orbitron', sans-serif" font-size="28" fill="#ef4444" text-anchor="middle" font-weight="bold">KILANG MINYAK 'AEGIS OCEAN-X' [TERBAJAK - KASTOLAN]</text>
      <text x="960" y="850" font-family="monospace" font-size="18" fill="#38bdf8" text-anchor="middle">SISTEM PERTAHANAN TERKUNCI: PERSAMAAN TRIGONOMETRI KOMPLEKS</text>
    </svg>`;
  }

  if (type === 'helikopter') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
      <defs>
        <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#0f172a" />
          <stop offset="60%" stop-color="#1e1b4b" />
          <stop offset="100%" stop-color="#311042" />
        </linearGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#skyGrad)" />
      <!-- City skyline & rooftop helipad -->
      <polygon points="200,900 1720,900 1920,1080 0,1080" fill="#090d16" stroke="#0284c7" stroke-width="4" />
      <circle cx="960" cy="990" r="160" fill="none" stroke="#eab308" stroke-width="6" />
      <text x="960" y="1030" font-family="'Orbitron', sans-serif" font-size="110" fill="#eab308" text-anchor="middle" font-weight="bold" opacity="0.6">H</text>
      <!-- Helicopter Stealth VTOL silhouette -->
      <g fill="#020617" stroke="#38bdf8" stroke-width="3">
        <ellipse cx="960" cy="460" rx="300" ry="90" />
        <ellipse cx="960" cy="360" rx="420" ry="12" fill="#38bdf8" opacity="0.8" />
        <polygon points="1240,450 1480,420 1480,480" />
        <rect x="1450" y="370" width="15" height="130" fill="#38bdf8" />
        <polygon points="820,440 760,490 890,490" fill="#0369a1" />
        <!-- Cockpit glass glow -->
        <path d="M 720 440 Q 820 400 880 440 Z" fill="#38bdf8" opacity="0.7" />
      </g>
      <!-- Searchlight beam -->
      <polygon points="800,480 300,1080 650,1080" fill="#38bdf8" opacity="0.15" />
      <text x="960" y="180" font-family="'Orbitron', sans-serif" font-size="34" fill="#a855f7" text-anchor="middle" font-weight="bold">VTOL EXTRACTION UNIT READY</text>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080"><rect width="1920" height="1080" fill="#020617"/></svg>`;
}

const assets = [
  // Characters
  { filename: 'mikael-terbang.png', content: createCharacterSvg({ name: 'mikael', color: '#06b6d4', eyeGlow: '#22d3ee', pose: 'terbang', badge: 'AGENT MIKAEL', expression: 'normal' }) },
  { filename: 'kaela-terbang.png', content: createCharacterSvg({ name: 'kaela', color: '#ec4899', eyeGlow: '#f472b6', pose: 'terbang', badge: 'AGENT KAELA', expression: 'normal' }) },
  { filename: 'mikael-nguap.png', content: createCharacterSvg({ name: 'mikael', color: '#06b6d4', eyeGlow: '#22d3ee', pose: 'stand', badge: 'MIKAEL - TIRED', expression: 'nguap' }) },
  { filename: 'kaela-santai.png', content: createCharacterSvg({ name: 'kaela', color: '#ec4899', eyeGlow: '#f472b6', pose: 'stand', badge: 'KAELA - CALM', expression: 'senyum' }) },
  { filename: 'mikael-murung.png', content: createCharacterSvg({ name: 'mikael', color: '#06b6d4', eyeGlow: '#64748b', pose: 'stand', badge: 'MIKAEL - OVERWHELMED', expression: 'murung' }) },
  { filename: 'kaela-serius.png', content: createCharacterSvg({ name: 'kaela', color: '#ec4899', eyeGlow: '#f43f5e', pose: 'stand', badge: 'AGENT KAELA', expression: 'normal' }) },
  { filename: 'mikael-siaga.png', content: createCharacterSvg({ name: 'mikael', color: '#06b6d4', eyeGlow: '#22d3ee', pose: 'stand', badge: 'AGENT MIKAEL', expression: 'normal' }) },
  { filename: 'jenderal.png', content: createCharacterSvg({ name: 'jenderal', color: '#eab308', eyeGlow: '#facc15', pose: 'stand', badge: 'GEN. VANCE - COMMAND', expression: 'normal' }) },
  { filename: 'mikael-senyum.png', content: createCharacterSvg({ name: 'mikael', color: '#06b6d4', eyeGlow: '#38bdf8', pose: 'stand', badge: 'AGENT MIKAEL', expression: 'senyum' }) },

  // Backgrounds
  { filename: 'bg-kelas.jpg', content: createBackgroundSvg({ type: 'kelas' }) },
  { filename: 'bg-hitam.jpg', content: createBackgroundSvg({ type: 'hitam' }) },
  { filename: 'bg-hologram.jpg', content: createBackgroundSvg({ type: 'hologram' }) },
  { filename: 'bg-helikopter.jpg', content: createBackgroundSvg({ type: 'helikopter' }) },
];

for (const a of assets) {
  const filePath = path.join(outDir, a.filename);
  fs.writeFileSync(filePath, a.content, 'utf8');
}

console.log(`Successfully generated ${assets.length} assets into ${outDir}`);
