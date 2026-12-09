    /* =========================================================================
       1. Schema Dataset (16 Entities, 21 Relationships) — 실제 앱 코드 기준
       All strings use backtick template literals per defensive JS guidelines.
       ========================================================================= */
    const DOMAINS = {
      user: { label: `학습자 · 출석 · 리그`, en: `USER & REWARD DOMAIN`, dotClass: `domain-user`, tagClass: `` },
      curriculum: { label: `커리큘럼 · 쇼츠 · 사전`, en: `CURRICULUM & CONTENT DOMAIN`, dotClass: `domain-curriculum`, tagClass: `tag-teal` },
      speech: { label: `녹음 · 분석 · 교사노트`, en: `SPEECH & FEEDBACK DOMAIN`, dotClass: `domain-speech`, tagClass: `tag-purple` },
      ai: { label: `문항 · 약점 (AI 근거)`, en: `PRACTICE ITEM & FEATURE DOMAIN`, dotClass: `domain-ai`, tagClass: `tag-warning` }
    };

    const ENTITIES = [
      {
        id: `User`,
        ko: `학습자 프로필`,
        domain: `user`,
        storage: `Browser LocalStorage`,
        pos: { x: 40, y: 290 },
        desc: `설치·로그인 없이 그 기기의 그 브라우저에만 저장되는 학습자 프로필입니다. 이름(최대 12자)은 리그와 학습 화면 하이리온 말풍선("○○님")에 쓰입니다. 관심 주제는 여러 개라서 UserInterest로 분리했습니다(다중값 속성 → 별도 표).`,
        attributes: [
          { name: `user_id`, type: `VARCHAR(36)`, key: `PK`, nullable: false, desc: `브라우저마다 한 명인 학습자 식별자` },
          { name: `nickname`, type: `VARCHAR(12)`, key: ``, nullable: false, desc: `학습 화면 [이름 · 관심 주제 바꾸기] 또는 리그 [이름 바꾸기]에서 수정, 기본값 '학습자'` },
          { name: `activity_points`, type: `INT`, key: ``, nullable: false, desc: `누적 활동 포인트 (출석 +10, 단계 첫 완료 +50, 재도전 +15). 발음 점수가 아님` },
          { name: `reminders_on`, type: `BOOLEAN`, key: ``, nullable: false, desc: `앱 안 학습 알림 켜기/끄기` },
          { name: `notice_seen_on`, type: `DATE`, key: ``, nullable: true, desc: `알림 창을 마지막으로 연 날 (오늘이 아니면 종에 빨간 점)` },
          { name: `streak_days`, type: `INT (파생)`, key: ``, nullable: true, desc: `파생 속성: 저장하지 않고 AttendanceLog에서 계산하는 연속 출석 일수` }
        ],
        samples: [
          { user_id: `usr_local_01`, nickname: `윤건`, activity_points: `75 P`, reminders_on: `TRUE`, notice_seen_on: `2026-12-07`, streak_days: `(계산) 2일` }
        ]
      },
      {
        id: `UserInterest`,
        ko: `관심 주제 (순서 있는 목록)`,
        domain: `user`,
        storage: `Browser LocalStorage`,
        pos: { x: 40, y: 550 },
        desc: `학습자가 고른 관심 주제입니다. 여러 개를 고를 수 있고 맨 앞(position 1) 주제가 6단계 ④ 문장을 정합니다. 6단계 ④의 주제 버튼을 누르면 그 주제가 맨 앞으로 옮겨집니다.`,
        attributes: [
          { name: `user_id`, type: `VARCHAR(36)`, key: `FK`, pk: true, ref: `User.user_id`, nullable: false, desc: `학습자 (복합 PK의 일부)` },
          { name: `topic`, type: `ENUM('일상','음식','스포츠','여행')`, key: `PK`, nullable: false, desc: `관심 주제 (user_id + topic 복합 PK)` },
          { name: `position`, type: `TINYINT`, key: ``, nullable: false, desc: `순서. 1이 6단계 ④ 문장에 쓰임` }
        ],
        samples: [
          { user_id: `usr_local_01`, topic: `여행`, position: `1 (→ Could we take the train instead?)` },
          { user_id: `usr_local_01`, topic: `음식`, position: `2` }
        ]
      },
      {
        id: `League`,
        ko: `활동 포인트 리그`,
        domain: `user`,
        storage: `Browser + 시연용 샘플`,
        pos: { x: 330, y: 30 },
        desc: `활동 포인트 순서로 순위를 보여 줍니다. 나를 뺀 참가자는 시연용 샘플이라 user_id가 비어 있습니다(그래서 User 쪽이 0 또는 1).`,
        attributes: [
          { name: `league_entry_id`, type: `VARCHAR(36)`, key: `PK`, nullable: false, desc: `리그 참가자 식별자` },
          { name: `user_id`, type: `VARCHAR(36)`, key: `FK`, ref: `User.user_id`, unique: true, nullable: true, desc: `실제 학습자 연결 (1:1, 시연용 샘플은 NULL)` },
          { name: `display_name`, type: `VARCHAR(12)`, key: ``, nullable: false, desc: `순위표에 보이는 이름` },
          { name: `activity_points`, type: `INT`, key: ``, nullable: false, desc: `정렬 기준 활동 포인트` },
          { name: `is_sample`, type: `BOOLEAN`, key: ``, nullable: false, desc: `시연용 샘플 참가자 여부` }
        ],
        samples: [
          { league_entry_id: `lg_me`, user_id: `usr_local_01`, display_name: `윤건`, activity_points: `75 P`, is_sample: `FALSE` },
          { league_entry_id: `lg_s1`, user_id: `NULL`, display_name: `한양사자`, activity_points: `240 P`, is_sample: `TRUE` }
        ]
      },
      {
        id: `AttendanceLog`,
        ko: `출석과 오늘의 목표`,
        domain: `user`,
        storage: `Browser LocalStorage`,
        pos: { x: 40, y: 30 },
        desc: `하루 한 번 +10 P를 주는 출석 기록과, 오늘의 작은 목표 3개(듣기·녹음·미션 완료)와 재도전 보상 횟수를 날짜별로 담습니다.`,
        attributes: [
          { name: `user_id`, type: `VARCHAR(36)`, key: `FK`, pk: true, ref: `User.user_id`, nullable: false, desc: `학습자 (복합 PK의 일부)` },
          { name: `day`, type: `DATE`, key: `PK`, nullable: false, desc: `날짜 (user_id + day 복합 PK, 하루 1건)` },
          { name: `checked_in`, type: `BOOLEAN`, key: ``, nullable: false, desc: `출석 여부 (+10 P)` },
          { name: `listened`, type: `BOOLEAN`, key: ``, nullable: false, desc: `오늘의 목표: 모델 음성 듣기` },
          { name: `recorded`, type: `BOOLEAN`, key: ``, nullable: false, desc: `오늘의 목표: 내 목소리 녹음하기` },
          { name: `retry_count`, type: `TINYINT`, key: ``, nullable: false, desc: `재도전 보상 받은 횟수 (하루 3회까지)` }
        ],
        samples: [
          { user_id: `usr_local_01`, day: `2026-12-07`, checked_in: `TRUE`, listened: `TRUE`, recorded: `TRUE`, retry_count: `1 / 3` }
        ]
      },
      {
        id: `LessonStep`,
        ko: `학습 6단계`,
        domain: `curriculum`,
        storage: `App Static Curriculum`,
        pos: { x: 620, y: 550 },
        desc: `소리 구별(1) → 단어 강세(2) → 문장 리듬(3) → 연결 발음(4) → 쇼츠 대사(5) → 새 정보 강조(6)로 이어지는 6단계입니다. 잠긴 단계도 [그래도 열기]로 열 수 있습니다.`,
        attributes: [
          { name: `lesson_id`, type: `TINYINT`, key: `PK`, nullable: false, desc: `단계 번호 1~6` },
          { name: `title`, type: `VARCHAR(40)`, key: ``, nullable: false, desc: `단계 제목` },
          { name: `sample_sentence`, type: `VARCHAR(80)`, key: ``, nullable: false, desc: `①~③ 예문 (seat, together, Pick⌣it⌣up. …)` },
          { name: `apply_sentence`, type: `VARCHAR(80)`, key: ``, nullable: false, desc: `④ 새 문장 (6단계는 관심 주제별 문장)` },
          { name: `ipa_id`, type: `VARCHAR(8)`, key: `FK`, ref: `IpaSound.ipa_id`, nullable: true, desc: `② 조음 그림으로 연결된 소리 (1단계만 /iː/, 나머지 NULL)` },
          { name: `focus`, type: `VARCHAR(80)`, key: ``, nullable: false, desc: `배우는 것` }
        ],
        samples: [
          { lesson_id: `1`, title: `비슷한 소리 구별하기`, sample_sentence: `seat`, apply_sentence: `Please take a seat.`, ipa_id: `i (/iː/)`, focus: `긴장된 /iː/와 느슨한 /ɪ/: 혀의 높이와 앞뒤 위치` },
          { lesson_id: `6`, title: `새로운 상황에서 활용하기`, sample_sentence: `Could I have juice instead?`, apply_sentence: `(관심 주제별) Could we play soccer instead? 등`, ipa_id: `NULL`, focus: `새 정보에 힘을 주는 강조` }
        ]
      },
      {
        id: `Activity`,
        weak: true,
        ko: `단계별 네 가지 활동`,
        domain: `curriculum`,
        storage: `App Static Curriculum`,
        pos: { x: 910, y: 810 },
        desc: `각 단계 창의 탭 ①~④입니다. ① 듣고 발견하기(소리를 들어야 풀리는 퀴즈), ② 원리 이해하기(그림), ③ 녹음·비교(분석), ④ 새 문장에 적용(모델 듣기 → 짝·교사와 확인, 녹음 없음). 단계의 일부로만 존재하는 약한 개체입니다.`,
        attributes: [
          { name: `lesson_id`, type: `TINYINT`, key: `FK`, pk: true, ref: `LessonStep.lesson_id`, nullable: false, desc: `소속 단계 (복합 PK의 일부)` },
          { name: `step_no`, type: `TINYINT`, key: `PK`, nullable: false, desc: `부분 키: 1~4 (lesson_id + step_no 복합 PK)` },
          { name: `activity_type`, type: `ENUM('듣고발견','원리이해','녹음비교','새문장적용')`, key: ``, nullable: false, desc: `활동 종류` },
          { name: `has_recording`, type: `BOOLEAN`, key: ``, nullable: false, desc: `녹음이 있는 활동인지 (③만 TRUE)` },
          { name: `prompt`, type: `TEXT`, key: ``, nullable: false, desc: `퀴즈 질문 또는 안내 문장` }
        ],
        samples: [
          { lesson_id: `1`, step_no: `1`, activity_type: `듣고발견`, has_recording: `FALSE`, prompt: `모델 음성을 듣고, 들리는 단어를 골라보세요.` },
          { lesson_id: `1`, step_no: `3`, activity_type: `녹음비교`, has_recording: `TRUE`, prompt: `아래 단어나 문장을 녹음하고, 모델 음성과 비교해보세요.` }
        ]
      },
      {
        id: `IpaSound`,
        ko: `발음 사전 소리 카드`,
        domain: `curriculum`,
        storage: `App Static Reference`,
        pos: { x: 620, y: 810 },
        desc: `한국 학습자가 헷갈리기 쉬운 9개 소리(/b/ /ɪ/ /iː/ /æ/ /ʌ/ /f/ /p/ /θ/ /ɹ/)의 조음 그림·소리 내는 방법·예시 단어입니다. 카드에서 바로 녹음 연습도 합니다.`,
        attributes: [
          { name: `ipa_id`, type: `VARCHAR(8)`, key: `PK`, nullable: false, desc: `소리 카드 식별자 (9개)` },
          { name: `symbol`, type: `VARCHAR(4)`, key: `UK`, nullable: false, desc: `IPA 기호` },
          { name: `sound_type`, type: `ENUM('모음','자음')`, key: ``, nullable: false, desc: `필터용 구분` },
          { name: `example_word`, type: `VARCHAR(20)`, key: ``, nullable: false, desc: `예시 단어 (녹음 연습 문장)` },
          { name: `pair_word`, type: `VARCHAR(20)`, key: ``, nullable: true, desc: `비교 단어 (bat ↔ pat 등)` },
          { name: `image_path`, type: `VARCHAR(80)`, key: ``, nullable: false, desc: `조음 그림 파일` }
        ],
        samples: [
          { ipa_id: `i`, symbol: `/iː/`, sound_type: `모음`, example_word: `seat`, pair_word: `sit`, image_path: `articulation/i.png` }
        ]
      },
      {
        id: `ShortsClip`,
        ko: `쇼츠 장면`,
        domain: `curriculum`,
        storage: `App Static + YouTube 임베드`,
        pos: { x: 330, y: 810 },
        desc: `실제 유튜브 쇼츠 장면 3개입니다. 영상은 저장하지 않고 공식 임베드로 대사 구간만 재생합니다. 장면마다 연결된 단계가 있습니다(카페 5, 점심 2, 주말 4).`,
        attributes: [
          { name: `clip_id`, type: `TINYINT`, key: `PK`, nullable: false, desc: `장면 식별자` },
          { name: `lesson_id`, type: `TINYINT`, key: `FK`, ref: `LessonStep.lesson_id`, nullable: false, desc: `연결된 단계` },
          { name: `title`, type: `VARCHAR(40)`, key: ``, nullable: false, desc: `At the coffee shop 등` },
          { name: `youtube_id`, type: `VARCHAR(16)`, key: ``, nullable: false, desc: `공식 임베드 영상 ID` },
          { name: `start_sec`, type: `INT`, key: ``, nullable: false, desc: `대사 구간 시작 (초)` },
          { name: `end_sec`, type: `INT`, key: ``, nullable: false, desc: `대사 구간 끝 (초)` },
          { name: `character_voice`, type: `VARCHAR(12)`, key: ``, nullable: false, desc: `등장인물 목소리 (Jenny, Emma, Brian)` }
        ],
        samples: [
          { clip_id: `1`, lesson_id: `5`, title: `At the coffee shop`, youtube_id: `(공식 임베드 ID)`, start_sec: `16`, end_sec: `24`, character_voice: `Jenny (바리스타)` }
        ]
      },
      {
        id: `ShortsTurn`,
        weak: true,
        ko: `쇼츠 대화 턴`,
        domain: `curriculum`,
        storage: `App Static`,
        pos: { x: 40, y: 810 },
        desc: `② 대화하기의 한 차례입니다. 등장인물이 먼저 말하고, 노란 칸 상황 안내를 본 뒤 내 대사를 녹음합니다. 두 번 다 안 들리면 등장인물이 맞는 표현으로 되받아 말해 줍니다(recast). 장면에 속한 약한 개체입니다.`,
        attributes: [
          { name: `clip_id`, type: `TINYINT`, key: `FK`, pk: true, ref: `ShortsClip.clip_id`, nullable: false, desc: `소속 장면 (복합 PK의 일부)` },
          { name: `turn_no`, type: `TINYINT`, key: `PK`, nullable: false, desc: `부분 키: 턴 순서 (clip_id + turn_no 복합 PK)` },
          { name: `character_line`, type: `VARCHAR(120)`, key: ``, nullable: false, desc: `등장인물이 먼저 하는 말` },
          { name: `situation_hint`, type: `VARCHAR(120)`, key: ``, nullable: false, desc: `노란 칸 상황 안내` },
          { name: `my_line`, type: `VARCHAR(120)`, key: ``, nullable: false, desc: `내가 녹음할 대사` },
          { name: `recast_line`, type: `VARCHAR(120)`, key: ``, nullable: false, desc: `두 번 다 안 들렸을 때 되받아 말하기` }
        ],
        samples: [
          { clip_id: `1`, turn_no: `2`, character_line: `Sorry, no coconut. We have oat and almond.`, situation_hint: `코코넛 밀크가 없대요! 대신 있는 오트 밀크로 바꿔서 주문해 봐요.`, my_line: `I'll do oat milk.`, recast_line: `Oh, oat milk? Got it!` }
        ]
      },
      {
        id: `Feature`,
        ko: `약점 종류 (8가지)`,
        domain: `ai`,
        storage: `Server Code`,
        pos: { x: 910, y: 30 },
        desc: `코드가 Azure 숫자에서 고르는 약점 종류입니다: 긴장 모음 /iː/, 강세, 약화, 약형, 끊김, 플랩, 의미 단위 묶음, 올라가는 억양. AI 피드백과 연습 문장 고르기의 기준이 됩니다.`,
        attributes: [
          { name: `feature_code`, type: `VARCHAR(12)`, key: `PK`, nullable: false, desc: `iː, stress, reduction, weak-form, gap, flap, chunk, rise` },
          { name: `label`, type: `VARCHAR(30)`, key: ``, nullable: false, desc: `학생에게 보이는 이름` }
        ],
        samples: [
          { feature_code: `iː`, label: `긴장 모음 /iː/ (혀 높이·위치)` },
          { feature_code: `rise`, label: `예/아니오 질문의 올라가는 억양` }
        ]
      },
      {
        id: `PracticeItem`,
        ko: `검수한 연습 문항 (55개)`,
        domain: `ai`,
        storage: `Server Code`,
        pos: { x: 910, y: 550 },
        desc: `AI가 만든 후보를 팀이 하나씩 검수해 남긴 연습 문장 55개입니다. AI는 이 목록 안에서 번호로만 고르기 때문에, 틀린 영어 문장이 학생에게 나가지 않습니다.`,
        attributes: [
          { name: `item_id`, type: `INT`, key: `PK`, nullable: false, desc: `문항 식별자` },
          { name: `lesson_id`, type: `TINYINT`, key: `FK`, ref: `LessonStep.lesson_id`, nullable: false, desc: `어느 단계의 문항인지` },
          { name: `text`, type: `VARCHAR(80)`, key: ``, nullable: false, desc: `연습 문장 (예: sheep, ship / I need to sleep.)` },
          { name: `source`, type: `ENUM('AI 생성·팀 검수')`, key: ``, nullable: false, desc: `출처 ("AI가 생성하고 교사가 보완")` }
        ],
        samples: [
          { item_id: `12`, lesson_id: `1`, text: `I need to sleep.`, source: `AI 생성·팀 검수` }
        ]
      },
      {
        id: `ItemFeature`,
        ko: `문항 ↔ 약점 연결 표`,
        domain: `ai`,
        storage: `Server Code`,
        pos: { x: 1200, y: 290 },
        desc: `문항 하나가 약점 여러 개를 연습시키고, 약점 하나에 문항이 여러 개 있습니다(N:M). 그래서 연결 표로 두 개의 1:N 관계로 풀었습니다.`,
        attributes: [
          { name: `item_id`, type: `INT`, key: `FK`, pk: true, ref: `PracticeItem.item_id`, nullable: false, desc: `문항 (복합 PK의 일부)` },
          { name: `feature_code`, type: `VARCHAR(12)`, key: `FK`, pk: true, ref: `Feature.feature_code`, nullable: false, desc: `약점 종류 (복합 PK의 일부)` }
        ],
        samples: [
          { item_id: `40 (Can I get it to go?)`, feature_code: `chunk` },
          { item_id: `40 (Can I get it to go?)`, feature_code: `flap` }
        ]
      },
      {
        id: `Recording`,
        ko: `녹음 시도`,
        domain: `speech`,
        storage: `Browser 메모리 (파일 저장 안 함)`,
        pos: { x: 330, y: 550 },
        desc: `단계 ③, 쇼츠 ② 대화 턴, 발음 사전 카드 중 정확히 한 곳에서 생긴 녹음 시도입니다(배타 관계: 세 FK 중 하나만 값이 있음). 녹음 파일은 저장하지 않고 분석할 때만 16kHz WAV로 바꿔 Azure로 보냅니다.`,
        attributes: [
          { name: `recording_id`, type: `VARCHAR(36)`, key: `PK`, nullable: false, desc: `녹음 시도 식별자` },
          { name: `user_id`, type: `VARCHAR(36)`, key: `FK`, ref: `User.user_id`, nullable: false, desc: `녹음한 학습자` },
          { name: `lesson_id`, type: `TINYINT`, key: `FK`, ref: `LessonStep.lesson_id`, nullable: true, desc: `배타 ①: 단계 ③에서 녹음했을 때` },
          { name: `clip_id`, type: `TINYINT`, key: `FK`, ref: `ShortsTurn.clip_id`, nullable: true, desc: `배타 ②: 쇼츠 대화 턴에서 녹음했을 때 (turn_no와 함께 복합 FK)` },
          { name: `turn_no`, type: `TINYINT`, key: `FK`, ref: `ShortsTurn.turn_no`, nullable: true, desc: `배타 ②: 쇼츠 대화 턴 번호 (clip_id와 함께 복합 FK)` },
          { name: `ipa_id`, type: `VARCHAR(8)`, key: `FK`, ref: `IpaSound.ipa_id`, nullable: true, desc: `배타 ③: 발음 사전 카드에서 녹음했을 때` },
          { name: `sentence`, type: `VARCHAR(120)`, key: ``, nullable: false, desc: `녹음한 문장` },
          { name: `recorded_on`, type: `DATE`, key: ``, nullable: false, desc: `녹음한 날` }
        ],
        samples: [
          { recording_id: `rec_01`, user_id: `usr_local_01`, lesson_id: `1`, clip_id: `NULL`, turn_no: `NULL`, ipa_id: `NULL`, sentence: `seat`, recorded_on: `2026-12-07` },
          { recording_id: `rec_02`, user_id: `usr_local_01`, lesson_id: `NULL`, clip_id: `1`, turn_no: `2`, ipa_id: `NULL`, sentence: `I'll do oat milk.`, recorded_on: `2026-12-07` }
        ]
      },
      {
        id: `AnalysisResult`,
        ko: `분석 결과와 AI 피드백`,
        domain: `speech`,
        storage: `Azure Speech + Gemini (숫자만 전송)`,
        pos: { x: 620, y: 290 },
        desc: `[발음 분석을 해 볼까요?]를 누르면 녹음 하나에 결과 하나가 생깁니다(분석 전에는 없음 → 0 또는 1). 판단은 코드가(약점 종류), 설명은 AI가 합니다. AI가 실패하면 AI 칸은 NULL이고 기본 안내 카드가 나옵니다. 점수 NULL은 "분석 전", 0은 "분석했고 0점"으로 구분합니다.`,
        attributes: [
          { name: `recording_id`, type: `VARCHAR(36)`, key: `FK`, pk: true, ref: `Recording.recording_id`, nullable: false, desc: `분석한 녹음 (PK이자 FK, 1:1)` },
          { name: `accuracy`, type: `TINYINT (0~100)`, key: ``, nullable: true, desc: `정확도 (Azure)` },
          { name: `fluency`, type: `TINYINT (0~100)`, key: ``, nullable: true, desc: `유창성 (Azure)` },
          { name: `prosody`, type: `TINYINT (0~100)`, key: ``, nullable: true, desc: `운율 (Azure)` },
          { name: `feature_code`, type: `VARCHAR(12)`, key: `FK`, ref: `Feature.feature_code`, nullable: true, desc: `코드가 고른 가장 큰 약점` },
          { name: `word_scores`, type: `JSON`, key: ``, nullable: true, desc: `단어·음소별 점수와 실제로 들린 소리 후보 (예: /iː/ 자리 → /ɪ/), 끝소리 파열음은 채점 제외` },
          { name: `ai_location`, type: `VARCHAR(60)`, key: ``, nullable: true, desc: `AI ① 수정할 위치 (실패 시 NULL)` },
          { name: `ai_reason_fix`, type: `VARCHAR(320)`, key: ``, nullable: true, desc: `AI ② 이유와 고치는 방법 (금지어 검사를 통과한 문장만)` },
          { name: `previous_accuracy`, type: `TINYINT`, key: ``, nullable: true, desc: `같은 문장 지난 결과 ("지난번 → 이번" 한 줄)` }
        ],
        samples: [
          { recording_id: `rec_01 (1:1)`, accuracy: `62`, fluency: `88`, prosody: `80`, feature_code: `iː`, word_scores: `seat: /s/ 92, /iː/ 38 (→ /ɪ/처럼 들림), /t/ 채점 제외`, ai_location: `seat의 모음 /iː/`, ai_reason_fix: `혀가 덜 올라간 느슨한 소리로 나서 sit의 /ɪ/처럼 들렸어요. 혀를 더 높고 앞쪽으로…`, previous_accuracy: `NULL (첫 분석)` }
        ]
      },
      {
        id: `FeedbackPick`,
        weak: true,
        ko: `AI가 고른 연습 문장 2개`,
        domain: `speech`,
        storage: `Gemini가 번호로 선택`,
        pos: { x: 910, y: 290 },
        desc: `AI 피드백 ③ 다시 연습에 나오는 문장 2개입니다. AI는 약점에 맞는 후보 문항 중 번호로만 고르고 이유 한 줄을 씁니다. 분석 결과에 속한 약한 개체입니다.`,
        attributes: [
          { name: `recording_id`, type: `VARCHAR(36)`, key: `FK`, pk: true, ref: `AnalysisResult.recording_id`, nullable: false, desc: `소속 분석 결과 (복합 PK의 일부)` },
          { name: `pick_no`, type: `TINYINT`, key: `PK`, nullable: false, desc: `부분 키: 1 또는 2` },
          { name: `item_id`, type: `INT`, key: `FK`, ref: `PracticeItem.item_id`, nullable: false, desc: `고른 검수 문항` },
          { name: `pick_reason`, type: `VARCHAR(80)`, key: ``, nullable: true, desc: `고른 이유 한 줄 (pick_no 1에만)` }
        ],
        samples: [
          { recording_id: `rec_01`, pick_no: `1`, item_id: `(sheep, ship)`, pick_reason: `긴장된 /iː/와 느슨한 /ɪ/를 바로 비교할 수 있는 단어 쌍이라 골랐어요.` },
          { recording_id: `rec_01`, pick_no: `2`, item_id: `12 (I need to sleep.)`, pick_reason: `NULL` }
        ]
      },
      {
        id: `TeacherNote`,
        ko: `교사 노트`,
        domain: `speech`,
        storage: `Browser LocalStorage`,
        pos: { x: 330, y: 290 },
        desc: `선생님이 쓰고 학생이 받는 노트입니다. 교사 노트 화면에서 [학생의 최근 분석으로 초안 만들기]를 누르면 AI 피드백으로 세 칸이 채워지고, 선생님이 고쳐서 저장해야만 학생의 그 단계 ③에 보입니다. 초안 없이 직접 써도 됩니다(그래서 분석 쪽이 0 또는 1).`,
        attributes: [
          { name: `note_id`, type: `VARCHAR(36)`, key: `PK`, nullable: false, desc: `노트 식별자` },
          { name: `user_id`, type: `VARCHAR(36)`, key: `FK`, ref: `User.user_id`, nullable: false, desc: `노트를 받는 학생` },
          { name: `lesson_id`, type: `TINYINT`, key: `FK`, ref: `LessonStep.lesson_id`, nullable: false, desc: `노트가 보이는 단계` },
          { name: `draft_from`, type: `VARCHAR(36)`, key: `FK`, ref: `AnalysisResult.recording_id`, nullable: true, desc: `초안을 만든 분석 결과 (직접 쓰면 NULL)` },
          { name: `observed`, type: `VARCHAR(500)`, key: ``, nullable: false, desc: `① 관찰한 부분` },
          { name: `reason_fix`, type: `VARCHAR(500)`, key: ``, nullable: false, desc: `② 이유와 수정 방법` },
          { name: `next_practice`, type: `VARCHAR(200)`, key: ``, nullable: false, desc: `③ 다음 연습` },
          { name: `written_on`, type: `DATE`, key: ``, nullable: false, desc: `저장한 날` }
        ],
        samples: [
          { note_id: `tn_01`, user_id: `usr_local_01`, lesson_id: `1`, draft_from: `rec_01 (AI 초안)`, observed: `seat의 /iː/가 혀가 덜 올라간 소리로 나서 sit처럼 들렸어요.`, reason_fix: `혀를 더 높고 앞쪽으로 올리고, 입꼬리를 옆으로 당겨 힘을 준 채 말해 보세요.`, next_practice: `sheep, ship / I need to sleep.`, written_on: `2026-12-07` }
        ]
      }
    ];

    /* 관계: from = 부모(1 쪽), to = 자식. fromEnd/toEnd = 까마귀발 표기
       one = 반드시 1(||), zeroOne = 0 또는 1(○|), oneMany = 1 이상(|<), zeroMany = 0 이상(○<)
       identifying = 부모 키가 자식 PK의 일부(실선), 아니면 점선 */
    const RELATIONS = [
      { id: `r1`, from: `User`, to: `League`, cardinality: `1:1`, fromEnd: `zeroOne`, toEnd: `one`, identifying: false, pk: `User.user_id`, fk: `League.user_id`, rule: `학습자 1명은 리그 줄 1개를 가집니다. 시연용 샘플 줄은 학습자가 없습니다(User 쪽 0 또는 1).` },
      { id: `r2`, from: `User`, to: `UserInterest`, cardinality: `1:N`, fromEnd: `one`, toEnd: `oneMany`, identifying: true, pk: `User.user_id`, fk: `UserInterest.user_id`, rule: `관심 주제는 1개 이상(비우면 '일상'으로 채움), 맨 앞 주제가 6단계 ④ 문장을 정합니다.` },
      { id: `r3`, from: `User`, to: `AttendanceLog`, cardinality: `1:N`, fromEnd: `one`, toEnd: `zeroMany`, identifying: true, pk: `User.user_id`, fk: `AttendanceLog.user_id`, rule: `날짜마다 출석·오늘의 목표 기록이 1건씩 쌓입니다. 처음 온 학습자는 0건입니다.` },
      { id: `r4`, from: `User`, to: `Recording`, cardinality: `1:N`, fromEnd: `one`, toEnd: `zeroMany`, identifying: false, pk: `User.user_id`, fk: `Recording.user_id`, rule: `녹음 시도마다 학습자 1명. 새 학습자는 녹음이 0개일 수 있습니다.` },
      { id: `r5`, from: `User`, to: `TeacherNote`, cardinality: `1:N`, fromEnd: `one`, toEnd: `zeroMany`, identifying: false, pk: `User.user_id`, fk: `TeacherNote.user_id`, rule: `학생은 단계별로 교사 노트를 받습니다(지금은 같은 브라우저에서만 연결).` },
      { id: `r6`, from: `LessonStep`, to: `Activity`, cardinality: `1:N`, fromEnd: `one`, toEnd: `oneMany`, identifying: true, pk: `LessonStep.lesson_id`, fk: `Activity.lesson_id`, rule: `단계마다 활동 ①~④ 4개. 활동은 단계 없이 존재하지 않습니다(약한 개체).` },
      { id: `r7`, from: `IpaSound`, to: `LessonStep`, cardinality: `1:N`, fromEnd: `zeroOne`, toEnd: `zeroMany`, identifying: false, pk: `IpaSound.ipa_id`, fk: `LessonStep.ipa_id`, rule: `1단계 ②의 조음 그림은 발음 사전 /iː/ 카드와 같은 소리입니다. 다른 단계는 연결이 없습니다.` },
      { id: `r8`, from: `LessonStep`, to: `ShortsClip`, cardinality: `1:N`, fromEnd: `one`, toEnd: `zeroMany`, identifying: false, pk: `LessonStep.lesson_id`, fk: `ShortsClip.lesson_id`, rule: `쇼츠 장면은 단계에 연결됩니다(카페 5, 점심 2, 주말 4). 장면이 없는 단계도 있습니다.` },
      { id: `r9`, from: `ShortsClip`, to: `ShortsTurn`, cardinality: `1:N`, fromEnd: `one`, toEnd: `oneMany`, identifying: true, pk: `ShortsClip.clip_id`, fk: `ShortsTurn.clip_id`, rule: `장면마다 대화 턴 2~3개. 턴은 장면 없이 존재하지 않습니다(약한 개체).` },
      { id: `r10`, from: `LessonStep`, to: `PracticeItem`, cardinality: `1:N`, fromEnd: `one`, toEnd: `oneMany`, identifying: false, pk: `LessonStep.lesson_id`, fk: `PracticeItem.lesson_id`, rule: `검수한 연습 문항은 단계별로 나뉩니다(전체 55개).` },
      { id: `r11`, from: `PracticeItem`, to: `ItemFeature`, cardinality: `1:N`, fromEnd: `one`, toEnd: `oneMany`, identifying: true, pk: `PracticeItem.item_id`, fk: `ItemFeature.item_id`, rule: `문항마다 약점 종류가 1개 이상 붙습니다.` },
      { id: `r12`, from: `Feature`, to: `ItemFeature`, cardinality: `1:N`, fromEnd: `one`, toEnd: `zeroMany`, identifying: true, pk: `Feature.feature_code`, fk: `ItemFeature.feature_code`, rule: `약점 종류마다 연습 문항이 여럿. 문항 ↔ 약점 N:M을 연결 표로 풀었습니다.` },
      { id: `r13`, from: `LessonStep`, to: `Recording`, cardinality: `1:N`, fromEnd: `zeroOne`, toEnd: `zeroMany`, identifying: false, pk: `LessonStep.lesson_id`, fk: `Recording.lesson_id`, rule: `배타 ①: 단계 ③에서 한 녹음. 쇼츠·발음 사전 녹음이면 NULL.` },
      { id: `r14`, from: `ShortsTurn`, to: `Recording`, cardinality: `1:N`, fromEnd: `zeroOne`, toEnd: `zeroMany`, identifying: false, pk: `ShortsTurn.(clip_id, turn_no)`, fk: `Recording.(clip_id, turn_no)`, rule: `배타 ②: 쇼츠 대화 턴에서 한 녹음. 안 들리면 같은 턴을 다시 녹음합니다.` },
      { id: `r15`, from: `IpaSound`, to: `Recording`, cardinality: `1:N`, fromEnd: `zeroOne`, toEnd: `zeroMany`, identifying: false, pk: `IpaSound.ipa_id`, fk: `Recording.ipa_id`, rule: `배타 ③: 발음 사전 카드에서 한 녹음 연습.` },
      { id: `r16`, from: `Recording`, to: `AnalysisResult`, cardinality: `1:1`, fromEnd: `one`, toEnd: `zeroOne`, identifying: true, pk: `Recording.recording_id`, fk: `AnalysisResult.recording_id`, rule: `녹음 하나에 분석 결과 0 또는 1. [발음 분석을 해 볼까요?]를 눌러야 생깁니다.` },
      { id: `r17`, from: `Feature`, to: `AnalysisResult`, cardinality: `1:N`, fromEnd: `zeroOne`, toEnd: `zeroMany`, identifying: false, pk: `Feature.feature_code`, fk: `AnalysisResult.feature_code`, rule: `코드가 숫자에서 고른 가장 큰 약점. 판단은 코드, 설명은 AI.` },
      { id: `r18`, from: `AnalysisResult`, to: `FeedbackPick`, cardinality: `1:N`, fromEnd: `one`, toEnd: `zeroMany`, identifying: true, pk: `AnalysisResult.recording_id`, fk: `FeedbackPick.recording_id`, rule: `AI 피드백 ③의 연습 문장 2개(AI가 실패하면 코드가 같은 단계 목록에서 고름).` },
      { id: `r19`, from: `PracticeItem`, to: `FeedbackPick`, cardinality: `1:N`, fromEnd: `one`, toEnd: `zeroMany`, identifying: false, pk: `PracticeItem.item_id`, fk: `FeedbackPick.item_id`, rule: `AI는 검수한 문항 안에서 번호로만 고릅니다. 새 문장을 지어내지 않습니다.` },
      { id: `r20`, from: `LessonStep`, to: `TeacherNote`, cardinality: `1:N`, fromEnd: `one`, toEnd: `zeroMany`, identifying: false, pk: `LessonStep.lesson_id`, fk: `TeacherNote.lesson_id`, rule: `교사 노트는 단계에 붙어 학생의 그 단계 ③에 보입니다.` },
      { id: `r21`, from: `AnalysisResult`, to: `TeacherNote`, cardinality: `1:N`, fromEnd: `zeroOne`, toEnd: `zeroMany`, identifying: false, pk: `AnalysisResult.recording_id`, fk: `TeacherNote.draft_from`, rule: `[학생의 최근 분석으로 초안 만들기]로 만든 노트만 연결. 직접 쓴 노트는 NULL.` }
    ];


    /* =========================================================================
       2. Application State
       ========================================================================= */
    const state = {
      selectedEntityId: `User`,
      selectedRelId: null,
      inspectorTab: `attrs`,
      domainFilter: `all`,
      cardFilter: `all`,
      searchQuery: ``,
      zoom: 1
    };

    /* =========================================================================
       3. Helper Lookup Functions
       ========================================================================= */
    function isPk(a) { return a.key === `PK` || a.pk === true; }
    function keyBadges(a) {
      let s = ``;
      if (isPk(a)) s += `<span class="key-badge key-pk">PK</span>`;
      if (a.key === `FK`) s += `<span class="key-badge key-fk">FK</span>`;
      if (a.key === `UK` || (a.key === `FK` && a.unique)) s += `<span class="key-badge key-uk">UK</span>`;
      return s;
    }

    function getEntity(id) {
      return ENTITIES.find(function(e) { return e.id === id; }) || null;
    }

    function getRelation(id) {
      return RELATIONS.find(function(r) { return r.id === id; }) || null;
    }

    function getEntityRelations(entityId) {
      return RELATIONS.filter(function(r) {
        return r.from === entityId || r.to === entityId;
      });
    }

    function computeMetrics() {
      const totalAttrs = ENTITIES.reduce(function(acc, e) { return acc + e.attributes.length; }, 0);
      const totalPK = ENTITIES.reduce(function(acc, e) {
        return acc + e.attributes.filter(function(a) { return isPk(a); }).length;
      }, 0);
      const totalFK = ENTITIES.reduce(function(acc, e) {
        return acc + e.attributes.filter(function(a) { return a.key === `FK`; }).length;
      }, 0);
      const oneToMany = RELATIONS.filter(function(r) { return r.cardinality === `1:N`; }).length;
      const oneToOne = RELATIONS.filter(function(r) { return r.cardinality === `1:1`; }).length;

      const elEnt = document.getElementById(`kpi-entities`);
      const elRel = document.getElementById(`kpi-relations`);
      const elRelSub = document.getElementById(`kpi-relations-sub`);
      const elAttr = document.getElementById(`kpi-attributes`);
      const elKeys = document.getElementById(`kpi-keys`);

      if (elEnt) elEnt.textContent = String(ENTITIES.length);
      if (elRel) elRel.textContent = String(RELATIONS.length);
      if (elRelSub) elRelSub.textContent = `1:N 관계 ` + oneToMany + `건 · 1:1 관계 ` + oneToOne + `건`;
      if (elAttr) elAttr.textContent = String(totalAttrs);
      if (elKeys) elKeys.textContent = totalPK + ` / ` + totalFK;
    }

    function matchesSearch(entity, query) {
      if (!query) return false;
      const q = query.toLowerCase();
      if (entity.id.toLowerCase().indexOf(q) !== -1) return true;
      if (entity.ko.toLowerCase().indexOf(q) !== -1) return true;
      if (entity.desc.toLowerCase().indexOf(q) !== -1) return true;
      return entity.attributes.some(function(a) {
        return a.name.toLowerCase().indexOf(q) !== -1 ||
               a.desc.toLowerCase().indexOf(q) !== -1 ||
               a.type.toLowerCase().indexOf(q) !== -1 ||
               (a.key && a.key.toLowerCase() === q);
      });
    }

    /* =========================================================================
       4. Render ERD Diagram
       상자를 먼저 그린 뒤 실제 크기를 재서, 상자 테두리끼리 직선으로 잇는다.
       선 끝 모양 = IE(까마귀발) 표기: || 반드시 1, ○| 0 또는 1, |< 1 이상, ○< 0 이상
       실선 = 식별 관계(부모 키가 자식 PK의 일부), 점선 = 비식별 관계
       ========================================================================= */
    const CANVAS_W = 1440;
    const CANVAS_H = 1030;
    const NODE_W = 220;
    const END_KINDS = [`one`, `zeroOne`, `oneMany`, `zeroMany`];
    const END_COLORS = { base: `#8d8d8d`, active: `#0f62fe`, purple: `#6929c4` };

    function markerShape(kind, color) {
      const s = `fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round"`;
      const crow = (x) => `<path d="M ${x} 8 L 17 2 M ${x} 8 L 17 8 M ${x} 8 L 17 14" ${s}/>`;
      const circle = (cx) => `<circle cx="${cx}" cy="8" r="3.2" fill="#ffffff" stroke="${color}" stroke-width="1.6"/>`;
      if (kind === `one`) return `<path d="M 9 2 L 9 14 M 13 2 L 13 14" ${s}/>`;
      if (kind === `zeroOne`) return `${circle(5)}<path d="M 13 2 L 13 14" ${s}/>`;
      if (kind === `oneMany`) return `<path d="M 5 2 L 5 14" ${s}/>${crow(9)}`;
      return `${circle(4)}${crow(10)}`;
    }

    function buildMarkerDefs() {
      const defs = document.getElementById(`erd-defs`);
      if (!defs) return;
      let html = ``;
      Object.keys(END_COLORS).forEach(function(c) {
        END_KINDS.forEach(function(k) {
          html += `<marker id="m-${k}-${c}" viewBox="0 0 18 16" refX="17" refY="8" markerWidth="18" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto-start-reverse">${markerShape(k, END_COLORS[c])}</marker>`;
        });
      });
      defs.innerHTML = html;
    }

    function boxOf(id) {
      const el = document.querySelector(`[data-node="${id}"]`);
      const ent = getEntity(id);
      if (!el || !ent) return null;
      return { x: ent.pos.x, y: ent.pos.y, w: el.offsetWidth, h: el.offsetHeight };
    }

    function edgePoint(b, tx, ty) {
      const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      const dx = tx - cx, dy = ty - cy;
      if (dx === 0 && dy === 0) return { x: cx, y: cy };
      const t = Math.min(dx !== 0 ? (b.w / 2) / Math.abs(dx) : Infinity, dy !== 0 ? (b.h / 2) / Math.abs(dy) : Infinity);
      return { x: cx + dx * t, y: cy + dy * t };
    }

    function relGeometry(rel) {
      const a = boxOf(rel.from), b = boxOf(rel.to);
      if (!a || !b) return null;
      const ac = { x: a.x + a.w / 2, y: a.y + a.h / 2 }, bc = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
      const p1 = edgePoint(a, bc.x, bc.y), p2 = edgePoint(b, ac.x, ac.y);
      return { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, mx: (p1.x + p2.x) / 2, my: (p1.y + p2.y) / 2 };
    }

    function relState(rel, activeRel, selectedEntityId) {
      let isHighlighted = false, isDimmed = false;
      if (state.cardFilter !== `all`) {
        if (rel.cardinality !== state.cardFilter) isDimmed = true; else isHighlighted = true;
      }
      if (activeRel) {
        isHighlighted = rel.id === activeRel.id;
        isDimmed = rel.id !== activeRel.id;
      } else if (selectedEntityId && state.cardFilter === `all`) {
        const connected = rel.from === selectedEntityId || rel.to === selectedEntityId;
        isHighlighted = connected;
        isDimmed = !connected;
      }
      if (state.domainFilter !== `all`) {
        const f = getEntity(rel.from), t = getEntity(rel.to);
        if (f && t && f.domain !== state.domainFilter && t.domain !== state.domainFilter) {
          isDimmed = true;
          isHighlighted = false;
        }
      }
      return { isHighlighted: isHighlighted, isDimmed: isDimmed };
    }

    function renderERD() {
      const edgesLayer = document.getElementById(`erd-edges-layer`);
      const nodesLayer = document.getElementById(`erd-nodes-layer`);
      const badgesLayer = document.getElementById(`erd-badges-layer`);
      if (!edgesLayer || !nodesLayer || !badgesLayer) return;

      const activeRel = state.selectedRelId ? getRelation(state.selectedRelId) : null;
      const selectedEntityId = state.selectedEntityId;
      const neighborIds = new Set();
      if (activeRel) {
        neighborIds.add(activeRel.from);
        neighborIds.add(activeRel.to);
      } else if (selectedEntityId) {
        neighborIds.add(selectedEntityId);
        getEntityRelations(selectedEntityId).forEach(function(r) {
          neighborIds.add(r.from);
          neighborIds.add(r.to);
        });
      }

      /* 1) Entity cards */
      let nodesHtml = ``;
      const q = state.searchQuery.trim();
      ENTITIES.forEach(function(ent) {
        const domainInfo = DOMAINS[ent.domain];
        const isSelected = !activeRel && ent.id === selectedEntityId;
        const isNeighbor = activeRel
          ? (ent.id === activeRel.from || ent.id === activeRel.to)
          : (ent.id !== selectedEntityId && neighborIds.has(ent.id));
        const isSearchHit = q ? matchesSearch(ent, q) : false;
        let isDimmed = false;
        if (state.domainFilter !== `all` && ent.domain !== state.domainFilter) isDimmed = true;
        else if (q && !isSearchHit) isDimmed = true;
        else if (activeRel && !isNeighbor) isDimmed = true;
        if (state.cardFilter !== `all`) {
          const hasCardRel = RELATIONS.some(function(r) {
            return r.cardinality === state.cardFilter && (r.from === ent.id || r.to === ent.id);
          });
          if (!hasCardRel) isDimmed = true;
        }
        const cls = [`erd-node`, isSelected ? `is-selected` : ``, isNeighbor ? `is-neighbor` : ``, isDimmed ? `is-dimmed` : ``, isSearchHit ? `is-search-match` : ``].filter(Boolean).join(` `);

        const previewAttrs = ent.attributes.slice(0, 5);
        let fieldsHtml = ``;
        previewAttrs.forEach(function(attr) {
          const badge = keyBadges(attr);
          const shortType = attr.type.replace(/ENUM\(.*?\)/, `ENUM`).replace(/VARCHAR\((\d+)\)/, `STR($1)`);
          fieldsHtml += `<li class="erd-node-field"><span class="erd-field-left">${badge}<span class="erd-field-name">${attr.name}</span></span><span class="erd-field-type">${shortType}</span></li>`;
        });
        const remainCount = ent.attributes.length - previewAttrs.length;
        const footRight = remainCount > 0 ? `+` + remainCount + `개 속성` : `전체 ` + ent.attributes.length + `개`;
        const weak = ent.weak ? ` erd-node-weak` : ``;
        nodesHtml += `
          <button type="button" data-node="${ent.id}" class="${cls}${weak}" style="left:${ent.pos.x}px; top:${ent.pos.y}px; width:${NODE_W}px;" data-on-click="selectEntity('${ent.id}')" aria-label="${ent.id} (${ent.ko}) 개체 상세 보기">
            <div class="erd-node-head">
              <div class="erd-node-title-wrap"><span class="erd-node-name">${ent.id}</span><span class="erd-node-ko">${ent.ko}</span></div>
              <span class="erd-domain-dot ${domainInfo.dotClass}" aria-hidden="true"></span>
            </div>
            <ul class="erd-node-fields">${fieldsHtml}</ul>
            <div class="erd-node-foot"><span>${ent.weak ? `약한 개체` : domainInfo.label.split(` · `)[0]}</span><span>${footRight}</span></div>
          </button>`;
      });
      nodesLayer.innerHTML = nodesHtml;

      /* 2) Lines and badges, measured from the cards just drawn */
      let edgesHtml = ``, badgesHtml = ``;
      const geoms = {};
      RELATIONS.forEach(function(rel) { geoms[rel.id] = relGeometry(rel); });
      /* 두 선이 X자로 겹쳐 배지가 같은 자리에 오면 배지를 각자 선을 따라 비켜 놓는다 */
      RELATIONS.forEach(function(a, i) {
        RELATIONS.slice(i + 1).forEach(function(b) {
          const ga = geoms[a.id], gb = geoms[b.id];
          if (!ga || !gb) return;
          if (Math.hypot(ga.mx - gb.mx, ga.my - gb.my) < 36) {
            [[ga, true], [gb, false]].forEach(function(p) {
              const g = p[0];
              const ya = g.y1 + (g.y2 - g.y1) * 0.32, yb = g.y1 + (g.y2 - g.y1) * 0.68;
              const t = (ya < yb) === p[1] ? 0.32 : 0.68;
              g.mx = g.x1 + (g.x2 - g.x1) * t;
              g.my = g.y1 + (g.y2 - g.y1) * t;
            });
          }
        });
      });
      RELATIONS.forEach(function(rel) {
        const g = geoms[rel.id];
        if (!g) return;
        const st = relState(rel, activeRel, selectedEntityId);
        const isOneToOne = rel.cardinality === `1:1`;
        const color = st.isHighlighted ? (isOneToOne ? `purple` : `active`) : (isOneToOne ? `purple` : `base`);
        const cls = [`erd-edge-line`, isOneToOne ? `is-one-to-one` : ``, rel.identifying ? `` : `is-nonid`, st.isHighlighted ? `is-highlighted` : ``, st.isDimmed ? `is-dimmed` : ``].filter(Boolean).join(` `);
        const d = `M ${g.x1.toFixed(1)} ${g.y1.toFixed(1)} L ${g.x2.toFixed(1)} ${g.y2.toFixed(1)}`;
        edgesHtml += `<path class="${cls}" d="${d}" marker-start="url(#m-${rel.fromEnd}-${color})" marker-end="url(#m-${rel.toEnd}-${color})" />`;
        edgesHtml += `<path class="erd-edge-hit" d="${d}" data-on-click="selectRelation('${rel.id}')" />`;
        const bcls = [`erd-rel-badge`, isOneToOne ? `is-one-to-one` : ``, st.isHighlighted ? `is-highlighted` : ``, st.isDimmed ? `is-dimmed` : ``].filter(Boolean).join(` `);
        badgesHtml += `<button type="button" class="${bcls}" style="left:${g.mx}px; top:${g.my}px;" data-on-click="selectRelation('${rel.id}')" title="${rel.from} (${rel.cardinality}) ${rel.to}">${rel.cardinality}</button>`;
      });
      edgesLayer.innerHTML = edgesHtml;
      badgesLayer.innerHTML = badgesHtml;

      renderRelationStrip();
    }

    function renderRelationStrip() {
      const stripEl = document.getElementById(`rel-inspector-content`);
      const clearBtn = document.getElementById(`rel-clear-btn`);
      if (!stripEl || !clearBtn) return;

      if (state.selectedRelId) {
        const rel = getRelation(state.selectedRelId);
        if (rel) {
          stripEl.innerHTML = `
            <span class="tag ${rel.cardinality === `1:1` ? `tag-purple` : ``}">${rel.cardinality}</span>
            <span class="rel-code">${rel.from} (${rel.pk})</span>
            <span>→</span>
            <span class="rel-code">${rel.to} (${rel.fk})</span>
            <span>${rel.rule}</span>
          `;
          clearBtn.style.display = `inline-flex`;
          return;
        }
      }

      const ent = getEntity(state.selectedEntityId);
      if (ent) {
        const rels = getEntityRelations(ent.id);
        stripEl.innerHTML = `<strong>${ent.id}</strong> 개체가 참여하는 관계 <strong>${rels.length}건</strong>이 강조 표시되었습니다. 관계 배지(1:N, 1:1)를 클릭하면 상세 외래키 규칙을 확인할 수 있습니다.`;
      }
      clearBtn.style.display = `none`;
    }

    /* =========================================================================
       5. Render Right-Side Entity Detail Inspector
       ========================================================================= */
    function renderInspector() {
      const ent = getEntity(state.selectedEntityId);
      if (!ent) return;

      const domainInfo = DOMAINS[ent.domain];
      const elDom = document.getElementById(`insp-domain-label`);
      const elStor = document.getElementById(`insp-storage-tag`);
      const elName = document.getElementById(`insp-name`);
      const elKo = document.getElementById(`insp-ko`);
      const elDesc = document.getElementById(`insp-desc`);
      const elAttrCount = document.getElementById(`tab-attr-count`);

      if (elDom) elDom.textContent = domainInfo.en;
      if (elStor) {
        elStor.textContent = ent.storage;
        elStor.className = `tag ` + (domainInfo.tagClass || ``);
      }
      if (elName) elName.textContent = ent.id;
      if (elKo) elKo.textContent = ent.ko;
      if (elDesc) elDesc.textContent = ent.desc;
      if (elAttrCount) elAttrCount.textContent = String(ent.attributes.length);

      /* Related Entities Chips */
      const chipsWrap = document.getElementById(`insp-related-chips`);
      if (chipsWrap) {
        const rels = getEntityRelations(ent.id);
        let chipsHtml = ``;
        rels.forEach(function(r) {
          const isParent = r.from === ent.id;
          const targetId = isParent ? r.to : r.from;
          const dirLabel = isParent ? `→ ${targetId}` : `← ${targetId}`;
          chipsHtml += `
            <button type="button" class="rel-jump-btn" data-on-click="jumpToEntityFromRel('${targetId}', '${r.id}')" title="${r.rule}">
              <span class="rel-jump-card">${r.cardinality}</span>
              <span>${dirLabel}</span>
            </button>`;
        });
        chipsWrap.innerHTML = chipsHtml;
      }

      /* Tab Content */
      const bodyEl = document.getElementById(`inspector-body`);
      if (!bodyEl) return;

      if (state.inspectorTab === `attrs`) {
        const q = state.searchQuery.trim().toLowerCase();
        let rowsHtml = ``;
        ent.attributes.forEach(function(attr) {
          let keyHtml = keyBadges(attr) || `<span style="color:var(--on-surface-variant);">—</span>`;

          let refHtml = ``;
          if (attr.ref) {
            const targetEnt = attr.ref.split(`.`)[0];
            refHtml = `<div><button type="button" class="fk-link-btn" data-on-click="selectEntity('${targetEnt}')">참조: ${attr.ref}</button></div>`;
          }

          const nullText = attr.nullable ? `NULL` : `NOT NULL`;
          const isRowMatch = q && (attr.name.toLowerCase().indexOf(q) !== -1 || attr.desc.toLowerCase().indexOf(q) !== -1);

          rowsHtml += `
            <tr class="${isRowMatch ? `is-row-selected` : ``}">
              <td>${keyHtml}</td>
              <td class="mono-cell"><strong>${attr.name}</strong>${refHtml}</td>
              <td class="mono-cell"><div>${attr.type}</div><div style="color:var(--on-surface-variant); font-size:0.6875rem;">${nullText}</div></td>
              <td>${attr.desc}</td>
            </tr>`;
        });

        bodyEl.innerHTML = `
          <div class="table-wrap">
            <table class="carbon-table">
              <thead>
                <tr>
                  <th>KEY</th>
                  <th>속성명</th>
                  <th>타입 / 제약</th>
                  <th>설명 (HY-fluency 근거)</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>`;
      } else if (state.inspectorTab === `sample`) {
        let cardsHtml = `<div class="sample-card-list">`;
        ent.samples.forEach(function(sample, idx) {
          cardsHtml += `<div class="sample-record"><span class="mono-label">SAMPLE RECORD #${idx + 1}</span>`;
          Object.keys(sample).forEach(function(k) {
            cardsHtml += `
              <div class="sample-kv">
                <span class="sample-k">${k}</span>
                <span class="sample-v">${sample[k]}</span>
              </div>`;
          });
          cardsHtml += `</div>`;
        });
        cardsHtml += `</div>`;
        bodyEl.innerHTML = cardsHtml;
      } else if (state.inspectorTab === `ddl`) {
        const ddlText = generateDDL(ent);
        bodyEl.innerHTML = `
          <div class="ddl-box">
            <div class="ddl-header">
              <span class="ko-label">관계형 스키마 기준 CREATE TABLE 명세</span>
              <button type="button" class="btn btn-secondary" id="copy-ddl-btn" data-on-click="copyDDL()">SQL 복사</button>
            </div>
            <pre class="ddl-code" id="ddl-code-pre">${ddlText}</pre>
          </div>`;
      }
    }

    function generateDDL(ent) {
      const lines = [`CREATE TABLE ${ent.id} (`];
      const colLines = [];
      const fkLines = [];
      const pkCols = ent.attributes.filter(isPk).map(function(a) { return a.name; });
      ent.attributes.forEach(function(a) {
        if (/파생/.test(a.type)) { colLines.push(`  -- ${a.name}: 파생 속성(저장하지 않고 계산)`); return; }
        let def = `  ${a.name} ${a.type}`;
        if (!a.nullable) def += ` NOT NULL`;
        if (isPk(a) && pkCols.length === 1) def += ` PRIMARY KEY`;
        if (a.unique || a.key === `UK`) def += ` UNIQUE`;
        colLines.push(def);
        if (a.ref && ent.id === `Recording` && a.name === `clip_id`) return;
        if (a.ref && ent.id === `Recording` && a.name === `turn_no`) { fkLines.push(`  FOREIGN KEY (clip_id, turn_no) REFERENCES ShortsTurn(clip_id, turn_no)`); return; }
        if (a.ref) {
          const parts = a.ref.split(`.`);
          fkLines.push(`  FOREIGN KEY (${a.name}) REFERENCES ${parts[0]}(${parts[1]})`);
        }
      });
      if (pkCols.length > 1) fkLines.unshift(`  PRIMARY KEY (${pkCols.join(`, `)})`);
      if (ent.id === `Recording`) fkLines.push(`  CHECK ((lesson_id IS NOT NULL) + (clip_id IS NOT NULL) + (ipa_id IS NOT NULL) = 1)  -- 배타 관계`);
      const all = colLines.concat(fkLines);
      lines.push(all.join(`,\n`));
      lines.push(`);`);
      return lines.join(`\n`);
    }

    /* =========================================================================
       6. Render Bottom Catalog & Relationship Matrix Tables
       ========================================================================= */
    function renderCatalogTables() {
      const entTbody = document.getElementById(`entity-summary-tbody`);
      const relTbody = document.getElementById(`relation-matrix-tbody`);
      if (entTbody) {
        let html = ``;
        ENTITIES.forEach(function(ent) {
          const dom = DOMAINS[ent.domain];
          const pkNames = ent.attributes.filter(isPk).map(function(a) { return a.name; }).join(` + `);
          const fkCount = ent.attributes.filter(function(a) { return a.key === `FK`; }).length;
          const isSelected = ent.id === state.selectedEntityId;
          html += `
            <tr class="clickable-row ${isSelected ? `is-row-selected` : ``}" data-on-click="selectEntityAndScroll('${ent.id}')">
              <td>
                <div class="mono-cell"><strong>${ent.id}</strong></div>
                <div style="color:var(--on-surface-variant);">${ent.ko}</div>
              </td>
              <td><span class="tag ${dom.tagClass}">${dom.label.split(` · `)[0]}</span></td>
              <td class="mono-cell">${pkNames || `—`}</td>
              <td class="mono-cell">${fkCount}개</td>
              <td class="mono-cell">${ent.attributes.length}개</td>
            </tr>`;
        });
        entTbody.innerHTML = html;
      }

      if (relTbody) {
        let rHtml = ``;
        RELATIONS.forEach(function(rel) {
          const isSelected = rel.id === state.selectedRelId;
          const tagCls = rel.cardinality === `1:1` ? `tag-purple` : ``;
          rHtml += `
            <tr class="clickable-row ${isSelected ? `is-row-selected` : ``}" data-on-click="selectRelationAndScroll('${rel.id}')">
              <td><span class="tag ${tagCls}">${rel.cardinality}</span></td>
              <td class="mono-cell"><strong>${rel.from}</strong> → <strong>${rel.to}</strong></td>
              <td class="mono-cell">${rel.pk} ← ${rel.fk}</td>
              <td>${rel.rule}</td>
            </tr>`;
        });
        relTbody.innerHTML = rHtml;
      }
    }

    /* =========================================================================
       7. Hoisted Event Handlers (onclick / oninput / onchange)
       ========================================================================= */
    function selectEntity(entityId) {
      state.selectedEntityId = entityId;
      state.selectedRelId = null;
      renderAll();
    }

    function selectEntityAndScroll(entityId) {
      selectEntity(entityId);
      const ws = document.querySelector(`.workspace-grid`);
      if (ws) ws.scrollIntoView({ behavior: `smooth`, block: `start` });
    }

    function selectRelation(relId) {
      const rel = getRelation(relId);
      if (!rel) return;
      state.selectedRelId = relId;
      state.selectedEntityId = rel.to;
      renderAll();
    }

    function selectRelationAndScroll(relId) {
      selectRelation(relId);
      const ws = document.querySelector(`.workspace-grid`);
      if (ws) ws.scrollIntoView({ behavior: `smooth`, block: `start` });
    }

    function jumpToEntityFromRel(entityId, relId) {
      state.selectedEntityId = entityId;
      state.selectedRelId = relId;
      renderAll();
    }

    function clearRelationFocus() {
      state.selectedRelId = null;
      renderAll();
    }

    function setInspectorTab(tabKey) {
      state.inspectorTab = tabKey;
      [`attrs`, `sample`, `ddl`].forEach(function(k) {
        const btn = document.getElementById(`tab-btn-` + k);
        if (btn) {
          const active = k === tabKey;
          btn.classList.toggle(`is-active`, active);
          btn.setAttribute(`aria-selected`, active ? `true` : `false`);
        }
      });
      renderInspector();
    }

    function onFilterChange() {
      const searchEl = document.getElementById(`search-input`);
      const domEl = document.getElementById(`domain-filter`);
      const cardEl = document.getElementById(`card-filter`);
      state.searchQuery = searchEl ? searchEl.value : ``;
      state.domainFilter = domEl ? domEl.value : `all`;
      state.cardFilter = cardEl ? cardEl.value : `all`;

      /* Auto-select first matching entity if search has exact/clear match */
      if (state.searchQuery.trim()) {
        const hit = ENTITIES.find(function(e) { return matchesSearch(e, state.searchQuery.trim()); });
        if (hit) {
          state.selectedEntityId = hit.id;
          state.selectedRelId = null;
        }
      }
      renderAll();
    }

    function resetFilters() {
      const searchEl = document.getElementById(`search-input`);
      const domEl = document.getElementById(`domain-filter`);
      const cardEl = document.getElementById(`card-filter`);
      if (searchEl) searchEl.value = ``;
      if (domEl) domEl.value = `all`;
      if (cardEl) cardEl.value = `all`;
      state.searchQuery = ``;
      state.domainFilter = `all`;
      state.cardFilter = `all`;
      state.selectedRelId = null;
      renderAll();
    }

    function applyZoom() {
      const stage = document.getElementById(`erd-stage`);
      const readout = document.getElementById(`zoom-readout`);
      if (stage) {
        stage.style.transform = `scale(` + state.zoom + `)`;
      }
      if (readout) {
        readout.textContent = Math.round(state.zoom * 100) + `%`;
      }
    }

    function adjustZoom(delta) {
      const next = Math.min(1.4, Math.max(0.4, Number((state.zoom + delta).toFixed(2))));
      state.zoom = next;
      applyZoom();
    }

    function fitDiagram() {
      const vp = document.getElementById(`erd-viewport`);
      if (!vp) return;
      const w = vp.clientWidth;
      if (w > 0) {
        const fitted = Math.min(1, Math.max(0.45, Number(((w - 24) / CANVAS_W).toFixed(2))));
        state.zoom = fitted;
        applyZoom();
      }
    }

    function copyDDL() {
      const pre = document.getElementById(`ddl-code-pre`);
      const btn = document.getElementById(`copy-ddl-btn`);
      if (!pre || !btn) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(pre.textContent).then(function() {
          btn.textContent = `복사됨`;
          setTimeout(function() {
            const b = document.getElementById(`copy-ddl-btn`);
            if (b) b.textContent = `SQL 복사`;
          }, 1500);
        }).catch(function() {
          btn.textContent = `선택 후 복사 가능`;
        });
      }
    }

    function setupDragPan() {
      const vp = document.getElementById(`erd-viewport`);
      if (!vp) return;
      let isDown = false;
      let startX = 0;
      let startY = 0;
      let scrollLeft = 0;
      let scrollTop = 0;

      vp.addEventListener(`mousedown`, function(e) {
        if (e.target.closest(`button`) || e.target.closest(`.erd-edge-hit`)) return;
        isDown = true;
        vp.classList.add(`is-dragging`);
        startX = e.pageX - vp.offsetLeft;
        startY = e.pageY - vp.offsetTop;
        scrollLeft = vp.scrollLeft;
        scrollTop = vp.scrollTop;
      });
      window.addEventListener(`mouseup`, function() {
        isDown = false;
        vp.classList.remove(`is-dragging`);
      });
      vp.addEventListener(`mousemove`, function(e) {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - vp.offsetLeft;
        const y = e.pageY - vp.offsetTop;
        vp.scrollLeft = scrollLeft - (x - startX);
        vp.scrollTop = scrollTop - (y - startY);
      });
    }

    function renderAll() {
      renderERD();
      renderInspector();
      renderCatalogTables();
    }

    /* Initial Boot */
    document.addEventListener(`DOMContentLoaded`, function() {
      buildMarkerDefs();
      computeMetrics();
      renderAll();
      fitDiagram();
      setupDragPan();
    });

    /* 보안 설정(CSP) 때문에 HTML 안의 onclick 같은 속성은 실행되지 않는다.
       그래서 data-on-click="함수(인자)"를 여기서 한 번에 받아 해당 함수를 부른다. */
    function runAction(code) {
      const m = /^\s*([A-Za-z_]\w*)\((.*)\)\s*$/.exec(code || ``);
      if (!m || typeof window[m[1]] !== `function`) return;
      const args = m[2].trim() === `` ? [] : m[2].split(`,`).map(function(a) {
        a = a.trim();
        if (/^'.*'$/.test(a)) return a.slice(1, -1);
        return Number(a);
      });
      window[m[1]].apply(null, args);
    }
    [`click`, `input`, `change`].forEach(function(type) {
      document.addEventListener(type, function(ev) {
        const el = ev.target.closest ? ev.target.closest(`[data-on-${type}]`) : null;
        if (el) runAction(el.getAttribute(`data-on-${type}`));
      });
    });
