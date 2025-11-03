import { style } from '@vanilla-extract/css';
import { zIndex } from '@/shared/styles/zIndex.css';

// 에러 바운더리 오버레이
export const errorOverlay = style({
  position: 'fixed',
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  zIndex: zIndex.overlay,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
});

// 에러 모달 컨테이너
export const errorModal = style({
  width: '24rem',
  borderRadius: '0.5rem',
  backgroundColor: 'white',
  padding: '1.5rem',
  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',

  '@media': {
    '(max-width: 640px)': {
      width: '90%',
      margin: '1rem',
    },
  },
});

// 에러 제목
export const errorTitle = style({
  marginBottom: '1rem',
  fontSize: '1.125rem',
  fontWeight: 600,
  color: '#dc2626',
});

// 에러 메시지
export const errorMessage = style({
  marginBottom: '1rem',
  fontSize: '0.875rem',
  color: '#4b5563',
  lineHeight: 1.5,
});

// 버튼 컨테이너
export const buttonContainer = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '0.5rem',
});

// 닫기 버튼
export const closeButton = style({
  borderRadius: '0.375rem',
  backgroundColor: '#f3f4f6',
  padding: '0.5rem 1rem',
  fontSize: '0.875rem',
  fontWeight: 500,
  color: '#374151',
  border: 'none',
  cursor: 'pointer',
  transition: 'background-color 0.15s ease-in-out',

  selectors: {
    '&:hover': {
      backgroundColor: '#e5e7eb',
    },
    '&:focus': {
      outline: 'none',
      boxShadow: '0 0 0 2px #3b82f6',
    },
  },
});
