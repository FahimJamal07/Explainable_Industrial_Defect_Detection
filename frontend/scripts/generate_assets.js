/**
 * Asset Generator for MVTec AD Anomaly Detection Research Console
 * Generates production-grade SVGs for:
 * 1. src/assets/mvtec/[category]/[defect]_[type].svg (original, recon, heatmap, mask)
 * 2. src/assets/qualitative/[caseId]_[type].svg
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const baseDir = path.resolve(__dirname, '../src/assets');
const mvtecDir = path.join(baseDir, 'mvtec');
const qualDir = path.join(baseDir, 'qualitative');

fs.mkdirSync(mvtecDir, { recursive: true });
fs.mkdirSync(qualDir, { recursive: true });

// Helper to wrap SVG in standard 256x256 viewport
function svgWrap(content, bg = '#0f172a') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="100%" height="100%">
  <defs>
    <!-- Background filter and gradients -->
    <radialGradient id="vignette" cx="50%" cy="50%" r="50%">
      <stop offset="60%" stop-color="#1e293b" stop-opacity="0.4" />
      <stop offset="100%" stop-color="#020617" stop-opacity="0.9" />
    </radialGradient>
    <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0284c7" stop-opacity="0.3" />
      <stop offset="25%" stop-color="#38bdf8" stop-opacity="0.75" />
      <stop offset="50%" stop-color="#bae6fd" stop-opacity="0.95" />
      <stop offset="75%" stop-color="#0284c7" stop-opacity="0.7" />
      <stop offset="100%" stop-color="#0369a1" stop-opacity="0.4" />
    </linearGradient>
    <linearGradient id="glassReconGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0284c7" stop-opacity="0.25" />
      <stop offset="30%" stop-color="#38bdf8" stop-opacity="0.6" />
      <stop offset="50%" stop-color="#7dd3fc" stop-opacity="0.75" />
      <stop offset="70%" stop-color="#0284c7" stop-opacity="0.55" />
      <stop offset="100%" stop-color="#0369a1" stop-opacity="0.3" />
    </linearGradient>
    <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#cbd5e1" />
      <stop offset="30%" stop-color="#94a3b8" />
      <stop offset="50%" stop-color="#f8fafc" />
      <stop offset="70%" stop-color="#64748b" />
      <stop offset="100%" stop-color="#334155" />
    </linearGradient>
    <linearGradient id="capsuleCyan" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0e7490" />
      <stop offset="35%" stop-color="#22d3ee" />
      <stop offset="60%" stop-color="#a5f3fc" />
      <stop offset="85%" stop-color="#0891b2" />
      <stop offset="100%" stop-color="#155e75" />
    </linearGradient>
    <linearGradient id="capsuleWhite" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#94a3b8" />
      <stop offset="35%" stop-color="#f1f5f9" />
      <stop offset="60%" stop-color="#ffffff" />
      <stop offset="85%" stop-color="#cbd5e1" />
      <stop offset="100%" stop-color="#64748b" />
    </linearGradient>
    <filter id="aeBlur" x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur stdDeviation="1.8" />
    </filter>
    <filter id="heatGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3.5" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
  <rect width="256" height="256" fill="${bg}" />
  <rect width="256" height="256" fill="url(#vignette)" />
  ${content}
</svg>`;
}

// ---------------------------------------------------------------------------
// 1. BOTTLE ASSETS
// ---------------------------------------------------------------------------
function bottleBodyPath() {
  return `M 116 28 
          L 140 28 
          L 140 40 
          L 136 44 
          L 136 78 
          C 136 94 168 116 168 140 
          L 168 220 
          C 168 228 160 234 150 234 
          L 106 234 
          C 96 234 88 228 88 220 
          L 88 140 
          C 88 116 120 94 120 78 
          L 120 44 
          L 116 40 Z`;
}

function renderBottle(type, defect = 'good') {
  if (type === 'mask') {
    if (defect === 'good') {
      return svgWrap(`<rect width="256" height="256" fill="#000000" /><text x="128" y="132" fill="#334155" font-family="monospace" font-size="11" text-anchor="middle">NO DEFECT MASK (NOMINAL)</text>`, '#000000');
    }
    let maskShape = '';
    if (defect === 'broken_large') {
      maskShape = `<path d="M 120 40 L 142 34 L 148 64 L 132 82 L 122 68 Z" fill="#ffffff" filter="url(#heatGlow)" />`;
    } else if (defect === 'broken_small') {
      maskShape = `<circle cx="152" cy="160" r="14" fill="#ffffff" filter="url(#heatGlow)" />
                   <path d="M 144 154 L 160 166 M 158 152 L 146 168" stroke="#ffffff" stroke-width="4" />`;
    } else if (defect === 'contamination') {
      maskShape = `<ellipse cx="128" cy="172" rx="18" ry="12" fill="#ffffff" filter="url(#heatGlow)" />
                   <circle cx="144" cy="184" r="7" fill="#ffffff" />`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="100%" height="100%">
      <rect width="256" height="256" fill="#000000" />
      ${maskShape}
    </svg>`;
  }

  if (type === 'heatmap') {
    let heatmapOverlay = '';
    if (defect === 'good') {
      heatmapOverlay = `<rect width="256" height="256" fill="#030712" />
        <path d="${bottleBodyPath()}" fill="none" stroke="#0284c7" stroke-width="2" opacity="0.25" />
        <circle cx="128" cy="130" r="30" fill="#0284c7" opacity="0.15" filter="url(#heatGlow)" />
        <text x="128" y="246" fill="#64748b" font-family="monospace" font-size="10" text-anchor="middle">MAX RESIDUAL: 0.118 (NOMINAL BACKGROUND)</text>`;
    } else if (defect === 'broken_large') {
      heatmapOverlay = `<rect width="256" height="256" fill="#030712" />
        <path d="${bottleBodyPath()}" fill="none" stroke="#1e3a8a" stroke-width="1.5" opacity="0.3" />
        <circle cx="132" cy="58" r="42" fill="#dc2626" opacity="0.85" filter="url(#heatGlow)" />
        <circle cx="132" cy="58" r="24" fill="#facc15" opacity="0.95" filter="url(#heatGlow)" />
        <circle cx="132" cy="58" r="10" fill="#ffffff" />
        <text x="128" y="246" fill="#ef4444" font-family="monospace" font-size="10" text-anchor="middle">PEAK ANOMALY RESIDUAL: 0.884</text>`;
    } else if (defect === 'broken_small') {
      heatmapOverlay = `<rect width="256" height="256" fill="#030712" />
        <path d="${bottleBodyPath()}" fill="none" stroke="#1e3a8a" stroke-width="1.5" opacity="0.3" />
        <circle cx="152" cy="160" r="32" fill="#dc2626" opacity="0.85" filter="url(#heatGlow)" />
        <circle cx="152" cy="160" r="16" fill="#facc15" opacity="0.95" filter="url(#heatGlow)" />
        <circle cx="152" cy="160" r="6" fill="#ffffff" />
        <text x="128" y="246" fill="#ef4444" font-family="monospace" font-size="10" text-anchor="middle">PEAK ANOMALY RESIDUAL: 0.742</text>`;
    } else if (defect === 'contamination') {
      heatmapOverlay = `<rect width="256" height="256" fill="#030712" />
        <path d="${bottleBodyPath()}" fill="none" stroke="#1e3a8a" stroke-width="1.5" opacity="0.3" />
        <circle cx="132" cy="174" r="30" fill="#ea580c" opacity="0.8" filter="url(#heatGlow)" />
        <circle cx="132" cy="174" r="15" fill="#facc15" opacity="0.9" />
        <text x="128" y="246" fill="#f97316" font-family="monospace" font-size="10" text-anchor="middle">PEAK ANOMALY RESIDUAL: 0.690</text>`;
    }
    return svgWrap(heatmapOverlay, '#020617');
  }

  // Original & Reconstruction
  const isRecon = type === 'recon';
  const grad = isRecon ? 'url(#glassReconGrad)' : 'url(#glassGrad)';
  const blurFilter = isRecon ? 'filter="url(#aeBlur)"' : '';

  let defectDetails = '';
  if (!isRecon) {
    if (defect === 'broken_large') {
      defectDetails = `
        <!-- Fractured mouth/neck defect -->
        <polygon points="126,30 144,38 142,66 128,74 122,54" fill="#020617" stroke="#ef4444" stroke-width="1.5" />
        <line x1="122" y1="54" x2="114" y2="76" stroke="#f87171" stroke-width="1.2" stroke-dasharray="2,2" />
        <line x1="142" y1="66" x2="152" y2="84" stroke="#f87171" stroke-width="1.2" stroke-dasharray="2,2" />
      `;
    } else if (defect === 'broken_small') {
      defectDetails = `
        <!-- Body chip and fracture lines -->
        <circle cx="152" cy="160" r="10" fill="#020617" stroke="#ef4444" stroke-width="1.5" />
        <line x1="146" y1="156" x2="136" y2="152" stroke="#fca5a5" stroke-width="1" />
        <line x1="156" y1="166" x2="164" y2="174" stroke="#fca5a5" stroke-width="1" />
      `;
    } else if (defect === 'contamination') {
      defectDetails = `
        <!-- Dark contaminant spots on glass -->
        <ellipse cx="128" cy="172" rx="14" ry="9" fill="#1c1917" opacity="0.9" stroke="#78716c" stroke-width="0.8" />
        <circle cx="140" cy="180" r="5" fill="#292524" opacity="0.85" />
      `;
    }
  } else {
    // Reconstruction attempts to reconstruct nominal shape, smoothing defect
    if (defect === 'broken_large') {
      defectDetails = `
        <!-- AE blurry smeared reconstruction at defect area -->
        <polygon points="126,30 144,38 142,66 128,74 122,54" fill="#38bdf8" opacity="0.35" filter="url(#aeBlur)" />
      `;
    } else if (defect === 'broken_small') {
      defectDetails = `
        <circle cx="152" cy="160" r="10" fill="#38bdf8" opacity="0.4" filter="url(#aeBlur)" />
      `;
    } else if (defect === 'contamination') {
      defectDetails = `
        <ellipse cx="128" cy="172" rx="14" ry="9" fill="#0284c7" opacity="0.3" filter="url(#aeBlur)" />
      `;
    }
  }

  const content = `
    <g ${blurFilter}>
      <!-- Bottle base shadow -->
      <ellipse cx="128" cy="236" rx="42" ry="7" fill="#020617" opacity="0.75" />
      
      <!-- Bottle Body -->
      <path d="${bottleBodyPath()}" fill="${grad}" stroke="#38bdf8" stroke-width="1.2" />
      
      <!-- Specular Highlight Strip -->
      <path d="M 104 140 L 104 218 C 104 220 102 220 102 218 L 102 140 C 102 118 126 100 126 84 L 126 44 L 128 44 L 128 84 C 128 100 104 118 104 140 Z" fill="#ffffff" opacity="0.55" />
      
      <!-- Cap / Lip detail -->
      <rect x="114" y="24" width="28" height="6" rx="1.5" fill="#e0f2fe" stroke="#38bdf8" stroke-width="0.8" />
      
      ${defectDetails}
    </g>
  `;

  return svgWrap(content);
}

// ---------------------------------------------------------------------------
// 2. CAPSULE ASSETS
// ---------------------------------------------------------------------------
function renderCapsule(type, defect = 'good') {
  if (type === 'mask') {
    if (defect === 'good') {
      return svgWrap(`<rect width="256" height="256" fill="#000000" /><text x="128" y="132" fill="#334155" font-family="monospace" font-size="11" text-anchor="middle">NO DEFECT MASK (NOMINAL)</text>`, '#000000');
    }
    let maskShape = '';
    if (defect === 'crack') {
      maskShape = `<path d="M 98 110 Q 118 116 132 112 T 156 122" stroke="#ffffff" stroke-width="6" fill="none" filter="url(#heatGlow)" />`;
    } else if (defect === 'squeeze') {
      maskShape = `<ellipse cx="128" cy="128" rx="34" ry="16" fill="#ffffff" filter="url(#heatGlow)" />`;
    } else if (defect === 'poke') {
      maskShape = `<circle cx="112" cy="94" r="12" fill="#ffffff" filter="url(#heatGlow)" />`;
    } else if (defect === 'scratch') {
      maskShape = `<path d="M 110 70 L 146 96 M 122 66 L 150 88" stroke="#ffffff" stroke-width="4" filter="url(#heatGlow)" />`;
    } else if (defect === 'faulty_imprint') {
      maskShape = `<rect x="94" y="140" width="68" height="18" fill="#ffffff" filter="url(#heatGlow)" />`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="100%" height="100%">
      <rect width="256" height="256" fill="#000000" />
      ${maskShape}
    </svg>`;
  }

  if (type === 'heatmap') {
    let heatContent = '';
    if (defect === 'good') {
      heatContent = `<rect width="256" height="256" fill="#030712" />
        <rect x="88" y="56" width="80" height="144" rx="40" fill="none" stroke="#0284c7" stroke-width="1.5" opacity="0.3" />
        <circle cx="128" cy="128" r="28" fill="#0284c7" opacity="0.12" filter="url(#heatGlow)" />
        <text x="128" y="246" fill="#64748b" font-family="monospace" font-size="10" text-anchor="middle">MAX RESIDUAL: 0.142 (NOMINAL)</text>`;
    } else if (defect === 'crack') {
      heatContent = `<rect width="256" height="256" fill="#030712" />
        <circle cx="128" cy="116" r="36" fill="#dc2626" opacity="0.88" filter="url(#heatGlow)" />
        <circle cx="128" cy="116" r="18" fill="#facc15" opacity="0.95" />
        <text x="128" y="246" fill="#ef4444" font-family="monospace" font-size="10" text-anchor="middle">PEAK ANOMALY RESIDUAL: 0.762</text>`;
    } else if (defect === 'squeeze') {
      heatContent = `<rect width="256" height="256" fill="#030712" />
        <ellipse cx="128" cy="128" rx="42" ry="24" fill="#dc2626" opacity="0.85" filter="url(#heatGlow)" />
        <ellipse cx="128" cy="128" rx="22" ry="12" fill="#facc15" opacity="0.95" />
        <text x="128" y="246" fill="#ef4444" font-family="monospace" font-size="10" text-anchor="middle">PEAK ANOMALY RESIDUAL: 0.812</text>`;
    } else {
      heatContent = `<rect width="256" height="256" fill="#030712" />
        <circle cx="122" cy="110" r="32" fill="#ea580c" opacity="0.85" filter="url(#heatGlow)" />
        <circle cx="122" cy="110" r="16" fill="#facc15" opacity="0.9" />
        <text x="128" y="246" fill="#f97316" font-family="monospace" font-size="10" text-anchor="middle">PEAK ANOMALY RESIDUAL: 0.655</text>`;
    }
    return svgWrap(heatContent, '#020617');
  }

  // Original & Reconstruction
  const isRecon = type === 'recon';
  const blurFilter = isRecon ? 'filter="url(#aeBlur)"' : '';

  let defectDetails = '';
  if (!isRecon) {
    if (defect === 'crack') {
      defectDetails = `
        <path d="M 96 110 Q 116 118 130 114 T 154 124" stroke="#ef4444" stroke-width="2.2" fill="none" />
        <path d="M 114 116 L 118 126 M 132 114 L 128 104" stroke="#fca5a5" stroke-width="1.2" />
      `;
    } else if (defect === 'squeeze') {
      defectDetails = `
        <ellipse cx="128" cy="128" rx="28" ry="12" fill="#083344" opacity="0.6" stroke="#ef4444" stroke-width="1.2" />
      `;
    } else if (defect === 'poke') {
      defectDetails = `
        <circle cx="112" cy="94" r="9" fill="#083344" stroke="#ef4444" stroke-width="1.5" />
        <circle cx="112" cy="94" r="4" fill="#020617" />
      `;
    } else if (defect === 'scratch') {
      defectDetails = `
        <line x1="108" y1="72" x2="144" y2="98" stroke="#ffffff" stroke-width="2" />
        <line x1="120" y1="68" x2="148" y2="90" stroke="#e0f2fe" stroke-width="1.5" />
      `;
    } else if (defect === 'faulty_imprint') {
      defectDetails = `
        <!-- Smudged imprint -->
        <rect x="98" y="144" width="58" height="14" fill="#64748b" opacity="0.6" filter="url(#aeBlur)" />
        <text x="128" y="155" fill="#334155" font-family="monospace" font-size="9" font-weight="bold" text-anchor="middle">MV-X##ERR</text>
      `;
    }
  } else {
    if (defect === 'faulty_imprint') {
      defectDetails = `
        <!-- Smoothed text by AE -->
        <rect x="98" y="144" width="58" height="14" fill="#cbd5e1" opacity="0.4" filter="url(#aeBlur)" />
      `;
    }
  }

  const content = `
    <g ${blurFilter}>
      <!-- Ground shadow -->
      <ellipse cx="128" cy="216" rx="48" ry="10" fill="#020617" opacity="0.75" />
      
      <!-- Upper Cyan Half -->
      <path d="M 88 128 L 88 96 C 88 74 106 56 128 56 C 150 56 168 74 168 96 L 168 128 Z" fill="url(#capsuleCyan)" stroke="#0891b2" stroke-width="1" />
      
      <!-- Lower White Half -->
      <path d="M 88 128 L 88 160 C 88 182 106 200 128 200 C 150 200 168 182 168 160 L 168 128 Z" fill="url(#capsuleWhite)" stroke="#94a3b8" stroke-width="1" />
      
      <!-- Join Band -->
      <rect x="86" y="124" width="84" height="8" rx="2" fill="#0891b2" opacity="0.85" />
      
      <!-- Specular Reflection -->
      <path d="M 102 70 Q 102 128 102 186" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.5" />
      
      <!-- Nominal Logo print on white half if good -->
      ${defect !== 'faulty_imprint' ? `<text x="128" y="156" fill="#475569" font-family="monospace" font-size="9" font-weight="bold" text-anchor="middle" letter-spacing="2">MV-500</text>` : ''}
      
      ${defectDetails}
    </g>
  `;

  return svgWrap(content);
}

// ---------------------------------------------------------------------------
// 3. METAL NUT ASSETS
// ---------------------------------------------------------------------------
function renderMetalNut(type, defect = 'good') {
  if (type === 'mask') {
    if (defect === 'good') {
      return svgWrap(`<rect width="256" height="256" fill="#000000" /><text x="128" y="132" fill="#334155" font-family="monospace" font-size="11" text-anchor="middle">NO DEFECT MASK (NOMINAL)</text>`, '#000000');
    }
    let maskShape = '';
    if (defect === 'bent') {
      maskShape = `<path d="M 188 128 L 164 186 L 136 172 L 154 124 Z" fill="#ffffff" filter="url(#heatGlow)" />`;
    } else if (defect === 'scratch') {
      maskShape = `<path d="M 94 96 L 148 116 M 102 108 L 138 122" stroke="#ffffff" stroke-width="5" filter="url(#heatGlow)" />`;
    } else if (defect === 'color') {
      maskShape = `<ellipse cx="154" cy="98" rx="24" ry="16" fill="#ffffff" filter="url(#heatGlow)" />`;
    } else if (defect === 'flip') {
      maskShape = `<circle cx="128" cy="128" r="38" fill="none" stroke="#ffffff" stroke-width="12" filter="url(#heatGlow)" />`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="100%" height="100%">
      <rect width="256" height="256" fill="#000000" />
      ${maskShape}
    </svg>`;
  }

  if (type === 'heatmap') {
    let heatContent = '';
    if (defect === 'good') {
      heatContent = `<rect width="256" height="256" fill="#030712" />
        <polygon points="128,48 196,87 196,169 128,208 60,169 60,87" fill="none" stroke="#0284c7" stroke-width="1.5" opacity="0.3" />
        <circle cx="128" cy="128" r="32" fill="#0284c7" opacity="0.1" filter="url(#heatGlow)" />
        <text x="128" y="246" fill="#64748b" font-family="monospace" font-size="10" text-anchor="middle">MAX RESIDUAL: 0.165 (NOMINAL)</text>`;
    } else if (defect === 'bent') {
      heatContent = `<rect width="256" height="256" fill="#030712" />
        <circle cx="182" cy="154" r="38" fill="#dc2626" opacity="0.9" filter="url(#heatGlow)" />
        <circle cx="182" cy="154" r="18" fill="#facc15" opacity="0.95" />
        <text x="128" y="246" fill="#ef4444" font-family="monospace" font-size="10" text-anchor="middle">PEAK ANOMALY RESIDUAL: 0.847</text>`;
    } else if (defect === 'flip') {
      heatContent = `<rect width="256" height="256" fill="#030712" />
        <circle cx="128" cy="128" r="44" fill="#dc2626" opacity="0.9" filter="url(#heatGlow)" />
        <circle cx="128" cy="128" r="24" fill="#facc15" opacity="0.95" />
        <text x="128" y="246" fill="#ef4444" font-family="monospace" font-size="10" text-anchor="middle">PEAK ANOMALY RESIDUAL: 0.945</text>`;
    } else {
      heatContent = `<rect width="256" height="256" fill="#030712" />
        <circle cx="120" cy="106" r="32" fill="#ea580c" opacity="0.85" filter="url(#heatGlow)" />
        <circle cx="120" cy="106" r="16" fill="#facc15" opacity="0.9" />
        <text x="128" y="246" fill="#f97316" font-family="monospace" font-size="10" text-anchor="middle">PEAK ANOMALY RESIDUAL: 0.710</text>`;
    }
    return svgWrap(heatContent, '#020617');
  }

  // Original & Reconstruction
  const isRecon = type === 'recon';
  const blurFilter = isRecon ? 'filter="url(#aeBlur)"' : '';

  let hexPoints = "128,48 196,87 196,169 128,208 60,169 60,87";
  if (defect === 'bent' && !isRecon) {
    // Bent corner deformed
    hexPoints = "128,48 196,87 178,178 128,208 60,169 60,87";
  }

  let defectDetails = '';
  if (!isRecon) {
    if (defect === 'bent') {
      defectDetails = `
        <!-- Deformed corner edge highlight -->
        <line x1="196" y1="87" x2="178" y2="178" stroke="#ef4444" stroke-width="2.5" />
        <line x1="178" y1="178" x2="128" y2="208" stroke="#ef4444" stroke-width="2.5" />
      `;
    } else if (defect === 'scratch') {
      defectDetails = `
        <line x1="92" y1="94" x2="148" y2="116" stroke="#ffffff" stroke-width="2.2" />
        <line x1="98" y1="106" x2="138" y2="122" stroke="#e2e8f0" stroke-width="1.8" />
      `;
    } else if (defect === 'color') {
      defectDetails = `
        <!-- Heat oxidation discoloration -->
        <ellipse cx="152" cy="98" rx="26" ry="18" fill="#a855f7" opacity="0.55" filter="url(#heatGlow)" />
        <ellipse cx="152" cy="98" rx="16" ry="10" fill="#f59e0b" opacity="0.45" />
      `;
    } else if (defect === 'flip') {
      defectDetails = `
        <!-- Inverted bevel / missing chamfer ring -->
        <circle cx="128" cy="128" r="46" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="4,4" />
      `;
    }
  }

  const content = `
    <g ${blurFilter}>
      <!-- Nut drop shadow -->
      <polygon points="132,54 200,93 200,175 132,214 64,175 64,93" fill="#020617" opacity="0.8" />
      
      <!-- Hexagon outer body -->
      <polygon points="${hexPoints}" fill="url(#metalGrad)" stroke="#f8fafc" stroke-width="1.2" />
      
      <!-- Inner chamfer bevel -->
      <circle cx="128" cy="128" r="48" fill="#475569" stroke="#cbd5e1" stroke-width="1.5" />
      
      <!-- Threaded Borehole -->
      <circle cx="128" cy="128" r="32" fill="#0f172a" stroke="#1e293b" stroke-width="2" />
      
      <!-- Borehole Thread Grooves -->
      <circle cx="128" cy="128" r="28" fill="none" stroke="#334155" stroke-width="1.2" stroke-dasharray="10,5" />
      <circle cx="128" cy="128" r="24" fill="none" stroke="#475569" stroke-width="1" stroke-dasharray="8,4" />
      <circle cx="128" cy="128" r="20" fill="none" stroke="#1e293b" stroke-width="1" />
      
      <!-- Metallic Highlights -->
      <line x1="60" y1="87" x2="128" y2="48" stroke="#ffffff" stroke-width="1.5" opacity="0.7" />
      <line x1="60" y1="87" x2="60" y2="169" stroke="#ffffff" stroke-width="1.5" opacity="0.4" />
      
      ${defectDetails}
    </g>
  `;

  return svgWrap(content);
}

// ---------------------------------------------------------------------------
// Run Generation
// ---------------------------------------------------------------------------
console.log('Generating MVTec AD SVG assets...');

const categoryDefects = {
  bottle: ['good', 'broken_large', 'broken_small', 'contamination'],
  capsule: ['good', 'crack', 'faulty_imprint', 'poke', 'scratch', 'squeeze'],
  metal_nut: ['good', 'bent', 'color', 'flip', 'scratch'],
};

const renderers = {
  bottle: renderBottle,
  capsule: renderCapsule,
  metal_nut: renderMetalNut,
};

// 1. Generate MVTec category assets
for (const [cat, defects] of Object.entries(categoryDefects)) {
  const catDir = path.join(mvtecDir, cat);
  fs.mkdirSync(catDir, { recursive: true });
  const renderer = renderers[cat];

  for (const defect of defects) {
    for (const type of ['original', 'recon', 'heatmap', 'mask']) {
      const svg = renderer(type, defect);
      const filename = `${defect}_${type}.svg`;
      fs.writeFileSync(path.join(catDir, filename), svg, 'utf-8');
    }
  }
}

// 2. Generate Qualitative Case Study Assets (TP, FP, FN, TN)
const qualitativeSpecs = [
  // TP
  { id: 'tp_bottle_broken_large', cat: 'bottle', defect: 'broken_large' },
  { id: 'tp_capsule_crack', cat: 'capsule', defect: 'crack' },
  { id: 'tp_metal_nut_bent', cat: 'metal_nut', defect: 'bent' },
  // FP
  { id: 'fp_bottle_good', cat: 'bottle', defect: 'good' },
  { id: 'fp_capsule_good', cat: 'capsule', defect: 'good' },
  // FN
  { id: 'fn_capsule_faulty_imprint', cat: 'capsule', defect: 'faulty_imprint' },
  { id: 'fn_metal_nut_color', cat: 'metal_nut', defect: 'color' },
  // TN
  { id: 'tn_bottle_good', cat: 'bottle', defect: 'good' },
  { id: 'tn_metal_nut_good', cat: 'metal_nut', defect: 'good' },
];

for (const spec of qualitativeSpecs) {
  const renderer = renderers[spec.cat];
  for (const type of ['original', 'recon', 'heatmap', 'mask']) {
    const svg = renderer(type, spec.defect);
    const filename = `${spec.id}_${type}.svg`;
    fs.writeFileSync(path.join(qualDir, filename), svg, 'utf-8');
  }
}

console.log('Assets generated successfully in:');
console.log(' - ' + mvtecDir);
console.log(' - ' + qualDir);

