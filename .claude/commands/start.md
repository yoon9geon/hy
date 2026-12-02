---
description: main을 최신으로 받고 새 작업 브랜치를 만든다
argument-hint: 작업 내용 (예: 메인 UI 정돈)
---
새 작업을 시작한다. 작업 내용: $ARGUMENTS

1. `git status`로 저장 안 된 변경이 있는지 확인한다. 있으면 멈추고 사용자에게 어떻게 할지 묻는다.
2. `git switch main` 후 `git pull`로 최신 코드를 받는다.
3. 작업 내용을 짧은 영어 소문자-하이픈 이름으로 바꿔 브랜치를 만든다. 형식: `이름/작업명` (이름은 `git config user.name`이나 사용자에게 물어서 정한다). 예: `yoongeon/main-ui-polish`
4. `TASKS.md`에서 이 작업과 관련된 항목을 찾아 보여준다.
5. 어떤 파일의 어느 부분을 고치게 될지 짧은 계획을 보여주고, 사용자가 확인하면 시작한다.
