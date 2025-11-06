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

// Popover Group
export const popoverGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
});

// Popover Item (label + popover)
export const popoverItem = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  alignItems: 'flex-start',
});

// Popover Label
export const popoverLabel = style({
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '1.5',
  letterSpacing: '-0.07px',
  color: '#1b1e26',
  fontFamily: "'Pretendard', sans-serif",
  textTransform: 'capitalize',
});

// Example Elements
export const textLink = style({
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

// Footer Tags
export const footerTags = style({
  display: 'flex',
  flexDirection: 'row',
  gap: '4px',
  alignItems: 'center',
  flexWrap: 'wrap',
});

export const footerTag = style({
  padding: '4px 8px',
  borderRadius: '4px',
  backgroundColor: 'var(--background-hierarchy-secondary)',
  fontSize: '12px',
  fontWeight: 400,
  color: 'var(--text-hierarchy-tertiary)',
  fontFamily: "'Pretendard', sans-serif",
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  maxWidth: '200px',
});
