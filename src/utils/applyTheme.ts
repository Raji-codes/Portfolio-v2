import { Theme } from '../types';

export function applyTheme(theme: Theme) {
  const root = document.documentElement;

  root.style.setProperty('--accent-color', theme.accentColor || '#F59E0B');
  root.style.setProperty('--bg-color', theme.backgroundColor || '#0C0B0A');
  root.style.setProperty('--surface-color', theme.surfaceColor || '#151311');
  root.style.setProperty('--text-main-color', theme.textColor || '#F3EFEA');
  root.style.setProperty('--text-muted-color', theme.mutedColor || '#9C948A');
  root.style.setProperty('--border-color', theme.borderColor || 'rgba(243, 239, 234, 0.1)');
  root.style.setProperty('--syntax-cyan', theme.syntaxCyan || '#2DD4BF');
  root.style.setProperty('--syntax-amber', theme.syntaxAmber || '#FB7185');
  root.style.setProperty('--syntax-purple', theme.syntaxPurple || '#C084FC');

  if (theme.heroFontSize) {
    root.style.setProperty('--hero-size', `${theme.heroFontSize}vw`);
  }
  if (theme.baseFontSize) {
    root.style.setProperty('--base-size', `${theme.baseFontSize}px`);
  }

  const fontStack =
    theme.fontFamily === 'mono'
      ? '"JetBrains Mono", ui-monospace, monospace'
      : theme.fontFamily === 'serif'
      ? 'Georgia, Cambria, "Times New Roman", serif'
      : '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif';

  root.style.setProperty('--display-font', fontStack);
  root.style.setProperty('--body-font', fontStack);
  root.style.setProperty('--card-radius', '0px');

  root.classList.remove(
    'hero-left', 'hero-center', 'hero-right',
    'card-minimal', 'card-brutal', 'card-glass',
    'template-ide', 'template-terminal', 'template-blueprint', 'template-linear', 'template-cyber',
    'theme-light', 'humanised-mode'
  );

  if (theme.heroAlignment) root.classList.add(`hero-${theme.heroAlignment}`);
  if (theme.cardStyle) root.classList.add(`card-${theme.cardStyle}`);
  root.classList.add('template-terminal');
  if (theme.isLight) root.classList.add('theme-light');

  if (theme.fontFamily === 'serif') {
    root.classList.add('font-serif');
    root.classList.remove('font-sans', 'font-mono');
  } else if (theme.fontFamily === 'sans') {
    root.classList.add('font-sans');
    root.classList.remove('font-serif', 'font-mono');
  } else {
    root.classList.add('font-mono');
    root.classList.remove('font-sans', 'font-serif');
  }
}
