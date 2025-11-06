import { style } from '@vanilla-extract/css';

export const container = style({
  padding: '60px 40px',
  maxWidth: '1400px',
  margin: '0 auto',
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'center',
});

export const content = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '48px',
  width: '100%',
});

export const title = style({
  fontSize: '56px',
  fontWeight: 800,
  margin: 0,
  fontFamily: "'SUIT', sans-serif",
  color: '#1b1e26',
  textAlign: 'center',
});

export const section = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  width: '100%',
  maxWidth: '1200px',
});

export const sectionTitle = style({
  fontSize: '24px',
  fontWeight: 700,
  margin: 0,
  fontFamily: "'Pretendard', sans-serif",
  color: '#1b1e26',
  paddingBottom: '12px',
  borderBottom: '2px solid #e6e6e6',
});

export const nav = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
  gap: '16px',
  width: '100%',
});

export const link = style({
  padding: '16px 24px',
  backgroundColor: 'var(--background-hierarchy-primary)',
  color: 'var(--text-hierarchy-primary)',
  textDecoration: 'none',
  borderRadius: '12px',
  fontWeight: 600,
  fontSize: '16px',
  fontFamily: "'Pretendard', sans-serif",
  transition: 'all 0.2s ease',
  border: '1px solid var(--border-hierarchy-primary-subtle)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  boxSizing: 'border-box',
  minHeight: '56px',

  selectors: {
    '&:hover': {
      backgroundColor: 'var(--background-hierarchy-secondary)',
      borderColor: 'var(--border-coursmos-primary)',
      color: 'var(--text-coursmos-primary)',
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    },
  },
});
