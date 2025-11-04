import React, { ReactNode } from 'react';
import * as styles from './Button.css';

export type ButtonVariant =
  | 'coursemosPrimary'
  | 'coursemosQuinarySubtle'
  | 'hierarchySecondary'
  | 'neutralWhite'
  | 'negaPrimary'
  | 'hierarchyQuinary';

export type ButtonSize = 'xSmall' | 'small' | 'medium' | 'large';

export type ButtonBorderColor = 'coursmos-quaternary' | 'hierarchy-quaternary';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * 버튼의 스타일 변형
   * @default 'primary'
   */
  variant?: ButtonVariant;
  /**
   * 버튼의 크기
   * @default 'medium'
   */
  size?: ButtonSize;
  /**
   * 버튼을 전체 너비로 확장할지 여부
   * @default false
   */
  fullWidth?: boolean;

  borderColor?:
    | 'border-coursmos-quaternary'
    | 'border-coursmos-primary'
    | 'border-hierarchy-quaternary'
    | 'border-hierarchy-tertiary';

  textColor?:
    | 'text-neutral-white-solid'
    | 'text-coursmos-primary'
    | 'text-hierarchy-secondary'
    | 'text-hierarchy-quaternary'
    | 'text-hierarchy-primary';

  /**
   * 배경색 (CSS 변수 이름)
   */
  backgroundColor?:
    | 'background-coursemos-senary'
    | 'background-coursemos-quinary'
    | 'background-coursemos-quinary-subtle'
    | 'background-hierarchy-secondary'
    | 'background-hierarchy-tertiary'
    | 'background-neutral-white'
    | 'transparent';

  /**
   * 테두리 표시 여부
   * @default undefined (variant에 따라 자동 결정)
   */
  showBorder?: boolean;

  /**
   * 테두리 두께
   * @default '1px'
   */
  borderWidth?: string;

  /**
   * 로딩 상태 표시
   * @default false
   */
  loading?: boolean;
  /**
   * 버튼에 표시할 내용
   */
  children: ReactNode;
  /**
   * 왼쪽에 표시할 아이콘
   */
  leftIcon?: ReactNode;
  /**
   * 오른쪽에 표시할 아이콘
   */
  rightIcon?: ReactNode;
  /**
   * 버튼 타입
   * @default 'button'
   */
  type?: 'button' | 'submit' | 'reset';
}

/**
 * 재사용 가능한 Button 컴포넌트
 *
 * @example
 * ```tsx
 * <Button variant="primary" size="large">
 *   클릭하세요
 * </Button>
 *
 * <Button variant="secondary" size="medium" fullWidth>
 *   전체 너비 버튼
 * </Button>
 *
 * <Button variant="danger" size="small" loading>
 *   삭제
 * </Button>
 *
 * <Button variant="primary" leftIcon={<Icon />}>
 *   왼쪽 아이콘
 * </Button>
 *
 * <Button variant="secondary" rightIcon={<Icon />}>
 *   오른쪽 아이콘
 * </Button>
 * ```
 */
export function Button({
  variant = 'coursemosPrimary',
  size = 'medium',
  fullWidth = false,
  loading = false,
  textColor,
  borderColor,
  backgroundColor,
  showBorder,
  borderWidth = '1px',
  children,
  leftIcon,
  rightIcon,
  disabled,
  type = 'button',
  className,
  style,
  ...props
}: ButtonProps) {
  // Determine custom style classes based on props
  const customStyleClasses: string[] = [];

  if (backgroundColor || showBorder !== undefined || textColor || borderColor) {
    customStyleClasses.push(styles.customStyled);

    // Add specific background hover styles
    if (backgroundColor === 'transparent') {
      customStyleClasses.push(styles.transparentBg);
    } else if (backgroundColor === 'background-hierarchy-secondary') {
      customStyleClasses.push(styles.lightFilledBg);
    } else if (backgroundColor === 'background-coursemos-quinary-subtle') {
      customStyleClasses.push(styles.lightBlueFilledBg);
    }

    // Add outlined button styles
    if (showBorder === true && backgroundColor === 'background-neutral-white') {
      customStyleClasses.push(styles.outlinedButton);
    }
  }

  const buttonClasses = [
    styles.buttonVariants[variant as keyof typeof styles.buttonVariants],
    styles.buttonSizes[size],
    fullWidth && styles.fullWidth,
    loading && styles.loading,
    ...customStyleClasses,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // Build inline styles - don't set backgroundColor if using custom classes
  // This allows CSS hover states to work properly
  const textColorStyle = textColor ? { color: `var(--${textColor})` } : {};
  const borderColorStyle = borderColor
    ? { borderColor: `var(--${borderColor})` }
    : {};

  // Only set backgroundColor via inline style if NOT using custom classes
  // Custom classes will handle backgroundColor via CSS
  const customBackgroundClasses = [
    'transparent',
    'background-hierarchy-secondary',
    'background-coursemos-quinary-subtle',
  ];
  const isOutlinedWhite =
    showBorder === true && backgroundColor === 'background-neutral-white';
  const hasCustomBackgroundClass =
    (backgroundColor && customBackgroundClasses.includes(backgroundColor)) ||
    isOutlinedWhite;

  const backgroundColorStyle =
    backgroundColor && !hasCustomBackgroundClass
      ? {
          backgroundColor: `var(--${backgroundColor})`,
        }
      : {};

  const borderStyle =
    showBorder !== undefined
      ? {
          borderWidth: showBorder ? borderWidth : '0px',
          borderStyle: showBorder ? 'solid' : 'none',
        }
      : {};

  const combinedStyle = {
    ...textColorStyle,
    ...borderColorStyle,
    ...backgroundColorStyle,
    ...borderStyle,
    ...style,
  };

  // Use data attributes for custom styling to allow CSS hover states
  const dataAttributes: Record<string, string> = {};
  if (backgroundColor) {
    dataAttributes['data-bg'] = backgroundColor;
  }
  if (showBorder !== undefined) {
    dataAttributes['data-border'] = showBorder ? 'true' : 'false';
  }

  return (
    <button
      type={type}
      className={buttonClasses}
      disabled={disabled || loading}
      style={combinedStyle}
      {...dataAttributes}
      {...props}
    >
      <span className={styles.buttonContent}>
        {leftIcon && <span className={styles.iconLeft}>{leftIcon}</span>}
        {children}
        {rightIcon && <span className={styles.iconRight}>{rightIcon}</span>}
      </span>
    </button>
  );
}

export default Button;
