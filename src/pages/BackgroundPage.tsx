import React from 'react';
import { backgroundColors } from '@/shared/styles/colors.css';
import * as backgroundStyles from './BackgroundPage.css';

export function BackgroundPage() {
  return (
    <main className={backgroundStyles.container}>
      {/* Header Section */}
      <div className={backgroundStyles.header}>
        <div className={backgroundStyles.headerContent}>
          <div className={backgroundStyles.headerTitle}>
            <h1 className={backgroundStyles.title}>Background</h1>
          </div>
          <p className={backgroundStyles.description}>
            Background color variables to manage all background fill colors in
            your designs across light and dark modes.
          </p>
        </div>
        <div className={backgroundStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={backgroundStyles.mainContent}>
        {/* Hierarchy Background Colors */}
        <section className={backgroundStyles.section}>
          <h2 className={backgroundStyles.subtitle}>Hierarchy</h2>
          <div className={backgroundStyles.colorGrid}>
            {Object.entries(backgroundColors.hierarchy).map(
              ([key, styleClass]) => (
                <div key={key} className={backgroundStyles.colorItem}>
                  <div className={backgroundStyles.colorLabel}>{key}</div>
                  <div
                    className={`${backgroundStyles.colorBox} ${styleClass}`}
                  />
                </div>
              ),
            )}
          </div>
        </section>

        {/* Neutral Background Colors */}
        <section className={backgroundStyles.section}>
          <h2 className={backgroundStyles.subtitle}>Neutral</h2>
          <div className={backgroundStyles.colorGrid}>
            {Object.entries(backgroundColors.neutral).map(
              ([key, styleClass]) => (
                <div key={key} className={backgroundStyles.colorItem}>
                  <div className={backgroundStyles.colorLabel}>{key}</div>
                  <div
                    className={`${backgroundStyles.colorBox} ${styleClass}`}
                  />
                </div>
              ),
            )}
          </div>
        </section>

        {/* Coursemos Background Colors */}
        <section className={backgroundStyles.section}>
          <h2 className={backgroundStyles.subtitle}>Coursemos</h2>
          <div className={backgroundStyles.colorGrid}>
            {Object.entries(backgroundColors.coursemos).map(
              ([key, styleClass]) => (
                <div key={key} className={backgroundStyles.colorItem}>
                  <div className={backgroundStyles.colorLabel}>{key}</div>
                  <div
                    className={`${backgroundStyles.colorBox} ${styleClass}`}
                  />
                </div>
              ),
            )}
          </div>
        </section>

        {/* Semantic Background Colors - Nega */}
        <section className={backgroundStyles.section}>
          <h2 className={backgroundStyles.subtitle}>Semantic - Nega</h2>
          <div className={backgroundStyles.colorGrid}>
            {Object.entries(backgroundColors.nega).map(([key, styleClass]) => (
              <div key={key} className={backgroundStyles.colorItem}>
                <div className={backgroundStyles.colorLabel}>{key}</div>
                <div className={`${backgroundStyles.colorBox} ${styleClass}`} />
              </div>
            ))}
          </div>
        </section>

        {/* Semantic Background Colors - Posi */}
        <section className={backgroundStyles.section}>
          <h2 className={backgroundStyles.subtitle}>Semantic - Posi</h2>
          <div className={backgroundStyles.colorGrid}>
            {Object.entries(backgroundColors.posi).map(([key, styleClass]) => (
              <div key={key} className={backgroundStyles.colorItem}>
                <div className={backgroundStyles.colorLabel}>{key}</div>
                <div className={`${backgroundStyles.colorBox} ${styleClass}`} />
              </div>
            ))}
          </div>
        </section>

        {/* Semantic Background Colors - Info */}
        <section className={backgroundStyles.section}>
          <h2 className={backgroundStyles.subtitle}>Semantic - Info</h2>
          <div className={backgroundStyles.colorGrid}>
            {Object.entries(backgroundColors.info).map(([key, styleClass]) => (
              <div key={key} className={backgroundStyles.colorItem}>
                <div className={backgroundStyles.colorLabel}>{key}</div>
                <div className={`${backgroundStyles.colorBox} ${styleClass}`} />
              </div>
            ))}
          </div>
        </section>

        {/* Semantic Background Colors - Noti, Prog, Etc */}
        <section className={backgroundStyles.section}>
          <h2 className={backgroundStyles.subtitle}>
            Semantic - Noti, Prog, Etc
          </h2>
          <div className={backgroundStyles.colorGrid}>
            <div className={backgroundStyles.colorItem}>
              <div className={backgroundStyles.colorLabel}>noti-primary</div>
              <div
                className={`${backgroundStyles.colorBox} ${backgroundColors.noti.primary}`}
              />
            </div>
            <div className={backgroundStyles.colorItem}>
              <div className={backgroundStyles.colorLabel}>prog-primary</div>
              <div
                className={`${backgroundStyles.colorBox} ${backgroundColors.prog.primary}`}
              />
            </div>
            <div className={backgroundStyles.colorItem}>
              <div className={backgroundStyles.colorLabel}>etc-primary</div>
              <div
                className={`${backgroundStyles.colorBox} ${backgroundColors.etc.primary}`}
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
