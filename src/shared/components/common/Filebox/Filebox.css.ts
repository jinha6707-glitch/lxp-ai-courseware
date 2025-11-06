import { style } from '@vanilla-extract/css';
import { radiusValues } from '@/shared/styles/radius.css';

// 컨테이너
export const container = style({
  height: '36px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  padding: '8px',
  backgroundColor: 'var(--background-hierarchy-secondary)',
  borderRadius: radiusValues['radi3Xsm-4'],
  boxSizing: 'border-box',
  gap: '12px',
});

// 파일 정보 영역
export const fileInfo = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  flex: 1,
  minWidth: 0, // 텍스트 오버플로우 방지
});

// 파일 이름
export const fileName = style({
  color: 'var(--text-coursmos-primary)',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

// 파일 크기
export const fileSize = style({
  color: 'var(--text-hierarchy-secondary)',
});

// 제거 버튼
export const removeButton = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '32px',
  height: '32px',
  padding: 0,
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  outline: 'none',
  flexShrink: 0,
  transition: 'opacity 0.2s ease-in-out',

  selectors: {
    '&:hover': {
      opacity: 0.7,
    },
    '&:active': {
      opacity: 0.5,
    },
    '&:focus-visible': {
      outline: '2px solid var(--border-coursmos-quaternary)',
      outlineOffset: '2px',
      borderRadius: '4px',
    },
  },
});

// 닫기 아이콘
export const closeIcon = style({
  width: '18px',
  height: '18px',
  display: 'block',
});
