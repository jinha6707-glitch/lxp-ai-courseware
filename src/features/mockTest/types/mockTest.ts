export type ProblemType = '자동' | '수동';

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
