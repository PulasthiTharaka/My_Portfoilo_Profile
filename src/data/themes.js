// Theme ids must match the [data-theme="..."] blocks in src/styles/themes.css.
// `swatch` is only used to draw the little colour dots in the theme picker.
export const themes = [
  { id: 'crimson', label: 'Crimson Obsidian', swatch: ['#0a0a0f', '#ff2e6e'] },
  { id: 'cyber', label: 'Cyber Slate', swatch: ['#0b1120', '#22d3ee'] },
  { id: 'emerald', label: 'Emerald Dark', swatch: ['#0d1110', '#34d399'] },
  { id: 'aurora', label: 'Aurora Violet', swatch: ['#0f0b1a', '#a78bfa'] },
  { id: 'light', label: 'Minimal Light', swatch: ['#f8fafc', '#e11d48'] },
];

export const DEFAULT_THEME = 'crimson';
