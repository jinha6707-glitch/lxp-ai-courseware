import { style } from '@vanilla-extract/css';

// Radius 값 정의 (실제 CSS 값)
export const radiusValues: Record<string, string> = {
  'radi3Xsm-4': '2px',
  'radi2Xsm-6': '6px',
  'radiXsm-8': '8px',
  'radiSm-10': '10px',
  'radiMd-12': '12px',
  'radiLg-16': '16px',
  'radiXlg-32': '32px',
  'radiFlg-full': '999px',
};

// Radius 스타일 생성 함수
function createRadiusStyle(borderRadius: string) {
  return style({
    borderRadius,
  });
}

// Radius 클래스 (기존 호환성 유지)
export const radius: Record<string, string> = {
  'radi3Xsm-4': createRadiusStyle(radiusValues['radi3Xsm-4']),
  'radi2Xsm-6': createRadiusStyle(radiusValues['radi2Xsm-6']),
  'radiXsm-8': createRadiusStyle(radiusValues['radiXsm-8']),
  'radiSm-10': createRadiusStyle(radiusValues['radiSm-10']),
  'radiMd-12': createRadiusStyle(radiusValues['radiMd-12']),
  'radiLg-16': createRadiusStyle(radiusValues['radiLg-16']),
  'radiXlg-32': createRadiusStyle(radiusValues['radiXlg-32']),
  'radiFlg-full': createRadiusStyle(radiusValues['radiFlg-full']),
};
