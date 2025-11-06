import { style } from '@vanilla-extract/css';

export const container = style({
  minHeight: '100vh',
  backgroundColor: 'var(--background-hierarchy-primary)',
});

export const header = style({
  backgroundColor: 'var(--background-hierarchy-primary)',
  padding: '24px',
  '@media': {
    '(max-width: 768px)': {
      padding: '16px',
    },
  },
});

export const headerContent = style({
  maxWidth: '1200px',
  margin: '0 auto',
});

export const headerTitle = style({
  marginBottom: '12px',
});

export const title = style({
  fontSize: '32px',
  fontWeight: '700',
  lineHeight: '140%',
  color: 'var(--text-hierarchy-primary)',
  margin: '0',
  '@media': {
    '(max-width: 768px)': {
      fontSize: '24px',
    },
  },
});

export const description = style({
  fontSize: '16px',
  lineHeight: '150%',
  color: 'var(--text-hierarchy-secondary)',
  margin: '0',
});

export const divider = style({
  height: '1px',
  backgroundColor: 'var(--border-hierarchy-primary)',
  marginTop: '24px',
  '@media': {
    '(max-width: 768px)': {
      marginTop: '16px',
    },
  },
});

export const mainContent = style({
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '24px',
  '@media': {
    '(max-width: 768px)': {
      padding: '16px',
    },
  },
});

export const section = style({
  marginBottom: '48px',
  '@media': {
    '(max-width: 768px)': {
      marginBottom: '32px',
    },
  },
});

export const subtitle = style({
  fontSize: '24px',
  fontWeight: '700',
  lineHeight: '140%',
  color: 'var(--text-hierarchy-primary)',
  margin: '0 0 8px 0',
  '@media': {
    '(max-width: 768px)': {
      fontSize: '20px',
    },
  },
});

export const descriptionText = style({
  fontSize: '14px',
  lineHeight: '150%',
  color: 'var(--text-hierarchy-secondary)',
  margin: '0 0 16px 0',
});

export const componentWrapper = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  padding: '24px',
  backgroundColor: 'var(--background-hierarchy-primary)',
  borderRadius: '8px',
  border: '1px solid var(--border-hierarchy-primary)',
  '@media': {
    '(max-width: 768px)': {
      padding: '16px',
    },
  },
});

export const errorList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
});

export const resetButton = style({
  padding: '8px 16px',
  backgroundColor: 'var(--background-coursemos-primary)',
  color: 'var(--text-neutral-white)',
  border: 'none',
  borderRadius: '6px',
  fontSize: '14px',
  fontWeight: '500',
  cursor: 'pointer',
  alignSelf: 'flex-start',
  ':hover': {
    backgroundColor: 'var(--background-coursemos-secondary)',
  },
});
