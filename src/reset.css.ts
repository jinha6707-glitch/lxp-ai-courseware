import { globalStyle } from '@vanilla-extract/css';

// CSS Reset - 브라우저 기본 스타일 초기화

// 박스 모델 설정
globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
});

// 모든 요소의 기본 margin, padding 제거
globalStyle('*', {
  margin: 0,
  padding: 0,
});

// HTML, Body 기본 스타일
globalStyle('html, body', {
  height: '100%',
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
  fontFamily: 'Pretendard',
});

// 텍스트 요소 기본 스타일
globalStyle('h1, h2, h3, h4, h5, h6', {
  fontSize: 'inherit',
  fontWeight: 'inherit',
  lineHeight: 'inherit',
});

// 리스트 스타일 제거
globalStyle('ul, ol', {
  listStyle: 'none',
});

// 링크 스타일 초기화
globalStyle('a', {
  textDecoration: 'none',
  color: 'inherit',
});

// 이미지 기본 스타일
globalStyle('img, picture, video, canvas, svg', {
  display: 'block',
  maxWidth: '100%',
});

// 버튼 기본 스타일 초기화
globalStyle('button', {
  background: 'none',
  border: 'none',
  padding: 0,
  font: 'inherit',
  cursor: 'pointer',
  color: 'inherit',
});

// Input, Textarea 기본 스타일 초기화
globalStyle('input, textarea, select', {
  font: 'inherit',
  color: 'inherit',
});

// Input 기본 스타일 제거
globalStyle(
  'input[type="text"], input[type="email"], input[type="password"], input[type="number"], textarea',
  {
    appearance: 'none',
    WebkitAppearance: 'none',
    MozAppearance: 'none',
  },
);

// Input focus outline 제거 (접근성을 위해 각 컴포넌트에서 관리)
globalStyle('input:focus, textarea:focus, select:focus', {
  outline: 'none',
});

// Input number의 화살표 제거
globalStyle(
  'input[type="number"]::-webkit-inner-spin-button, input[type="number"]::-webkit-outer-spin-button',
  {
    WebkitAppearance: 'none',
    margin: 0,
  },
);

globalStyle('input[type="number"]', {
  MozAppearance: 'textfield',
});

// Table 기본 스타일
globalStyle('table', {
  borderCollapse: 'collapse',
  borderSpacing: 0,
});

// 블록 요소 기본 display
globalStyle(
  'article, aside, details, figcaption, figure, footer, header, hgroup, main, menu, nav, section',
  {
    display: 'block',
  },
);
