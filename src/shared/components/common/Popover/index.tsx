import React, { useState } from 'react';
import * as styles from './Popover.css';
import closeIcon from '@/assets/close.svg';

export interface PopoverProps {
  /**
   * Popover 헤더 텍스트
   */
  header?: string;
  /**
   * 파일명 (클릭 가능)
   */
  name: string;

  onNameClick?: () => void;
  /**
   * Popover 닫기 핸들러
   */
  onClose?: () => void;
  /**
   * Popover 위치
   */
  position?: 'top' | 'bottom' | 'left' | 'right';
  /**
   * 커스텀 스타일
   */
  positionStyle?: React.CSSProperties;
  /**
   * 추가 콘텐츠 (예: 태그, 아이콘 등)
   */
  children?: React.ReactNode;
}

const Popover = ({
  header,
  name,
  onNameClick,
  position = 'right',
  positionStyle,
  children,
  onClose,
}: PopoverProps) => {
  const onCloseClick = () => {
    onClose?.();
  };

  return (
    <div
      className={`${styles.popover} ${styles[position]}`}
      style={positionStyle}
    >
      <header className={styles.header}>
        {header && <div className={styles.headerTitle}>{header}</div>}
        <button className={styles.closeButton} onClick={onCloseClick}>
          <img src={closeIcon} alt="close" />
        </button>
      </header>
      <div className={styles.content}>
        <button
          type="button"
          className={styles.name}
          onClick={onNameClick}
          onMouseDown={(e) => {
            // Prevent popover from closing when clicking the file name
            e.preventDefault();
          }}
        >
          {name}
        </button>
        {children && <div className={styles.footer}>{children}</div>}
      </div>
    </div>
  );
};

// Popover를 감싸는 컨테이너 컴포넌트
export const PopoverContainer = ({
  children,
  header,
  name,
  onNameClick,
  position = 'right',
  positionStyle,
  footerContent,
}: {
  children: React.ReactNode;
  header?: string;
  name: string;
  onNameClick?: () => void;
  position?: 'top' | 'bottom' | 'left' | 'right';
  positionStyle?: React.CSSProperties;
  footerContent?: React.ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={styles.popoverContainer}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {children}
      {isOpen && (
        <Popover
          header={header}
          name={name}
          onNameClick={onNameClick}
          onClose={() => setIsOpen(false)}
          position={position}
          positionStyle={positionStyle}
        >
          {footerContent}
        </Popover>
      )}
    </div>
  );
};

export default Popover;
