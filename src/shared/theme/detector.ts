import { applyColorVariables, extractThemeFromHostname } from './applier';
import { ThemeType } from './types';

// CSS만 사용하는 간단한 테마 감지 및 적용
export function detectAndApplyTheme(): void {
  if (typeof window === 'undefined') return;

  // 방법 1: window 객체에서 테마 정보 읽기 (수동 설정)
  // const ubionTheme = (window as any).UBION_THEME;
  // if (ubionTheme) {
  //   document.documentElement.setAttribute('data-theme', ubionTheme);
  //   applyColorVariables(ubionTheme);
  //   return;
  // }

  // 방법 2: URL 파라미터에서 테마 읽기
  // const urlParams = new URLSearchParams(window.location.search);
  // const themeParam = urlParams.get('theme');
  // if (themeParam) {
  //   document.documentElement.setAttribute('data-theme', themeParam);
  //   applyColorVariables(themeParam);
  //   return;
  // }

  // 방법 3: URL 도메인에서 테마 추출 (자동 감지)
  const hostname = window.location.hostname;

  // 도메인에서 테마 추출
  const themeFromDomain = extractThemeFromHostname(hostname);
  if (themeFromDomain) {
    document.documentElement.setAttribute('data-theme', themeFromDomain);
    applyColorVariables(themeFromDomain as ThemeType);
    return;
  }

  // 기본 테마 적용
  applyColorVariables('coursemos');
}

// 다크 모드 토글 함수
export function toggleColorMode(): void {
  const currentMode = document.documentElement.getAttribute('data-color-mode');
  const newMode = currentMode === 'dark' ? 'light' : 'dark';

  if (newMode === 'dark') {
    document.documentElement.setAttribute('data-color-mode', 'dark');
  } else {
    document.documentElement.removeAttribute('data-color-mode');
  }
}

// 색상 모드 설정 함수
export function setColorMode(mode: 'light' | 'dark'): void {
  if (mode === 'dark') {
    document.documentElement.setAttribute('data-color-mode', 'dark');
  } else {
    document.documentElement.removeAttribute('data-color-mode');
  }
}

// 시스템 다크 모드 감지
export function detectSystemColorMode(): void {
  if (typeof window === 'undefined') return;

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (prefersDark) {
    document.documentElement.setAttribute('data-color-mode', 'dark');
  } else {
    document.documentElement.removeAttribute('data-color-mode');
  }

  // 시스템 설정 변경 감지
  window
    .matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', (e) => {
      if (e.matches) {
        document.documentElement.setAttribute('data-color-mode', 'dark');
      } else {
        document.documentElement.removeAttribute('data-color-mode');
      }
    });
}
