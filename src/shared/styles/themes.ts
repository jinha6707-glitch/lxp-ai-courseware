import { colors } from './colors.css';

// 테마별 컬러 (순수한 색상 값만 포함)
export const themes = {
  coursemos: {
    ...colors,
    // softlab 테마는 기본 컬러와 동일
  },

  testA: {
    ...colors,
    primary: '#7c3aed',
    primary_hover: '#6d28d9',
    primary_active: '#6d28d9',
    background_secondary: '#faf5ff',
    label_01: '#581c87',
    label_02: '#7c3aed',
    label_ph: '#6b7280',
    label_btn: '#7c3aed',
    gradient_primary: `radial-gradient(
        ellipse 1200px 800px at 30% 70%,
        rgba(124, 58, 237, 0.08) 0%,
        rgba(124, 58, 237, 0.02) 40%,
        transparent 70%
      ),
      radial-gradient(
        ellipse 1000px 600px at 70% 30%,
        rgba(109, 40, 217, 0.06) 0%,
        rgba(109, 40, 217, 0.02) 50%,
        transparent 80%
      ),
      linear-gradient(
        135deg,
        rgba(124, 58, 237, 0.03) 0%,
        rgba(109, 40, 217, 0.02) 100%
      )`,
  },

  testB: {
    ...colors,
    primary: '#dc2626',
    primary_hover: '#b91c1c',
    primary_active: '#b91c1c',
    background_secondary: '#dc2626',
    label_01: '#991b1b',
    label_02: '#dc2626',
    label_ph: '#6b7280',
    label_btn: '#dc2626',
    gradient_primary: `radial-gradient(
        ellipse 1200px 800px at 30% 70%,
        rgba(220, 38, 38, 0.08) 0%,
        rgba(220, 38, 38, 0.02) 40%,
        transparent 70%
      ),
      radial-gradient(
        ellipse 1000px 600px at 70% 30%,
        rgba(185, 28, 28, 0.06) 0%,
        rgba(185, 28, 28, 0.02) 50%,
        transparent 80%
      ),
      linear-gradient(
        135deg,
        rgba(220, 38, 38, 0.03) 0%,
        rgba(185, 28, 28, 0.02) 100%
      )`,
  },
} as const;

// CSS 변수 생성 함수
export const createColorVariables = (
  theme: keyof typeof themes = 'coursemos',
) => {
  const themeColors = themes[theme];

  return Object.entries(themeColors).reduce((acc, [key, value]) => {
    // 문자열 값만 CSS 변수로 변환
    if (typeof value === 'string') {
      acc[`--${key}`] = value;
    }
    return acc;
  }, {} as Record<string, string>);
};
