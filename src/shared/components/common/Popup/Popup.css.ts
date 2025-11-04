import { radiusValues } from '@/shared/styles/radius.css';
import { shadows } from '@/shared/styles/shadow.css';
import { zIndex } from '@/shared/styles/zIndex.css';
import { style } from '@vanilla-extract/css';

export const overlay = style({
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  zIndex: zIndex.overlay,
});

export const content = style({
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  background: 'var(--background-neutral-white)',
  borderRadius: radiusValues['radiMd-12'],
  padding: '24px',
  boxShadow: shadows['shadow-lg'],
  zIndex: zIndex.modal,
  width: '320px',
  maxWidth: '500px',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
});

export const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: '16px',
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

  selectors: {
    '&:hover': {
      backgroundColor: 'var(--background-hierarchy-secondary)',
    },
  },
});

export const closeButtonImg = style({
  width: '18px',
  height: '18px',
});

export const body = style({
  marginBottom: '24px',
  flex: 1,
});

export const title = style({
  fontSize: '15px',
  fontWeight: 600,
  color: 'var(--text-hierarchy-secondary)',
  margin: '0 0 16px 0',
  lineHeight: 1.5,
  letterSpacing: '-0.5%',
});

export const description = style({
  fontSize: '15px',
  color: 'var(--text-hierarchy-tertiary)',
  margin: 0,
  lineHeight: 1.5,
  letterSpacing: '-0.075px',
});

export const footer = style({
  display: 'flex',
  gap: '12px',
  justifyContent: 'flex-end',
  marginTop: 'auto',
});

export const popupButton = style({
  padding: '16px 24px',
  minWidth: '72px',
});
