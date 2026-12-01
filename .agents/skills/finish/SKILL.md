---
name: finish
description: 작업을 마무리할 때 쓴다. 포맷·검사 후 커밋하고 푸시해서 Pull Request를 만든다. 사용법은 `/finish`
---

# 작업 마무리

지금 브랜치의 작업을 마무리한다.

1. 현재 브랜치가 `main`이면 멈추고 사용자에게 알린다. main에는 직접 커밋하지 않는다.
2. `npm run format`, `npm run check`를 실행한다. check가 실패하면 원인을 고치고 사용자에게 설명한다.
3. `git status`와 `git diff --stat`으로 바뀐 파일 목록을 보여준다. 코드가 아닌 파일(도구 설정, 임시 파일, `.env`)이 섞여 있으면 커밋에서 뺀다.
4. 무엇을 왜 바꿨는지 한국어 커밋 메시지를 쓰고 커밋한다.
5. `git push -u origin 브랜치이름`으로 올린다.
6. `.github/pull_request_template.md` 양식을 채워 Pull Request를 만든다 (`gh pr create`를 쓸 수 있으면 사용, 아니면 GitHub 웹에서 만드는 방법을 안내).
7. PR 주소와, 다른 담당자가 확인할 화면을 사용자에게 알린다. merge는 하지 않는다.
