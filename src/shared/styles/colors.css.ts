import { style, globalStyle } from '@vanilla-extract/css';

// 기본 컬러 팔레트
export const colors = {
  white: '#FFFFFF',
  black: '#000000',

  'cos-0': '#000000',
  'cos-5': '#000C19',
  'cos-10': '#001732',
  'cos-15': '#00234B',
  'cos-20': '#002F64',
  'cos-25': '#003A7D',
  'cos-30': '#004696',
  'cos-35': '#0052AF',
  'cos-40': '#005DC8',
  'cos-45': '#0069E1',
  'cos-50': '#0075F8',
  'cos-55': '#1582FF',
  'cos-60': '#2F90FF',
  'cos-65': '#499EFF',
  'cos-70': '#63ACFF',
  'cos-75': '#7DBAFF',
  'cos-80': '#97C8FF',
  'cos-85': '#B1D5FF',
  'cos-90': '#CBE3FF',
  'cos-93': '#D9EAFF',
  'cos-95': '#E5F1FF',
  'cos-100': '#FFFFFF',

  'gray-1': '#030303',
  'gray-2': '#050505',
  'gray-4': '#0A0A0A',
  'gray-5': '#0D0D0D',
  'gray-6': '#0F0F0F',
  'gray-10': '#1A1A1A',
  'gray-12': '#1F1F1F',
  'gray-14': '#242424',
  'gray-15': '#262626',
  'gray-20': '#333333',
  'gray-25': '#404040',
  'gray-30': '#4D4D4D',
  'gray-40': '#666666',
  'gray-50': '#808080',
  'gray-60': '#999999',
  'gray-70': '#B3B3B3',
  'gray-80': '#CCCCCC',
  'gray-85': '#D9D9D9',
  'gray-88': '#D9D9D9',
  'gray-90': '#E6E6E6',
  'gray-94': '#F0F0F0',
  'gray-95': '#F2F2F2',
  'gray-96': '#F5F5F5',
  'gray-97': '#F7F7F7',
  'gray-98': '#FAFAFA',
  'gray-99': '#FCFCFC',

  'cool-gray-1': '#030303',
  'cool-gray-2': '#050505',
  'cool-gray-4': '#0A0A0A',
  'cool-gray-5': '#0B0C0D',
  'cool-gray-6': '#0D0E0F',
  'cool-gray-10': '#161819',
  'cool-gray-12': '#1B1D1F',
  'cool-gray-14': '#1F2124',
  'cool-gray-15': '#212326',
  'cool-gray-20': '#2C2F32',
  'cool-gray-25': '#373B3F',
  'cool-gray-30': '#41474B',
  'cool-gray-40': '#575E64',
  'cool-gray-50': '#6D767E',
  'cool-gray-60': '#899199',
  'cool-gray-70': '#A7ADB2',
  'cool-gray-80': '#C4C8CC',
  'cool-gray-85': '#D3D6D9',
  'cool-gray-88': '#DADDE0',
  'cool-gray-90': '#E0E3E5',
  'cool-gray-94': '#EEEFF0',
  'cool-gray-95': '#F0F1F2',
  'cool-gray-96': '#F5F5F5',
  'cool-gray-98': '#FAFAFA',
  'cool-gray-99': '#FCFCFC',

  'nega-5': '#1C0402',
  'nega-7': '#290603',
  'nega-10': '#370804',
  'nega-15': '#530B06',
  'nega-20': '#6E0F08',
  'nega-25': '#8A130A',
  'nega-30': '#A5170C',
  'nega-35': '#C11A0E',
  'nega-40': '#DC1E11',
  'nega-45': '#EE2A1C',
  'nega-50': '#F04438',
  'nega-55': '#DF4C5A',
  'nega-60': '#E35F6D',
  'nega-65': '#E6747F',
  'nega-70': '#EA8791',
  'nega-75': '#ED9BA4',
  'nega-80': '#F1AFB6',
  'nega-85': '#F4C3C8',
  'nega-90': '#F8D7DA',
  'nega-93': '#F8DFE2',
  'nega-95': '#FBEBED',

  'noti-5': '#1A1400',
  'noti-10': '#342700',
  'noti-15': '#4E3B00',
  'noti-20': '#684E00',
  'noti-25': '#826200',
  'noti-30': '#9C7500',
  'noti-35': '#B68900',
  'noti-40': '#D09C00',
  'noti-45': '#EAB000',
  'noti-50': '#FFC107',
  'noti-55': '#FFC71E',
  'noti-60': '#FFCD37',
  'noti-65': '#FFD350',
  'noti-70': '#FFDA69',
  'noti-75': '#FFE082',
  'noti-80': '#FFE69B',
  'noti-85': '#FFECB4',
  'noti-90': '#FFF3CD',
  'noti-95': '#FFF9E6',

  'posi-5': '#03100A',
  'posi-10': '#062114',
  'posi-15': '#09311E',
  'posi-20': '#0C4229',
  'posi-25': '#0F5233',
  'posi-30': '#12623D',
  'posi-35': '#157347',
  'posi-40': '#188351',
  'posi-45': '#1B935B',
  'posi-50': '#1EA465',
  'posi-55': '#23BE76',
  'posi-60': '#29D886',
  'posi-65': '#44DD95',
  'posi-70': '#5FE2A5',
  'posi-75': '#79E6B4',
  'posi-80': '#94EBC3',
  'posi-85': '#AFF0D2',
  'posi-90': '#CAF5E1',
  'posi-95': '#E4FAF0',

  'info-5': '#010E1D',
  'info-10': '#011D3A',
  'info-15': '#022B57',
  'info-20': '#033973',
  'info-25': '#044890',
  'info-30': '#0456AD',
  'info-35': '#0564CA',
  'info-40': '#0673E7',
  'info-45': '#1181F9',
  'info-50': '#2E91FA',
  'info-55': '#439CFA',
  'info-60': '#58A7FB',
  'info-65': '#6DB2FB',
  'info-70': '#82BDFC',
  'info-75': '#97C8FC',
  'info-80': '#ABD3FD',
  'info-85': '#C0DEFD',
  'info-88': '#CAE3FD',
  'info-90': '#D5E9FE',
  'info-93': '#EAF4FE',
  'info-92': '#F3F9FF',
  'info-95': '#E0EEFE',

  'prog-5': '#1B0A00',
  'prog-10': '#351301',
  'prog-15': '#501D01',
  'prog-20': '#6A2602',
  'prog-25': '#853002',
  'prog-30': '#A03902',
  'prog-35': '#BA4303',
  'prog-40': '#D54D03',
  'prog-45': '#F05604',
  'prog-50': '#FB6413',
  'prog-55': '#FC742B',
  'prog-60': '#FC8342',
  'prog-65': '#FC935A',
  'prog-70': '#FDA271',
  'prog-75': '#FDB289',
  'prog-80': '#FEC1A1',
  'prog-85': '#FED1B8',
  'prog-90': '#FEE0D0',
  'prog-95': '#FFF0E7',

  'etc-5': '#0B0614',
  'etc-10': '#160D27',
  'etc-15': '#21133B',
  'etc-20': '#2C194F',
  'etc-25': '#372062',
  'etc-30': '#422676',
  'etc-35': '#4D2D89',
  'etc-40': '#58339D',
  'etc-45': '#6339B1',
  'etc-50': '#6F42C1',
  'etc-55': '#7D55C8',
  'etc-60': '#8C68CE',
  'etc-65': '#9A7BD4',
  'etc-70': '#A98EDA',
  'etc-75': '#B7A1E0',
  'etc-80': '#C5B4E7',
  'etc-85': '#D4C6ED',
  'etc-90': '#E2D9F3',
  'etc-95': '#F1ECF9',

  'tag-01': '#81b0cd',
  'tag-02': '#e97d88',
  'tag-03': '#578899',
  'tag-04': '#f6be3d',
  'tag-05': '#f68617',
  'tag-06': '#7298c7',
  'tag-07': '#a0a124',
} as const;

// 라이트 모드 색상 (기본)
globalStyle(':root:not([data-color-mode="dark"])', {
  vars: {
    '--text-coursmos-primary': colors['cos-50'],
    '--text-coursmos-secondary': colors['cos-40'],
    '--text-coursmos-tertiary': colors['cos-35'],
    '--text-coursmos-quaternary': colors['cos-80'],
    '--text-coursmos-quinary': colors['cos-90'],
    '--text-coursmos-senary': colors['cos-95'],

    '--border-coursmos-primary': colors['cos-50'],
    '--border-coursmos-secondary': colors['cos-40'],
    '--border-coursmos-tertiary': colors['cos-35'],
    '--border-coursmos-quaternary': colors['cos-80'],
    '--border-coursmos-quinary': colors['cos-90'],
    '--border-coursmos-senary': colors['cos-95'],

    // Text Hierarchy Colors (Light Mode)
    '--text-hierarchy-primary': colors['cool-gray-10'],
    '--text-hierarchy-secondary': colors['cool-gray-20'],
    '--text-hierarchy-tertiary': colors['cool-gray-40'],
    '--text-hierarchy-quaternary': colors['cool-gray-50'],
    '--text-hierarchy-quinary': colors['cool-gray-60'],
    '--text-hierarchy-senary': colors['cool-gray-80'],
    '--text-hierarchy-senary-subtle': colors['cool-gray-90'],

    '--border-hierarchy-primary': colors['cool-gray-94'],
    '--border-hierarchy-primary-subtle': colors['cool-gray-96'],
    '--border-hierarchy-secondary': colors['cool-gray-90'],
    '--border-hierarchy-tertiary': colors['cool-gray-85'],
    '--border-hierarchy-quaternary': colors['cool-gray-80'],
    '--border-hierarchy-quinary': colors['cool-gray-30'],
    '--border-hierarchy-senary': colors['cool-gray-10'],
    '--border-hierarchy-senary-subtle': colors['cool-gray-96'],

    '--text-neutral-white': colors['white'],
    '--text-neutral-black': colors['black'],
    '--text-neutral-black-solid': colors['black'],
    '--text-neutral-white-solid': colors['white'],
    '--text-neutral-b20-disabled': 'rgba(0, 0, 0, 0.2)', // alpha/b20%
    '--text-neutral-w80-disabled': 'rgba(0, 0, 0, 0.8)', // alpha/b80%

    '--border-neutral-white': colors['white'],
    '--border-neutral-black': colors['black'],
    '--border-neutral-black-solid': colors['black'],
    '--border-neutral-white-solid': colors['white'],
    '--border-neutral-gray': colors['gray-99'],

    '--text-nega-primary': colors['nega-50'],
    '--text-nega-secondary': colors['nega-40'],
    '--text-nega-tertiary': colors['nega-35'],
    '--text-nega-quaternary': colors['nega-25'],
    '--text-nega-quinary': colors['nega-15'],
    '--text-nega-senary': colors['nega-80'],

    '--border-nega-primary': colors['nega-50'],
    '--border-nega-secondary': colors['nega-40'],
    '--border-nega-tertiary': colors['nega-35'],

    '--text-info-primary': colors['info-45'],
    '--text-info-secondary': colors['info-40'],
    '--text-info-tertiary': colors['info-35'],
    '--text-info-quaternary': colors['info-85'],
    '--text-info-quinary': colors['info-90'],
    '--text-info-senary': colors['info-95'],

    '--border-info-primary': colors['info-45'],
    '--border-info-secondary': colors['info-40'],
    '--border-info-tertiary': colors['info-35'],
    '--border-info-quaternary': colors['info-85'],
    '--border-info-quinary': colors['info-90'],
    '--border-info-senary': colors['info-95'],
    '--border-info-30%': 'rgba(17, 129, 249, 0.3)',
    '--border-info-80%': 'rgba(17, 129, 249, 0.4)',

    '--text-posi-primary': colors['posi-50'],
    '--text-posi-secondary': colors['posi-40'],
    '--text-posi-tertiary': colors['posi-35'],
    '--text-posi-quaternary': colors['posi-25'],
    '--text-posi-quinary': colors['posi-15'],
    '--text-posi-senary': colors['posi-95'],

    '--border-posi-primary': colors['posi-50'],
    '--border-posi-secondary': colors['posi-40'],
    '--border-posi-tertiary': colors['posi-35'],

    '--text-noti-primary': colors['noti-50'],
    '--text-prog-primary': colors['prog-50'],
    '--text-etc-primary': colors['etc-50'],

    '--border-noti-primary': colors['noti-50'],
    '--border-prog-primary': colors['prog-50'],
    '--border-etc-primary': colors['etc-50'],

    // Background Colors (Light Mode)
    '--background-hierarchy-primary': colors['cool-gray-99'],
    '--background-hierarchy-primary-subtle': colors['cool-gray-96'],
    '--background-hierarchy-secondary': colors['cool-gray-95'],
    '--background-hierarchy-tertiary': colors['cool-gray-90'],
    '--background-hierarchy-quaternary': colors['cool-gray-85'],
    '--background-hierarchy-quinary': colors['cool-gray-60'],
    '--background-hierarchy-senary': colors['cool-gray-50'],
    '--background-hierarchy-senary-subtle': colors['cool-gray-40'],

    '--background-neutral-white': colors['white'],
    '--background-neutral-black': colors['black'],
    '--background-neutral-black-80%': 'rgba(0, 0, 0, 0.8)',

    '--background-coursemos-primary': colors['cos-50'],
    '--background-coursemos-secondary': colors['cos-45'],
    '--background-coursemos-tertiary': colors['cos-40'],
    '--background-coursemos-quaternary': colors['cos-80'],
    '--background-coursemos-quinary': colors['cos-90'],
    '--background-coursemos-quinary-subtle': colors['cos-93'],
    '--background-coursemos-senary': colors['cos-95'],

    '--background-nega-primary': colors['nega-50'],
    '--background-nega-secondary': colors['nega-40'],
    '--background-nega-tertiary': colors['nega-35'],
    '--background-nega-quaternary': colors['nega-70'],
    '--background-nega-quinary': colors['nega-90'],
    '--background-nega-senary': colors['nega-95'],
    '--background-nega-30%': 'rgba(220, 30, 17, 0.3)',

    '--background-info-primary': colors['info-45'],
    '--background-info-secondary': colors['info-35'],
    '--background-info-tertiary': colors['info-30'],
    '--background-info-quaternary': colors['info-88'],
    '--background-info-quinary': colors['info-90'],
    '--background-info-senary': colors['info-95'],
    '--background-info-senary-subtle': colors['info-93'],
    '--background-info-30%': 'rgba(17, 129, 249, 0.3)',

    '--background-posi-primary': colors['posi-50'],
    '--background-posi-secondary': colors['posi-40'],
    '--background-posi-tertiary': colors['posi-35'],
    '--background-posi-quaternary': colors['posi-70'],
    '--background-posi-quinary': colors['posi-90'],
    '--background-posi-senary': colors['posi-95'],

    '--background-noti-primary': colors['noti-95'],
    '--background-prog-primary': colors['prog-95'],
    '--background-etc-primary': colors['etc-95'],

    // Tag Colors
    '--tag_02': colors['tag-02'],
    '--tag_03': colors['tag-03'],
    '--tag_04': colors['tag-04'],
    '--tag_05': colors['tag-05'],
    '--tag_06': colors['tag-06'],
    '--tag_07': colors['tag-07'],
  },
});

// 다크 모드 색상 (원하시는 색상으로 변경하세요)
globalStyle(':root[data-color-mode="dark"]', {
  vars: {
    '--text-coursmos-primary': colors['cos-50'],
    '--text-coursmos-secondary': colors['cos-60'],
    '--text-coursmos-tertiary': colors['cos-65'],
    '--text-coursmos-quaternary': colors['cos-30'],
    '--text-coursmos-quinary': colors['cos-20'],
    '--text-coursmos-senary': colors['cos-15'],

    '--border-coursmos-primary': colors['cos-50'],
    '--border-coursmos-secondary': colors['cos-60'],
    '--border-coursmos-tertiary': colors['cos-65'],
    '--border-coursmos-quaternary': colors['cos-25'],
    '--border-coursmos-quinary': colors['cos-15'],
    '--border-coursmos-senary': colors['cos-10'],

    // Text Hierarchy Colors (Dark Mode)
    '--text-hierarchy-primary': colors['cool-gray-90'],
    '--text-hierarchy-secondary': colors['cool-gray-80'],
    '--text-hierarchy-tertiary': colors['cool-gray-60'],
    '--text-hierarchy-quaternary': colors['cool-gray-50'],
    '--text-hierarchy-quinary': colors['cool-gray-40'],
    '--text-hierarchy-senary': colors['cool-gray-30'],
    '--text-hierarchy-senary-subtle': colors['cool-gray-20'],

    '--border-hierarchy-primary': colors['cool-gray-15'],
    '--border-hierarchy-primary-subtle': colors['cool-gray-14'],
    '--border-hierarchy-secondary': colors['cool-gray-20'],
    '--border-hierarchy-tertiary': colors['cool-gray-25'],
    '--border-hierarchy-quaternary': colors['cool-gray-30'],
    '--border-hierarchy-quinary': colors['cool-gray-70'],
    '--border-hierarchy-senary': colors['cool-gray-90'],
    '--border-hierarchy-senary-subtle': colors['cool-gray-15'],

    '--text-neutral-white': colors['black'],
    '--text-neutral-black': colors['white'],
    '--text-neutral-black-solid': colors['black'],
    '--text-neutral-white-solid': colors['white'],
    '--text-neutral-b20-disabled': 'rgba(255, 255, 255, 0.2)', // alpha/w20%
    '--text-neutral-w80-disabled': 'rgba(255, 255, 255, 0.2)', // alpha/w20%

    '--border-neutral-white': colors['black'],
    '--border-neutral-black': colors['white'],
    '--border-neutral-black-solid': colors['black'],
    '--border-neutral-white-solid': colors['white'],
    '--border-neutral-gray': colors['gray-5'],

    '--text-nega-primary': colors['nega-50'],
    '--text-nega-secondary': colors['nega-60'],
    '--text-nega-tertiary': colors['nega-65'],
    '--text-nega-quaternary': colors['nega-35'],
    '--text-nega-quinary': colors['nega-25'],
    '--text-nega-senary': colors['nega-20'],

    '--border-nega-primary': colors['nega-50'],
    '--border-nega-secondary': colors['nega-60'],
    '--border-nega-tertiary': colors['nega-65'],

    '--text-info-primary': colors['info-55'],
    '--text-info-secondary': colors['info-60'],
    '--text-info-tertiary': colors['info-65'],
    '--text-info-quaternary': colors['info-25'],
    '--text-info-quinary': colors['info-20'],
    '--text-info-senary': colors['info-15'],

    '--border-info-primary': colors['info-55'],
    '--border-info-secondary': colors['info-60'],
    '--border-info-tertiary': colors['info-65'],
    '--border-info-quaternary': colors['info-25'],
    '--border-info-quinary': colors['info-20'],
    '--border-info-senary': colors['info-15'],
    '--border-info-30%': 'rgba(17, 129, 249, 0.3)',
    '--border-info-80%': 'rgba(17, 129, 249, 0.4)',

    '--text-posi-primary': colors['posi-50'],
    '--text-posi-secondary': colors['posi-60'],
    '--text-posi-tertiary': colors['posi-65'],
    '--text-posi-quaternary': colors['posi-35'],
    '--text-posi-quinary': colors['posi-25'],
    '--text-posi-senary': colors['posi-15'],

    '--border-posi-primary': colors['posi-50'],
    '--border-posi-secondary': colors['posi-60'],
    '--border-posi-tertiary': colors['posi-65'],

    '--text-noti-primary': colors['noti-50'],
    '--text-prog-primary': colors['prog-50'],
    '--text-etc-primary': colors['etc-50'],

    '--border-noti-primary': colors['noti-50'],
    '--border-prog-primary': colors['prog-50'],
    '--border-etc-primary': colors['etc-50'],

    // Background Colors (Dark Mode)
    '--background-hierarchy-primary': colors['cool-gray-5'],
    '--background-hierarchy-primary-subtle': colors['cool-gray-14'],
    '--background-hierarchy-secondary': colors['cool-gray-10'],
    '--background-hierarchy-tertiary': colors['cool-gray-15'],
    '--background-hierarchy-quaternary': colors['cool-gray-20'],
    '--background-hierarchy-quinary': colors['cool-gray-25'],

    '--background-neutral-white': colors['black'],
    '--background-neutral-black': colors['white'],
    '--background-neutral-gray': colors['cool-gray-15'],
    '--background-neutral-black-80%': 'rgba(0, 0, 0, 0.8)',

    '--background-coursemos-primary': colors['cos-50'],
    '--background-coursemos-secondary': colors['cos-55'],
    '--background-coursemos-tertiary': colors['cos-60'],
    '--background-coursemos-quaternary': colors['cos-30'],
    '--background-coursemos-quinary': colors['cos-20'],
    '--background-coursemos-quinary-subtle': colors['gray-10'],
    '--background-coursemos-senary': colors['cos-15'],

    '--background-nega-primary': colors['nega-50'],
    '--background-nega-secondary': colors['nega-60'],
    '--background-nega-tertiary': colors['nega-65'],
    '--background-nega-quaternary': colors['nega-30'],
    '--background-nega-quinary': colors['nega-20'],
    '--background-nega-senary': colors['nega-15'],
    '--background-nega-30%': 'rgba(220, 30, 17, 0.3)',

    '--background-posi-primary': colors['posi-15'],
    '--background-posi-secondary': colors['posi-10'],
    '--background-posi-tertiary': colors['posi-5'],

    '--background-info-primary': colors['info-15'],
    '--background-info-secondary': colors['info-10'],
    '--background-info-tertiary': colors['info-5'],

    '--background-noti-primary': colors['noti-15'],
    '--background-prog-primary': colors['prog-15'],
    '--background-etc-primary': colors['etc-15'],

    // Tag Colors (Dark Mode)
    '--tag_02': colors['tag-02'],
    '--tag_03': colors['tag-03'],
    '--tag_04': colors['tag-04'],
    '--tag_05': colors['tag-05'],
    '--tag_06': colors['tag-06'],
    '--tag_07': colors['tag-07'],
  },
});

// 스타일 클래스 생성 (CSS 변수 사용)
export const coursemosColors = {
  'coursmos-primary': style({
    color: 'var(--text-coursmos-primary)',
    borderColor: 'var(--border-coursmos-primary)',
  }),

  'coursmos-secondary': style({
    color: 'var(--text-coursmos-secondary)',
    borderColor: 'var(--border-coursmos-secondary)',
  }),

  'coursmos-tertiary': style({
    color: 'var(--text-coursmos-tertiary)',
    borderColor: 'var(--border-coursmos-tertiary)',
  }),

  'cosrsmos-quaternary': style({
    color: 'var(--text-coursmos-quaternary)',
    borderColor: 'var(--border-coursmos-quaternary)',
  }),

  'coursmos-quinary': style({
    color: 'var(--text-coursmos-quinary)',
    borderColor: 'var(--border-coursmos-quinary)',
  }),

  'coursmos-senary': style({
    color: 'var(--text-coursmos-senary)',
    borderColor: 'var(--border-coursmos-senary)',
  }),
} as const;

// Text Hierarchy 스타일 클래스 (재사용 가능)
// 라이트/다크 모드에 따라 자동으로 적절한 색상이 적용됩니다
export const hierarchyColors = {
  primary: style({
    color: 'var(--text-hierarchy-primary)',
    borderColor: 'var(--border-hierarchy-primary)',
  }),

  secondary: style({
    color: 'var(--text-hierarchy-secondary)',
    borderColor: 'var(--border-hierarchy-secondary)',
  }),

  tertiary: style({
    color: 'var(--text-hierarchy-tertiary)',
    borderColor: 'var(--border-hierarchy-tertiary)',
  }),

  quaternary: style({
    color: 'var(--text-hierarchy-quaternary)',
    borderColor: 'var(--border-hierarchy-quaternary)',
  }),

  quinary: style({
    color: 'var(--text-hierarchy-quinary)',
    borderColor: 'var(--border-hierarchy-quinary)',
  }),

  senary: style({
    color: 'var(--text-hierarchy-senary)',
    borderColor: 'var(--border-hierarchy-senary)',
  }),

  'senary-subtle': style({
    color: 'var(--text-hierarchy-senary-subtle)',
    borderColor: 'var(--border-hierarchy-senary-subtle)',
  }),
} as const;

// Background Colors 스타일 클래스 (재사용 가능)
export const backgroundColors = {
  // Hierarchy Background Colors
  hierarchy: {
    primary: style({
      backgroundColor: 'var(--background-hierarchy-primary)',
    }),
    secondary: style({
      backgroundColor: 'var(--background-hierarchy-secondary)',
    }),
    tertiary: style({
      backgroundColor: 'var(--background-hierarchy-tertiary)',
    }),
    quaternary: style({
      backgroundColor: 'var(--background-hierarchy-quaternary)',
    }),
    quinary: style({
      backgroundColor: 'var(--background-hierarchy-quinary)',
    }),
  },

  // Neutral Background Colors
  neutral: {
    white: style({
      backgroundColor: 'var(--background-neutral-white)',
    }),
    black: style({
      backgroundColor: 'var(--background-neutral-black)',
    }),
    gray: style({
      backgroundColor: 'var(--background-neutral-gray)',
    }),
  },

  // Coursemos Background Colors
  coursemos: {
    primary: style({
      backgroundColor: 'var(--background-coursemos-primary)',
    }),
    secondary: style({
      backgroundColor: 'var(--background-coursemos-secondary)',
    }),
    tertiary: style({
      backgroundColor: 'var(--background-coursemos-tertiary)',
    }),
    quaternary: style({
      backgroundColor: 'var(--background-coursemos-quaternary)',
    }),
  },

  // Semantic Background Colors
  nega: {
    primary: style({
      backgroundColor: 'var(--background-nega-primary)',
    }),
    secondary: style({
      backgroundColor: 'var(--background-nega-secondary)',
    }),
    tertiary: style({
      backgroundColor: 'var(--background-nega-tertiary)',
    }),
  },

  posi: {
    primary: style({
      backgroundColor: 'var(--background-posi-primary)',
    }),
    secondary: style({
      backgroundColor: 'var(--background-posi-secondary)',
    }),
    tertiary: style({
      backgroundColor: 'var(--background-posi-tertiary)',
    }),
  },

  info: {
    primary: style({
      backgroundColor: 'var(--background-info-primary)',
    }),
    secondary: style({
      backgroundColor: 'var(--background-info-secondary)',
    }),
    tertiary: style({
      backgroundColor: 'var(--background-info-tertiary)',
    }),
  },

  noti: {
    primary: style({
      backgroundColor: 'var(--background-noti-primary)',
    }),
  },

  prog: {
    primary: style({
      backgroundColor: 'var(--background-prog-primary)',
    }),
  },

  etc: {
    primary: style({
      backgroundColor: 'var(--background-etc-primary)',
    }),
  },
} as const;
