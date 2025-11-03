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
  margin: '0 0 40px 0',
});

// Color Grid
export const colorGrid = style({
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: '40px',
  alignItems: 'flex-start',
  marginTop: '20px',
});

// Color Item (label + box)
export const colorItem = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  position: 'relative',
});

// Color Label (above the box)
export const colorLabel = style({
  fontSize: '14px',
  fontWeight: 700, // Pretendard Bold
  lineHeight: '1.5',
  letterSpacing: '-0.07px',
  color: '#1b1e26',
  fontFamily: "'Pretendard', sans-serif",
  textAlign: 'center',
  whiteSpace: 'nowrap',
  marginBottom: '10px',
});

// Color Box
export const colorBox = style({
  width: '120px',
  height: '120px',
  borderRadius: '32px',
  border: '1px solid #d3d6d9',
});
