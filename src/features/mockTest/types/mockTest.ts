export type ProblemType = '자동' | '수동';

export interface SelectedFile {
  id: string;
  fileName: string;
  fileSize: string;
  source?: 'api' | 'local'; // API에서 받은 파일인지 로컬 파일인지 구분
}

export interface RangeOption {
  value: string;
  label: string;
}

export interface LectureRangeResponse {
  ranges: RangeOption[];
}

export interface RangeFileResponse {
  files: SelectedFile[];
}

export interface MockTestRequestInfo {
  /**
   * 강의 선택 (강의 ID)
   */
  lectureId: string;

  /**
   * 범위 시작 (강의 ID 또는 챕터 ID)
   */
  rangeStart: string;

  /**
   * 범위 끝 (강의 ID 또는 챕터 ID)
   */
  rangeEnd: string;

  /**
   * 문제 내용 (파일 관련 - 파일 ID 또는 파일명)
   */
  problemContent: string;

  /**
   * 문제 개수
   */
  problemCount: string;

  /**
   * 모의시험 목적
   */
  mockTestPurpose: string;
}

export interface MockTestAdditionalInfo {
  /**
   * 문제 유형
   */
  problemType: ProblemType;

  /**
   * 문제 언어 (언어 코드)
   */
  problemLanguage: string;

  /**
   * 학습 이해도
   */
  learningComprehension: string;

  /**
   * 핵심 단어
   */
  keywords: string;

  /**
   * 추가 요청 사항
   */
  additionalRequests: string;
}
