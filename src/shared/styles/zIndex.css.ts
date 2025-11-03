import { createGlobalTheme } from '@vanilla-extract/css';

export const zIndex = createGlobalTheme(':root', {
  base: '0',
  removeButton: '10',
  select: '50',
  tag: '50',
  gnb: '100',
  overlay: '9000',
  modal: '9999',
  tooltip: '10000',
  toast: '10001',
  viewport: '10002',
});
