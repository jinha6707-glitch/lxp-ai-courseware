import React, { forwardRef, useState, useEffect, useRef } from 'react';
import * as styles from './Selectbox.css';
import chevronDownIcon from '@/assets/arrow-drop-down.svg';
import checkIcon from '@/assets/check.svg';

export interface SelectboxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export type SelectboxSize = 'small' | 'medium' | 'large' | 'xLarge' | 'xxLarge';

export interface SelectboxProps {
  /**
   * 선택 옵션들
   */
  options: SelectboxOption[];

  /**
   * 현재 선택된 값
   */
  value?: string;

  /**
   * 기본값 (지정하지 않으면 첫 번째 옵션 사용)
   */
  defaultValue?: string;

  /**
   * 플레이스홀더 텍스트
   */
  placeholder?: string;

  /**
   * 비활성화 상태
   */
  disabled?: boolean;

  /**
   * 필수 필드 여부
   */
  required?: boolean;

  /**
   * 추가 CSS 클래스
   */
  className?: string;

  /**
   * 값 변경 핸들러
   */
  onValueChange?: (value: string) => void;

  /**
   * 컴포넌트 이름 (접근성용)
   */
  name?: string;

  /**
   * placeholder 표시 여부 (true: placeholder 표시, false: 첫 번째 옵션 자동 선택)
   */
  showPlaceholder?: boolean;

  /**
   * placeholder 색상
   */
  placeholderColor?: string;

  /**
   * Selectbox 크기
   * @default 'small'
   */
  size?: SelectboxSize;
}

export const Selectbox = forwardRef<HTMLButtonElement, SelectboxProps>(
  (
    {
      options,
      value,
      defaultValue,
      placeholder = '선택해주세요',
      disabled = false,
      required = false,
      className = '',
      onValueChange,
      name,
      showPlaceholder = true,
      placeholderColor,
      size = 'small',
      ...props
    },
    ref,
  ) => {
    // 내부 상태로 현재 값을 관리
    const [selectedValue, setSelectedValue] = useState<string | undefined>(
      () => {
        // showPlaceholder가 false이고 value나 defaultValue가 없으면 첫 번째 옵션 사용
        if (
          !showPlaceholder &&
          options.length > 0 &&
          value === undefined &&
          defaultValue === undefined
        ) {
          return options[0].value;
        }
        // value가 있으면 value 사용, 없으면 defaultValue 사용
        if (value !== undefined) return value;
        if (defaultValue !== undefined) return defaultValue;
        // showPlaceholder가 true이면 undefined로 설정하여 placeholder 표시
        return undefined;
      },
    );

    const [isOpen, setIsOpen] = useState(false);
    const selectRef = useRef<HTMLDivElement>(null);

    // value prop이 변경되면 내부 상태 업데이트
    useEffect(() => {
      if (value !== undefined) {
        setSelectedValue(value);
      }
    }, [value]);

    // 외부 클릭 감지
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          selectRef.current &&
          !selectRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside);
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [isOpen]);

    // 값 변경 핸들러
    const handleValueChange = (newValue: string) => {
      setSelectedValue(newValue);
      onValueChange?.(newValue);
      setIsOpen(false);
    };

    // 선택된 옵션 찾기
    const selectedOption = options.find(
      (option) => option.value === selectedValue,
    );

    return (
      <div className={`${styles.selectContainer} ${className}`} ref={selectRef}>
        <button
          ref={ref}
          type="button"
          className={`${styles.trigger} ${styles.triggerSizes[size]}`}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          aria-label="선택 옵션"
          name={name}
          {...props}
        >
          <span
            className={styles.triggerText}
            style={{
              color: selectedOption
                ? 'var(--text-hierarchy-primary)'
                : placeholderColor || 'var(--text-hierarchy-tertiary)',
            }}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <img
            src={chevronDownIcon}
            alt={'chevron-down'}
            className={styles.icon}
          />
        </button>

        {isOpen && (
          <div className={styles.content}>
            <div className={styles.viewport}>
              {options.map((option) => {
                const isSelected = selectedValue === option.value;
                return (
                  <div
                    key={option.value}
                    className={`${styles.item} ${styles.itemSizes[size]} ${
                      isSelected ? 'typo-body3-bold' : 'typo-body3'
                    } ${option.disabled ? styles.disabled : ''}`}
                    onClick={() =>
                      !option.disabled && handleValueChange(option.value)
                    }
                  >
                    <span>{option.label}</span>
                    {isSelected && (
                      <img
                        src={checkIcon}
                        alt="check"
                        className={styles.checkIcon}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  },
);

Selectbox.displayName = 'Selectbox';
