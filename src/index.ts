import './i18n';
import './globals.css.ts';
import { createWebComponent } from './shared/web-components/create-web-component';
import App from './App';

(async () => {
  if (typeof window === 'undefined') return;

  if (typeof window !== 'undefined') {
    const lxpAiCoursewareElement = document.createElement('lxp-ai-courseware');
    const moodleageContent = document.getElementById('region-main-box');
    moodleageContent?.appendChild(lxpAiCoursewareElement);
    createWebComponent(App, 'lxp-ai-courseware');
  }
})();
