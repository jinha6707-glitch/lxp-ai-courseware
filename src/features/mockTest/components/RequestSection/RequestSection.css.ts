import { style } from '@vanilla-extract/css';
import { radiusValues } from '@/shared/styles/radius.css';
import { typo } from '@/shared/styles/typo.css';

// 컨테이너 (모바일 우선)
export const container = style({
  width: '100%',
  borderRadius: radiusValues['radiLg-16'],
  backgroundColor: 'var(--background-hierarchy-primary)',
  border: '1px solid var(--border-hierarchy-secondary)',
  overflow: 'hidden',
  marginBottom: '16px',

  '@media': {
    '(min-width: 768px)': {
      marginBottom: '24px',
    },
  },
});

export const header = style({
  display: 'flex',
  justifyContent: 'center',
  position: 'relative',
  gap: '4px',
  color: 'var(--text-hierarchy-primary)',
  marginBottom: '24px',

  '@media': {
    '(min-width: 768px)': {
      marginBottom: '32px',
    },
  },
});

export const starIcon = style({
  marginTop: '-32px',
});

export const lightbulbIcon = style({
  width: '18px',
  height: '18px',
});

export const content = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  height: '45px',
  padding: '12px 24px',
  borderRadius: radiusValues['radiXsm-8'],
  backgroundColor: 'var(--background-info-senary-subtle)',
  marginBottom: '16px',

  '@media': {
    '(min-width: 768px)': {
      marginBottom: '24px',
    },
  },
});

export const contentText = style({
  marginTop: '2px',
  color: 'var(--text-hierarchy-secondary)',
});

// 폼 (모바일 우선)
export const form = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  padding: '16px',

  '@media': {
    '(min-width: 768px)': {
      gap: '24px',
      padding: '24px',
    },
  },
});

// 행 필드 (모바일: 세로, 데스크톱: 가로)
export const rowField = style({
  display: 'flex',
  gap: '8px',
  flexDirection: 'column',

  '@media': {
    '(min-width: 768px)': {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: '10px',
    },
  },
});

// 열 필드
export const columnField = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
});

// 레이블 (모바일 우선)
export const label = style({
  minWidth: '80px',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '150%',
  letterSpacing: '-0.075px',
  color: 'var(--text-hierarchy-secondary)',
  fontFamily: "'Pretendard', sans-serif",

  '@media': {
    '(min-width: 768px)': {
      fontSize: '15px',
      alignSelf: 'flex-start',
      marginTop: '8px',
    },
  },
});

// Selectbox 래퍼 (모바일: 전체 너비, 데스크톱: 고정 너비)
export const selectboxWrapper = style({
  width: '100%',
  flex: 1,
});

// 범위 래퍼 (모바일: 세로, 데스크톱: 가로)
export const rangeWrapper = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  width: '100%',

  '@media': {
    '(min-width: 768px)': {
      flexDirection: 'row',
      alignItems: 'center',
    },
  },
});

// 범위 Selectbox (모바일: 전체 너비, 데스크톱: 고정 너비)
export const rangeSelectbox = style({
  width: '100%',
});

// 범위 구분자 (모바일: 가운데 정렬, 데스크톱: 좌우 정렬)
export const rangeSeparator = style({
  fontSize: '16px',
  fontWeight: 400,
  color: 'var(--text-hierarchy-tertiary)',
  fontFamily: "'Pretendard', sans-serif",
  flexShrink: 0,
  alignSelf: 'center',

  '@media': {
    '(min-width: 768px)': {
      alignSelf: 'auto',
    },
  },
});

// 파일 리스트
export const fileList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  width: '100%',
});

// 문제 개수 래퍼 (모바일: 전체 너비, 데스크톱: 자동)
export const problemCountWrapper = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  width: '100%',

  '@media': {
    '(min-width: 768px)': {
      width: 'auto',
    },
  },
});

// 문제 개수 Selectbox
export const problemCountSelectbox = style({
  width: '100px',
  flexShrink: 0,
});

// 단위 텍스트
export const unit = style({
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: '150%',
  color: 'var(--text-hierarchy-primary)',
  fontFamily: "'Pretendard', sans-serif",
  flexShrink: 0,
});

// 입력 래퍼
export const inputWrapper = style({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
});

export const fileSelectButtonWrapper = style({
  display: 'flex',
  justifyContent: 'flex-start',
});

export const buttonWrapper = style({
  display: 'flex',
  justifyContent: 'center',
  gap: '4px',
  padding: '16px',

  '@media': {
    '(min-width: 768px)': {
      padding: '24px',
    },
  },
});

export const cancelButton = style({
  width: '80px',
});

export const createButton = style({
  width: '96px',
});
