import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from './shared/components/ErrorBoundary/ErrorBoundary';
// import { ToastProvider } from '@/shared/components/common/ToastMessage/ToastProvider';
import { detectAndApplyTheme } from '@/shared/theme/detector';
import '@/shared/styles/colors.css';
import { HomePage } from './pages/HomePage';
import { TypoPage } from './pages/TypoPage';
import { ColorsPage } from './pages/ColorsPage';
import { ShadowPage } from './pages/ShadowPage';
import { SpacePage } from './pages/SpacePage';
import { BackgroundPage } from './pages/BackgroundPage';
import { ButtonPage } from './pages/ButtonPage';
import { TextInputPage } from './pages/TextInputPage';
import { ConfirmDialogPage } from './pages/ConfirmDialogPage';
import { SelectboxPage } from './pages/SelectboxPage';
import { TextareaPage } from './pages/TextareaPage';
import { AccordionPage } from './pages/AccordionPage';
import { FileboxPage } from './pages/FileboxPage';
import { TagButtonPage } from './pages/TagButtonPage';
import { TooltipPage } from './pages/TooltipPage';
import { PopoverPage } from './pages/PopoverPage';
import { AdditionalInformationPage } from './pages/AdditionalInformationPage';
import { RequestSectionPage } from './pages/RequestSectionPage';
import { ErrorInfoboxPage } from './pages/ErrorInfoboxPage';

const App = () => {
  useEffect(() => {
    // 개발환경에서 테마 적용
    detectAndApplyTheme();

    // URL 파라미터에서 테마 읽기
    const urlParams = new URLSearchParams(window.location.search);
    const themeParam = urlParams.get('theme');

    if (themeParam) {
      document.documentElement.setAttribute('data-theme', themeParam);
    }
  }, []);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/typo" element={<TypoPage />} />
          <Route path="/colors" element={<ColorsPage />} />
          <Route path="/shadows" element={<ShadowPage />} />
          <Route path="/spaces" element={<SpacePage />} />
          <Route path="/backgrounds" element={<BackgroundPage />} />
          <Route path="/buttons" element={<ButtonPage />} />
          <Route path="/text-input" element={<TextInputPage />} />
          <Route path="/confirm-dialog" element={<ConfirmDialogPage />} />
          <Route path="/selectbox" element={<SelectboxPage />} />
          <Route path="/textarea" element={<TextareaPage />} />
          <Route path="/accordion" element={<AccordionPage />} />
          <Route path="/filebox" element={<FileboxPage />} />
          <Route path="/tag-button" element={<TagButtonPage />} />
          <Route path="/tooltip" element={<TooltipPage />} />
          <Route path="/popover" element={<PopoverPage />} />
          <Route
            path="/additional-information"
            element={<AdditionalInformationPage />}
          />
          <Route path="/request-section" element={<RequestSectionPage />} />
          <Route path="/error-infobox" element={<ErrorInfoboxPage />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
