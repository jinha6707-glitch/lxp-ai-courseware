// git 비밀키 전달 -> git repo 권한 획득 필요

import React, { forwardRef, useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import * as styles from './Textarea.css';

export interface TextareaProps
  extends Omit<
    React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    'size' | 'onChange'
  > {
  /**
   * 텍스트에어리어의 크기
   */

  /**
   * 텍스트에어리어가 비활성화 상태인지 여부
   */
  disabled?: boolean;

  /**
   * 필수 필드인지 여부
   */
  required?: boolean;

  /**
   * 에러 상태인지 여부
   */
  error?: boolean;

  /**
   * 에러 메시지
   */
  errorMessage?: string;

  /**
   * 플레이스홀더 텍스트 (번역 키 또는 직접 텍스트)
   */
  placeholder?: string;

  /**
   * 플레이스홀더 번역 키
   */
  placeholderKey?: string;

  /**
   * 추가 CSS 클래스
   */
  className?: string;

  /**
   * 최대 글자 수
   */
  maxLength?: number;

  /**
   * 최소 글자 수
   */
  minLength?: number;

  /**
   * 자동 크기 조절 여부
   */
  autoResize?: boolean;

  /**
   * 읽기 전용 여부
   */
  readOnly?: boolean;

  /**
   * 값 변경 핸들러
   */
  onChange?: (value: string) => void;

  /**
   * 정답 여부
   */
  isCorrect?: boolean;

  /**
   * 외부에서 제어하는 에러 상태
   */
  hasValidationError?: boolean;

  /**
   * 검증 함수 - 빈값 체크용
   */
  validateEmpty?: (value: string) => boolean;

  minHeight?: number;
  maxHeight?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      disabled = false,
      required = false,
      error = false,
      errorMessage,
      placeholder,
      placeholderKey,
      className = '',
      maxLength,
      minLength,
      autoResize = true,
      readOnly = false,
      onChange,
      isCorrect = false,
      hasValidationError = false,
      validateEmpty,
      minHeight = 80,
      maxHeight = 120,
      ...props
    },
    ref,
  ) => {
    const lineHeight = 22;
    const { t } = useTranslation();
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const [textareaValue, setTextareaValue] = useState<string>(
      (props.value as string) || '',
    );
    const [isEmpty, setIsEmpty] = useState(false);
    const [isOverMaxLength, setIsOverMaxLength] = useState(false);
    const [hasError, setHasError] = useState(false);

    // ref를 외부 ref와 내부 ref에 모두 연결
    React.useImperativeHandle(ref, () => textareaRef.current!);

    // value prop이 변경되면 내부 상태 업데이트
    useEffect(() => {
      if (props.value !== undefined) {
        setTextareaValue(props.value as string);
      }
    }, [props.value]);

    // 텍스트가 변경될 때 높이 동적 조정
    useEffect(() => {
      if (!autoResize || !textareaRef.current) return;

      const textarea = textareaRef.current;

      // 높이를 auto로 설정하여 실제 내용 높이 측정
      textarea.style.height = 'auto';

      const scrollHeight = textarea.scrollHeight - lineHeight;

      // 최소 높이와 최대 높이 사이에서 높이 설정
      if (scrollHeight < minHeight) {
        // 실제 내용이 최소 높이보다 작을 때만 최소 높이로 설정
        textarea.style.height = `${minHeight}px`;
        textarea.style.overflowY = 'hidden';
        textarea.classList.remove('maxHeight');
      } else if (scrollHeight >= maxHeight) {
        // 최대 높이에 도달했을 때: 고정 높이 + 스크롤 활성화
        textarea.style.height = `${maxHeight}px`;
        textarea.style.overflowY = 'auto';
        textarea.classList.add('maxHeight');
      } else {
        // 최소 높이와 최대 높이 사이: 동적 높이 + 스크롤 비활성화
        textarea.style.height = `${scrollHeight}px`;
        textarea.style.overflowY = 'hidden';
        textarea.classList.remove('maxHeight');
      }
    }, [textareaValue, autoResize]);

    // 빈값 검증
    useEffect(() => {
      if (validateEmpty) {
        setIsEmpty(validateEmpty(textareaValue));
      }
    }, [textareaValue, validateEmpty]);

    // 최대 길이 검증
    useEffect(() => {
      if (maxLength && textareaValue.length > maxLength) {
        setIsOverMaxLength(true);
      } else {
        setIsOverMaxLength(false);
      }
    }, [textareaValue, maxLength]);

    // 번역된 텍스트들
    const translatedPlaceholder = placeholderKey
      ? t(placeholderKey)
      : placeholder;

    // CSS 클래스 조합
    const textareaClasses = [
      styles.textarea,
      ...(disabled ? [styles.disabled] : []),
      ...(readOnly ? [styles.readOnly] : []),
      ...(error || hasValidationError ? [styles.error] : []),
      ...(isCorrect ? [styles.isCorrect] : []),
      ...(isEmpty ? [styles.isEmpty] : []),
      ...(isOverMaxLength ? [styles.error] : []),
      ...(autoResize ? [styles.autoResize] : []),
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
      if (!autoResize || !textareaRef.current) return;

      const textarea = textareaRef.current;

      // 높이를 auto로 설정하여 실제 내용 높이 측정
      textarea.style.height = 'auto';

      const scrollHeight = textarea.scrollHeight - lineHeight;

      // 최소 높이와 최대 높이 사이에서 높이 설정
      if (scrollHeight < minHeight) {
        // 실제 내용이 최소 높이보다 작을 때만 최소 높이로 설정
        textarea.style.height = `${minHeight}px`;
        textarea.style.overflowY = 'hidden';
        textarea.classList.remove('maxHeight');
      } else if (scrollHeight >= maxHeight) {
        // 최대 높이에 도달했을 때: 고정 높이 + 스크롤 활성화
        textarea.style.height = `${maxHeight}px`;
        textarea.style.overflowY = 'auto';
        textarea.classList.add('maxHeight');
      } else {
        // 최소 높이와 최대 높이 사이: 동적 높이 + 스크롤 비활성화
        textarea.style.height = `${scrollHeight}px`;
        textarea.style.overflowY = 'hidden';
        textarea.classList.remove('maxHeight');
      }
    };

    // 값 변경 핸들러
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      setTextareaValue(newValue);

      // 커스텀 onChange 핸들러가 있으면 호출
      onChange?.(newValue);
    };

    // 에러 메시지 결정
    const getErrorMessage = () => {
      if (isOverMaxLength && maxLength) {
        return `최대 ${maxLength}자까지 작성이 가능합니다`;
      }
      if (error && errorMessage) {
        return errorMessage;
      }
      if (isEmpty && errorMessage) {
        return errorMessage;
      }
      if (hasValidationError && errorMessage) {
        return errorMessage;
      }

      return null;
    };

    // 에러 상태 업데이트
    useEffect(() => {
      const errorMsg = getErrorMessage();
      setHasError(!!errorMsg);
    }, [
      isOverMaxLength,
      isEmpty,
      hasValidationError,
      error,
      errorMessage,
      maxLength,
    ]);

    return (
      <div className={`${styles.container} ${hasError ? styles.hasError : ''}`}>
        {/* 텍스트에어리어 */}
        <div className={styles.textareaWrapper}>
          <textarea
            ref={textareaRef}
            className={textareaClasses}
            disabled={disabled}
            required={required}
            placeholder={translatedPlaceholder}
            maxLength={maxLength}
            minLength={minLength}
            readOnly={readOnly}
            onInput={handleInput}
            onChange={handleChange}
            data-testid="textarea"
            style={{ minHeight: minHeight }}
            {...props}
          />
          {/* 글자수 표시 */}
          {maxLength && (
            <div className={styles.characterCount}>
              {textareaValue.length}/{maxLength}
            </div>
          )}
        </div>

        {/* 에러 메시지 */}
        {getErrorMessage() && (
          <div className={styles.errorMessage}>{getErrorMessage()}</div>
        )}
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';
