import React from 'react';
import { shadows } from '@/shared/styles/shadow.css';
import * as shadowStyles from './ShadowPage.css';

// Shadow 순서 정의 (Figma 디자인 순서)
const shadowOrder = [
  'shadow-xsm',
  'shadow-sm',
  'shadow-md',
  'shadow-lg',
  'shadow-xl',
  'shadow-2xl',
  'shadow-3xl',
];

export function ShadowPage() {
  // 순서에 맞게 shadow 정렬
  const orderedShadows = shadowOrder.map(
    (key) => [key, shadows[key]] as [string, string],
  );

  return (
    <main className={shadowStyles.container}>
      {/* Header Section */}
      <div className={shadowStyles.header}>
        <div className={shadowStyles.headerContent}>
          <div className={shadowStyles.headerTitle}>
            <h1 className={shadowStyles.title}>Shadow</h1>
          </div>
          <p className={shadowStyles.description}>
            They allow users to select one or more items from a set and can be
            used to turn an option on or off.
          </p>
        </div>
        <div className={shadowStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={shadowStyles.mainContent}>
        <h2 className={shadowStyles.subtitle}>Shadow</h2>

        {/* Shadow Grid */}
        <div className={shadowStyles.shadowGrid}>
          {orderedShadows.map(([key]) => (
            <div key={key} className={shadowStyles.shadowItem}>
              <div className={shadowStyles.shadowLabel}>{key}</div>
              <div className={`${shadowStyles.shadowBox} ${shadows[key]}`} />
            </div>
          ))}
        </div>
        <div className={shadowStyles.shadowItem}>
          <div className={shadowStyles.shadowLabel}>shadow-3xl</div>
          <div
            className={`${shadowStyles.shadowBox} ${shadows['shadow-3xl']}`}
          />
        </div>
      </div>
    </main>
  );
}
