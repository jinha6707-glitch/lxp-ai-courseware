import { style } from '@vanilla-extract/css';

// 에러 바운더리 컨테이너
export const container = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '16px',
  backgroundColor: 'var(--bg_04)',
  padding: '24px',
  boxSizing: 'border-box',
});

// 에러 콘텐츠
export const content = style({
  textAlign: 'center',
});

// 에러 제목
export const title = style({
  marginBottom: '0.5rem',
  fontSize: '1.125rem',
  fontWeight: 600,
  color: '#b91c1c',
});

// 에러 메시지
export const message = style({
  fontSize: '0.875rem',
  color: '#dc2626',
});
