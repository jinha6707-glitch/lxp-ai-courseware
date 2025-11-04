import React from 'react';
import closeIcon from '@/assets/close.svg';
import * as styles from './Filebox.css';
import { typo } from '@/shared/styles/typo.css';

export interface FileboxProps {
  /**
   * 파일 이름
   */
  fileName: string;

  /**
   * 파일 크기 (예: "400K", "1.2MB")
   */
  fileSize: string;

  /**
   * 파일 제거 핸들러
   */
  onRemove?: () => void;

  /**
   * 추가 CSS 클래스
   */
  className?: string;
}

export function Filebox({
  fileName,
  fileSize,
  onRemove,
  className = '',
}: FileboxProps) {
  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.fileInfo}>
        <span className={`${styles.fileName} ${typo['label-md-500']}`}>
          {fileName}
        </span>
        <span className={`${styles.fileSize} ${typo['label-xsm-500']}`}>
          ({fileSize})
        </span>
      </div>
      {onRemove && (
        <button
          type="button"
          className={styles.removeButton}
          onClick={onRemove}
          aria-label="파일 제거"
        >
          <img src={closeIcon} alt="close" className={styles.closeIcon} />
        </button>
      )}
    </div>
  );
}
