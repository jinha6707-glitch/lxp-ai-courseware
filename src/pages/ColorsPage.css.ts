import { style } from '@vanilla-extract/css';

export const container = style({
  padding: '40px',
  maxWidth: '1400px',
  margin: '0 auto',
  minHeight: '100vh',
});

export const content = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '48px',
});

export const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '8px',
});

export const toggleButton = style({
  padding: '12px 24px',
  backgroundColor: '#0075F8',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontSize: '14px',
  fontWeight: 600,
  cursor: 'pointer',
  transition: 'background-color 0.2s',

  selectors: {
    '&:hover': {
      backgroundColor: '#0069E1',
    },
  },
});

export const section = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
});

export const paletteGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
  gap: '16px',
});

export const colorCard = style({
  display: 'flex',
  flexDirection: 'column',
  border: '1px solid #e5e7eb',
  borderRadius: '8px',
  overflow: 'hidden',
  backgroundColor: 'white',
  transition: 'transform 0.2s, box-shadow 0.2s',

  selectors: {
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    },
  },
});

export const colorSwatch = style({
  width: '100%',
  height: '120px',
  borderBottom: '1px solid #e5e7eb',
});

export const colorSwatchLarge = style({
  width: '100%',
  height: '160px',
  borderBottom: '1px solid #e5e7eb',
});

export const colorInfo = style({
  padding: '16px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
});

export const semanticGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
  gap: '20px',
});

export const semanticCard = style({
  display: 'flex',
  flexDirection: 'column',
  border: '1px solid #e5e7eb',
  borderRadius: '8px',
  overflow: 'hidden',
  backgroundColor: 'white',
  transition: 'transform 0.2s, box-shadow 0.2s',

  selectors: {
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    },
  },
});

export const examples = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  padding: '24px',
  border: '1px solid #e5e7eb',
  borderRadius: '8px',
  backgroundColor: '#f9fafb',
});
