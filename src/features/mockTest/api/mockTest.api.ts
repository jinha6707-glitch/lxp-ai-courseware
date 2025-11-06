import { LectureRangeResponse, RangeFileResponse } from '../types/mockTest';
import { lectureRangeMap, rangeFileMap } from '../constants';

/**
 * 강의 선택 시 범위 옵션 가져오기 (더미 데이터)
 */
export const getLectureRanges = async (
  lectureId: string,
): Promise<LectureRangeResponse> => {
  // 더미 데이터 사용
  const ranges = lectureRangeMap[lectureId] || [];

  // 실제 API 호출 (주석 처리)
  // const headers = await getCommonHeaders();
  // const response = await axios.get(
  //   `${process.env.REACT_PUBLIC_BACK_API_URL}/mock-test/lectures/${lectureId}/ranges`,
  //   {
  //     headers: headers as AxiosHeaders,
  //   },
  // );
  // if (!response.data.success) {
  //   throw new Error(
  //     response.data.message || '범위 옵션을 가져오는데 실패했습니다.',
  //   );
  // }
  // return response.data.data;

  // 더미 데이터 반환 (API 호출 시뮬레이션을 위한 지연)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ranges });
    }, 300);
  });
};

/**
 * 범위 선택 시 파일 목록 가져오기 (더미 데이터)
 */
export const getRangeFiles = async (
  lectureId: string,
  rangeStart: string,
  rangeEnd: string,
): Promise<RangeFileResponse> => {
  // 더미 데이터 사용
  const key = `${lectureId}-${rangeStart}-${rangeEnd}`;
  const files = rangeFileMap[key] || [];

  // 실제 API 호출 (주석 처리)
  // const headers = await getCommonHeaders();
  // const response = await axios.get(
  //   `${process.env.REACT_PUBLIC_BACK_API_URL}/mock-test/lectures/${lectureId}/files`,
  //   {
  //     headers: headers as AxiosHeaders,
  //     params: {
  //       range_start: rangeStart,
  //       range_end: rangeEnd,
  //     },
  //   },
  // );
  // if (!response.data.success) {
  //   throw new Error(
  //     response.data.message || '파일 목록을 가져오는데 실패했습니다.',
  //   );
  // }
  // return response.data.data;

  // 더미 데이터 반환 (API 호출 시뮬레이션을 위한 지연)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ files });
    }, 300);
  });
};
