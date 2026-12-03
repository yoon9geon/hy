# 할 일 목록

GitHub의 **Issues** 탭에 하나씩 옮겨 적고, 담당자(Assignees)를 지정해서 쓰면 진행 상황이 한눈에 보입니다.
PR 설명에 `Closes #이슈번호`를 적으면 합칠 때 이슈가 자동으로 닫힙니다.

## 우선순위 높음 (기말 평가 3번 "음성 분석·피드백·AI"와 직결)

- [ ] **Azure 자동 평가 켜기** (B)
  - Azure Portal에서 Speech 리소스 생성 (가격 등급 F0 무료, 월 5시간)
  - Netlify → Site configuration → Environment variables에 `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION` 입력 후 재배포
  - 배포 주소의 `/api/config`가 `{"assessmentEnabled":true}`인지 확인
  - 3~4단원 문장으로 실제 녹음 테스트 (단어 하나보다 문장이 운율 점수가 의미 있음)
- [ ] **시연 비상용 자료** (B): Azure 결과 화면 캡처 또는 짧은 녹화

## 쇼츠 (B)

- [x] `const clips`의 장면 3개에 유튜브 쇼츠 임베드 (`https://www.youtube.com/embed/영상ID`, 세로 9:16, 채널 이름 표시)
  - 카페: `LWRWHesgcIg` (Learn English with Camille, at the coffee shop) → 5단원
  - 점심 약속(원래 운동): `R-WYkrc6fHg` (Rachel's English, First Day Introductions) → 2단원
  - 주말: `gY_1hJzxe2o` (English Stories with Sema, Making Weekend Plans) → 4단원
- [x] 영상 속 대사 중 따라 말할 한 줄을 정해 장면의 연습 문장으로 연결 (카페 대사에 맞춰 5단원 예문 변경)
- [ ] 대사 구간(start·end 초)을 귀로 듣고 최종 확인 (지금 값은 자막 시점 기준)
- [x] 쇼츠 ②대화하기(장면 그림 + 말풍선 + TTS, 턴마다 정해진 문장 하나, "Sorry, what?" 되묻기)와 ③되돌아보기 — 카페 3턴, 점심·주말 2턴
- [x] ③되돌아보기에서 같은 문장을 다시 녹음하면 "지난번 → 이번" 한 줄 비교 (`changeLine` 함수)
- [ ] (선택) 단원 재도전에도 `changeLine` 연결
- [ ] 스토리보드 문구 수정: "대사 선택지 중 골라 말하기" → "등장인물의 말에 정해진 대사로 대답하기 (턴마다 발음 포인트 하나)"
- [ ] 발표 기기(아이폰·Mac Safari)에서 대화 TTS 확인: 3턴 "iced or hot"이 끝에서 내려가는지, 판정 뒤 다음 대사가 자동으로 나오는지
- [ ] 되묻기 기준(빠진 단어 또는 정확도 60 미만)이 실제 녹음에서 너무 엄하거나 느슨하지 않은지 확인

## 학습 콘텐츠 (A)

- [ ] 단계마다 듣기 퀴즈가 1문항뿐 → 3~5문항, 무작위 순서 (찍어서 통과하는 문제 방지)
- [ ] 단원 1 녹음 화면 문구 "아래 문장을" → "아래 단어나 문장을"
- [ ] 학생 화면에 보이는 "팀프로젝트 자료 ○페이지" 같은 내부 표기 정리
- [ ] 단원 2~6 원리 이해하기에 강세·리듬·연결용 시각 자료 추가 (선택)

## 발표 전 점검 (같이)

- [ ] 발표 기기에서 배포 주소 열고 마이크 권한 허용
- [ ] 1단원 처음부터 끝까지 한 번 진행
- [ ] 쇼츠 카드 3개 재생 확인
- [ ] 개요 문서·발표 자료의 사이트 주소를 Netlify 주소로 교체
