# Antigravity 전용

공통 규칙은 `AGENTS.md`에 있고 Antigravity가 함께 읽는다. 이 파일에는 Antigravity에만 필요한 내용을 둔다.
공통 규칙을 바꿀 때는 `AGENTS.md`만 고친다.

- 큰 작업(여러 파일, 디자인 정리)은 바로 고치지 말고 계획부터 보여주고 확인을 받는다.
- 반복 작업은 다음 명령을 쓴다.
  - `/start 작업내용`: main 최신화 후 작업 브랜치 만들기
  - `/finish`: 포맷·검사 → 커밋 → 푸시 → PR 만들기
- 할 일 목록은 `TASKS.md`와 GitHub Issues에 있다. 작업이 끝나면 해당 항목을 체크한다.
- `.claude/` 폴더는 Claude Code용 설정이라 고치지 않는다.
- 같은 브랜치에서 Claude Code와 Antigravity를 동시에 쓰지 않는다. 브랜치 하나에는 도구 하나만 쓴다.
