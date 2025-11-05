import { style } from '@vanilla-extract/css';

// Container: rounded top corners, full width
export const container = style({
  width: '100%',
  minHeight: '100vh',
  backgroundColor: '#ffffff',
  borderRadius: '80px 80px 0 0',
  overflow: 'hidden',
});

// Header Section
export const header = style({
  backgroundColor: '#f0f0f0',
  padding: '80px',
  display: 'flex',
  flexDirection: 'column',
  gap: '80px',
  width: '1400px',
  maxWidth: '100%',
  margin: '0 auto',
  boxSizing: 'border-box',
});

export const headerContent = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
});

export const headerTitle = style({
  fontSize: '80px',
  fontWeight: 800, // SUIT ExtraBold
  lineHeight: '100px',
  letterSpacing: '0em',
  color: '#000000',
});

export const title = style({
  margin: 0,
  fontSize: '80px',
  fontWeight: 800,
  lineHeight: '100px',
  letterSpacing: '0em',
  fontFamily: "'SUIT', sans-serif",
});

export const description = style({
  fontSize: '20px',
  fontWeight: 500, // SUIT Medium
  lineHeight: '32px',
  letterSpacing: '0em',
  color: '#000000',
  fontFamily: "'SUIT', sans-serif",
  margin: 0,
});

export const divider = style({
  width: '100%',
  height: '1px',
  backgroundColor: '#e6e6e6',
});

// Main Content Section
export const mainContent = style({
  padding: '80px 120px',
  maxWidth: '1400px',
  margin: '0 auto',
  boxSizing: 'border-box',
});

export const section = style({
  marginBottom: '80px',
});

export const subtitle = style({
  fontSize: '28px',
  fontWeight: 700, // Pretendard Bold
  lineHeight: '1.4',
  letterSpacing: '0em',
  color: '#1b1e26',
  fontFamily: "'Pretendard', sans-serif",
  margin: '0 0 16px 0',
});

export const descriptionText = style({
  fontSize: '16px',
  fontWeight: 400,
  lineHeight: '1.5',
  letterSpacing: '0em',
  color: '#1b1e26',
  fontFamily: "'Pretendard', sans-serif",
  margin: '0 0 24px 0',
});

// Tooltip Group
export const tooltipGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
});

// Tooltip Item (label + tooltip)
export const tooltipItem = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  alignItems: 'flex-start',
});

// Tooltip Label
export const tooltipLabel = style({
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '1.5',
  letterSpacing: '-0.07px',
  color: '#1b1e26',
  fontFamily: "'Pretendard', sans-serif",
  textTransform: 'capitalize',
});

// Multiple Tooltips
export const multipleTooltips = style({
  display: 'flex',
  flexDirection: 'row',
  gap: '16px',
  alignItems: 'center',
  flexWrap: 'wrap',
});

// Example Elements
export const textElement = style({
  fontSize: '16px',
  fontWeight: 500,
  color: 'var(--text-coursmos-primary)',
  cursor: 'pointer',
  textDecoration: 'underline',
  fontFamily: "'Pretendard', sans-serif",
});

export const linkElement = style({
  fontSize: '16px',
  fontWeight: 500,
  color: 'var(--text-coursmos-primary)',
  cursor: 'pointer',
  textDecoration: 'underline',
  fontFamily: "'Pretendard', sans-serif",
});

export const iconButton = style({
  width: '40px',
  height: '40px',
  borderRadius: '8px',
  border: '1px solid var(--border-hierarchy-secondary)',
  backgroundColor: 'var(--background-hierarchy-primary)',
  cursor: 'pointer',
  fontSize: '20px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: "'Pretendard', sans-serif",
  transition: 'background-color 0.2s ease',

  selectors: {
    '&:hover': {
      backgroundColor: 'var(--background-hierarchy-secondary)',
    },
  },
});

export const inputElement = style({
  padding: '8px 12px',
  fontSize: '14px',
  border: '1px solid var(--border-hierarchy-secondary)',
  borderRadius: '8px',
  backgroundColor: 'var(--background-hierarchy-primary)',
  fontFamily: "'Pretendard', sans-serif",
  minWidth: '200px',

  selectors: {
    '&:focus': {
      outline: 'none',
      borderColor: 'var(--border-coursmos-primary)',
    },
  },
});
