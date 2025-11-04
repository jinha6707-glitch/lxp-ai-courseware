import React, { forwardRef, useState, useEffect } from 'react';
import * as styles from './TextInput.css';

export interface TextInputProps {
  /**
   * 입력값
   */
  value?: string;

  /**
   * 기본값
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
   * 읽기 전용 여부
   */
  readOnly?: boolean;

  /**
   * 최대 길이
   */
  maxLength?: number;

  /**
   * 추가 CSS 클래스
   */
  className?: string;

  /**
   * 값 변경 핸들러
   */
  onChange?: (value: string) => void;

  /**
   * 포커스 핸들러
   */
  onFocus?: () => void;

  /**
   * 블러 핸들러
   */
  onBlur?: () => void;

  /**
   * 검증 함수 - 빈값 체크용
   */
  validateEmpty?: (value: string) => boolean;

  /**
   * 정답 여부
   */
  isCorrect?: boolean;

  /**
   * 컴포넌트 이름 (접근성용)
   */
  name?: string;

  /**
   * 에러 메시지
   */
  errorMessage?: string;

  /**
   * 오른쪽 아이콘
   */
  rightIcon?: string;

  /**
   * 오른쪽 아이콘 클릭 핸들러
   */
  onRightIconClick?: () => void;

  /**
   * 키 다운 핸들러
   */
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;

  /**
   * 외부에서 제어하는 에러 상태
   */
  hasValidationError?: boolean;

  /**
   * IME 조합 시작 핸들러
   */
  onCompositionStart?: () => void;

  /**
   * IME 조합 종료 핸들러
   */
  onCompositionEnd?: (value: string) => void;

  /**
   * data 속성들
   */
  'data-field'?: string;
  'data-index'?: number;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      value,
      defaultValue,
      placeholder = '',
      disabled = false,
      required = false,
      readOnly = false,
      maxLength,
      className = '',
      onChange,
      onFocus,
      onBlur,
      validateEmpty,
      isCorrect = false,
      name,
      errorMessage,
      rightIcon,
      onRightIconClick,
      onKeyDown,
      hasValidationError = false,
      onCompositionStart,
      onCompositionEnd,
      'data-field': dataField,
      'data-index': dataIndex,
      ...props
    },
    ref,
  ) => {
    const [inputValue, setInputValue] = useState<string>(
      value !== undefined ? value : defaultValue || '',
    );
    const [isFocused, setIsFocused] = useState(false);
    const [isEmpty, setIsEmpty] = useState(false);
    const [isOverMaxLength, setIsOverMaxLength] = useState(false);
    const [hasError, setHasError] = useState(false);

    // value prop이 변경되면 내부 상태 업데이트
    useEffect(() => {
      if (value !== undefined) {
        setInputValue(value);
      }
    }, [value]);

    // 빈값 검증
    useEffect(() => {
      if (validateEmpty) {
        setIsEmpty(validateEmpty(inputValue));
      }
    }, [inputValue, validateEmpty]);

    // 최대 길이 검증 (maxLength에 도달했을 때 경고)
    useEffect(() => {
      if (maxLength && inputValue.length > maxLength) {
        setIsOverMaxLength(true);
      } else {
        setIsOverMaxLength(false);
      }
    }, [inputValue, maxLength]);

    // 값 변경 핸들러
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setInputValue(newValue);
      onChange?.(newValue);
    };

    // 포커스 핸들러
    const handleFocus = () => {
      setIsFocused(true);
      onFocus?.();
    };

    // 블러 핸들러
    const handleBlur = () => {
      setIsFocused(false);
      onBlur?.();
    };

    // 상태에 따른 클래스 결정
    const getInputClasses = () => {
      const classes = [styles.input];
      if (className) classes.push(className);

      return classes.join(' ');
    };

    // 에러 메시지 결정
    const getErrorMessage = () => {
      if (isOverMaxLength && maxLength) {
        return `최대 ${maxLength}자까지 작성이 가능합니다`;
      }
      if (isEmpty && errorMessage) {
        return errorMessage;
      }
      return null;
    };

    // 에러 상태 업데이트
    useEffect(() => {
      const errorMsg = getErrorMessage();
      setHasError(!!errorMsg);
    }, [isOverMaxLength, isEmpty, errorMessage, maxLength]);

    return (
      <div
        className={`${styles.container} ${hasError ? 'hasError' : ''}`}
        data-error={hasError}
      >
        <div className={styles.inputWrapper}>
          <input
            ref={ref}
            type="text"
            value={inputValue}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            maxLength={maxLength}
            required={required}
            name={name}
            className={getInputClasses()}
            onKeyDown={onKeyDown}
            onCompositionStart={onCompositionStart}
            onCompositionEnd={(e) => onCompositionEnd?.(e.currentTarget.value)}
            autoComplete="off"
            data-field={dataField}
            data-index={dataIndex}
            {...props}
          />
          {rightIcon && (
            <button
              type="button"
              className={styles.rightIconButton}
              onClick={onRightIconClick}
              disabled={disabled}
            >
              <img src={rightIcon} alt="icon" className={styles.rightIcon} />
            </button>
          )}
        </div>
        {getErrorMessage() && (
          <span className={styles.errorMessage}>{getErrorMessage()}</span>
        )}
      </div>
    );
  },
);

TextInput.displayName = 'TextInput';
