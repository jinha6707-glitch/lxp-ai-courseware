import { style } from '@vanilla-extract/css';

export const container = style({
  width: '100%',
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: 'var(--background-hierarchy-primary)',
});

export const header = style({
  width: '100%',
  padding: '32px 24px',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
});

export const headerContent = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
});

export const headerTitle = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
});

export const title = style({
  fontSize: '32px',
  fontWeight: 700,
  color: 'var(--text-hierarchy-primary)',
  margin: 0,
});

export const description = style({
  fontSize: '16px',
  fontWeight: 400,
  color: 'var(--text-hierarchy-secondary)',
  margin: 0,
  lineHeight: 1.5,
});

export const divider = style({
  width: '100%',
  height: '1px',
  backgroundColor: 'var(--border-hierarchy-primary)',
});

export const mainContent = style({
  flex: 1,
  padding: '32px 24px',
  display: 'flex',
  flexDirection: 'column',
  gap: '48px',
  maxWidth: '1200px',
  width: '100%',
  margin: '0 auto',
});

export const section = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
});

export const subtitle = style({
  fontSize: '24px',
  fontWeight: 600,
  color: 'var(--text-hierarchy-primary)',
  margin: 0,
});

export const descriptionText = style({
  fontSize: '14px',
  fontWeight: 400,
  color: 'var(--text-hierarchy-secondary)',
  margin: 0,
  lineHeight: 1.5,
});

export const buttonGroup = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '12px',
});

export const resultBox = style({
  padding: '16px',
  backgroundColor: 'var(--background-hierarchy-secondary)',
  borderRadius: '8px',
  border: '1px solid var(--border-hierarchy-primary)',
  fontSize: '14px',
  color: 'var(--text-hierarchy-primary)',
  lineHeight: 1.5,
});
