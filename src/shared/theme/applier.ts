import { createColorVariables } from '../styles/themes';
import { ThemeType } from './types';

// 컬러 변수 적용 함수
export function applyColorVariables(theme: ThemeType): void {
  const colorVars = createColorVariables(theme);

  // CSS 변수를 document.documentElement에 적용
  Object.entries(colorVars).forEach(([key, value]) => {
    document.documentElement.style.setProperty(key, value);
  });
}

// 도메인에서 테마 추출하는 함수
export function extractThemeFromHostname(hostname: string): string | null {
  // 도메인 매핑 규칙
  const domainThemeMap: Record<string, ThemeType> = {
    'csms45.moodler.kr/': 'coursemos',
  };

  // 정확한 도메인 매칭
  if (domainThemeMap[hostname]) {
    return domainThemeMap[hostname];
  }

  // 서브도메인에서 테마 추출 (예: softlab.moodler.kr -> softlab)
  const subdomainMatch = hostname.match(/^([^.]+)\./);
  if (subdomainMatch) {
    const subdomain = subdomainMatch[1];
    // 알려진 테마 목록에 있는지 확인
    const knownThemes = ['softlab', 'pusan', 'testA', 'testB'];
    if (knownThemes.includes(subdomain)) {
      return subdomain;
    }
  }

  return null;
}
