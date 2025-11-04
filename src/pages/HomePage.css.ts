import { style } from '@vanilla-extract/css';

export const container = style({
  padding: '40px',
  maxWidth: '1200px',
  margin: '0 auto',
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const content = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '32px',
});

export const title = style({
  fontSize: '48px',
  fontWeight: 700,
  margin: 0,
});

export const nav = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '16px',
});

export const link = style({
  padding: '12px 24px',
  backgroundColor: '#0079ff',
  color: 'white',
  textDecoration: 'none',
  borderRadius: '8px',
  fontWeight: 600,
  transition: 'background-color 0.2s',

  selectors: {
    '&:hover': {
      backgroundColor: '#1564ec',
    },
  },
});
