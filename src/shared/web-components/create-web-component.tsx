import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary/ErrorBoundary';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '../lib/providers/query-client';
import * as styles from './create-web-component.css';

interface WebComponentProps {
  onClose: () => void;
}

// 에러 폴백 컴포넌트를 별도로 분리
function WebComponentErrorFallback({ onClose }: { onClose: () => void }) {
  return (
    <div className={styles.errorOverlay}>
      <div className={styles.errorModal}>
        <h3 className={styles.errorTitle}>오류가 발생했습니다</h3>
        <p className={styles.errorMessage}>
          예상치 못한 오류가 발생했습니다. 페이지를 새로고침하거나 나중에 다시
          시도해주세요.
        </p>
        <div className={styles.buttonContainer}>
          <button onClick={onClose} className={styles.closeButton}>
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}

export function createWebComponent(
  Component: React.ComponentType<WebComponentProps>,
  tagName: string,
) {
  class WebComponent extends HTMLElement {
    private root: ReactDOM.Root | null = null;
    private mountPoint: HTMLDivElement | null = null;

    connectedCallback() {
      // 마운트 포인트 생성
      this.mountPoint = document.createElement('div');
      this.appendChild(this.mountPoint);

      // React 컴포넌트 렌더링
      this.root = ReactDOM.createRoot(this.mountPoint);
      this.root.render(
        <ErrorBoundary
          fallback={
            <WebComponentErrorFallback
              onClose={() => {
                this.remove();
              }}
            />
          }
        >
          <QueryClientProvider client={queryClient}>
            <BrowserRouter>
              <Component
                onClose={() => {
                  this.remove();
                }}
              />
            </BrowserRouter>
          </QueryClientProvider>
        </ErrorBoundary>,
      );
    }

    disconnectedCallback() {
      this.root?.unmount();
      this.root = null;

      if (this.mountPoint) {
        this.removeChild(this.mountPoint);
        this.mountPoint = null;
      }

      queryClient.clear();
    }
  }

  customElements.define(tagName, WebComponent);
}
