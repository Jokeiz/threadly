export const colors = [
  { id: 'midnight',  hex: '#0e1320', name: 'Midnight' },
  { id: 'bone',      hex: '#f5efe2', name: 'Bone' },
  { id: 'mint',      hex: '#7df9d4', name: 'Mint' },
  { id: 'rust',      hex: '#c2563a', name: 'Rust' },
  { id: 'iris',      hex: '#a78bfa', name: 'Iris' },
  { id: 'forest',    hex: '#1d4e3b', name: 'Forest' },
  { id: 'cream',     hex: '#e6ddc4', name: 'Cream' },
  { id: 'crimson',   hex: '#7a1932', name: 'Crimson' },
];

export const fonts = [
  { id: 'display', label: 'Display', stack: '"Space Grotesk", sans-serif', weight: 700 },
  { id: 'mono',    label: 'Mono',    stack: '"JetBrains Mono", monospace',  weight: 500 },
  { id: 'serif',   label: 'Serif',   stack: '"Times New Roman", serif',     weight: 700 },
];

export const presetTexts = [
  'THREADLY',
  'BUILT IN INDIA',
  'CTRL · ALT · SHIP',
  'NO TEMPLATES',
  'ART > ALGORITHM',
];

export const symbols = [
  { id: 'none',   label: 'None',   svg: null },
  { id: 'star',   label: 'Star',   svg: 'M50 8 L62 38 L94 42 L70 64 L78 96 L50 80 L22 96 L30 64 L6 42 L38 38 Z' },
  { id: 'circle', label: 'Circle', svg: 'M50 12 a38 38 0 1 0 0.01 0' },
  { id: 'diamond', label: 'Diamond', svg: 'M50 6 L94 50 L50 94 L6 50 Z' },
  { id: 'cross', label: 'Cross', svg: 'M40 6 L60 6 L60 40 L94 40 L94 60 L60 60 L60 94 L40 94 L40 60 L6 60 L6 40 L40 40 Z' },
];

// Background presets — applied via Three's color attach="background"
export const backgrounds = [
  { id: 'ink',     label: 'Studio',  color: '#06070b', tag: 'Default' },
  { id: 'paper',   label: 'Paper',   color: '#1d1e22', tag: 'Soft' },
  { id: 'sage',    label: 'Sage',    color: '#1a2522', tag: 'Calm' },
  { id: 'plum',    label: 'Plum',    color: '#1c1424', tag: 'Moody' },
];

// View angles in radians — Y rotation of the shirt group
export const views = [
  { id: 'front',  label: 'Front',  rotation: 0 },
  { id: 'left',   label: 'Left',   rotation: -Math.PI / 2 },
  { id: 'back',   label: 'Back',   rotation: Math.PI },
  { id: 'right',  label: 'Right',  rotation: Math.PI / 2 },
];
