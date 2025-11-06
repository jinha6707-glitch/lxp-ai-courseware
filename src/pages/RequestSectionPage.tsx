import React from 'react';
import { RequestSection } from '@/features/mockTest/components/RequestSection';
import * as requestSectionPageStyles from './RequestSectionPage.css';

export function RequestSectionPage() {
  return (
    <main className={requestSectionPageStyles.container}>
      {/* Header Section */}
      <div className={requestSectionPageStyles.header}>
        <div className={requestSectionPageStyles.headerContent}>
          <div className={requestSectionPageStyles.headerTitle}>
            <h1 className={requestSectionPageStyles.title}>RequestSection</h1>
          </div>
          <p className={requestSectionPageStyles.description}>
            Mock test request form component with lecture selection, range
            selection, file upload, and purpose input. Supports API integration
            for fetching ranges and files based on selected lecture and range.
          </p>
        </div>
        <div className={requestSectionPageStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={requestSectionPageStyles.mainContent}>
        {/* Basic Usage Section */}
        <section className={requestSectionPageStyles.section}>
          <h2 className={requestSectionPageStyles.subtitle}>Basic Usage</h2>
          <p className={requestSectionPageStyles.descriptionText}>
            Request section form with lecture selection, range selection, file
            upload, and purpose input.
          </p>
          <div className={requestSectionPageStyles.componentWrapper}>
            <RequestSection />
          </div>
        </section>
      </div>
    </main>
  );
}
