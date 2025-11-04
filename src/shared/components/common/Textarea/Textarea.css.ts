import { style, globalStyle } from '@vanilla-extract/css';

// 컨테이너
export const container = style({
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  width: '100%',
  flex: 1,
  boxSizing: 'border-box',
  transition: 'height 0.2s ease', // 부드러운 높이 변화

  selectors: {
    '&.hasError': {
      minHeight: '70px',
      maxHeight: '135px', // 에러 메시지 공간 포함
    },
  },

  '@media': {
    '(min-width: 688px) and (max-width: 1279px)': {
      selectors: {
        '&.hasError': {
          minHeight: '96px',
          maxHeight: '160px', // 에러 메시지 공간 포함
        },
      },
    },
    '(min-width: 360px) and (max-width: 687px)': {
      selectors: {
        '&.hasError': {
          minHeight: '46px',
          maxHeight: '240px', // 에러 메시지 공간 포함
        },
      },
    },
  },
});

// 텍스트에어리어 래퍼
export const textareaWrapper = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  width: '100%', // 모바일 기본값
});

// 글자수 표시
export const characterCount = style({
  position: 'absolute',
  bottom: '12px',
  right: '14px',
  fontSize: '12px',
  color: 'var(--text-hierarchy-quinary)',
  lineHeight: '150%',
  letterSpacing: '-0.06px',
  pointerEvents: 'none', // 클릭 이벤트 방지
  userSelect: 'none', // 텍스트 선택 방지
});

// 텍스트에어리어
export const textarea = style({
  width: '100%',
  height: '80px',
  maxHeight: '120px', // 최대 높이 설정
  border: '1px solid var(--border-hierarchy-tertiary)',
  borderRadius: '8px',
  backgroundColor: 'var(--background-hierarchy-primary)',
  color: 'var(--text-hierarchy-secondary)',
  fontSize: '14px',
  fontFamily: 'inherit',
  lineHeight: '150%',
  transition: 'height 0.2s ease-in-out', // 높이 변화 애니메이션
  padding: '12px 14px',
  boxSizing: 'border-box',
  resize: 'none',
  outline: 'none',
  overflowY: 'hidden', // 기본적으로 스크롤 숨김
  scrollbarWidth: 'none', // Firefox 스크롤바 숨기기

  selectors: {
    '&::placeholder': {
      fontSize: '15px',
      color: 'var(--text-hierarchy-quinary)',
    },
    '&:not(.disabled):not(.readOnly):hover': {
      borderColor: 'var(--border-hierarchy-secondary)',
    },
    '&:not(.disabled):not(.readOnly):focus': {
      borderWidth: '2px',
      borderColor: 'var(--border-coursmos-quaternary)',
      outline: 'none',
    },
    '&:not(.disabled):not(.readOnly):active': {
      borderColor: 'var(--border-hierarchy-tertiary)',
    },
    '&.autoResize': {
      resize: 'none',
      height: 'auto',
      minHeight: '46px', // 최소 높이 유지
      overflowY: 'hidden', // 자동 크기 조절 시 스크롤 숨김
    },
    '&.autoResize.maxHeight': {
      overflowY: 'auto', // 최대 높이 도달 시 스크롤 표시
      maxHeight: '96px', // 최대 높이 강제 적용
    },
    '&[data-auto-resize="true"]': {
      resize: 'none',
    },
  },
});

// Variants
export const defaultVariant = style({
  borderColor: 'var(--border-hierarchy-primary)',
});

export const error = style({
  borderColor: 'var(--border-nega-primary)',
  backgroundColor: 'var(--background-hierarchy-primary)',

  selectors: {
    '&:focus': {
      borderColor: 'var(--border-nega-primary)',
      boxShadow: '0 0 0 3px var(--background-nega-30%)',
      outline: 'none',
    },
  },
});

export const success = style({
  borderColor: 'var(--border-posi-primary)',
  backgroundColor: 'var(--background-posi-senary)',

  selectors: {
    '&:focus': {
      borderColor: 'var(--border-posi-primary)',
      boxShadow: '0 0 0 3px rgba(30, 164, 101, 0.1)',
      outline: 'none',
    },
  },
});

export const warning = style({
  borderColor: 'var(--border-noti-primary)',
  backgroundColor: 'var(--background-noti-primary)',

  selectors: {
    '&:focus': {
      borderColor: 'var(--border-noti-primary)',
      boxShadow: '0 0 0 3px rgba(255, 193, 7, 0.1)',
      outline: 'none',
    },
  },
});

// States
export const disabled = style({
  backgroundColor: 'var(--background-hierarchy-secondary)',
  color: 'var(--text-hierarchy-tertiary)',
  cursor: 'not-allowed',
  opacity: 0.6,

  selectors: {
    '&::placeholder': {
      fontSize: '15px',
      color: 'var(--text-hierarchy-tertiary)',
    },
  },
});

export const readOnly = style({
  backgroundColor: 'var(--background-hierarchy-secondary)',
  cursor: 'default',

  selectors: {
    '&:focus': {
      borderColor: 'var(--border-hierarchy-primary)',
      boxShadow: 'none',
      outline: 'none',
    },
  },
});

// Message styles
export const message = style({
  display: 'flex',
  alignItems: 'center',
  fontSize: '14px',
});

export const helperText = style({
  color: 'var(--text-hierarchy-secondary)',
});

export const errorMessage = style({
  color: 'var(--text-nega-primary)',
  fontWeight: 400,
  fontSize: '14px',
  minHeight: '21px',
  marginTop: '6px',
  lineHeight: '150%',
  letterSpacing: '-0.07px',
});

// Auto-resize styles
export const autoResize = style({
  resize: 'none',
});

// High contrast mode support
export const highContrast = style({
  '@media': {
    '(prefers-contrast: high)': {
      borderWidth: '2px',
      selectors: {
        '&:focus': {
          borderWidth: '3px',
        },
      },
    },
  },
});

// Reduced motion support
export const reducedMotion = style({
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
});

// 상태별 스타일 (컴포넌트에서 사용)
export const isCorrect = style({
  color: 'var(--text-coursmos-primary)',
  borderColor: 'var(--border-coursmos-primary)',
});

export const isEmpty = style({
  // isEmpty 상태 스타일
});

export const hasError = style({
  // hasError 상태는 container의 selectors에서 처리됨
});

// Webkit 스크롤바 숨기기 (Chrome, Safari, Edge)
globalStyle(`${textarea}::-webkit-scrollbar`, {
  display: 'none',
});
