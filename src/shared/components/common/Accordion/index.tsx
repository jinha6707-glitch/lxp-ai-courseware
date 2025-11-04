import React, { forwardRef } from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import * as styles from './Accordion.css';
import { typo } from '@/shared/styles/typo.css';

export interface AccordionProps {
  /**
   * 아코디언의 타입
   */
  type?: 'single' | 'multiple';

  /**
   * 접을 수 있는지 여부
   */
  collapsible?: boolean;

  /**
   * 기본값
   */
  defaultValue?: string | string[];

  /**
   * 현재 값
   */
  value?: string | string[];

  /**
   * 값 변경 핸들러
   */
  onValueChange?: (value: string | string[]) => void;

  /**
   * 추가 CSS 클래스
   */
  className?: string;

  /**
   * 자식 요소
   */
  children: React.ReactNode;
}

export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(
  ({ className = '', children, ...props }, ref) => {
    return (
      <AccordionPrimitive.Root
        ref={ref}
        className={`${styles.accordion} ${className}`}
        {...(props as any)}
      >
        {children}
      </AccordionPrimitive.Root>
    );
  },
);

Accordion.displayName = 'Accordion';

export interface AccordionItemProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item> {
  /**
   * 아이템의 고유 값
   */
  value: string;

  /**
   * 추가 CSS 클래스
   */
  className?: string;

  /**
   * 자식 요소
   */
  children: React.ReactNode;
}

export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className = '', children, ...props }, ref) => {
    return (
      <AccordionPrimitive.Item
        ref={ref}
        className={`${styles.item} ${className}`}
        {...props}
      >
        {children}
      </AccordionPrimitive.Item>
    );
  },
);

AccordionItem.displayName = 'AccordionItem';

export interface AccordionTriggerProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> {
  /**
   * 트리거 텍스트
   */
  title: string;

  /**
   * 설명 텍스트
   */
  description?: string;

  /**
   * 아이콘 컴포넌트
   */
  icon?: React.ReactNode;

  /**
   * 아이콘 위치
   */
  iconPosition?: 'left' | 'right';

  /**
   * 추가 CSS 클래스
   */
  className?: string;
}

export const AccordionTrigger = forwardRef<
  HTMLButtonElement,
  AccordionTriggerProps
>(
  (
    {
      title,
      description,
      icon,
      iconPosition = 'right',
      className = '',
      ...props
    },
    ref,
  ) => {
    return (
      <AccordionPrimitive.Header className={styles.header}>
        <AccordionPrimitive.Trigger
          ref={ref}
          className={`${styles.trigger} ${className}`}
          {...props}
        >
          <div className={styles.triggerContent}>
            <div className={styles.text}>
              <div className={typo['label-md-700']}>{title}</div>
              {description && (
                <div className={styles.description}>{description}</div>
              )}
            </div>
            {icon && iconPosition === 'right' && (
              <div className={styles.icon}>{icon}</div>
            )}
          </div>
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
    );
  },
);

AccordionTrigger.displayName = 'AccordionTrigger';

export interface AccordionContentProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content> {
  /**
   * 추가 CSS 클래스
   */
  className?: string;

  /**
   * 자식 요소
   */
  children: React.ReactNode;
}

export const AccordionContent = forwardRef<
  HTMLDivElement,
  AccordionContentProps
>(({ className = '', children, ...props }, ref) => {
  return (
    <AccordionPrimitive.Content
      ref={ref}
      className={`${styles.content} ${className}`}
      {...props}
    >
      <div className={styles.contentInner}>{children}</div>
    </AccordionPrimitive.Content>
  );
});

AccordionContent.displayName = 'AccordionContent';
