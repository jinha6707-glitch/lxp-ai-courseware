import { style, keyframes, globalStyle } from '@vanilla-extract/css';
import { radiusValues } from '@/shared/styles/radius.css';

// 애니메이션 키프레임
const slideDown = keyframes({
  from: {
    height: 0,
  },
  to: {
    height: 'var(--radix-accordion-content-height)',
  },
});

const slideUp = keyframes({
  from: {
    height: 'var(--radix-accordion-content-height)',
  },
  to: {
    height: 0,
  },
});

// 전역 스타일
globalStyle('h3', {
  margin: 0,
  padding: 0,
});

// 아코디언 루트
export const accordion = style({
  // 기본 스타일이 필요하면 여기에 추가
});

// 아코디언 아이템
export const item = style({
  borderRadius: radiusValues['radiLg-16'],
  border: '1px solid var(--border-hierarchy-tertiary)',
  marginBottom: '16px',
  overflow: 'hidden',

  selectors: {
    '&:last-child': {
      marginBottom: 0,
    },
  },
});

// 헤더
export const header = style({
  width: '100%',
});

// 트리거
export const trigger = style({
  width: '820px',
  height: '64px',
  padding: '20px 24px',
  boxSizing: 'border-box',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  textAlign: 'left',
  transition: 'all 0.2s ease-in-out',
  outline: 'none',

  '@media': {
    '(max-width: 668px)': {
      width: '648px',
      height: '64px',
    },
    '(max-width: 360px)': {
      width: '328px',
      height: '120px',
    },
  },
});

// 트리거 콘텐츠
export const triggerContent = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',

  '@media': {
    '(max-width: 360px)': {
      alignItems: 'flex-start',
      justifyContent: 'flex-start',
    },
  },
});

// 텍스트 영역
export const text = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',

  '@media': {
    '(max-width: 360px)': {
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
  },
});

// 설명
export const description = style({
  fontSize: '14px',
  fontWeight: 400,
  color: 'var(--text-hierarchy-tertiary)',
});

// 아이콘
export const icon = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '32px',
  height: '32px',
  color: 'var(--text-hierarchy-primary)',
  transition: 'transform 0.2s ease-in-out',
  flexShrink: 0,
});

// 열린 상태의 아이콘 회전
globalStyle(`${trigger}[data-state='open'] ${icon}`, {
  transform: 'rotate(180deg)',
});

// 콘텐츠
export const content = style({
  overflow: 'hidden',
  backgroundColor: 'var(--background-hierarchy-primary)',

  selectors: {
    '&[data-state="open"]': {
      animation: `${slideDown} 0.3s cubic-bezier(0.87, 0, 0.13, 1)`,
    },
    '&[data-state="closed"]': {
      animation: `${slideUp} 0.3s cubic-bezier(0.87, 0, 0.13, 1)`,
    },
  },
});

// 콘텐츠 내부
export const contentInner = style({
  padding: '0 24px 24px 24px',
});

// 접근성 지원
export const highContrast = style({
  '@media': {
    '(prefers-contrast: high)': {
      selectors: {
        '&:focus-visible': {
          outlineWidth: '3px',
        },
      },
    },
  },
});

export const reducedMotion = style({
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      selectors: {
        '&[data-state="open"], &[data-state="closed"]': {
          animation: 'none',
        },
      },
    },
  },
});

export const reducedMotionIcon = style({
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
});
