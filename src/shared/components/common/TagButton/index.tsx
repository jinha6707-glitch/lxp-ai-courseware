// 지식, 이해, 적용, 분석, 평가, 종합
import React from 'react';
import * as styles from './TagButton.css';

interface TagButtonProps {
  type: '기억' | '이해' | '적용' | '분석' | '평가' | '종합';
}

const TagButton = ({ type }: TagButtonProps) => {
  const getTypeStyle = () => {
    switch (type) {
      case '기억':
        return styles.기억;
      case '이해':
        return styles.이해;
      case '적용':
        return styles.적용;
      case '분석':
        return styles.분석;
      case '평가':
        return styles.평가;
      case '종합':
        return styles.창조; // CSS에는 '창조'로 정의되어 있음
      default:
        return '';
    }
  };

  return (
    <div className={styles.tagButtonContainer}>
      <div className={`${styles.tagButton} ${getTypeStyle()}`}>{type}</div>
    </div>
  );
};

export default TagButton;
