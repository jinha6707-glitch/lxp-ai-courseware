import { style } from '@vanilla-extract/css';
import { radiusValues } from '@/shared/styles/radius.css';

// 컨테이너 (모바일 우선)
export const container = style({
  width: '100%',
  borderRadius: radiusValues['radiMd-12'],
  backgroundColor: 'var(--background-hierarchy-primary)',
  overflow: 'hidden',
});

// 폼 (모바일 우선: 작은 패딩과 간격)
export const form = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',

  '@media': {
    '(min-width: 768px)': {
      gap: '24px',
    },
  },
});

// 필드 (모바일 우선)
export const rowField = style({
  display: 'flex',
  gap: '4px',
  flexDirection: 'column',

  '@media': {
    '(min-width: 768px)': {
      flexDirection: 'row',
      alignItems: 'center',
      gap: '10px',
    },
  },
});

export const columnField = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
});

// 레이블 (모바일 우선)
export const label = style({
  minWidth: '80px',
  fontSize: '15px',
  fontWeight: 600,
  lineHeight: '150%',
  letterSpacing: '-0.075px',
  color: 'var(--text-hierarchy-secondary)',
});

// Selectbox 래퍼 (모바일: 전체 너비, 데스크톱: 고정 너비)
export const selectboxWrapper = style({
  width: '200px',
});

// 입력 래퍼
export const inputWrapper = style({
  width: '100%',
});
