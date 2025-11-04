import { style, globalStyle, styleVariants } from '@vanilla-extract/css';
import { zIndex } from '@/shared/styles/zIndex.css';
import { radiusValues } from '@/shared/styles/radius.css';
import { shadows } from '@/shared/styles/shadow.css';

// Select 컨테이너
export const selectContainer = style({
  position: 'relative',
  width: '100%',
});

// Trigger (선택된 값이 표시되는 부분) - 기본 스타일
export const trigger = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  backgroundColor: 'var(--background-hierarchy-primary)',
  borderWidth: '1px',
  borderStyle: 'solid',
  borderColor: 'var(--border-hierarchy-primary)',
  borderRadius: radiusValues['radiXsm-8'],
  color: 'var(--text-hierarchy-primary)',
  cursor: 'pointer',
  outline: 'none',

  selectors: {
    '&:hover:not(:disabled)': {
      borderColor: 'var(--border-hierarchy-secondary)',
    },
    '&:active:not(:disabled)': {
      borderColor: 'var(--border-hierarchy-tertiary)',
    },
    '&:focus': {
      borderWidth: '2px',
      borderColor: 'var(--border-coursmos-quaternary)',
    },
    '&:active': {
      borderWidth: '2px',
      borderColor: 'var(--border-coursmos-quaternary)',
    },
    '&:focus-visible': {
      borderColor: 'var(--border-hierarchy-tertiary)',
      outline: 'none',
    },
    '&:disabled': {
      backgroundColor: 'var(--background-hierarchy-secondary)',
      color: 'var(--text-hierarchy-tertiary)',
      cursor: 'not-allowed',
      opacity: 0.6,
    },
  },
});

// Trigger 크기 변형
export const triggerSizes = styleVariants({
  small: {
    height: '36px',
    padding: '9.5px 14px',
  },
  medium: {
    height: '40px',
    padding: '9.5px 14px',
  },
  large: {
    height: '44px',
    padding: '10.5px 14px',
  },
  xLarge: {
    height: '48px',
    padding: '12.5px 14px',
  },
  xxLarge: {
    height: '52px',
    padding: '14px',
  },
});

// 트리거 텍스트
export const triggerText = style({
  flex: 1,
  textAlign: 'left',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: '14px',
  lineHeight: '150%',
  letterSpacing: '-0.07px',
  fontWeight: 500,
});

// 아이콘
export const icon = style({
  color: 'var(--text-hierarchy-tertiary)',
  marginTop: '4px',
});

// 드롭다운 콘텐츠
export const content = style({
  position: 'absolute',
  top: '100%',
  left: 0,
  right: 0,
  backgroundColor: 'var(--background-hierarchy-primary)',
  border: '1px solid var(--border-hierarchy-primary)',
  borderRadius: 'var(--border_radius_01, 8px)',
  boxShadow: shadows['shadow-md'],
  maxHeight: '200px',
  zIndex: zIndex.select,
  overflow: 'hidden',
  marginTop: '3px',
});

export const viewport = style({
  maxHeight: '192px',
  padding: '8px',
  overflowY: 'scroll',
  overflowX: 'hidden',
  position: 'relative',
  // 스크롤바 숨기기 (Firefox)
  scrollbarWidth: 'none',
});

// Webkit 스크롤바 숨기기 (Chrome, Safari, Edge)
globalStyle(`${viewport}::-webkit-scrollbar`, {
  display: 'none',
});

// 옵션 아이템 - 기본 스타일
export const item = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  cursor: 'pointer',
  outline: 'none',
  position: 'relative',
  borderRadius: radiusValues['radiXsm-8'],
  fontSize: '14px',
  fontWeight: 500,
  letterSpacing: '-0.07px',
  lineHeight: '150%',
  color: 'var(--text-hierarchy-secondary)',
  transition: 'background-color 0.2s ease',
  gap: '8px',

  selectors: {
    '&:hover': {
      backgroundColor: 'var(--background-hierarchy-primary-subtle)',
    },
    '&.disabled': {
      color: 'var(--text-hierarchy-tertiary)',
      cursor: 'not-allowed',
      opacity: 0.6,
    },
    '&.disabled:hover': {
      backgroundColor: 'transparent',
    },
  },
});

// Item 크기 변형
export const itemSizes = styleVariants({
  small: {
    height: '36px',
    padding: '7.5px 10px',
  },
  medium: {
    height: '40px',
    padding: '9.5px 10px',
  },
  large: {
    height: '44px',
    padding: '10.5px 14px',
  },
  xLarge: {
    height: '48px',
    padding: '12px 14px',
  },
  xxLarge: {
    height: '52px',
    padding: '14px',
  },
});

// 체크 아이콘
export const checkIcon = style({
  width: '16px',
  height: '16px',
});

// 접근성 지원
export const highContrast = style({
  '@media': {
    '(prefers-contrast: high)': {
      borderWidth: '2px',
    },
  },
});

export const highContrastFocus = style({
  '@media': {
    '(prefers-contrast: high)': {
      outlineWidth: '3px',
    },
  },
});

export const highContrastContent = style({
  '@media': {
    '(prefers-contrast: high)': {
      borderWidth: '2px',
    },
  },
});

export const reducedMotion = style({
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
});

// 비활성화 상태
export const disabled = style({
  color: 'var(--text-hierarchy-tertiary)',
  cursor: 'not-allowed',
  opacity: 0.6,
});
