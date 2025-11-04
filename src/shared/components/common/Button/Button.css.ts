import { style, styleVariants } from '@vanilla-extract/css';
import { radiusValues } from '@/shared/styles/radius.css';
import { typo } from '@/shared/styles/typo.css';

// Base Button Styles
const baseButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: 'none',
  borderStyle: 'none',
  cursor: 'pointer',

  fontFamily: "'Pretendard', sans-serif",
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  textDecoration: 'none',
  outline: 'none',
  position: 'relative',
  borderRadius: radiusValues['radiXsm-8'],
  overflow: 'hidden',
});

// Button Variants
export const buttonVariants = styleVariants({
  // Primary Button
  coursemosPrimary: [
    baseButton,
    {
      backgroundColor: 'var(--background-coursemos-primary)',
      color: 'var(--text-neutral-white)',
      ':hover': {
        backgroundColor: 'var(--background-coursemos-secondary)',
      },
      ':focus': {
        backgroundColor: 'var(--background-coursemos-primary)',
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: 'var(--border-coursmos-quaternary)',
      },
      ':active': {
        backgroundColor: 'var(--background-coursemos-tertiary)',
      },
      ':disabled': {
        backgroundColor: 'var(--background-hierarchy-primary)',
        color: 'var(--text-neutral-white-solid)',
        cursor: 'not-allowed',
        opacity: 0.4,
      },
    },
  ],

  coursemosQuinarySubtle: [
    baseButton,
    {
      backgroundColor: 'var(--background-coursemos-quinary-subtle)',
      color: 'var(--text-coursmos-primary)',
      ':hover': {
        backgroundColor: 'var(--background-coursemos-quinary)',
      },
      ':focus': {
        backgroundColor: 'var(--background-coursemos-senary)',
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: 'var(--border-coursmos-quaternary)',
      },
      ':active': {
        backgroundColor: 'var(--background-coursemos-primary)',
      },
      ':disabled': {
        backgroundColor: 'var(--background-hierarchy-primary)',
        color: 'var(--text-neutral-white-solid)',
        cursor: 'not-allowed',
        opacity: 0.4,
      },
    },
  ],

  // Secondary Button
  hierarchySecondary: [
    baseButton,
    {
      backgroundColor: 'var(--background-hierarchy-secondary)',
      color: 'var(--text-coursmos-primary)',

      ':hover': {
        backgroundColor: 'var(--background-hierarchy-tertiary)',
      },
      ':focus': {
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: 'var(--border-coursmos-quaternary)',
      },
      ':active': {
        backgroundColor: 'var(--background-hierarchy-quaternary)',
      },
      ':disabled': {
        backgroundColor: 'var(--background-hierarchy-secondary)',
        cursor: 'not-allowed',
        opacity: 0.4,
      },
    },
  ],

  // Tertiary Button
  neutralWhite: [
    baseButton,
    {
      backgroundColor: 'var(--background-neutral-white)',
      color: 'var(--text-hierarchy-primary)',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'var(--border-coursmos-primary)',
      ':hover': {
        backgroundColor: 'var(--background-coursemos-senary)',
      },
      ':focus': {
        backgroundColor: 'var(--background-neutral-white)',
      },
      ':active': {
        backgroundColor: 'var(--background-coursemos-quinary)',
      },
      ':disabled': {
        backgroundColor: 'var(--background-neutral-white)',
        cursor: 'not-allowed',
        opacity: 0.4,
      },
    },
  ],

  // Danger Button (for destructive actions)
  negaPrimary: [
    baseButton,
    {
      backgroundColor: 'var(--background-nega-primary)',
      color: 'var(--text-neutral-white)',
      ':hover': {
        backgroundColor: 'var(--background-nega-secondary)',
      },
      ':focus': {
        backgroundColor: 'var(--background-nega-primary)',
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: 'var(--border-coursmos-quaternary)',
      },
      ':active': {
        backgroundColor: 'var(--background-nega-tertiary)',
      },
      ':disabled': {
        backgroundColor: 'var(--background-nega-30%)',
        color: 'var(--text-neutral-white-solid)',
        cursor: 'not-allowed',
        opacity: 0.4,
      },
    },
  ],

  hierarchyQuinary: [
    baseButton,
    {
      backgroundColor: 'var(--background-hierarchy-quinary)',
      color: 'var(--text-neutral-white-solid)',

      ':hover': {
        backgroundColor: 'var(--background-hierarchy-senary)',
      },
      ':focus': {
        backgroundColor: 'var(--background-hierarchy-quinary)',
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: 'var(--border-coursmos-quaternary)',
      },
      ':active': {
        backgroundColor: 'var(--background-hierarchy-senary-subtle)',
      },
      ':disabled': {
        backgroundColor: 'var(--background-hierarchy-quinary)',
        cursor: 'not-allowed',
        opacity: 0.4,
      },
    },
  ],
});

// Button Sizes
export const buttonSizes = styleVariants({
  xSmall: [
    typo['label-xsm-500'],
    {
      padding: '4px 6px',
      minHeight: '24px',
      borderRadius: radiusValues['radi2Xsm-6'],
    },
  ],
  small: [
    typo['label-xsm-500'],
    {
      padding: '8px 16px',
      minHeight: '36px',
      borderRadius: radiusValues['radiXsm-8'],
    },
  ],
  medium: [
    typo['label-md-500'],
    {
      padding: '10px 18px',
      minHeight: '44px',
      borderRadius: radiusValues['radiXsm-8'],
    },
  ],
  large: [
    typo['label-lg-700'],
    {
      padding: '14px 24px',
      minHeight: '52px',
      borderRadius: radiusValues['radiMd-12'],
    },
  ],
});

// Full Width Variant
export const fullWidth = style({
  width: '100%',
});

// Loading State
export const loading = style({
  cursor: 'wait',
  pointerEvents: 'none',
  opacity: 0.7,
});

// Loading Spinner Container
export const spinnerContainer = style({
  display: 'inline-flex',
  alignItems: 'center',
  marginRight: '8px',
});

// Button Content (for text and icon spacing)
export const buttonContent = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
});

// Icon Styles
export const iconLeft = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  marginLeft: '-2px',
});

export const iconRight = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  marginRight: '-2px',
});

// Custom styled button (for custom backgroundColor, showBorder props)
export const customStyled = style({
  transition: 'background-color 0.2s ease, border-color 0.2s ease',
});

// Transparent background with hover
export const transparentBg = style({
  backgroundColor: 'transparent',
  selectors: {
    '&[data-bg="transparent"]:hover:not(:disabled)': {
      backgroundColor: 'var(--background-hierarchy-secondary)',
    },
    '&[data-bg="transparent"]:active:not(:disabled)': {
      backgroundColor: 'var(--background-hierarchy-tertiary)',
    },
    '&[data-bg="transparent"]:focus:not(:disabled)': {
      outline: '2px solid var(--border-coursmos-quaternary)',
    },
    '&[data-bg="transparent"]:disabled': {
      opacity: 0.4,
      cursor: 'not-allowed',
    },
  },
});

// Light filled background with hover
export const lightFilledBg = style({
  backgroundColor: 'var(--background-hierarchy-secondary)',
  selectors: {
    '&[data-bg="background-hierarchy-secondary"]:hover:not(:disabled)': {
      backgroundColor: 'var(--background-hierarchy-tertiary)',
    },
    '&[data-bg="background-hierarchy-secondary"]:active:not(:disabled)': {
      backgroundColor: 'var(--background-hierarchy-quaternary)',
    },
    '&[data-bg="background-hierarchy-secondary"]:focus:not(:disabled)': {
      outline: '2px solid var(--border-coursmos-quaternary)',
    },
    '&[data-bg="background-hierarchy-secondary"]:disabled': {
      opacity: 0.4,
      cursor: 'not-allowed',
    },
  },
});

// Light blue filled background with hover
export const lightBlueFilledBg = style({
  backgroundColor: 'var(--background-coursemos-quinary-subtle)',
  selectors: {
    '&[data-bg="background-coursemos-quinary-subtle"]:hover:not(:disabled)': {
      backgroundColor: 'var(--background-coursemos-quinary)',
    },
    '&[data-bg="background-coursemos-quinary-subtle"]:active:not(:disabled)': {
      backgroundColor: 'var(--background-coursemos-senary)',
    },
    '&[data-bg="background-coursemos-quinary-subtle"]:focus:not(:disabled)': {
      outline: '2px solid var(--border-coursmos-quaternary)',
    },
    '&[data-bg="background-coursemos-quinary-subtle"]:disabled': {
      opacity: 0.4,
      cursor: 'not-allowed',
    },
  },
});

// Outlined button with hover
export const outlinedButton = style({
  backgroundColor: 'var(--background-neutral-white)',
  selectors: {
    '&[data-bg="background-neutral-white"][data-border="true"]:hover:not(:disabled)':
      {
        backgroundColor: 'var(--background-coursemos-senary)',
      },
    '&[data-bg="background-neutral-white"][data-border="true"]:active:not(:disabled)':
      {
        backgroundColor: 'var(--background-coursemos-quinary)',
      },
    '&[data-bg="background-neutral-white"][data-border="true"]:focus:not(:disabled)':
      {
        borderWidth: '2px',
        outline: 'none',
      },
    '&[data-bg="background-neutral-white"][data-border="true"]:disabled': {
      opacity: 0.4,
      cursor: 'not-allowed',
    },
  },
});
