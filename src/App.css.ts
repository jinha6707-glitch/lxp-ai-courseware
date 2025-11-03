import { style } from '@vanilla-extract/css';

export const container = style({
  padding: '40px',
  maxWidth: '1200px',
  margin: '0 auto',
});

export const content = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
});

export const section = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  padding: '24px',
  border: '1px solid #e5e7eb',
  borderRadius: '8px',
  backgroundColor: '#f9fafb',
});
