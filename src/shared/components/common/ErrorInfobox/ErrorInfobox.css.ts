import { style } from '@vanilla-extract/css';
import { typo } from '@/shared/styles/typo.css';
import { radiusValues } from '@/shared/styles/radius.css';

export const container = style({
  position: 'relative',
  backgroundColor: 'var(--background-nega-senary)',
  borderRadius: radiusValues['radiXsm-8'],
  padding: '12px 16px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',

  '@media': {
    '(min-width: 768px)': {
      flexDirection: 'row',
      alignItems: 'center',
    },
  },
});

export const header = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
});

export const titleWrapper = style({
  display: 'flex',
  alignItems: 'center',
  gap: '3px',
});

export const icon = style({
  width: '16px',
  height: '16px',
  borderRadius: '50%',
});

export const title = style([
  typo['label-sm-500'],
  {
    marginTop: '2px',
    color: 'var(--text-nega-quinary)',
  },
]);

export const closeButton = style({
  position: 'absolute',
  right: '16px',
  top: '12px',
  background: 'none',
  border: 'none',
  padding: '0',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '20px',
  height: '20px',
  flexShrink: 0,
});

export const closeIcon = style({
  width: '16px',
  height: '16px',
  objectFit: 'contain',
});

export const description = style([
  typo['label-xsm-400'],
  {
    color: 'var(--text-nega-quaternary)',
    lineHeight: '150%',
  },
]);
