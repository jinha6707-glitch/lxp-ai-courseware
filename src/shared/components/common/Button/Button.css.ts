import { style, styleVariants } from '@vanilla-extract/css';
import { radiusValues } from '@/shared/styles/radius.css';
import { typo } from '@/shared/styles/typo.css';

// Base Button Styles
const baseButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: 'none',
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
