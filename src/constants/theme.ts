export const THEME = {
  colors: {
    revolutionaryRed: '#C8102E',
    deepCrimson: '#8B0000',
    canvasWhite: '#FFFFFF',
    editorialPaper: '#F7F7F5',
    inkBlack: '#111111',
    slateGray: '#555555',
    hairlineBorder: '#E5E5E5',
  },
  motion: {
    springSnappy: { type: 'spring' as const, stiffness: 460, damping: 34, mass: 0.8 },
    springGentle: { type: 'spring' as const, stiffness: 320, damping: 30, mass: 0.9 },
    springCard: { type: 'spring' as const, stiffness: 260, damping: 24, mass: 0.95 },
    easeOutExpo: [0.16, 1, 0.3, 1] as const,
  },
  fonts: {
    editorial: '"Playfair Display", Georgia, serif',
    ui: '"Plus Jakarta Sans", -apple-system, sans-serif',
    mono: '"JetBrains Mono", monospace',
  },
} as const;
