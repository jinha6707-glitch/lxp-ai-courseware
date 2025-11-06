import React from 'react';
import { AdditionalInformation } from '@/features/mockTest/components/AdditionalInformation';
import * as additionalInformationPageStyles from './AdditionalInformationPage.css';

export function AdditionalInformationPage() {
  return (
    <main className={additionalInformationPageStyles.container}>
      {/* Header Section */}
      <div className={additionalInformationPageStyles.header}>
        <div className={additionalInformationPageStyles.headerContent}>
          <div className={additionalInformationPageStyles.headerTitle}>
            <h1 className={additionalInformationPageStyles.title}>
              AdditionalInformation
            </h1>
          </div>
          <p className={additionalInformationPageStyles.description}>
            Additional information form component with accordion functionality.
            Contains form fields for problem type, language, learning
            comprehension, keywords, and additional requests.
          </p>
        </div>
        <div className={additionalInformationPageStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={additionalInformationPageStyles.mainContent}>
        {/* Basic Usage Section */}
        <section className={additionalInformationPageStyles.section}>
          <h2 className={additionalInformationPageStyles.subtitle}>
            Basic Usage
          </h2>
          <p className={additionalInformationPageStyles.descriptionText}>
            Additional information form with accordion.
          </p>
          <div className={additionalInformationPageStyles.componentWrapper}>
            <AdditionalInformation />
          </div>
        </section>
      </div>
    </main>
  );
}
