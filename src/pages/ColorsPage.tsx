import React from 'react';
import {
  colors,
  coursemosColors,
  hierarchyColors,
} from '@/shared/styles/colors.css';
import { typo } from '@/shared/styles/typo.css';
import { toggleColorMode } from '@/shared/theme/detector';
import * as colorsStyles from './ColorsPage.css';

// 색상 팔레트 그룹 정의
const colorPaletteGroups = [
  { prefix: 'cos-', name: 'Coursemos' },
  { prefix: 'gray-', name: 'Gray' },
  { prefix: 'cool-gray-', name: 'Cool Gray' },
  { prefix: 'nega-', name: 'Negative (Red)' },
  { prefix: 'noti-', name: 'Notification (Yellow)' },
  { prefix: 'posi-', name: 'Positive (Green)' },
  { prefix: 'info-', name: 'Info (Blue)' },
  { prefix: 'prog-', name: 'Progress (Orange)' },
  { prefix: 'etc-', name: 'Etc (Purple)' },
];

export function ColorsPage() {
  const handleToggleDarkMode = () => {
    toggleColorMode();
  };

  // 색상 팔레트 그룹별로 필터링
  const getPaletteByPrefix = (prefix: string) => {
    return Object.entries(colors).filter(([key]) => key.startsWith(prefix));
  };

  return (
    <main className={colorsStyles.container}>
      <div className={colorsStyles.content}>
        <div className={colorsStyles.header}>
          <h1 className={typo['heading-lg']}>Color System</h1>
          <button
            onClick={handleToggleDarkMode}
            className={colorsStyles.toggleButton}
          >
            Toggle Dark Mode
          </button>
        </div>

        {/* 모든 색상 팔레트 섹션 */}
        {colorPaletteGroups.map((group) => {
          const palette = getPaletteByPrefix(group.prefix);
          if (palette.length === 0) return null;

          return (
            <section key={group.prefix} className={colorsStyles.section}>
              <h2 className={typo['heading-md']}>
                {group.name} Palette ({group.prefix})
              </h2>
              <div className={colorsStyles.paletteGrid}>
                {palette.map(([key, value]) => (
                  <div key={key} className={colorsStyles.colorCard}>
                    <div
                      className={colorsStyles.colorSwatch}
                      style={{ backgroundColor: value }}
                    />
                    <div className={colorsStyles.colorInfo}>
                      <span className={typo['label-md-700']}>{key}</span>
                      <span className={typo['cap-md']}>{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {/* Hierarchy 색상 섹션 */}
        <section className={colorsStyles.section}>
          <h2 className={typo['heading-md']}>Text Hierarchy Colors</h2>
          <div className={colorsStyles.semanticGrid}>
            {Object.entries(hierarchyColors).map(([key]) => {
              const styleKey = key as keyof typeof hierarchyColors;
              const varName = `--text-hierarchy-${key}`;
              return (
                <div key={key} className={colorsStyles.semanticCard}>
                  <div
                    className={colorsStyles.colorSwatchLarge}
                    style={{
                      backgroundColor: `var(${varName})`,
                    }}
                  />
                  <div className={colorsStyles.colorInfo}>
                    <span
                      className={`${typo['label-md-700']} ${hierarchyColors[styleKey]}`}
                    >
                      {key}
                    </span>
                    <span className={typo['cap-md']}>{varName}</span>
                    <div
                      style={{
                        marginTop: '8px',
                        padding: '12px',
                        border: `2px solid var(--border-hierarchy-${
                          key === 'senary-subtle' ? 'senary' : key
                        })`,
                        borderRadius: '4px',
                        backgroundColor: 'transparent',
                        minHeight: '50px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <span
                        className={`${typo['body-md']} ${hierarchyColors[styleKey]}`}
                      >
                        Sample Text
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Coursemos 색상 섹션 */}
        <section className={colorsStyles.section}>
          <h2 className={typo['heading-md']}>Coursemos Semantic Colors</h2>
          <div className={colorsStyles.semanticGrid}>
            {Object.entries(coursemosColors).map(([key]) => {
              const styleKey = key as keyof typeof coursemosColors;
              const varName = `--text-${key}`;
              return (
                <div key={key} className={colorsStyles.semanticCard}>
                  <div
                    className={colorsStyles.colorSwatchLarge}
                    style={{
                      backgroundColor: `var(${varName})`,
                    }}
                  />
                  <div className={colorsStyles.colorInfo}>
                    <span
                      className={`${typo['label-md-700']} ${coursemosColors[styleKey]}`}
                    >
                      {key}
                    </span>
                    <span className={typo['cap-md']}>{varName}</span>
                    <div
                      style={{
                        marginTop: '8px',
                        padding: '12px',
                        border: `2px solid var(--border-${key})`,
                        borderRadius: '4px',
                        backgroundColor: 'transparent',
                        minHeight: '50px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <span
                        className={`${typo['body-md']} ${coursemosColors[styleKey]}`}
                      >
                        Sample Text
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 사용 예시 */}
        <section className={colorsStyles.section}>
          <h2 className={typo['heading-md']}>Usage Examples</h2>
          <div className={colorsStyles.examples}>
            <div>
              <h3
                className={typo['label-lg-700']}
                style={{ marginBottom: '12px' }}
              >
                Hierarchy Colors
              </h3>
              <p className={hierarchyColors.primary}>Primary Text</p>
              <p className={hierarchyColors.secondary}>Secondary Text</p>
              <p className={hierarchyColors.tertiary}>Tertiary Text</p>
              <p className={hierarchyColors.quaternary}>Quaternary Text</p>
              <p className={hierarchyColors.quinary}>Quinary Text</p>
              <p className={hierarchyColors.senary}>Senary Text</p>
              <p className={hierarchyColors['senary-subtle']}>
                Senary Subtle Text
              </p>
            </div>
            <div style={{ marginTop: '24px' }}>
              <h3
                className={typo['label-lg-700']}
                style={{ marginBottom: '12px' }}
              >
                Coursemos Colors
              </h3>
              <p className={coursemosColors['coursmos-primary']}>
                Coursmos Primary
              </p>
              <p className={coursemosColors['coursmos-secondary']}>
                Coursmos Secondary
              </p>
              <p className={coursemosColors['coursmos-tertiary']}>
                Coursmos Tertiary
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
