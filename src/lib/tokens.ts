// Colour token names from src/styles/theme.css, so component props can only name real tokens.
export type ColorToken =
  | 'blush-cardstock'
  | 'ink-black'
  | 'paper-white'
  | 'ash-gray'
  | 'steel-gray'
  | 'festival-violet'
  | 'spotlight-magenta'
  | 'curtain-orange';

// Text colour utilities written out in full so Tailwind can find them in the source.
export const textColor: Record<ColorToken, string> = {
  'blush-cardstock': 'text-blush-cardstock',
  'ink-black': 'text-ink-black',
  'paper-white': 'text-paper-white',
  'ash-gray': 'text-ash-gray',
  'steel-gray': 'text-steel-gray',
  'festival-violet': 'text-festival-violet',
  'spotlight-magenta': 'text-spotlight-magenta',
  'curtain-orange': 'text-curtain-orange',
};
