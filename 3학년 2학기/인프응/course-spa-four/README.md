# 강좌 안내 SPA

첨부 강의 그림에 맞춰 만든 React Router v7 예제입니다. Node.js 22.12 이상에서 실행할 수 있습니다.

```bash
npm ci
npm run dev
```

터미널에 표시된 로컬 주소를 열면 됩니다. `npm run build`로 배포용 파일을 생성할 수 있습니다.

| URL | 화면 |
| --- | --- |
| `/` | 홈 |
| `/courses` | 강좌 목록 |
| `/courses/react` | React 기초 |
| `/courses/javascript` | JavaScript 입문 |
| `/about` | 소개 |

- `src/App.jsx`에 공통 메뉴와 경로를 선언합니다.
- `src/pages/`의 파일에 각 화면을 따로 작성합니다.
- `src/courses.js`에서 강좌 제목과 학습 주제를 편집할 수 있습니다.
- 두 강좌에 동일한 상세 컴포넌트를 사용합니다. 이 컴포넌트는 `useParams()`로 `/courses/:courseId`의 ID를 읽습니다.

개발 서버 외의 웹 서버에 배포할 때는 앱 URL에 직접 접속해도 `index.html`이 제공되게 서버에 SPA 경로 처리를 설정합니다.
