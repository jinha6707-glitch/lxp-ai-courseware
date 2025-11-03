import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// 테스트용 QueryClient 생성
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

// 커스텀 렌더 함수
interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  queryClient?: QueryClient;
}

export function renderWithProviders(
  ui: ReactElement,
  {
    queryClient = createTestQueryClient(),
    ...renderOptions
  }: CustomRenderOptions = {},
) {
  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  }

  return {
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
    queryClient,
  };
}

// 테스트용 mock 데이터
export const mockData = {
  users: [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  ],
  posts: [
    { id: 1, title: 'First Post', content: 'This is the first post' },
    { id: 2, title: 'Second Post', content: 'This is the second post' },
  ],
};

// 테스트용 API mock
export const mockApi = {
  getUsers: jest.fn().mockResolvedValue(mockData.users),
  getPosts: jest.fn().mockResolvedValue(mockData.posts),
  createUser: jest.fn().mockResolvedValue({ id: 3, name: 'New User' }),
};

// 재사용 가능한 테스트 헬퍼들
export const testHelpers = {
  // 비동기 작업 대기
  waitFor: (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),

  // 랜덤 문자열 생성
  randomString: (length: number = 10) =>
    Math.random()
      .toString(36)
      .substring(2, length + 2),

  // 랜덤 이메일 생성
  randomEmail: () =>
    `test-${Math.random().toString(36).substring(7)}@example.com`,

  // 랜덤 숫자 생성
  randomNumber: (min: number = 1, max: number = 100) =>
    Math.floor(Math.random() * (max - min + 1)) + min,
};

// 테스트 시나리오 빌더
export class TestScenarioBuilder {
  private scenario: any = {};

  withUser(user: any) {
    this.scenario.user = user;
    return this;
  }

  withData(data: any) {
    this.scenario.data = data;
    return this;
  }

  withMock(mockFn: jest.Mock) {
    this.scenario.mock = mockFn;
    return this;
  }

  build() {
    return this.scenario;
  }
}
