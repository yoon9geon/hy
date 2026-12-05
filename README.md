# HY-fluency

> **팀원 필독**: 코드를 고치기 전에 [CONTRIBUTING.md](CONTRIBUTING.md)(협업 방법)와 [TASKS.md](TASKS.md)(할 일 목록)를 먼저 보세요.
> main에 직접 올리지 말고 branch → Pull Request → merge 순서로 작업합니다.

참고 이미지의 크레용 동화책 분위기를 반영한 UI입니다. 홈은 6단계 학습 카드가 차례로 놓인 "나의 발음 캠퍼스"이며, 쇼츠·발음 사전·리그도 같은 종이·파스텔 테마로 구성했습니다. 2026-11-16 동화책 UI 수정본입니다. 캠퍼스 배경은 사용자 참고 이미지를 바탕으로 생성한 삽화입니다.

하이리온과 함께하는 영어 발음 학습 웹앱. HTML/CSS/JavaScript로 구성되어 있으며 별도 프런트엔드 빌드나 라이브러리 설치가 필요하지 않습니다.

## GitHub → Netlify 배포 (권장)

1. GitHub에 새 저장소를 만듭니다.
2. 이 `github-source` 폴더 **안의 파일과 폴더**를 저장소 최상위에 업로드합니다. 최상위에 `netlify.toml`, `package.json`, `public`, `netlify`, `server`가 보여야 합니다. ZIP 파일 자체를 업로드하지 마세요.
3. Netlify에서 GitHub 저장소를 연결하여 새 프로젝트를 만듭니다.
4. Base directory는 비워 두고, Build command도 비워 두며, Publish directory는 `public`으로 설정합니다. Functions directory는 `netlify/functions`입니다. netlify.toml에도 같은 설정이 들어 있습니다.
5. 배포가 끝나면 생성된 HTTPS 주소를 엽니다.

기존 ChatGPT 사이트와 별도로 배포되며, 이 소스에는 ChatGPT 로그인 기능이 없습니다. 방문자 접근은 Netlify 설정을 따릅니다.

## 가장 간단한 Netlify 수동 배포

함께 제공된 `netlify-drop.zip`을 압축 해제하고, 그 안의 `index.html`이 들어 있는 폴더를 Netlify Drop에 올리세요. 이 방식은 서버 함수 없이 화면·학습·녹음 기능을 시연하는 버전입니다. 자동 발음 평가는 연결되지 않습니다.

## Azure 발음 평가 (선택)

GitHub 연동 버전을 사용하세요. Netlify의 서버 함수용 환경 변수에 `AZURE_SPEECH_KEY`와 `AZURE_SPEECH_REGION`을 설정한 뒤 재배포합니다. `.env.example`은 변수 이름만 설명하며 실제 키를 포함하지 않습니다. 실제 키를 GitHub나 `public` 폴더에 올리지 마세요.

연결 상태: `/api/config`에서 `assessmentEnabled`가 true이면 프런트엔드에서 연결됨으로 표시합니다. 실제 서비스 동작 여부는 유효한 키로 녹음 분석을 요청해 확인해야 합니다. 유료 Azure 계정으로 실제 호출한 검증은 진행하지 않았습니다.

사용자가 자동 분석을 누를 때에만 녹음이 서버 함수를 거쳐 Azure로 전송됩니다. 생성형 AI 실시간 문장 생성은 구현되어 있지 않으며, 상황별 문장은 교사 작성 예시입니다.

## 포함된 기능 및 시연 범위

- 학습 / 쇼츠형 피드 전환, 6단계 커리큘럼, 듣기 문제, IPA 검색과 복습
- 브라우저 모델 음성, 마이크 녹음·재생·다운로드 (HTTPS 및 마이크 허용 필요)
- 출석 보상, 학습 포인트, 학습 완료 기록, 구조적인 교사 역할 피드백 노트
- 진도와 노트는 각 방문자의 브라우저에 저장됩니다. 여러 기기·팀원 간 공유되거나 교사 계정과 연동되지 않습니다.
- 기존 ChatGPT 사이트의 진도는 새 Netlify 주소로 이전되지 않습니다.
- 리그 상대는 명시된 샘플 참가자이며 실제 다중 사용자 순위가 아닙니다.
- 조음 자료는 단순화된 설명 모형이며 정밀 3D 모델이 아닙니다.
- 쇼츠는 자체 구성한 학습 장면이며 실제 유튜브 영상은 아닙니다.
- 알림은 앱 내부 알림이며 백그라운드 푸시가 아닙니다.
- 자동 분석이 연결되지 않으면 가짜 점수를 생성하지 않습니다.
- 하이리온 그림은 사용자 제공 팀프로젝트 PDF에서 가져온 자료입니다. 이미지 사용 권한은 별도 부여되지 않습니다.

## 파일 구조

`public/`: 실제 공개되는 웹페이지와 이미지

`netlify/functions/`: 설정 확인 및 발음 평가용 서버 함수

`server/assessment.mjs`: Azure 요청 처리 (비밀 키는 서버에서만 참조)

`netlify.toml`: Netlify 배포 설정

`npm run check`: JavaScript 문법 검사

## 공식 배포 문서

- https://docs.netlify.com/deploy/create-deploys/
- https://docs.netlify.com/build/functions/configuration/
- https://docs.netlify.com/build/functions/api/


## 2026-11-17 조음 그림 교체
발음 사전의 9개 카드 및 상세 설명, 첫 소리 구별 단원의 조음 자료를 팀프로젝트(3).pdf 1~9페이지의 원본 그림으로 교체했습니다. 그림 파일은 public/articulation/에 있으며 재생성하거나 그림의 내용을 수정하지 않았습니다.
