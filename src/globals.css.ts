import { globalStyle } from '@vanilla-extract/css';

// 전역 폰트 설정
globalStyle('*', {
  fontFamily: 'Pretendard',
});

// 헤딩과 문단 요소의 기본 마진/패딩 제거
globalStyle('h2, h3, h4, h5, h6, p', {
  margin: 0,
  padding: 0,
});

// Radix UI Dialog가 body의 position을 변경하는 것을 방지
globalStyle('body[data-scroll-locked]', {
  position: 'static',
  overflow: 'hidden',
  top: 0,
  width: '100%',
});
