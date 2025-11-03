// 로컬 환경인지 확인하는 함수
const isLocalEnvironment = (): boolean => {
  if (typeof window === 'undefined') return false;
  return (
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.hostname === '0.0.0.0' ||
    window.location.hostname.startsWith('192.168.') ||
    window.location.hostname.startsWith('10.') ||
    window.location.hostname.startsWith('172.')
  );
};

export const getToken = () => {
  if (isLmsSite() && 'MOODLE_WSTOKEN' in window) {
    return window.MOODLE_WSTOKEN as string;
  }

  // 로컬 환경에서는 개발용 토큰 사용
  if (isLocalEnvironment()) {
    return 'suTJIJGI7zDXyNdM09ZWITUkF7kXuf45qgqyoTtIXyHY2JitP1HFwIoE5QLX87GKxHGSxir08dmrKVicyNsA6buEO9idbzlmE8Jw2TVp7XOEwba1AvEUjMsskpN0SGcNeiqxmMvUBL+wuQs/jzivFNZ8tFvmfgZMregj4oajuU+K12QG5X0gzAvLGWlolsZ/LDlowELkMm6zHbz3kS+vn1IPOiRVk7sEwOMTnxbEGZtJTpncDLOv+cAOaHRY5uQrTPJH7HfHeIpu/RjCm7DVFFLK1fVwtdG3rsEFrEc8CVjKox7nSn16NXRc/Mr20dr5';
  }
};

// 현재 URL이 softlab 사이트인지 확인하는 함수
const isLmsSite = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.location.hostname === 'csms45.moodler.kr';
};

// 공통 헤더를 생성하는 헬퍼 함수
export const getCommonHeaders = async (
  additionalHeaders: HeadersInit = {},
): Promise<HeadersInit> => {
  const token = getToken();
  const provider = isLmsSite() ? 'lms' : 'other';

  // 로컬 환경이면 www.dummy.com, 아니면 실제 host 사용
  const host =
    typeof window !== 'undefined'
      ? isLocalEnvironment()
        ? 'www.dummy.com'
        : window.location.host
      : '';

  return {
    // Ogcode: process.env.REACT_PUBLIC_OG_CODE ?? '',
    // Ogkey: process.env.REACT_PUBLIC_OG_KEY ?? '',
    ...(token && { Authorization: `bearer ${token}`, provider }),
    ...(host && { 'X-Forwarded-Host': host }),
    ...additionalHeaders,
  };
};
