# Cursor + Figma MCP 서버 연동 가이드

이 가이드는 Cursor IDE에 Figma Dev Mode MCP 서버를 연결하여 디자인을 코드로 변환하는 방법을 안내합니다.

## 📋 목차

1. [사전 요구사항](#사전-요구사항)
2. [Figma Dev Mode MCP 서버 활성화](#1-figma-dev-mode-mcp-서버-활성화)
3. [Cursor에서 MCP 서버 설정](#2-cursor에서-mcp-서버-설정)
4. [연동 확인 및 사용 방법](#3-연동-확인-및-사용-방법)
5. [문제 해결](#문제-해결)

---

## 사전 요구사항

- ✅ Figma 데스크톱 앱 설치 및 최신 버전으로 업데이트
- ✅ Cursor IDE 설치 및 최신 버전으로 업데이트
- ✅ 활성화된 Figma 계정 (무료 계정도 가능)

---

## 1. Figma Dev Mode MCP 서버 활성화

### Step 1: Figma 데스크톱 앱 실행

1. Figma 데스크톱 앱을 열고 로그인합니다.
2. 최신 버전인지 확인합니다 (자동 업데이트 또는 수동 업데이트).

### Step 2: Dev Mode로 전환

1. Figma에서 디자인 파일을 열거나 새로 생성합니다.
2. **캔버스에서 아무것도 선택하지 않은 상태**로 만들기 (빈 공간 클릭)
3. 툴바 상단의 **`Dev Mode`** 토글 스위치를 클릭하여 Dev Mode로 전환합니다.
   - 또는 `Shift + D` 단축키 사용

### Step 3: MCP 서버 활성화

1. Dev Mode로 전환하면 오른쪽 사이드바에 **`MCP Server`** 섹션이 나타납니다.
2. **`Enable MCP Server`** 또는 **`Start MCP Server`** 버튼을 클릭합니다.
3. 서버가 활성화되면 화면 하단에 알림이 나타납니다.

### Step 4: 서버 URL 복사 ⭐ 중요

1. 오른쪽 사이드바의 MCP Server 섹션에서 **`Copy URL`** 버튼을 클릭합니다.
2. 또는 화면 하단 알림에서 URL을 복사할 수 있습니다.
3. 복사된 URL을 저장해두세요 (일반적으로 `http://127.0.0.1:3845/mcp` 또는 `http://127.0.0.1:3845/sse`)

⚠️ **참고**:

- URL은 Figma 앱이 실행 중일 때만 유효합니다.
- 앱을 재시작하면 URL이 변경될 수 있으니 필요시 다시 복사하세요.

---

## 2. Cursor에서 MCP 서버 설정

### 방법 A: UI를 통한 설정 (가장 쉬운 방법) ⭐ 권장

#### Step 1: Cursor 설정 열기

1. Cursor IDE를 실행합니다.
2. **명령 팔레트** 열기:
   - **macOS**: `Shift + Cmd + P`
   - **Windows/Linux**: `Shift + Ctrl + P`
3. `"MCP"` 또는 `"Cursor: Open MCP Settings"` 입력 후 선택
4. 또는 메뉴에서 직접:
   - **macOS**: `Cursor` → `Settings` → `MCP`
   - **Windows/Linux**: `File` → `Preferences` → `Settings` → `MCP`

#### Step 2: MCP 서버 추가

1. MCP 설정 페이지에서 **`Add MCP Server`** 또는 **`+`** 버튼 클릭
2. 다음 정보 입력:
   - **Server Name**: `figma-desktop`
   - **Server Type**: `HTTP` 또는 `URL` 선택
   - **Server URL**: `http://127.0.0.1:3845/mcp`
     - ⚠️ Figma 앱 하단에 표시된 실제 URL을 사용하세요
     - 일반적으로 `http://127.0.0.1:3845/mcp` 또는 `http://127.0.0.1:3845/sse`

#### Step 3: 연결 확인

- 설정 저장 후 서버 이름 옆에 **녹색 점** 또는 **연결 상태 아이콘**이 나타나면 성공입니다.
- 연결이 안되면 다음 단계로 진행하세요.

---

### 방법 B: 설정 파일 직접 수정 (고급 사용자)

#### Step 1: 설정 파일 위치 찾기

Cursor의 MCP 설정 파일은 다음 위치에 있습니다:

**macOS:**

```bash
~/Library/Application Support/Cursor/User/settings.json
```

또는 명령 팔레트에서:

1. `Cmd + Shift + P` → `"Preferences: Open User Settings (JSON)"`
2. 설정 파일이 열립니다.

#### Step 2: MCP 설정 추가

설정 JSON 파일에 다음을 추가합니다:

**옵션 1: Figma Dev Mode 서버 (가장 간단) ⭐ 추천**

```json
{
  "mcpServers": {
    "figma-desktop": {
      "url": "http://127.0.0.1:3845/mcp"
    }
  }
}
```

**옵션 2: SSE 프로토콜 사용**

```json
{
  "mcpServers": {
    "figma-dev-mode": {
      "url": "http://127.0.0.1:3845/sse"
    }
  }
}
```

**옵션 3: Figma API 서버 (더 많은 기능, 토큰 필요)**

```json
{
  "mcpServers": {
    "figma-api": {
      "command": "npx",
      "args": ["-y", "@figma/mcp-server-figma"],
      "env": {
        "FIGMA_ACCESS_TOKEN": "fig-여기에-토큰-입력"
      }
    }
  }
}
```

#### Step 3: 파일 저장 및 재시작

1. 파일 저장 (`Cmd/Ctrl + S`)
2. **Cursor를 완전히 종료** (중요!)
3. Cursor를 다시 실행합니다.

---

### Figma Personal Access Token 생성 (옵션 3 사용 시만 필요)

만약 **옵션 3** (`@figma/mcp-server-figma`) 패키지를 사용하는 경우에만 필요합니다:

1. Figma 웹사이트에 로그인: https://www.figma.com
2. 우측 상단 프로필 아이콘 → **`Settings`** 클릭
3. 왼쪽 메뉴에서 **`Personal access tokens`** 선택
4. **`Create new token`** 또는 **`+ New`** 버튼 클릭
5. 토큰 이름 입력 (예: "Cursor MCP Integration")
6. 토큰 생성 후 **즉시 복사** (한 번만 표시됨!)
7. 복사한 토큰을 위 JSON의 `FIGMA_ACCESS_TOKEN` 값에 붙여넣기

⚠️ **보안 주의사항**:

- 토큰을 코드나 공개 저장소에 커밋하지 마세요
- 환경 변수나 비밀 관리 도구를 사용하는 것이 좋습니다

---

## 3. 연동 확인 및 사용 방법

### Step 1: 연결 확인

1. Cursor를 재시작한 후, 채팅창에서 다음을 시도합니다:
   ```
   @figma 도움말을 보여줘
   ```
2. MCP 서버가 연결되어 있다면 Figma 관련 도구 목록이 표시됩니다.

### Step 2: Figma 프레임 링크 복사

1. Figma에서 변환하려는 프레임 또는 컴포넌트를 선택합니다.
2. 우클릭하여 **`Copy/Paste as`** → **`Copy link to selection`** 선택
3. 또는 `Cmd/Ctrl + L` 단축키 사용

### Step 3: Cursor에서 코드 생성 요청

1. Cursor의 채팅창에 복사한 Figma 링크를 붙여넣습니다.
2. 요청 예시:
   ```
   이 Figma 프레임을 React 컴포넌트로 변환해줘:
   [Figma 링크 붙여넣기]
   ```
3. 또는:
   ```
   @figma [링크] 이 디자인을 Tailwind CSS를 사용한 반응형 웹 컴포넌트로 만들어줘
   ```

### Step 4: 코드 생성 실행

- Cursor가 `get_code` 실행 여부를 물어보면 **`Run`** 또는 **`Allow`**를 클릭합니다.
- 코드가 생성되면 프로젝트에 추가할 수 있습니다.

---

## 4. 고급 사용법

### Figma 파일에서 특정 요소 가져오기

```
@figma [Figma 파일 링크]에서 버튼 컴포넌트의 색상 값을 추출해줘
```

### 디자인 토큰 추출

```
@figma [링크]의 디자인 토큰(색상, 타이포그래피, 간격)을 CSS 변수로 변환해줘
```

### 반응형 컴포넌트 생성

```
@figma [링크]를 모바일, 태블릿, 데스크톱 반응형 React 컴포넌트로 만들어줘
```

---

## 문제 해결

### ❌ "MCP server not found" 오류

**해결책:**

1. Figma 데스크톱 앱이 실행 중인지 확인
2. Dev Mode MCP 서버가 활성화되어 있는지 확인
3. Cursor 설정 파일의 JSON 문법이 올바른지 확인
4. Cursor를 완전히 종료하고 재시작

### ❌ "Connection refused" 오류

**해결책:**

1. 방화벽이 `localhost:3845` 포트를 차단하지 않는지 확인
2. 다른 프로그램이 해당 포트를 사용하고 있는지 확인:

   ```bash
   # macOS/Linux
   lsof -i :3845

   # Windows
   netstat -ano | findstr :3845
   ```

3. Figma 앱을 재시작하고 Dev Mode 서버를 다시 활성화

### ❌ "Invalid token" 오류

**해결책:**

1. Figma Personal Access Token이 만료되었을 수 있습니다
2. 새 토큰을 생성하고 설정 파일을 업데이트
3. 토큰에 올바른 권한이 있는지 확인

### ❌ MCP Tools 메뉴가 보이지 않음

**해결책:**

1. Cursor를 최신 버전으로 업데이트
2. Settings → Features에서 MCP 기능이 활성화되어 있는지 확인
3. Cursor 베타 또는 프리뷰 버전 사용 시 안정 버전으로 변경 시도

---

## 추가 리소스

- [Figma Dev Mode MCP 문서](https://help.figma.com/hc/en-us/articles/32132100833559-Dev-Mode-MCP-Server)
- [Cursor MCP 설정 문서](https://docs.cursor.com)
- [Figma API 문서](https://www.figma.com/developers/api)

---

## 팁 💡

1. **프레임 이름 명확하게**: Figma에서 프레임과 컴포넌트에 의미있는 이름을 지으면 코드 생성이 더 정확해집니다.
2. **Auto Layout 활용**: Figma의 Auto Layout을 사용하면 더 나은 반응형 코드가 생성됩니다.
3. **디자인 토큰 정리**: 색상, 타이포그래피, 간격을 디자인 토큰으로 관리하면 코드 변환이 효율적입니다.
4. **정기적 업데이트**: Figma와 Cursor 모두 정기적으로 업데이트하여 최신 기능을 활용하세요.

---

작성일: 2024
마지막 업데이트: 2024
