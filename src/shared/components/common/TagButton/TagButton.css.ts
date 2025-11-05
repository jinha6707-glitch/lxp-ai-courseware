import { radiusValues } from '@/shared/styles/radius.css';
import { style } from '@vanilla-extract/css';

// 태그 버튼 컨테이너
export const tagButtonContainer = style({
  position: 'relative',
  display: 'inline-block',
});

// 태그 버튼 기본 스타일
export const tagButton = style({
  width: '41px',
  height: '24px',
  padding: '2px 8px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: 'var(--background-neutral-white)',
  borderRadius: radiusValues['radiLg-16'],
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '18px',
});

// 태그별 색상 스타일
export const 기억 = style({
  color: 'var(--tag_02)',
});

export const 이해 = style({
  color: 'var(--tag_03)',
});

export const 적용 = style({
  color: 'var(--tag_04)',
});

export const 분석 = style({
  color: 'var(--tag_05)',
});

export const 평가 = style({
  color: 'var(--tag_06)',
});

export const 창조 = style({
  color: 'var(--tag_07)',
});
