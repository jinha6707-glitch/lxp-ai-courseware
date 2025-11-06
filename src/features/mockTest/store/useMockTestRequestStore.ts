import { create } from 'zustand';
import { MockTestAdditionalInfo, ProblemType } from '../types/mockTest';

interface MockTestRequestState {
  /**
   * 추가 입력 사항 데이터
   */
  additionalInfo: MockTestAdditionalInfo;

  /**
   * 문제 유형 설정
   */
  setProblemType: (type: ProblemType) => void;

  /**
   * 문제 언어 설정
   */
  setProblemLanguage: (language: string) => void;

  /**
   * 학습 이해도 설정
   */
  setLearningComprehension: (comprehension: string) => void;

  /**
   * 핵심 단어 설정
   */
  setKeywords: (keywords: string) => void;

  /**
   * 추가 요청 사항 설정
   */
  setAdditionalRequests: (requests: string) => void;

  /**
   * 추가 입력 사항 초기화
   */
  resetAdditionalInfo: () => void;
}

const initialAdditionalInfo: MockTestAdditionalInfo = {
  problemType: '자동',
  problemLanguage: '',
  learningComprehension: '',
  keywords: '',
  additionalRequests: '',
};

export const useMockTestRequestStore = create<MockTestRequestState>((set) => ({
  additionalInfo: initialAdditionalInfo,

  setProblemType: (type) =>
    set((state) => ({
      additionalInfo: {
        ...state.additionalInfo,
        problemType: type,
      },
    })),

  setProblemLanguage: (language) =>
    set((state) => ({
      additionalInfo: {
        ...state.additionalInfo,
        problemLanguage: language,
      },
    })),

  setLearningComprehension: (comprehension) =>
    set((state) => ({
      additionalInfo: {
        ...state.additionalInfo,
        learningComprehension: comprehension,
      },
    })),

  setKeywords: (keywords) =>
    set((state) => ({
      additionalInfo: {
        ...state.additionalInfo,
        keywords: keywords,
      },
    })),

  setAdditionalRequests: (requests) =>
    set((state) => ({
      additionalInfo: {
        ...state.additionalInfo,
        additionalRequests: requests,
      },
    })),

  resetAdditionalInfo: () =>
    set({
      additionalInfo: initialAdditionalInfo,
    }),
}));
