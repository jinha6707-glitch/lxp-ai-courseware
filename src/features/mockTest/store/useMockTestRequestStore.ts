import { create } from 'zustand';
import {
  MockTestAdditionalInfo,
  MockTestRequestInfo,
  ProblemType,
  RangeOption,
  SelectedFile,
} from '../types/mockTest';

interface MockTestRequestState {
  /**
   * 요청 정보 데이터
   */
  requestInfo: MockTestRequestInfo;

  /**
   * 범위 선택 옵션 목록
   */
  rangeOptions: RangeOption[];

  /**
   * 범위 선택 옵션 설정
   */
  setRangeOptions: (options: RangeOption[]) => void;

  /**
   * 선택된 파일 목록
   */
  selectedFiles: SelectedFile[];

  /**
   * 파일 추가
   */
  addFile: (file: SelectedFile) => void;

  /**
   * 파일 추가 (여러 개)
   */
  addFiles: (files: SelectedFile[]) => void;

  /**
   * 파일 제거
   */
  removeFile: (fileId: string) => void;

  /**
   * API에서 받은 파일들 제거
   */
  clearApiFiles: () => void;

  /**
   * 강의 선택 설정
   */
  setLectureId: (lectureId: string) => void;

  /**
   * 범위 시작 설정
   */
  setRangeStart: (rangeStart: string) => void;

  /**
   * 범위 끝 설정
   */
  setRangeEnd: (rangeEnd: string) => void;

  /**
   * 문제 내용 설정
   */
  setProblemContent: (problemContent: string) => void;

  /**
   * 문제 개수 설정
   */
  setProblemCount: (problemCount: string) => void;

  /**
   * 모의시험 목적 설정
   */
  setMockTestPurpose: (purpose: string) => void;

  /**
   * 요청 정보 초기화
   */
  resetRequestInfo: () => void;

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

const initialRequestInfo: MockTestRequestInfo = {
  lectureId: '',
  rangeStart: '',
  rangeEnd: '',
  problemContent: '',
  problemCount: '5',
  mockTestPurpose: '',
};

const initialAdditionalInfo: MockTestAdditionalInfo = {
  problemType: '자동',
  problemLanguage: '',
  learningComprehension: '',
  keywords: '',
  additionalRequests: '',
};

export const useMockTestRequestStore = create<MockTestRequestState>((set) => ({
  requestInfo: initialRequestInfo,
  additionalInfo: initialAdditionalInfo,

  rangeOptions: [],

  setRangeOptions: (options) =>
    set({
      rangeOptions: options,
    }),

  selectedFiles: [],

  addFile: (file) =>
    set((state) => ({
      selectedFiles: [...state.selectedFiles, file],
    })),

  addFiles: (files) =>
    set((state) => ({
      selectedFiles: [...state.selectedFiles, ...files],
    })),

  removeFile: (fileId) =>
    set((state) => ({
      selectedFiles: state.selectedFiles.filter((file) => file.id !== fileId),
    })),

  clearApiFiles: () =>
    set((state) => ({
      selectedFiles: state.selectedFiles.filter(
        (file) => file.source !== 'api',
      ),
    })),

  setLectureId: (lectureId) =>
    set((state) => ({
      requestInfo: {
        ...state.requestInfo,
        lectureId: lectureId,
      },
    })),

  setRangeStart: (rangeStart) =>
    set((state) => ({
      requestInfo: {
        ...state.requestInfo,
        rangeStart: rangeStart,
      },
    })),

  setRangeEnd: (rangeEnd) =>
    set((state) => ({
      requestInfo: {
        ...state.requestInfo,
        rangeEnd: rangeEnd,
      },
    })),

  setProblemContent: (problemContent) =>
    set((state) => ({
      requestInfo: {
        ...state.requestInfo,
        problemContent: problemContent,
      },
    })),

  setProblemCount: (problemCount) =>
    set((state) => ({
      requestInfo: {
        ...state.requestInfo,
        problemCount: problemCount,
      },
    })),

  setMockTestPurpose: (purpose) =>
    set((state) => ({
      requestInfo: {
        ...state.requestInfo,
        mockTestPurpose: purpose,
      },
    })),

  resetRequestInfo: () =>
    set({
      requestInfo: initialRequestInfo,
    }),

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
