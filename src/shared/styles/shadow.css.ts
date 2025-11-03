import { style } from '@vanilla-extract/css';

// Shadow 스타일 생성 함수
// Figma의 shadow 값에 맞춰 수정 필요
function createShadowStyle(boxShadow: string) {
  return style({
    boxShadow,
  });
}

// Shadow 스타일 정의
// 각 shadow는 "offsetX offsetY blurRadius spreadRadius color" 형식
export const shadows: Record<string, string> = {
  // Extra Small Shadow
  'shadow-xsm': createShadowStyle('0 1px 1px 0 rgba(16, 24, 40, 0.05)'),

  // Small Shadow
  'shadow-sm': createShadowStyle('0 1px 1px 0 rgba(10, 13, 18, 0.15)'),

  // Medium Shadow
  'shadow-md': createShadowStyle('0 4px 6px -1px rgba(10, 13, 18, 0.10)'),

  // Large Shadow
  'shadow-lg': createShadowStyle(
    '0 -1px 10px 0px rgba(0, 0, 0, 0.04), 0 12px 16px -4px rgba(10, 13, 18, 0.08), 0 12px 16px -4px rgba(10, 13, 18, 0.08), 0 4px 6px -2px rgba(10, 13, 18, 0.03)',
  ),

  'shadow-xl': createShadowStyle(
    '0 8px 8px -4px rgba(10, 13, 18, 0.03), 0 20px 24px -4px rgba(10, 13, 18, 0.08), 0 3px 3px -1.5px rgba(10, 13, 18, 0.04)',
  ),

  // 2X Large Shadow
  'shadow-2xl': createShadowStyle(
    '0 24px 48px -12px rgba(10, 13, 18, 0.18), 0 4px 4px -2px rgba(10, 13, 18, 0.04)',
  ),

  // 3X Large Shadow
  'shadow-3xl': createShadowStyle(
    '0 32px 64px -12px rgba(10, 13, 18, 0.14), 0 5px 5px -2.5px rgba(10, 13, 18, 0.04)',
  ),
};
