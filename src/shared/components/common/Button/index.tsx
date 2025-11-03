import React, { ReactNode } from 'react';
import * as styles from './Button.css';

export type ButtonVariant =
  | 'coursemosPrimary'
  | 'coursemosQuinarySubtle'
  | 'hierarchySecondary'
  | 'neutralWhite'
  | 'negaPrimary'
  | 'hierarchyQuinary';

export type ButtonSize = 'small' | 'medium' | 'large';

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
    | 'border-hierarchy-quaternary';

  textColor?:
    | 'text-neutral-white-solid'
    | 'text-coursmos-primary'
    | 'text-hierarchy-secondary'
    | 'text-hierarchy-quaternary';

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
  children,
  leftIcon,
  rightIcon,
  disabled,
  type = 'button',
  className,
  style,
  ...props
}: ButtonProps) {
  const buttonClasses = [
    styles.buttonVariants[variant as keyof typeof styles.buttonVariants],
    styles.buttonSizes[size],
    fullWidth && styles.fullWidth,
    loading && styles.loading,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const textColorStyle = textColor ? { color: `var(--${textColor})` } : {};
  const borderColorStyle = borderColor
    ? { borderColor: `var(--${borderColor})` }
    : {};

  const combinedStyle = { ...textColorStyle, ...borderColorStyle, ...style };

  return (
    <button
      type={type}
      className={buttonClasses}
      disabled={disabled || loading}
      style={combinedStyle}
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
