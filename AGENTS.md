# HY-fluency 작업 규칙 (AI 코딩 도구 공통)

이 파일은 Claude Code(`CLAUDE.md`가 불러옴)와 Antigravity가 함께 읽는 공통 규칙이다.
규칙을 바꿀 때는 이 파일만 고친다.

## 대화 방식

- 항상 한국어로 답한다. 사용자는 코딩을 처음 해보는 대학생이다.
- 전문 용어는 처음 나올 때 쉬운 말로 한 번 풀어준다.
- 무엇을 바꿀지 먼저 짧게 말하고, 끝나면 바꾼 파일과 확인 방법을 알려준다.
- 요청받은 범위만 고친다. 범위 밖이 같이 바뀌어야 하면 먼저 묻는다.

## 프로젝트 배경

- 한양대 「Studies in English Phonetics」 팀 프로젝트. 대상은 해외 거주 경험이 없는 중3~고1 한국인 학습자.
- 발음 초점: 단어 강세, 문장 리듬, 연결 발음 (모델 발음은 미국 영어).
- 화면: 하단 탭 4개 = 학습 지도(디딤돌 6단계, 단계마다 ①듣고 발견하기 ②원리 이해하기 ③녹음·비교 ④새 문장에 적용) / 쇼츠 / 발음 사전 / 리그. 그 밖에 나의 학습 기록 팝업, 교사 노트.
- 포인트는 발음 점수가 아니라 활동 보상이다: 출석 +10, 단원 첫 완료 +50, 재도전 +15(하루 3회).
- 피드백의 기준은 원어민성이 아니라 이해가능성(intelligibility)이다. 점수를 "원어민 같다"로 표현하지 않는다.
- 기말 평가에서 특히 보는 것: 시연 안정성, 음성 분석·AI 피드백, 스토리보드와 실제 프로그램의 일치.

## 파일 구조

| 경로 | 내용 |
|---|---|
| `public/index.html` | 페이지 뼈대 |
| `public/app.css` | 디자인 (색은 `:root` 변수) |
| `public/app.js` | 화면과 기능 전부. 데이터: `const lessons`, `const clips`, `const ipaData`. 화면: `function home`, `curriculum`, `ipaPage`, `league`, `teacher`, `openLesson`, `clipModal`, `analyze` |
| `public/articulation/`, `public/*.png`, `public/*.jpeg` | 그림. 사용자가 요청하지 않으면 바꾸지 않는다 |
| `server/assessment.mjs` | Azure 발음 평가 호출 |
| `netlify/functions/` | `/api/assess`, `/api/config` 서버 함수 |

## Git 규칙

- `main`에 직접 커밋하거나 푸시하지 않는다. 작업마다 `이름/작업내용` 브랜치를 만들고 Pull Request로 합친다.
- 작업을 시작할 때 `main`을 최신으로 받은 뒤 브랜치를 만든다.
- 한 PR에는 한 가지 작업만 담는다.
- 커밋 전에 `npm run format`과 `npm run check`를 실행하고, 둘 다 통과해야 커밋한다.
- 커밋 메시지와 PR 설명은 한국어로, 무엇을 왜 바꿨는지 쓴다. PR 양식(`.github/pull_request_template.md`)을 채운다.
- 사용자가 확인하기 전에는 PR을 merge하지 않는다.

## 절대 하지 않을 것

- Azure 키 등 비밀 값은 Netlify 환경 변수(범위에 Functions 포함)로만 넣는다. 코드·커밋·채팅·.env 파일에는 넣지 않는다.
- 2026-12-30에 Azure Portal에서 키를 재생성해 기존 키를 무효로 만든다.
- `.env` 파일을 읽거나 출력하지 않는다.
- 다른 담당 구역의 코드를 말없이 고치지 않는다. 담당 구역은 `CONTRIBUTING.md`를 따른다.
- 유튜브 영상 등 외부 콘텐츠를 다운로드해 저장소에 넣지 않는다. 영상은 공식 임베드 주소(`https://www.youtube.com/embed/영상ID`)로만 넣는다.

## 화면 확인 방법

- `npm run dev`로 로컬 서버를 띄우고 `http://localhost:8000`에서 확인한다.
- 화면을 바꾸는 작업은 바꾸기 전과 후의 모습을 확인하고, PR 설명에 어느 화면이 어떻게 바뀌었는지 적는다.
- 로컬에서는 자동 발음 평가가 꺼져 있는 것이 정상이다. 평가는 Netlify 배포 주소에서만 켜진다.
