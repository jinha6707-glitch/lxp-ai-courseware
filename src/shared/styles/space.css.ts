import { style } from '@vanilla-extract/css';

// Padding 스타일 생성 함수
function createPaddingStyle(padding: string) {
  return style({
    padding,
  });
}

// Margin 스타일 생성 함수
function createMarginStyle(margin: string) {
  return style({
    margin,
  });
}

// Padding Top 스타일 생성 함수
function createPaddingTopStyle(paddingTop: string) {
  return style({
    paddingTop,
  });
}

// Padding Right 스타일 생성 함수
function createPaddingRightStyle(paddingRight: string) {
  return style({
    paddingRight,
  });
}

// Padding Bottom 스타일 생성 함수
function createPaddingBottomStyle(paddingBottom: string) {
  return style({
    paddingBottom,
  });
}

// Padding Left 스타일 생성 함수
function createPaddingLeftStyle(paddingLeft: string) {
  return style({
    paddingLeft,
  });
}

// Margin Top 스타일 생성 함수
function createMarginTopStyle(marginTop: string) {
  return style({
    marginTop,
  });
}

// Margin Right 스타일 생성 함수
function createMarginRightStyle(marginRight: string) {
  return style({
    marginRight,
  });
}

// Margin Bottom 스타일 생성 함수
function createMarginBottomStyle(marginBottom: string) {
  return style({
    marginBottom,
  });
}

// Margin Left 스타일 생성 함수
function createMarginLeftStyle(marginLeft: string) {
  return style({
    marginLeft,
  });
}

// Space 값 정의
const spaceValues = {
  '2': '2px',
  '4': '4px',
  '6': '6px',
  '8': '8px',
  '10': '10px',
  '12': '12px',
  '16': '16px',
  '20': '20px',
  '24': '24px',
  '28': '28px',
  '32': '32px',
  '40': '40px',
  '80': '80px',
} as const;

// Padding 스타일 (모든 방향)
export const padding: Record<string, string> = Object.entries(
  spaceValues,
).reduce((acc, [key, value]) => {
  acc[`p-${key}`] = createPaddingStyle(value);
  return acc;
}, {} as Record<string, string>);

// Margin 스타일 (모든 방향)
export const margin: Record<string, string> = Object.entries(
  spaceValues,
).reduce((acc, [key, value]) => {
  acc[`m-${key}`] = createMarginStyle(value);
  return acc;
}, {} as Record<string, string>);

// Padding Top 스타일
export const paddingTop: Record<string, string> = Object.entries(
  spaceValues,
).reduce((acc, [key, value]) => {
  acc[`pt-${key}`] = createPaddingTopStyle(value);
  return acc;
}, {} as Record<string, string>);

// Padding Right 스타일
export const paddingRight: Record<string, string> = Object.entries(
  spaceValues,
).reduce((acc, [key, value]) => {
  acc[`pr-${key}`] = createPaddingRightStyle(value);
  return acc;
}, {} as Record<string, string>);

// Padding Bottom 스타일
export const paddingBottom: Record<string, string> = Object.entries(
  spaceValues,
).reduce((acc, [key, value]) => {
  acc[`pb-${key}`] = createPaddingBottomStyle(value);
  return acc;
}, {} as Record<string, string>);

// Padding Left 스타일
export const paddingLeft: Record<string, string> = Object.entries(
  spaceValues,
).reduce((acc, [key, value]) => {
  acc[`pl-${key}`] = createPaddingLeftStyle(value);
  return acc;
}, {} as Record<string, string>);

// Margin Top 스타일
export const marginTop: Record<string, string> = Object.entries(
  spaceValues,
).reduce((acc, [key, value]) => {
  acc[`mt-${key}`] = createMarginTopStyle(value);
  return acc;
}, {} as Record<string, string>);

// Margin Right 스타일
export const marginRight: Record<string, string> = Object.entries(
  spaceValues,
).reduce((acc, [key, value]) => {
  acc[`mr-${key}`] = createMarginRightStyle(value);
  return acc;
}, {} as Record<string, string>);

// Margin Bottom 스타일
export const marginBottom: Record<string, string> = Object.entries(
  spaceValues,
).reduce((acc, [key, value]) => {
  acc[`mb-${key}`] = createMarginBottomStyle(value);
  return acc;
}, {} as Record<string, string>);

// Margin Left 스타일
export const marginLeft: Record<string, string> = Object.entries(
  spaceValues,
).reduce((acc, [key, value]) => {
  acc[`ml-${key}`] = createMarginLeftStyle(value);
  return acc;
}, {} as Record<string, string>);

// 통합 Space 스타일 (모든 padding과 margin 포함)
export const space: Record<string, string> = {
  ...padding,
  ...margin,
  ...paddingTop,
  ...paddingRight,
  ...paddingBottom,
  ...paddingLeft,
  ...marginTop,
  ...marginRight,
  ...marginBottom,
  ...marginLeft,
};
