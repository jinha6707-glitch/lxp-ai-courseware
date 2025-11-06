// 강의 선택 옵션 (더미 데이터)
export const lectureOptions = [
  {
    value: 'lecture1',
    label: '창의코딩-모두의파이썬 (2025-2-2)',
  },
  { value: 'lecture2', label: '강의 2' },
  { value: 'lecture3', label: '강의 3' },
];

// 강의별 범위 옵션 더미 데이터
export const lectureRangeMap: Record<
  string,
  Array<{ value: string; label: string }>
> = {
  lecture1: [
    { value: 'range1', label: '1주차 [9월1일 - 9월7일]' },
    { value: 'range2', label: '2주차 [9월8일 - 9월14일]' },
    { value: 'range3', label: '3주차 [9월15일 - 9월21일]' },
    { value: 'range4', label: '4주차 [9월22일 - 9월28일]' },
    { value: 'range5', label: '5주차 [9월29일 - 10월5일]' },
    { value: 'range6', label: '6주차 [10월6일 - 10월12일]' },
  ],
  lecture2: [
    { value: 'range1', label: '1강' },
    { value: 'range2', label: '2강' },
    { value: 'range3', label: '3강' },
  ],
  lecture3: [
    { value: 'range1', label: '1강' },
    { value: 'range2', label: '2강' },
    { value: 'range3', label: '3강' },
  ],
};

// 범위별 파일 목록 더미 데이터
export const rangeFileMap: Record<
  string,
  Array<{ id: string; fileName: string; fileSize: string }>
> = {
  'lecture1-range1-range3': [
    { id: 'file1', fileName: '파일이름.png', fileSize: '400K' },
    { id: 'file2', fileName: '파일이름.png', fileSize: '400K' },
    { id: 'file3', fileName: '파일이름.png', fileSize: '400K' },
  ],
  'lecture1-range1-range2': [
    { id: 'file4', fileName: '파일이름.png', fileSize: '400K' },
    { id: 'file5', fileName: '파일이름.png', fileSize: '400K' },
  ],
  'lecture1-range2-range3': [
    { id: 'file6', fileName: '파일이름.png', fileSize: '400K' },
    { id: 'file7', fileName: '파일이름.png', fileSize: '400K' },
    { id: 'file8', fileName: '파일이름.png', fileSize: '400K' },
  ],
};

// 문제 개수 옵션
export const problemCountOptions = [
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4' },
  { value: '5', label: '5' },
  { value: '10', label: '10' },
  { value: '15', label: '15' },
  { value: '20', label: '20' },
];
