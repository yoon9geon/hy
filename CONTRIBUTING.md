# 팀 협업 가이드 (사이트 수정 담당 2명용)

GitHub를 처음 써도 따라 할 수 있도록 **GitHub Desktop** 기준으로 적었습니다.
명령어(터미널)를 쓰는 사람은 맨 아래 "명령어 버전"을 보세요.

## 처음 한 번만

1. [GitHub Desktop](https://desktop.github.com/)을 설치하고 GitHub 계정으로 로그인합니다.
2. 저장소 관리자가 **Settings → Collaborators → Add people**로 팀원을 초대합니다.
   초대받은 사람은 메일이나 GitHub 알림에서 수락합니다.
3. GitHub Desktop에서 **File → Clone repository**로 저장소를 내 컴퓨터에 받습니다.

## 작업할 때마다 (이 순서를 지키면 충돌이 거의 안 납니다)

1. **최신 코드 받기**: 상단의 `Current branch`가 `main`인지 확인하고 **Fetch origin → Pull origin**.
2. **내 작업용 가지(branch) 만들기**: `Current branch → New branch`.
   이름 규칙: `담당이름/작업내용` 예) `yoongeon/shorts-youtube`, `jiwoo/quiz-items`
3. **코드 수정**: VS Code 등으로 파일을 고칩니다. 수정 내용은 GitHub Desktop 왼쪽에 바로 보입니다.
4. **저장(commit)**: 왼쪽 아래 Summary에 무엇을 바꿨는지 한 줄로 적고 **Commit**.
   예) `쇼츠 카페 장면에 유튜브 영상 연결`
5. **올리기(push)**: **Push origin**.
6. **합치기 요청(Pull Request)**: **Create Pull Request** → GitHub 웹에서 내용 확인 후 생성.
7. **다른 팀원이 확인 후 Merge**: 내가 만든 PR은 가능하면 다른 사람이 보고 합칩니다.
   Netlify가 연결돼 있으면 PR마다 **미리보기 주소(Deploy Preview)**가 생기니, 거기서 화면을 확인하고 합치세요.
8. 합친 뒤에는 다시 1번(main으로 돌아가 Pull)부터 시작합니다.

## 규칙 5가지

1. **main에 직접 commit하지 않기.** 항상 branch → PR → merge.
2. **작업 시작 전 무조건 Pull.** 오래된 코드 위에서 작업하면 충돌이 납니다.
3. **PR은 작게.** 기능 하나당 PR 하나. 하루 넘게 PR을 열어두지 않기.
4. **Azure 키 등 비밀번호는 절대 커밋하지 않기.** 키는 Netlify 환경 변수에만 넣습니다 (`.env.example` 참고).
5. **같은 부분을 동시에 고치지 않기.** 아래 담당 구역을 지키고, 구역 밖을 고칠 때는 단톡에 먼저 말하기.

## 담당 구역

`public/app.js` 한 파일을 둘이 같이 고치므로, 함수 단위로 구역을 나눕니다.
(VS Code에서 `Ctrl/Cmd + F`로 아래 이름을 검색하면 바로 찾을 수 있습니다.)

| 담당 | 주로 고치는 곳 | 파일 |
|---|---|---|
| A: 학습 지도·콘텐츠 | `const lessons`(단원 문장·퀴즈), `const ipaData`(발음 사전), `function home`, `function openLesson`, `function ipaPage` | `public/app.js`, `public/articulation/` |
| B: 쇼츠·Azure·배포 | `const clips`(쇼츠 장면), `function curriculum`, `function clipModal`, `function analyze` | `public/app.js`, `server/`, `netlify/`, `netlify.toml` |
| 같이 (먼저 말하고) | 디자인 | `public/app.css`, `public/index.html` |

## Claude Code로 작업할 때

저장소에 Claude Code용 설정이 들어 있어서, 폴더를 열기만 하면 규칙이 자동으로 적용됩니다.

- `AGENTS.md`: AI 도구 공통 규칙 (Claude Code와 Antigravity가 같이 읽음). 규칙을 바꿀 땐 이 파일만 고칩니다.
- `CLAUDE.md`: Claude Code가 세션 시작 때 읽는 파일. `AGENTS.md`를 불러옵니다.
- `.claude/commands/`: 자주 쓰는 명령
  - `/start 작업내용` → main 최신화 + 작업 브랜치 만들기
  - `/finish` → 포맷·검사 → 커밋 → 푸시 → PR 만들기
- `.claude/settings.json`: `.env` 읽기, main 직접 푸시, 강제 푸시를 막아둔 공용 설정

**하루 작업 흐름**

1. Claude 데스크톱 앱 → Code 탭 → 이 저장소 폴더 열기
2. `/start 메인 UI 정돈`
3. 큰 작업이면 권한 모드를 Plan으로 두고 계획 먼저 확인
4. 수정 → `npm run dev`로 `http://localhost:8000`에서 화면 확인
5. `/finish` → PR이 만들어지면 다른 담당자에게 확인 요청

**Antigravity를 같이 쓸 때**: 한 브랜치에는 도구 하나만 씁니다. 진행 상황은 PR 설명이나 `TASKS.md`에 적어서 다른 도구로 넘어가도 이어갈 수 있게 합니다.

## 커밋 전에 확인

- `npm run check` : 문법 오류 검사 (Node.js 22 이상 필요)
- `npm run format` : 줄바꿈 자동 정리. 코드를 한 줄로 길게 쓰면 충돌이 잘 나니, PR 전에 한 번 돌려주세요.
- 화면 확인: `npm run dev` 실행 후 `http://localhost:8000` 접속
  (자동 발음 평가는 Netlify 배포 주소에서만 동작합니다.)

## 충돌(conflict)이 났을 때

1. 당황하지 말고 GitHub Desktop의 안내대로 충돌 파일을 VS Code로 엽니다.
2. `<<<<<<<`, `=======`, `>>>>>>>` 사이에서 남길 코드를 고르고 표시 줄을 지웁니다.
   VS Code의 **Accept Current / Accept Incoming / Accept Both** 버튼을 써도 됩니다.
3. 저장 → commit → push. 모르겠으면 그 PR은 두고 단톡에 공유합니다.

## 명령어 버전

```bash
git switch main && git pull
git switch -c yoongeon/shorts-youtube
# 수정
npm run format && npm run check
git add -A && git commit -m "쇼츠 카페 장면에 유튜브 영상 연결"
git push -u origin yoongeon/shorts-youtube
# GitHub 웹에서 Pull Request 생성
```

## Antigravity로 작업할 때

Antigravity도 폴더를 열기만 하면 같은 규칙이 적용됩니다.

- `AGENTS.md`: 공통 규칙. Antigravity가 자동으로 읽습니다.
- `GEMINI.md`: Antigravity 전용 추가 규칙 (계획 먼저, 도구 하나당 브랜치 하나)
- `.agents/skills/`: 자주 쓰는 명령. 채팅창에서 `/이름`으로 부르면 됩니다.
  - `/start 작업내용` → main 최신화 + 작업 브랜치 만들기
  - `/finish` → 포맷·검사 → 커밋 → 푸시 → PR 만들기

**주의**: 같은 브랜치에서 Claude Code와 Antigravity를 번갈아 쓰지 마세요. 브랜치 하나에는 도구 하나만 씁니다.
