import { style } from '@vanilla-extract/css';
import { radiusValues } from '@/shared/styles/radius.css';

// 컨테이너
export const container = style({
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  flex: 1,
  gap: '8px',
  width: '100%',
  height: '46px', // 기본 높이
  transition: 'height 0.2s ease', // 부드러운 높이 변화

  selectors: {
    '&.hasError': {
      height: '70px', // 에러 메시지 공간 포함
    },
  },
});

// 입력 래퍼
export const inputWrapper = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  width: '100%',
});

// 필수 표시
export const required = style({
  color: 'var(--text-nega-primary)',
  fontWeight: 600,
});

// 입력 필드
export const input = style({
  width: '100%',
  height: '46px',
  padding: '16px',
  border: '1px solid var(--border-hierarchy-primary)',
  borderRadius: radiusValues['radiXsm-8'],
  fontSize: '15px',
  fontWeight: 400,
  color: 'var(--text-hierarchy-primary)',
  background: 'var(--background-hierarchy-primary)',
  outline: 'none',
  boxSizing: 'border-box',

  selectors: {
    '&:hover': {
      borderColor: 'var(--border-hierarchy-tertiary)',
    },
    '&:active': {
      borderColor: 'var(--border-coursmos-primary)',
    },
    '&:focus': {
      borderColor: 'var(--border-coursmos-primary)',
    },
    '&::placeholder': {
      color: 'var(--text-hierarchy-quinary)',
    },
    '&:hover:not(:disabled):not(:read-only)': {
      borderColor: 'var(--border-hierarchy-tertiary)',
    },
    '&:disabled': {
      background: 'var(--background-hierarchy-tertiary)',
      color: 'var(--text-hierarchy-quinary)',
      cursor: 'not-allowed',
      borderColor: 'var(--border-hierarchy-primary)',
    },
    '&:read-only': {
      background: 'var(--background-hierarchy-secondary)',
      cursor: 'default',
    },
    '&.isBlank': {
      borderColor: 'var(--border-nega-primary)',
      color: 'var(--text-nega-primary)',
    },
    '&.correct': {
      borderColor: 'var(--border-coursmos-primary) !important',
      color: 'var(--text-coursmos-primary)',
    },
    '&.validationError': {
      borderColor: 'var(--border-nega-primary) !important',
      color: 'var(--text-nega-primary)',
    },
    '&.correct:hover': {
      borderColor: 'var(--border-coursmos-primary) !important',
    },
    '&.correct:active': {
      borderColor: 'var(--border-coursmos-primary) !important',
    },
    '&.correct:focus': {
      borderColor: 'var(--border-coursmos-primary) !important',
    },
    '&.small': {
      height: '40px',
      padding: '8px 12px',
      fontSize: '14px',
    },
    '&.large': {
      height: '56px',
      padding: '16px 20px',
      fontSize: '18px',
    },
    '&.withRightIcon': {
      paddingRight: '48px',
    },
  },
});

// 에러 메시지
export const errorMessage = style({
  position: 'relative',
  marginTop: '4px',
  left: '5px',
  fontSize: '13px',
  color: 'var(--text-nega-primary)',
  lineHeight: 1.4,
  minHeight: '18px', // 에러 메시지 최소 높이
});

// 오른쪽 아이콘 버튼
export const rightIconButton = style({
  position: 'absolute',
  right: '12px',
  top: '50%',
  transform: 'translateY(-50%)',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: '4px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '4px',
  transition: 'background-color 0.2s ease',

  selectors: {
    '&:hover:not(:disabled)': {
      backgroundColor: 'var(--background-hierarchy-secondary)',
    },
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.5,
    },
  },
});

// 오른쪽 아이콘
export const rightIcon = style({
  width: '20px',
  height: '20px',
  display: 'block',
});
