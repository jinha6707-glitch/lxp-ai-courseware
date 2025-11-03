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

// Space Grid
export const spaceGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
  gap: '24px',
});

// Space Item
export const spaceItem = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '12px',
});

// Space Label
export const spaceLabel = style({
  fontSize: '14px',
  fontWeight: 700, // Pretendard Bold
  lineHeight: '1.5',
  letterSpacing: '-0.07px',
  color: '#1b1e26',
  fontFamily: "'Pretendard', sans-serif",
  textAlign: 'center',
  whiteSpace: 'nowrap',
});

// Space Demo Container (배경이 있어야 padding/margin 효과를 볼 수 있음)
export const spaceDemoContainer = style({
  width: '120px',
  height: '120px',
  backgroundColor: '#f0f0f0',
  border: '1px dashed #d3d6d9',
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
});

// Space Demo Box (padding용 - 파란색 테두리로 padding 영역 표시)
export const spaceDemoBox = style({
  backgroundColor: '#ffffff',
  border: '2px solid #0075F8',
  borderRadius: '4px',
  minWidth: '40px',
  minHeight: '40px',
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

// Space Demo Box with Margin (margin용 - 배경 컨테이너 안에서 margin 효과 표시)
export const spaceDemoBoxWithMargin = style({
  backgroundColor: '#ffffff',
  border: '2px solid #0075F8',
  borderRadius: '4px',
  width: '40px',
  height: '40px',
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

// Space Inner Box (padding 영역 표시용)
export const spaceInnerBox = style({
  width: '20px',
  height: '20px',
  backgroundColor: '#0075F8',
  borderRadius: '2px',
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
});

// Space Value
export const spaceValue = style({
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: '1.5',
  color: '#666666',
  fontFamily: "'Pretendard', sans-serif",
});

// Directional Grid (방향별 그룹)
export const directionalGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '40px',
});

// Directional Group
export const directionalGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
});

// Directional Title
export const directionalTitle = style({
  fontSize: '18px',
  fontWeight: 600,
  lineHeight: '1.5',
  color: '#1b1e26',
  fontFamily: "'Pretendard', sans-serif",
  margin: 0,
});
