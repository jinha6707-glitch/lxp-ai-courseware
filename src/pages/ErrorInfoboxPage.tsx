import React, { useState } from 'react';
import { ErrorInfobox } from '@/shared/components/common/ErrorInfobox';
import * as errorInfoboxPageStyles from './ErrorInfoboxPage.css';

export function ErrorInfoboxPage() {
  const [showError1, setShowError1] = useState(true);
  const [showError2, setShowError2] = useState(true);
  const [showError3, setShowError3] = useState(true);
  const [showError4, setShowError4] = useState(true);

  return (
    <main className={errorInfoboxPageStyles.container}>
      {/* Header Section */}
      <div className={errorInfoboxPageStyles.header}>
        <div className={errorInfoboxPageStyles.headerContent}>
          <div className={errorInfoboxPageStyles.headerTitle}>
            <h1 className={errorInfoboxPageStyles.title}>ErrorInfobox</h1>
          </div>
          <p className={errorInfoboxPageStyles.description}>
            Error information box component for displaying error messages with
            title and description. Supports optional close button functionality.
          </p>
        </div>
        <div className={errorInfoboxPageStyles.divider} />
      </div>

      {/* Main Content */}
      <div className={errorInfoboxPageStyles.mainContent}>
        {/* Basic Usage Section */}
        <section className={errorInfoboxPageStyles.section}>
          <h2 className={errorInfoboxPageStyles.subtitle}>Basic Usage</h2>
          <p className={errorInfoboxPageStyles.descriptionText}>
            Basic error infobox with title and description.
          </p>
          <div className={errorInfoboxPageStyles.componentWrapper}>
            <ErrorInfobox
              title="파일 크기 오류."
              description="파일 용량은 각 100MB 이하만 가능합니다."
            />
          </div>
        </section>

        {/* With Close Button Section */}
        <section className={errorInfoboxPageStyles.section}>
          <h2 className={errorInfoboxPageStyles.subtitle}>With Close Button</h2>
          <p className={errorInfoboxPageStyles.descriptionText}>
            Error infobox with close button functionality.
          </p>
          <div className={errorInfoboxPageStyles.componentWrapper}>
            {showError1 && (
              <ErrorInfobox
                title="파일 크기 오류."
                description="파일 용량은 각 100MB 이하만 가능합니다."
                onClose={() => setShowError1(false)}
              />
            )}
            {!showError1 && (
              <button
                type="button"
                onClick={() => setShowError1(true)}
                className={errorInfoboxPageStyles.resetButton}
              >
                Reset Error
              </button>
            )}
          </div>
        </section>

        {/* Long Description Section */}
        <section className={errorInfoboxPageStyles.section}>
          <h2 className={errorInfoboxPageStyles.subtitle}>Long Description</h2>
          <p className={errorInfoboxPageStyles.descriptionText}>
            Error infobox with longer description text.
          </p>
          <div className={errorInfoboxPageStyles.componentWrapper}>
            {showError2 && (
              <ErrorInfobox
                title="업로드 실패."
                description="파일 업로드 중 오류가 발생했습니다. 파일 형식을 확인하고 다시 시도해주세요. 문제가 지속되면 고객센터로 문의해주세요."
                onClose={() => setShowError2(false)}
              />
            )}
            {!showError2 && (
              <button
                type="button"
                onClick={() => setShowError2(true)}
                className={errorInfoboxPageStyles.resetButton}
              >
                Reset Error
              </button>
            )}
          </div>
        </section>

        {/* Multiple Errors Section */}
        <section className={errorInfoboxPageStyles.section}>
          <h2 className={errorInfoboxPageStyles.subtitle}>Multiple Errors</h2>
          <p className={errorInfoboxPageStyles.descriptionText}>
            Multiple error infoboxes displayed together.
          </p>
          <div className={errorInfoboxPageStyles.componentWrapper}>
            <div className={errorInfoboxPageStyles.errorList}>
              {showError3 && (
                <ErrorInfobox
                  title="파일 크기 오류."
                  description="파일 용량은 각 100MB 이하만 가능합니다."
                  onClose={() => setShowError3(false)}
                />
              )}
              {showError4 && (
                <ErrorInfobox
                  title="파일 형식 오류."
                  description="지원하지 않는 파일 형식입니다. PDF, DOCX, XLSX 파일만 업로드 가능합니다."
                  onClose={() => setShowError4(false)}
                />
              )}
            </div>
            {(!showError3 || !showError4) && (
              <button
                type="button"
                onClick={() => {
                  setShowError3(true);
                  setShowError4(true);
                }}
                className={errorInfoboxPageStyles.resetButton}
              >
                Reset All Errors
              </button>
            )}
          </div>
        </section>

        {/* Without Close Button Section */}
        <section className={errorInfoboxPageStyles.section}>
          <h2 className={errorInfoboxPageStyles.subtitle}>
            Without Close Button
          </h2>
          <p className={errorInfoboxPageStyles.descriptionText}>
            Error infobox without close button (onClose prop not provided).
          </p>
          <div className={errorInfoboxPageStyles.componentWrapper}>
            <ErrorInfobox
              title="네트워크 오류."
              description="인터넷 연결을 확인하고 다시 시도해주세요."
            />
          </div>
        </section>
      </div>
    </main>
  );
}
