# 🤝 공동 개발 가이드 (Collaboration Guide)

이 문서는 **onnuriCare_client** 프로젝트의 공동 개발을 위한 절차와 규칙을 설명합니다.

---

## 1. GitHub 저장소 권한 부여 (초대)

팀원이 코드를 푸시하거나 Pull Request를 관리하려면 리파지토리에 초대되어야 합니다.

1.  GitHub 저장소 페이지 상단의 **Settings** 탭을 클릭합니다.
2.  왼쪽 메뉴에서 **Collaborators**를 선택합니다.
3.  **Add people** 버튼을 누릅니다.
4.  팀원의 **GitHub ID** 또는 **Email**을 검색하여 초대장을 보냅니다.
5.  팀원이 이메일 또는 GitHub 알림을 통해 수락하면 권한이 활성화됩니다.

---

## 2. 개발 환경 설정 (Local Setup)

팀원이 자신의 컴퓨터에 프로젝트를 복제하고 실행하는 방법입니다.

```bash
# 1. 프로젝트 복제
git clone https://github.com/minsu0330/onnuriCare_client.git
cd onnuriCare_client

# 2. 의존성 설치
npm install

# 3. 개발 서버 실행
npm run dev
```

---

## 3. 개발 방식 및 협업 도구 (Git Flow)

안정적인 개발을 위해 `main` 브랜치에 직접 푸시하지 않고, 기능을 나누어 개발하는 것을 권장합니다.

### 📝 작업 흐름 (Workflow)

1.  **브랜치 생성**: 새로운 기능을 만들 때마다 브랜치를 만드세요.
    *   `feature/login`, `feature/registration-form` 등
    ```bash
    git checkout -b feature/기능이름
    ```
2.  **작업 및 커밋**:
    ```bash
    git add .
    git commit -m "feat: 간병인 등록 서버 액션 추가"
    ```
3.  **원격에 푸시**:
    ```bash
    git push origin feature/기능이름
    ```
4.  **Pull Request (PR) 생성**:
    *   GitHub 페이지에서 `Compare & pull request` 버튼을 눌러 `main` 브랜치로 합쳐달라고 요청합니다.
    *   코드 리뷰를 거친 후 승인되면 `Merge` 합니다.

---

## 4. 코딩 규칙 (Conventions)

*   **브랜치 이름**: `feature/`, `fix/`, `refactor/` 접두사를 사용합니다.
*   **커밋 메시지**: 무엇을 변경했는지 명확하게 적습니다. (예: `feat:`, `fix:`, `docs:`)
*   **파일 구조**:
    *   `src/app`: 페이지 및 라우팅
    *   `src/components`: 재사용 가능한 UI 컴포넌트
    *   `src/app/actions`: 서버 측 로직 (Server Actions)
    *   `src/lib`: 설정 및 스키마 (zod 등)

---

## 5. 문의 사항

작업 중 궁금한 점이 있다면 GitHub **Issues** 탭을 활용하거나 팀원에게 직접 문의하세요.
