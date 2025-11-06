import { style, globalStyle } from '@vanilla-extract/css';
import { radiusValues } from '@/shared/styles/radius.css';
import { shadows } from '@/shared/styles/shadow.css';
import { zIndex } from '@/shared/styles/zIndex.css';

// Popover 컨테이너
export const popoverContainer = style({
  position: 'relative',
  display: 'inline-block',
});

// 기본 Popover 스타일
export const popover = style({
  position: 'absolute',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: 'var(--background-neutral-white)',
  borderRadius: radiusValues['radiMd-12'],
  boxShadow: shadows['shadow-lg'],
  zIndex: zIndex.tooltip,
  minWidth: '320px',
  maxWidth: '500px',
  boxSizing: 'border-box',
  overflow: 'hidden',
});

// Popover 헤더

export const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderBottom: '1px solid var(--border-hierarchy-secondary)',
  padding: '12px 16px',
});

export const headerTitle = style({
  fontSize: '12px',
  fontWeight: 600,
  lineHeight: '1.5',
  color: 'var(--text-hierarchy-quinary)',
  fontFamily: "'Pretendard', sans-serif",
});

export const closeButton = style({
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  borderRadius: '4px',
  transition: 'background-color 0.2s ease',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '18px',
  height: '18px',
  flexShrink: 0,
});

// Popover 콘텐츠
export const content = style({
  padding: '16px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
});

// 파일명 (클릭 가능)
export const name = style({
  fontSize: '12px',
  fontWeight: 400,
  lineHeight: '1.5',
  color: 'var(--text-hierarchy-secondary)',
  background: 'var(--background-hierarchy-primary-subtle)',
  borderRadius: radiusValues['radiMd-8'],
  border: 'none',
  padding: '6px',
  cursor: 'pointer',
});

// Footer (추가 콘텐츠)
export const footer = style({
  marginTop: '8px',
  display: 'flex',
  flexWrap: 'wrap',
  gap: '4px',
});

// 위치별 Popover 스타일
export const top = style({
  bottom: '100%',
  left: '50%',
  transform: 'translateX(-50%)',
});

export const bottom = style({
  top: '100%',
  left: '50%',
  transform: 'translateX(-50%)',
});

export const left = style({
  right: '100%',
  top: '50%',
  transform: 'translateY(-50%)',
});

export const right = style({
  left: '100%',
  top: '50%',
  transform: 'translateY(-50%)',
});
