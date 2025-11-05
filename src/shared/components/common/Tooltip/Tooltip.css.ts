import { style, globalStyle } from '@vanilla-extract/css';
import { zIndex } from '@/shared/styles/zIndex.css';
import { radiusValues } from '@/shared/styles/radius.css';

// 기본 툴팁 스타일
export const tooltip = style({
  position: 'absolute',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'rgba(0, 0, 0, 0.8)',
  color: 'var(--text-hierarchy-senary-subtle)',
  borderRadius: radiusValues['radiXsm-8'],
  zIndex: zIndex.tooltip,
  width: '100%',
  opacity: 0,
  visibility: 'hidden',
  transition: 'opacity 0.2s ease, visibility 0.2s ease',
  pointerEvents: 'none',
  fontSize: '12px',
});

// 툴팁 콘텐츠
export const tooltipContent = style({
  padding: '12px 14px',
});

// 툴팁 컨테이너
export const tooltipContainer = style({
  overflow: 'visible',
  position: 'relative',
  display: 'inline-block',
});

// 호버 시 툴팁 표시
globalStyle(`${tooltipContainer}:hover ${tooltip}`, {
  opacity: 1,
  visibility: 'visible',
});

// 위치별 툴팁 스타일
export const top = style({
  bottom: '100%',
  left: '50%',
  transform: 'translateX(-50%)',
  marginBottom: '4px',
});

export const bottom = style({
  top: '100%',
  left: '50%',
  transform: 'translateX(-50%)',
  marginTop: '4px',
});

export const left = style({
  right: '100%',
  top: '50%',
  transform: 'translateY(-50%)',
  marginRight: '4px',
});

export const right = style({
  left: '100%',
  top: '50%',
  transform: 'translateY(-50%)',
  marginLeft: '4px',
});
