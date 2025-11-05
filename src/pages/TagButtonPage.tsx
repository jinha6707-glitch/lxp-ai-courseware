import React from 'react';
import TagButton from '@/shared/components/common/TagButton';
import * as tagButtonPageStyles from './TagButtonPage.css';

export function TagButtonPage() {
  const tagTypes: Array<'기억' | '이해' | '적용' | '분석' | '평가' | '종합'> = [
    '기억',
    '이해',
    '적용',
    '분석',
    '평가',
    '종합',
  ];

  return (
    <main className={tagButtonPageStyles.container}>
      {/* Header Section */}
      <div className={tagButtonPageStyles.header}>
        <div className={tagButtonPageStyles.headerContent}>
          <div className={tagButtonPageStyles.headerTitle}>
            <h1 className={tagButtonPageStyles.title}>TagButton</h1>
          </div>
          <p className={tagButtonPageStyles.description}>
            Reusable tag button component for displaying Bloom's taxonomy
            levels. Each tag type has a distinct color to represent different
            cognitive levels: 기억 (Remember), 이해 (Understand), 적용 (Apply),
            분석 (Analyze), 평가 (Evaluate), 종합 (Create).
          </p>
        </div>
        <div className={tagButtonPageStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={tagButtonPageStyles.mainContent}>
        {/* Basic Usage Section */}
        <section className={tagButtonPageStyles.section}>
          <h2 className={tagButtonPageStyles.subtitle}>Basic Usage</h2>
          <p className={tagButtonPageStyles.descriptionText}>
            Basic tag button with different types.
          </p>
          <div className={tagButtonPageStyles.tagButtonGroup}>
            <div className={tagButtonPageStyles.tagButtonItem}>
              <div className={tagButtonPageStyles.tagButtonLabel}>기억</div>
              <TagButton type="기억" />
            </div>
            <div className={tagButtonPageStyles.tagButtonItem}>
              <div className={tagButtonPageStyles.tagButtonLabel}>이해</div>
              <TagButton type="이해" />
            </div>
            <div className={tagButtonPageStyles.tagButtonItem}>
              <div className={tagButtonPageStyles.tagButtonLabel}>적용</div>
              <TagButton type="적용" />
            </div>
            <div className={tagButtonPageStyles.tagButtonItem}>
              <div className={tagButtonPageStyles.tagButtonLabel}>분석</div>
              <TagButton type="분석" />
            </div>
            <div className={tagButtonPageStyles.tagButtonItem}>
              <div className={tagButtonPageStyles.tagButtonLabel}>평가</div>
              <TagButton type="평가" />
            </div>
            <div className={tagButtonPageStyles.tagButtonItem}>
              <div className={tagButtonPageStyles.tagButtonLabel}>종합</div>
              <TagButton type="종합" />
            </div>
          </div>
        </section>

        {/* All Types Section */}
        <section className={tagButtonPageStyles.section}>
          <h2 className={tagButtonPageStyles.subtitle}>All Types</h2>
          <p className={tagButtonPageStyles.descriptionText}>
            Display all tag button types in a row.
          </p>
          <div className={tagButtonPageStyles.tagButtonGroup}>
            <div className={tagButtonPageStyles.tagButtonItem}>
              <div className={tagButtonPageStyles.tagButtonLabel}>
                All Types
              </div>
              <div className={tagButtonPageStyles.tagButtonRow}>
                {tagTypes.map((type) => (
                  <TagButton key={type} type={type} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Multiple Tags Section */}
        <section className={tagButtonPageStyles.section}>
          <h2 className={tagButtonPageStyles.subtitle}>Multiple Tags</h2>
          <p className={tagButtonPageStyles.descriptionText}>
            Display multiple tag buttons together.
          </p>
          <div className={tagButtonPageStyles.tagButtonGroup}>
            <div className={tagButtonPageStyles.tagButtonItem}>
              <div className={tagButtonPageStyles.tagButtonLabel}>
                Mixed Types
              </div>
              <div className={tagButtonPageStyles.tagButtonRow}>
                <TagButton type="기억" />
                <TagButton type="이해" />
                <TagButton type="적용" />
              </div>
            </div>
            <div className={tagButtonPageStyles.tagButtonItem}>
              <div className={tagButtonPageStyles.tagButtonLabel}>
                Analysis Types
              </div>
              <div className={tagButtonPageStyles.tagButtonRow}>
                <TagButton type="분석" />
                <TagButton type="평가" />
                <TagButton type="종합" />
              </div>
            </div>
          </div>
        </section>

        {/* Usage Examples Section */}
        <section className={tagButtonPageStyles.section}>
          <h2 className={tagButtonPageStyles.subtitle}>Usage Examples</h2>
          <p className={tagButtonPageStyles.descriptionText}>
            Common use cases for tag buttons.
          </p>
          <div className={tagButtonPageStyles.tagButtonGroup}>
            <div className={tagButtonPageStyles.tagButtonItem}>
              <div className={tagButtonPageStyles.tagButtonLabel}>
                Course Content
              </div>
              <div className={tagButtonPageStyles.tagButtonRow}>
                <TagButton type="이해" />
                <TagButton type="적용" />
              </div>
            </div>
            <div className={tagButtonPageStyles.tagButtonItem}>
              <div className={tagButtonPageStyles.tagButtonLabel}>
                Assessment
              </div>
              <div className={tagButtonPageStyles.tagButtonRow}>
                <TagButton type="평가" />
                <TagButton type="종합" />
              </div>
            </div>
            <div className={tagButtonPageStyles.tagButtonItem}>
              <div className={tagButtonPageStyles.tagButtonLabel}>
                Learning Path
              </div>
              <div className={tagButtonPageStyles.tagButtonRow}>
                <TagButton type="기억" />
                <TagButton type="이해" />
                <TagButton type="적용" />
                <TagButton type="분석" />
                <TagButton type="평가" />
                <TagButton type="종합" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
