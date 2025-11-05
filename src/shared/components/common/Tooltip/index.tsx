import React from 'react';
import * as styles from './Tooltip.css';

export interface TooltipProps {
  text: string;
  position: 'top' | 'bottom' | 'left' | 'right';
  positionStyle?: React.CSSProperties;
}

const Tooltip = ({ text, position, positionStyle }: TooltipProps) => {
  return (
    <div
      className={`${styles.tooltip} ${styles[position]}`}
      style={positionStyle}
    >
      <div className={`${styles.tooltipContent}`}>{text}</div>
    </div>
  );
};

// 툴팁을 감싸는 컨테이너 컴포넌트
export const TooltipContainer = ({
  children,
  tooltipText,
  position,
  positionStyle,
}: {
  children: React.ReactNode;
  tooltipText: string;
  position: 'top' | 'bottom' | 'left' | 'right';
  positionStyle?: React.CSSProperties;
}) => {
  return (
    <div className={styles.tooltipContainer}>
      {children}
      <Tooltip
        text={tooltipText}
        position={position}
        positionStyle={positionStyle}
      />
    </div>
  );
};

export default Tooltip;
