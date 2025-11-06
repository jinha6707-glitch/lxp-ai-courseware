import React from 'react';
import * as styles from './ErrorInfobox.css';
import closeIcon from '@/assets/close.svg';
import infoIcon from '@/assets/info.svg';

export interface ErrorInfoboxProps {
  /**
   * 에러 제목
   */
  title: string;

  /**
   * 에러 설명
   */
  description: string;

  /**
   * 닫기 버튼 클릭 핸들러
   */
  onClose?: () => void;
}

export function ErrorInfobox({
  title,
  description,
  onClose,
}: ErrorInfoboxProps) {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleWrapper}>
          <img src={infoIcon} alt="error" className={styles.icon} />
          <span className={styles.title}>{title}</span>
        </div>
        {onClose && (
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="닫기"
          >
            <img src={closeIcon} alt="close" className={styles.closeIcon} />
          </button>
        )}
      </div>
      <div className={styles.description}>{description}</div>
    </div>
  );
}
