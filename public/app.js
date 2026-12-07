(function hyApp() {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const paths = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    map: '<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16"/>',
    book: '<path d="M12 6v15M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2z"/>',
    trophy:
      '<path d="M8 3h8v6a4 4 0 0 1-8 0zM8 5H4v3a4 4 0 0 0 4 4M16 5h4v3a4 4 0 0 1-4 4M12 13v6M8 21h8M9 19h6"/>',
    mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8"/>',
    play: '<path d="m8 4 12 8-12 8z"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    star: '<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
    flame: '<path d="M12 2c1 5 7 7 7 13a7 7 0 0 1-14 0c0-3 2-6 4-8 0 3 1 4 2 4 2-2 2-5 1-9z"/>',
    speaker: '<path d="m11 4-6 5H2v6h3l6 5zM15 8a5 5 0 0 1 0 8M18 5a9 9 0 0 1 0 14"/>',
    repeat:
      '<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    headphones:
      '<path d="M3 14V11a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="4" height="8" rx="2"/><rect x="17" y="12" width="4" height="8" rx="2"/>',
    spark: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5zM20 2v4M18 4h4"/>',
    edit: '<path d="m15 4 5 5M4 20l4-1L21 6l-5-5L3 14z"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    settings:
      '<circle cx="12" cy="12" r="3"/><path d="m9 3-1 3-3 1v4l-2 1 2 1v4l3 1 1 3h6l1-3 3-1v-4l2-1-2-1V7l-3-1-1-3z"/>',
  };
  function icon(name, size = 20) {
    return (
      '<svg width="' +
      size +
      '" height="' +
      size +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (paths[name] || paths.star) +
      "</svg>"
    );
  }
  const lessons = [
    {
      id: 1,
      title: "비슷한 소리 구별하기",
      en: "SOUND DISCOVERY",
      icon: "headphones",
      time: 5,
      tag: "소리 구별",
      topic: "/ɪ/ · /iː/",
      description: "sit과 seat, 작은 소리 차이부터 발견해요.",
      sample: "seat",
      marked: "<b>seat</b> <small>/siːt/ · 모델 음성</small>",
      question: "모델 음성을 듣고, 들리는 단어를 골라보세요.",
      choices: ["sit", "seat"],
      correct: 1,
      answer: "seat의 /iː/와 sit의 /ɪ/는 소리의 길이뿐 아니라 혀의 위치와 모음의 질도 달라요.",
      guide: [
        "모델의 sit과 seat를 번갈아 들어보세요.",
        "/iː/는 혀의 앞부분을 높게, /ɪ/는 그보다 조금 낮고 덜 앞쪽에 두는 모습을 위 조음 그림에서 확인해요.",
        "/iː/는 입술을 옆으로 펴고, /ɪ/는 입을 조금 더 열고 덜 펴서 두 모음이 구별되도록 말해보세요.",
      ],
      apply: "Please take a seat.",
      ipa: "i",
    },
    {
      id: 2,
      title: "단어의 강세 찾기",
      en: "WORD STRESS",
      icon: "star",
      time: 5,
      tag: "단어 강세",
      topic: "강세 음절 찾기",
      description: "더 두드러지는 음절에 귀 기울여요.",
      sample: "together",
      marked: "to<b>GE</b>ther <small>/təˈɡeðər/ · 강세는 두 번째 음절</small>",
      question: "together에서 강세가 있는 음절은 어디일까요?",
      choices: ["TO-geth-er", "to-GETH-er", "to-geth-ER"],
      correct: 1,
      answer:
        "together의 두 번째 음절에 강세가 있어요. 모든 음절을 똑같이 세게 말하지 않아도 괜찮아요.",
      guide: [
        "모델을 듣고 가장 두드러지는 음절을 찾아요.",
        "볼드체로 표시된 두 번째 음절을 중심으로 말해보세요.",
        "강세가 없는 음절은 상대적으로 가볍게 말하며 단어 전체를 들어보세요.",
      ],
      apply: "Let's work together.",
      ipa: null,
    },
    {
      id: 3,
      title: "문장의 리듬 익히기",
      en: "FIND YOUR RHYTHM",
      icon: "speaker",
      time: 6,
      tag: "문장 리듬",
      topic: "강약과 의미 단위",
      description: "강하게, 가볍게. 의미를 따라 리듬을 만들어요.",
      sample: "I'd like a cup of tea, please.",
      marked:
        "I'd like a <b>CUP</b> of <b>TEA</b>, please.<small>컵에 담긴 차를 요청하는 연습 모델</small>",
      question: "모델 음성에서 가장 짧고 약하게 들린 단어는?",
      choices: ["of", "cup", "tea"],
      correct: 0,
      answer: "of는 약한 형태 /əv/로 짧게 말해요(weak form). cup, tea는 내용어라 길고 분명해요.",
      guide: [
        "문장의 의미와 상황을 먼저 확인해요.",
        "모델에서 두드러지는 부분과 가볍게 이어지는 부분을 들어보세요.",
        "정해진 박자에 억지로 맞추기보다 의미가 잘 전달되는 리듬으로 말해요.",
      ],
      apply: "I'd like a glass of water, please.",
      ipa: null,
    },
    {
      id: 4,
      title: "단어를 연결해서 말하기",
      en: "LINK IT TOGETHER",
      icon: "repeat",
      time: 5,
      tag: "연결 발음",
      topic: "자음과 모음 이어 말하기",
      description: "단어 사이의 작은 다리를 놓아보세요.",
      sample: "Pick it up.",
      marked:
        '<span class="link">Pick⌣it⌣up.</span><small>단어 사이를 이어 말하는 연습 구간</small>',
      question: "모델 음성에서 Pick it up은 어떻게 들리나요?",
      choices: ["세 단어가 따로 끊겨 들려요", "한 덩어리로 이어져 들려요"],
      correct: 1,
      answer:
        "pick 끝 /k/가 it에, it 끝 /t/가 up에 붙어요. 미국 영어에서는 it up의 t가 플랩 [ɾ]이 되어 '피키럽'처럼 들려요.",
      guide: [
        "먼저 각 단어를 알고 있는지 확인해요.",
        "모델을 듣고 pick⌣it, it⌣up 구간을 이어 말해보세요.",
        "너무 빨리 말하려 하지 말고 천천히 이어 말한 뒤 속도를 조절해요.",
      ],
      apply: "Can you pick it up, please?",
      ipa: null,
    },
    {
      id: 5,
      title: "쇼츠 대사 섀도잉",
      en: "YOUR LITTLE SCENE",
      icon: "play",
      time: 6,
      tag: "섀도잉",
      topic: "카페에서 주문하기",
      description: "짧은 장면의 주인공이 되어 말해요.",
      sample: "Do you have coconut milk?",
      marked:
        "Do you have <b>CO</b>conut milk?<small>유튜브 쇼츠 · 커피숍 실제 대화 (Learn English with Camille)</small>",
      question: "모델 음성을 들어 보세요. 문장 끝 milk에서 목소리는 어떻게 움직이나요?",
      choices: ["올라가요", "내려가요"],
      correct: 0,
      answer:
        "예/아니오 질문이라 끝으로 갈수록 올라가요. coconut milk는 앞 단어 CO-에 힘이 가장 많이 들어가고, 거기서부터 milk까지 목소리가 올라가요. 올라가는 억양이 들리면 질문으로 알아듣기 쉬워요.",
      guide: [
        "먼저 전체 장면과 대사의 뜻을 이해해요.",
        "대사를 한 구간씩 듣고 멈춘 다음 따라 말해요.",
        "강세·리듬·연결 중 오늘 집중할 한 가지를 골라 다시 말해보세요.",
      ],
      apply: "Do you have almond milk?",
      ipa: null,
    },
    {
      id: 6,
      title: "새로운 상황에서 활용하기",
      en: "MAKE IT YOURS",
      icon: "spark",
      time: 7,
      tag: "상황에 적용",
      topic: "주문을 바꿔 말하기",
      description: "익숙한 표현을 내 상황으로 바꿔봐요.",
      sample: "Could I have juice instead?",
      marked:
        "Could I have <b>JUICE</b> instead?<small>차 대신 주스를 요청하는 새로운 상황</small>",
      question: "모델 음성에서 instead는 어디가 더 세게 들리나요?",
      choices: ["IN-stead", "in-STEAD"],
      correct: 1,
      answer:
        "instead는 둘째 음절 -STEAD에 강세가 있어요. 문장에서는 새로 바꾼 juice가 가장 두드러지고, instead는 그보다 약해요.",
      guide: [
        "원하는 것을 바꿔 말하는 상황을 떠올려요.",
        "배운 강세·리듬·연결 발음 중 하나를 직접 적용해요.",
        "교사나 짝이 어떤 의미로 이해했는지 확인하면 좋아요.",
      ],
      apply: "Could I have water instead?",
      ipa: null,
    },
  ];
  const articulationImages = {
    b: { src: "./articulation/b.png", page: 1 },
    ih: { src: "./articulation/ih.png", page: 2 },
    i: { src: "./articulation/i.png", page: 3 },
    ae: { src: "./articulation/ae.png", page: 4 },
    uh: { src: "./articulation/uh.png", page: 5 },
    f: { src: "./articulation/f.png", page: 6 },
    p: { src: "./articulation/p.png", page: 7 },
    th: { src: "./articulation/th.png", page: 8 },
    r: { src: "./articulation/r.png", page: 9 },
  };
  const ipaData = [
    {
      id: "b",
      symbol: "b",
      type: "자음",
      name: "유성 양순 파열음",
      word: "bat",
      pair: "pat",
      tip: "두 입술로 공기를 막았다가 열며 성대를 울려요. /p/와 비교해 소리의 차이를 들어보세요.",
      instructions: [
        "두 입술을 가볍게 닫아요.",
        "입술을 열며 성대의 진동을 느껴보세요.",
        "bat과 pat을 번갈아 듣고 연습해요.",
      ],
      level: 0.5,
    },
    {
      id: "ih",
      symbol: "ɪ",
      type: "모음",
      name: "짧은 앞쪽 모음",
      word: "sit",
      pair: "seat",
      tip: "/iː/보다 혀를 조금 낮고 덜 앞쪽에 두는 모음이에요. 길이 차이만이 아니라 소리의 질도 함께 들어보세요.",
      instructions: [
        "sit과 seat를 번갈아 들어보세요.",
        "입술을 둥글게 모으지 않고 혀 앞부분을 비교해요.",
        "모델을 듣고 sit을 녹음해보세요.",
      ],
      level: 0.45,
    },
    {
      id: "i",
      symbol: "iː",
      type: "모음",
      name: "높은 앞쪽 모음",
      word: "seat",
      pair: "sit",
      tip: "혀 앞부분을 높게 두고 입술을 둥글게 모으지 않아요. /ɪ/와 음질의 차이를 비교해보세요.",
      instructions: [
        "seat의 모델 음성을 들어요.",
        "조음 그림에서 높은 혀 앞부분을 확인해요.",
        "sit과 seat가 구별되도록 말해요.",
      ],
      level: 0.82,
    },
    {
      id: "ae",
      symbol: "æ",
      type: "모음",
      name: "낮은 앞쪽 모음",
      word: "cat",
      pair: "cut",
      tip: "혀 앞부분을 낮추고 입을 비교적 넓게 열어요. cat과 cut을 듣고 두 모음이 어떻게 다른지 확인해요.",
      instructions: [
        "cat의 모음을 들어보세요.",
        "혀 앞부분을 낮추고 턱을 자연스럽게 내려요.",
        "입을 과도하게 긴장시키지 않아요.",
      ],
      level: 0.15,
    },
    {
      id: "uh",
      symbol: "ʌ",
      type: "모음",
      name: "가운데 열린 모음",
      word: "cup",
      pair: "cap",
      tip: "입술을 둥글게 하지 않고 혀를 비교적 가운데에 두어요. cup과 cap의 음질 차이를 들어보세요.",
      instructions: [
        "cup과 cap을 번갈아 들어요.",
        "입술의 모양과 혀 위치를 편안하게 조절해요.",
        "모델과 내 음성을 비교해요.",
      ],
      level: 0.3,
    },
    {
      id: "f",
      symbol: "f",
      type: "자음",
      name: "무성 순치 마찰음",
      word: "fan",
      pair: "pan",
      tip: "윗니를 아랫입술에 가볍게 대고 틈으로 공기를 내보내요. 성대를 울리지 않는 소리예요.",
      instructions: [
        "윗니와 아랫입술의 접촉을 확인해요.",
        "공기를 완전히 막지 않고 내보내요.",
        "fan과 pan을 비교해보세요.",
      ],
      level: 0.5,
    },
    {
      id: "p",
      symbol: "p",
      type: "자음",
      name: "무성 양순 파열음",
      word: "pan",
      pair: "fan",
      tip: "두 입술로 공기를 막았다가 열어 내보내요. /f/처럼 마찰을 지속하는 소리와 구별해요.",
      instructions: [
        "두 입술을 가볍게 닫아요.",
        "막았던 공기를 열어 내보내요.",
        "pan과 fan을 번갈아 말해요.",
      ],
      level: 0.5,
    },
    {
      id: "th",
      symbol: "θ",
      type: "자음",
      name: "무성 치 마찰음",
      word: "think",
      pair: "sink",
      tip: "혀끝을 윗니 부근에 가볍게 대거나 치아 사이에 두고 공기를 내보내요. 이를 세게 물지 않아요.",
      instructions: [
        "치아와 혀끝 사이의 틈을 확인해요.",
        "성대를 울리지 않고 공기를 내보내요.",
        "think를 천천히 연습해요.",
      ],
      level: 0.6,
    },
    {
      id: "r",
      symbol: "ɹ",
      type: "자음",
      name: "치경 접근음",
      word: "red",
      pair: "led",
      tip: "영어의 /ɹ/는 여러 혀 모양으로 만들 수 있어요. 혀가 입천장에 닿지 않는 모델을 비교하고 교사의 안내를 받아보세요.",
      instructions: [
        "red의 음성을 들어요.",
        "혀가 입천장을 완전히 막지 않도록 해요.",
        "혀 모양은 한 가지만 있는 게 아니에요. 알아듣기 쉬운 소리가 나면 돼요.",
      ],
      level: 0.65,
    },
  ];
  // 쇼츠 장면. 영상은 다운로드하지 않고 유튜브 공식 임베드 주소로만 보여 준다.
  // start·end: 대사 구간(초, 정수만 됨). 자막 시점으로 정했으니 들어 보고 필요하면 숫자만 고친다.
  // lines: 화면에 보여 줄 대사, focus: 그중 따라 말할 줄 번호(0부터)
  const clips = [
    {
      title: "At the coffee shop",
      subtitle: "커피숍에서 주문하기",
      topic: "음식",
      color: "#e9f0e6",
      videoId: "LWRWHesgcIg",
      channel: "Learn English with Camille",
      start: 16,
      end: 24,
      lines: ["Maybe I'll just do a vanilla latte.", "Do you have coconut milk?"],
      focus: 1,
      note: "바닐라 라테를 주문하고, 코코넛 밀크가 있는지 물어봐요. Do you have / coconut milk? 처럼 두 덩어리로 묶어 말하고, 예/아니오 질문이라 끝으로 갈수록 목소리를 올려요.",
      lesson: 5,
      // ②대화하기 대본 (12/3 팀 확정). 턴마다 등장인물 대사(say) → 학생이 말할 문장(line) 하나.
      // situation: 등장인물 말을 알아듣고 내 대사가 왜 그 대답인지 잇는 한 줄 (12/5, 화면 글자만).
      // 선택지는 두지 않는다 (발음 연습에 집중, 12/3 결정).
      // tts: 화면 글자와 다르게 읽힐 문장 (3턴은 마침표로 넘겨 끝이 내려가게 한다).
      // recast: 두 번 다 못 알아들었을 때 등장인물이 맞는 표현으로 되받아 말하는 말.
      talk: {
        who: "바리스타",
        voice: "barista", // 모델 음성: Jenny, 여성 (server/tts.mjs의 VOICES)
        turns: [
          {
            say: "Hi! What can I get started for you?",
            situation: "바리스타가 무엇을 주문할지 물어봐요. 코코넛 밀크가 있는지 먼저 물어봐요.",
            line: { text: "Do you have coconut milk?", recast: "Oh, coconut milk?" },
            point: [
              "예/아니오 질문이라 끝으로 갈수록 올라가요 ↗.",
              "Do you have / coconut milk?처럼 두 덩어리로 묶어 말해요.",
            ],
          },
          {
            say: "Sorry, no coconut. We have oat and almond.",
            situation: "코코넛 밀크가 없대요! 대신 있는 오트 밀크로 바꿔서 주문해 봐요.",
            line: { text: "I'll do oat milk.", recast: "Oh, oat milk? Got it!" },
            point: [
              "OAT milk처럼 두 단어가 합쳐진 이름은 앞 단어에 힘을 줘요. 5단원 원리 그림의 CO-conut milk와 같은 규칙이에요.",
            ],
          },
          {
            say: "Would you like that iced or hot?",
            situation: "아이스와 따뜻한 것 중에 고르래요. 아이스로 대답해 봐요.",
            tts: "Would you like that iced or hot.",
            line: { text: "Iced, please.", recast: "Iced? Got it!" },
            point: [
              "바리스타 질문을 먼저 잘 들어 봐요. iced ↗ or hot ↘처럼 둘 중 하나를 고르는 질문은 끝이 내려가요. 1턴에서 내가 말한 예/아니오 질문(올라감)과 반대예요.",
              "Would you는 이어서 '우쥬'처럼 들려요(Could you와 같은 현상).",
              "대답도 평서문이라 내려가요. iced는 끝 /st/ 뒤에 '으'를 넣지 않아요(아이스트 ✕).",
            ],
          },
        ],
        closing: "Great! That'll be five forty.",
        // ③되돌아보기에 나란히 보여 줄 억양 비교
        compare: [
          {
            text: "Do you have coconut milk?",
            up: true,
            label: "예/아니오 질문 · 1턴에서 내가 말함",
          },
          {
            text: "Would you like that iced or hot?",
            up: false,
            label: "둘 중 고르는 질문 · 3턴에서 들음",
          },
        ],
      },
    },
    {
      title: "Lunch on day one",
      subtitle: "첫 출근한 동료와 점심 약속 잡기",
      topic: "일상",
      color: "#f6eadf",
      videoId: "R-WYkrc6fHg",
      channel: "Rachel's English",
      start: 28,
      end: 36,
      lines: [
        "Would you like to go to lunch later?",
        "Uh, yeah, that'd be great.",
        "We can walk to the cafeteria together.",
      ],
      focus: 2,
      note: "새로 온 동료에게 이따 점심을 같이 먹자고 해요. together는 둘째 음절 -GE-를 길고 분명하게, to-와 -ther는 짧고 가볍게 말해요.",
      lesson: 2,
      talk: {
        who: "동료",
        voice: "coworker", // 모델 음성: Emma
        turns: [
          {
            say: "Would you like to go to lunch later?",
            situation: "이따 점심을 같이 먹자고 해요. 좋다고 대답해 봐요.",
            line: { text: "Sure, I'd love to.", recast: "You'd love to? Awesome!" },
            point: [
              "대답에서 마음을 전하는 단어 LOVE에 가장 힘을 줘요. I'd처럼 줄여 말하는 부분은 짧고 가볍게 말해요.",
              "동료의 Would you도 '우쥬'처럼 이어서 들려요.",
              "문장 끝의 to는 줄이지 않고 /tu/로 말해요. 2턴 together의 to-(/tə/)와 비교해 보세요.",
            ],
          },
          {
            say: "Great. I'll meet you back here at 12:30.",
            situation: "12시 반에 여기서 만나재요. 그럼 식당까지 같이 걸어가자고 해 봐요.",
            line: {
              text: "Then we can walk to the cafeteria together.",
              recast: "Walk there together? Sure!",
            },
            point: [
              "together는 둘째 음절 -GE-를 길고 분명하게 말해요. to-는 '투'가 아니라 약한 /tə/예요.",
              "cafeteria는 셋째 음절 -TE-에 강세가 있어요(caf·e·TE·ri·a).",
              "walk의 l은 소리 내지 않아요(워크).",
              "can, to the는 약하게 말해요(/kən/, /tə ðə/).",
            ],
          },
        ],
        closing: "Sounds perfect. See you then!",
      },
    },
    {
      title: "See you this weekend",
      subtitle: "주말 계획 이야기하기",
      topic: "일상",
      color: "#e9edf7",
      videoId: "gY_1hJzxe2o",
      channel: "English Stories with Sema",
      start: 0,
      end: 5,
      lines: ["Hey, Emma. Are you free on Saturday?", "Yes, I am."],
      focus: 1,
      note: "친구에게 토요일에 시간이 있는지 물어봐요. Yes, I am은 yes 끝의 /s/를 다음 모음 I에 붙이고, I와 am 사이에는 가벼운 /j/가 끼어 '예사이얌'처럼 이어 말해요. pick it up과 같은 연결 원리예요.",
      lesson: 4,
      talk: {
        who: "친구",
        voice: "friend", // 모델 음성: Brian
        turns: [
          {
            say: "Hey, Emma. Are you free on Saturday?",
            situation: "토요일에 시간 있냐고 물어요. 있다고 대답해 봐요.",
            line: { text: "Yes, I am.", recast: "Oh, you are? Great!" },
            point: [
              "앞 단어 끝 자음을 다음 모음에 붙여요. Yes‿I는 yes 끝 /s/를 I에 붙여 '예사이'처럼 이어 말해요. pick‿it‿up과 같은 원리예요.",
              "I‿am은 두 모음 사이에 가벼운 /j/가 끼어 '아이얌'처럼 들려요(see it과 같은 모음+모음 연결).",
            ],
          },
          {
            say: "Want to go to the movies?",
            situation: "영화 보러 가자고 해요. 좋다고 하고, 무슨 내용인지 물어봐요.",
            line: {
              text: "Sounds good! What's it about?",
              recast: "What's it about? Good question!",
            },
            point: [
              "What's‿it‿about에서 it about의 t는 모음 사이에서 혀를 한 번 튕기는 소리(플랩)로 바뀌어 '왓츠이러바웃'처럼 들려요. 4단원 it up과 똑같은 현상이에요.",
              "실제 영상에서 Want to는 'wanna'처럼 들려요.",
            ],
          },
        ],
        closing: "It's a comedy. It starts at seven. See you Saturday!",
      },
    },
  ];
  const storageKey = "hy-fluency-v1";
  const defaults = {
    name: "학습자",
    xp: 0,
    completed: [],
    checkins: [],
    interests: ["일상", "음식"],
    homeMode: "map",
    notes: [],
    practiceDays: {},
    recordDays: [],
    listenDays: [],
    reminders: true,
    lastAssess: {},
    aiFeedback: {}, // 단원별 가장 최근 AI 피드백 (교사 노트 초안용, 이 브라우저에만)
    notifSeen: "",
  };
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) || "null");
  } catch {}
  let state = { ...defaults, ...saved };
  state.completed = Array.isArray(state.completed)
    ? state.completed.filter((v) => Number.isInteger(v) && v >= 1 && v <= 6)
    : [];
  state.notes = Array.isArray(state.notes) ? state.notes : [];
  state.lastAssess =
    state.lastAssess && typeof state.lastAssess === "object" && !Array.isArray(state.lastAssess)
      ? state.lastAssess
      : {};
  state.aiFeedback =
    state.aiFeedback && typeof state.aiFeedback === "object" && !Array.isArray(state.aiFeedback)
      ? state.aiFeedback
      : {};
  let view = location.hash.slice(1) || "home",
    ipaFilter = "전체",
    ipaSearch = "",
    selectedIpa = "i",
    working = null,
    recorder = null,
    stream = null,
    blob = null,
    blobURL = null,
    audioCtx = null,
    recordTimer = null,
    seconds = 0,
    recording = false,
    assessAvailable = false,
    feedbackAvailable = false,
    toastTimer = null,
    speaking = false,
    ttsAvailable = false,
    lastFocus = null;
  const today = () => new Date().toLocaleDateString("en-CA");
  const nav = [
    ["home", "check", "학습"],
    ["curriculum", "play", "쇼츠"],
    ["ipa", "book", "발음 사전"],
    ["league", "trophy", "리그"],
  ];
  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      toast("이 브라우저에서는 학습 기록 저장이 제한되어 있어요.");
    }
  }
  function toast(message) {
    const box = $("#toast");
    box.textContent = message;
    box.classList.add("toastshow");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.remove("toastshow"), 3500);
  }
  function streak() {
    let n = 0;
    const d = new Date();
    if (!state.checkins.includes(today())) d.setDate(d.getDate() - 1);
    while (state.checkins.includes(d.toLocaleDateString("en-CA"))) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  function lessonBy(id) {
    return lessons.find((l) => l.id === Number(id)) || lessons[0];
  }
  function nextLesson() {
    return lessons.find((l) => !state.completed.includes(l.id)) || lessons[0];
  }
  function go(to) {
    if (!["home", "curriculum", "ipa", "league", "teacher"].includes(to)) to = "home";
    view = to;
    location.hash = to;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function sidebar() {
    return `<aside class="sidebar story-nav"><nav aria-label="주요 메뉴">${nav.map(([id, ic, label]) => `<button class="navitem ${view === id ? "active" : ""}" data-act="nav" data-to="${id}" ${view === id ? 'aria-current="page"' : ""}><span class="drawn-icon ${ic}">${icon(ic, 29)}</span><span>${label}</span></button>`).join("")}</nav></aside>`;
  }
  function topbar() {
    return `<header class="topbar story-topbar"><button class="storybook-brand" data-act="nav" data-to="home" aria-label="HY-fluency 학습"><span class="mini-lion"><img src="./hy-logo.jpeg" alt=""></span><strong>HY-fluency</strong></button><div class="topactions"><button class="statpill flame" data-act="activity" aria-label="나의 학습 기록">${icon("flame", 16)} ${streak()}일</button><button class="statpill points" data-act="nav" data-to="league" aria-label="나의 포인트와 리그">${icon("star", 16)} ${state.xp}</button><button class="bell ${unreadNotice() ? "unread" : ""}" data-act="notifications" aria-label="${unreadNotice() ? "학습 알림, 새 알림 있음" : "학습 알림"}">${icon("bell", 18)}</button></div></header>`;
  }
  function footer() {
    return '<footer class="footnote story-footnote">하이리온과 함께, 한 걸음씩 자라는 나의 영어.</footer>';
  }
  function hero() {
    return `<section class="hero"><div class="herocopy"><span class="microtag">YOUR VOICE, YOUR PACE</span><h2>조금씩, 더 자연스럽게.<br>오늘도 하이리온과 함께!</h2><p>듣고, 발견하고, 다시 말하며<br>나만의 발음 습관을 만들어봐요.</p><button class="primary" data-act="lesson" data-id="${nextLesson().id}">${state.completed.length ? "이어서 학습하기" : "첫 번째 미션 시작하기"} ${icon("arrow", 15)}</button></div><div class="heroart"><img src="./hy-logo.jpeg" alt="파란 갈기의 하이리온이 졸업 모자를 쓰고 응원하는 그림"></div></section>`;
  }
  function pathMap() {
    return `<div class="tracktop"><div><strong>Chapter 01</strong> <span style="color:#9aaabd;margin-left:7px">소리에서 나의 문장까지</span></div><span class="tag">${state.completed.length} / 6 완료</span></div><div class="track">${lessons.map((l) => `<button class="node ${state.completed.includes(l.id) ? "done" : l.id === nextLesson().id ? "current" : ""}" data-act="lesson" data-id="${l.id}">${l.id === nextLesson().id ? '<span class="currentflag">여기서 시작해요</span>' : ""}<span class="number">${state.completed.includes(l.id) ? icon("check", 20) : l.id}</span><div><span class="tag ${l.id % 2 ? "green" : "yellow"}">${l.tag}</span><h3>${l.title}</h3><small>${icon("clock", 11)} ${l.time}분 · ${l.topic}</small></div></button>`).join("")}</div><div class="trackfooter">${icon("info", 13)} 모든 단계를 미리 체험할 수 있어요. 나의 속도로 연습해요.</div>`;
  }
  function quests() {
    const tasks = [
      ["headphones", "모델 음성 듣기", state.listenDays.includes(today())],
      ["mic", "내 목소리 녹음하기", state.recordDays.includes(today())],
      [
        "check",
        "학습 미션 완료하기",
        Object.keys(state.practiceDays).some((k) => k.startsWith(today())),
      ],
    ];
    let count = tasks.filter((x) => x[2]).length;
    return `<section class="card"><div class="cardhead"><h2>오늘의 작은 목표</h2><span class="tag">${count} / 3</span></div><div class="progress"><i style="width:${(count / 3) * 100}%"></i></div>${tasks.map(([ic, title, done]) => `<div class="quest"><div class="questicon">${icon(ic, 15)}</div><span>${title}</span><small>${done ? icon("check", 16) : "아직"}</small></div>`).join("")}</section>`;
  }
  function weekdays() {
    const now = new Date(),
      day = (now.getDay() + 6) % 7;
    return `<div class="weekdays">${["월", "화", "수", "목", "금", "토", "일"]
      .map((label, i) => {
        let d = new Date();
        d.setDate(now.getDate() - day + i);
        const has = state.checkins.includes(d.toLocaleDateString("en-CA"));
        return `<div class="day ${i === day ? "today" : ""}"><b>${has ? icon("check", 12) : i === day ? "·" : ""}</b>${label}</div>`;
      })
      .join(
        "",
      )}</div><p class="weekdays-legend"><span><b class="legend-dot"></b> 오늘</span><span><b class="legend-check">${icon("check", 12)}</b> 출석한 날</span></p>`;
  }
  function rightColumn() {
    let checked = state.checkins.includes(today());
    return `<aside class="rightcol"><section class="card checkbanner"><span class="tag yellow">${icon("spark", 12)} DAILY CHECK-IN</span><h3>${checked ? "오늘도 한 걸음, 잘 왔어요!" : "오늘의 첫걸음에 +10 P"}</h3><p>${checked ? "작은 연습이 쌓여 나의 문장이 돼요." : "출석하고 오늘의 발음 여정을 시작해요."}</p><button class="primary" data-act="checkin" ${checked ? "disabled" : ""}>${checked ? icon("check", 14) + " 출석 완료" : "오늘 출석하기"}</button></section>${quests()}<section class="card"><div class="cardhead"><h2>꾸준함의 기록</h2><span class="tag green">${streak()}일 연속</span></div><p class="subtle">하루 한 번, 나를 위한 연습 시간.</p>${weekdays()}</section></aside>`;
  }
  function sceneSvg(kind = 0) {
    const art =
      kind === 1
        ? '<rect x="28" y="58" width="114" height="50" rx="10" fill="#e8c9a6"/><circle cx="66" cy="83" r="18" fill="#fbfaf4"/><path d="M56 89l10-17 10 17z" fill="#e3b35f"/><circle cx="108" cy="80" r="10" fill="#d9775f"/><path d="M108 70q3-7 9-7" fill="none" stroke="#8fa77e" stroke-width="3" stroke-linecap="round"/><path d="M96 97h30" stroke="#c9a27e" stroke-width="4" stroke-linecap="round"/><path d="M18 118h134" stroke="#b7ac99" stroke-width="2"/>'
        : kind === 2
          ? '<path d="m32 52 58-22 49 28-55 21z" fill="#a7b6d3"/><path d="M33 54v44l50 23 55-35V59L84 80z" fill="#ced8e8"/><path d="M84 80v40M43 69l29 13M43 80l29 13M97 78l30-15" stroke="#9fafd0" stroke-width="2"/><circle cx="128" cy="26" r="14" fill="#f4d788"/>'
          : '<path d="M42 45h71v42a24 24 0 0 1-24 24H66a24 24 0 0 1-24-24z" fill="#fbfaf4"/><path d="M113 55h9a15 15 0 0 1 0 30h-9" fill="none" stroke="#fbfaf4" stroke-width="9"/><ellipse cx="78" cy="45" rx="35" ry="9" fill="#ddc5a3"/><path d="M65 30q-10-10 0-22M81 28q-10-10 0-22M96 28q-10-10 0-22" fill="none" stroke="#bbcdb7" stroke-width="3" stroke-linecap="round"/><ellipse cx="80" cy="117" rx="51" ry="5" fill="#ccd6c6"/>';
    return `<svg viewBox="0 0 170 135" xmlns="http://www.w3.org/2000/svg"><circle cx="148" cy="14" r="16" fill="#fff" opacity=".35"/><circle cx="19" cy="88" r="25" fill="#fff" opacity=".25"/>${art}</svg>`;
  }
  function shorts() {
    return `<div class="shortsgrid">${clips.map((c, i) => `<button class="shortcard" data-act="clip" data-id="${i}"><div class="shortscene" style="background:${c.color}">${sceneSvg(i)}<span class="sceneplay">${icon("play", 15)}</span></div><div class="shortinfo"><span class="tag ${i === 1 ? "orange" : i === 2 ? "" : "green"}">${c.topic} · 유튜브 쇼츠</span><h3>${c.title}</h3><p>${c.subtitle}</p></div></button>`).join("")}</div><p class="modehint">① 실제 유튜브 쇼츠의 대사 구간을 보고 → ② 등장인물과 짧게 대화하고 → ③ 내가 한 말을 되돌아봐요. 영상 출처(채널)는 장면을 열면 보여요.</p>`;
  }
  function homeSceneSvg(stepId) {
    const art =
      stepId === 1
        ? '<path d="M52 84V70a33 33 0 0 1 66 0v14" fill="none" stroke="#859d84" stroke-width="6" stroke-linecap="round"/><rect x="44" y="72" width="16" height="30" rx="8" fill="#fbfaf4" stroke="#859d84" stroke-width="2.4"/><rect x="110" y="72" width="16" height="30" rx="8" fill="#fbfaf4" stroke="#859d84" stroke-width="2.4"/><circle cx="76" cy="76" r="6" fill="#bfd3bc"/><circle cx="96" cy="76" r="8" fill="#87a989"/>'
        : stepId === 2
          ? '<rect x="44" y="74" width="20" height="30" rx="7" fill="#e5d0ba"/><rect x="74" y="48" width="22" height="56" rx="8" fill="#d49d68"/><rect x="106" y="78" width="20" height="26" rx="7" fill="#e5d0ba"/><circle cx="85" cy="31" r="8" fill="#f1cd77"/><path d="M36 112h98" stroke="#cbb69d" stroke-width="2.2" stroke-linecap="round"/>'
          : stepId === 3
            ? '<path d="M28 84q22-36 44 0t44 0t26-18" fill="none" stroke="#9fafd0" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="66" r="8" fill="#fbfaf4" stroke="#9fafd0" stroke-width="2.5"/><circle cx="94" cy="66" r="10" fill="#f4d788" stroke="#c2a457" stroke-width="2"/><circle cx="132" cy="72" r="7" fill="#ced8e8"/>'
            : stepId === 4
              ? '<rect x="34" y="72" width="42" height="24" rx="12" fill="#fbfaf4" stroke="#c8b68a" stroke-width="2.4"/><rect x="94" y="72" width="42" height="24" rx="12" fill="#fbfaf4" stroke="#c8b68a" stroke-width="2.4"/><path d="M56 68q29-28 58 0" fill="none" stroke="#87a989" stroke-width="4" stroke-linecap="round"/><circle cx="85" cy="52" r="6" fill="#f1cd77"/>'
              : stepId === 5
                ? '<rect x="36" y="42" width="66" height="40" rx="14" fill="#fbfaf4" stroke="#d8a89d" stroke-width="2.4"/><path d="M52 82l-8 13 18-13" fill="#fbfaf4" stroke="#d8a89d" stroke-width="2.2" stroke-linejoin="round"/><rect x="70" y="64" width="66" height="40" rx="14" fill="#f1d5ce" stroke="#c88d80" stroke-width="2.2"/><path d="M54 62h30M86 84h34" stroke="#c88d80" stroke-width="3" stroke-linecap="round"/>'
                : '<rect x="44" y="38" width="82" height="68" rx="12" fill="#fbfaf4" stroke="#9fbcc8" stroke-width="2.4"/><path d="M85 38v68M56 58h18M56 72h18M96 58h18M96 72h18" stroke="#b8cfd8" stroke-width="2.4" stroke-linecap="round"/><path d="m124 30 3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#f1cd77"/>';
    return `<svg viewBox="0 0 170 135" xmlns="http://www.w3.org/2000/svg"><circle cx="148" cy="14" r="16" fill="#fff" opacity=".35"/><circle cx="19" cy="88" r="25" fill="#fff" opacity=".25"/>${art}</svg>`;
  }
  // 메인화면 하이리온(12/3): 그림 파일은 그대로 두고 둥근 틀로 얼굴만 보이게 자른다.
  // 12/7: 이름을 바꿨으면 하이리온이 이름을 불러 준다. 말풍선 아래에서 바로 프로필(이름·관심 주제)을 바꾼다.
  function homeLion(l) {
    const who = state.name && state.name !== defaults.name ? `${esc(state.name)}님, ` : "";
    const msg =
      state.completed.length === lessons.length
        ? `${who}여섯 단계 완료! 다시 연습해 봐요.`
        : state.completed.length === 0
          ? `${who}<b>${l.id}단계</b>부터 같이 들어 봐요!`
          : `${who}<b>${l.id}단계 · ${esc(l.tag)}</b>, 같이 해 봐요!`;
    return `<div class="home-lion"><span class="home-lion-face"><img src="./hy-logo.jpeg" alt=""></span><div class="home-lion-talk"><p class="home-lion-bubble">${msg}</p><button class="home-lion-edit" data-act="settings" data-focus="name">${icon("edit", 13)} 이름 · 관심 주제 바꾸기</button></div></div>`;
  }
  function home() {
    const pastels = ["#e9f0e6", "#f6eadf", "#e9edf7", "#f6f0dc", "#f7e6e4", "#e5eff3"],
      checked = state.checkins.includes(today()),
      allDone = state.completed.length === lessons.length;
    return `<section class="learning-page storybook-home"><div class="storybook-pagehead"><span class="paper-tab">${icon("map", 18)} CHAPTER 01</span><h1>나의 발음 캠퍼스</h1><p>작은 디딤돌부터, 한 걸음씩!</p><span class="doodle-spark">✦</span></div><div class="home-status-bar"><button class="home-status-pill" data-act="activity" aria-label="학습 진도와 기록 보기">${icon(allDone ? "check" : "star", 15)} <span>진도 <strong>${state.completed.length} / ${lessons.length}</strong>${allDone ? " 완료" : ""}</span></button><button class="home-status-pill ${checked ? "checked" : "checkin"}" data-act="${checked ? "activity" : "checkin"}" aria-label="${checked ? "오늘 출석 완료, 기록 보기" : "오늘 출석하고 10포인트 받기"}">${icon(checked ? "check" : "star", 15)} <span>${checked ? "오늘도 출석 완료!" : "오늘의 출석 선물 +10"}</span></button></div><div class="home-steps">${lessons
      .map((l, i) => {
        const done = state.completed.includes(l.id),
          unlocked = l.id === 1 || state.completed.includes(l.id - 1) || done,
          current = !done && unlocked,
          locked = !done && !unlocked,
          tone = done || current ? "green" : "";
        // 하이리온 말풍선: '지금 할 차례'인 카드 바로 위 (모두 끝났으면 첫 카드 위)
        const lion = (allDone ? i === 0 : l.id === nextLesson().id) ? homeLion(l) : "";
        return `${lion}<button class="home-step-card ${done ? "done" : current ? "current" : "locked"}" data-act="lesson" data-id="${l.id}"${locked ? ` data-locked="true" title="${nextLesson().id}단계를 먼저 하면 더 쉬워요"` : ""} aria-label="${l.id}단계 ${l.title}, ${l.tag}, 약 ${l.time}분${done ? ", 완료" : current ? ", 지금 학습 가능" : `, 아직 잠긴 단계. ${nextLesson().id}단계를 먼저 하면 더 쉬워요`}" ><div class="home-step-scene" style="background:${pastels[i]}">${homeSceneSvg(l.id)}<span class="home-step-badge ${done ? "done" : current ? "current" : "locked"}">${done ? icon("check", 15) : "0" + l.id}</span></div><div class="home-step-info"><div class="home-step-meta"><span class="tag ${tone}">${l.id}단계 · ${l.tag}</span><span class="home-step-time">${icon("clock", 11)} ${l.time}분</span>${done ? `<span class="tag green home-state-tag">${icon("check", 11)} 완료</span>` : current ? '<span class="tag home-state-tag current-pill">지금 학습 가능</span>' : `<span class="home-step-lock" aria-hidden="true">${icon("lock", 13)}</span>`}</div><h3>${l.title}</h3><p>${l.description}</p></div></button>`;
      })
      .join(
        "",
      )}</div><p class="modehint home-hint">${allDone ? "여섯 단계를 모두 마쳤어요! 원하는 카드를 눌러 다시 연습해보세요." : "열려 있는 단계부터 하면 쉬워요. 잠긴 단계도 눌러서 미리 볼 수 있어요."}</p></section>`;
  }
  function curriculum() {
    return `<section class="learning-page story-shorts"><div class="storybook-pagehead"><span class="paper-tab coral">${icon("play", 18)} SHORTS GARDEN</span><h1>짧은 장면 속으로!</h1><p>듣고, 따라 하고, 나의 대사로 말해요.</p><span class="doodle-spark">✦</span></div><section class="shorts-paper">${shorts()}</section><button class="story-backlink" data-act="nav" data-to="home">${icon("check", 17)} 발음 캠퍼스로 돌아가기</button></section>`;
  }
  // 조음 그림 파일(public/articulation/*.png)은 배경이 순수한 흰색이라 크림색 상자 위에서
  // 흰 네모가 드러난다. 파일은 그대로 두고 화면에서 흰색이 배경에 녹아들게 한다(multiply).
  function mouthModel(item) {
    const file = articulationImages[item.id];
    return `<figure class="modelbox uploaded-articulation"><span class="tag">팀 제공 조음 자료 · /${esc(item.symbol)}/</span><img style="mix-blend-mode:multiply" src="${file.src}" alt="${esc(item.word)}의 ${esc(item.symbol)} 발음: ${esc(item.name)}의 입 모양과 혀 위치를 보여주는 사용자 제공 그림" decoding="async"><figcaption>${esc(item.word)} · /${esc(item.symbol)}/</figcaption></figure>`;
  }
  function ipaPage() {
    const options = ipaData.filter(
      (x) =>
        (ipaFilter === "전체" || x.type === ipaFilter) &&
        (!ipaSearch ||
          [x.symbol, x.word, x.name].join(" ").toLowerCase().includes(ipaSearch.toLowerCase())),
    );
    const s = ipaData.find((x) => x.id === selectedIpa) || ipaData[0];
    return `<div class="storybook-pagehead"><span class="paper-tab sage">${icon("book", 18)} SOUND NOTEBOOK</span><h1>하이리온의 발음 노트</h1><p>궁금한 소리를 골라, 입 모양부터 살펴봐요.</p><span class="doodle-spark">✿</span></div><input class="input search" id="ipaSearch" type="search" placeholder="발음 기호나 단어 검색 (예: seat)" value="${esc(ipaSearch)}" aria-label="발음 검색"><div class="filters">${["전체", "모음", "자음"].map((f) => `<button class="filter ${ipaFilter === f ? "active" : ""}" data-act="ipaFilter" data-value="${f}">${f}</button>`).join("")}</div><div class="ipagrid">${options.length ? options.map((x) => `<button class="card ipacard ${selectedIpa === x.id ? "selected" : ""}" data-act="ipaSelect" data-id="${x.id}" aria-pressed="${selectedIpa === x.id}"><img class="ipa-card-picture" style="mix-blend-mode:multiply" src="${articulationImages[x.id].src}" alt="" loading="lazy"><span class="ipa">/${x.symbol}/</span><h3>${x.word}</h3><small>${x.name}</small></button>`).join("") : '<p class="subtle">검색 결과가 없어요. 다른 단어로 검색해보세요.</p>'}</div><section class="card ipapanel" id="ipaDetail">${mouthModel(s)}<div class="guide"><span class="tag">${s.type} · IPA REVIEW</span><h3>/${s.symbol}/ · ${s.word}</h3><p>${s.tip}</p><ol>${s.instructions.map((t) => `<li>${t}</li>`).join("")}</ol><div class="smallrow" style="justify-content:flex-start"><button class="secondary" data-act="speak" data-text="${esc(s.word)}">${icon("speaker", 16)} ${s.word} 듣기</button><button class="outlinebtn" data-act="speak" data-text="${esc(s.pair)}">${s.pair} 비교</button><button class="primary" data-act="ipaPractice" data-id="${s.id}">${icon("mic", 16)} 녹음 연습</button></div></div></section><p class="modehint">제공된 조음 그림을 보며 입 모양과 혀 위치를 확인해보세요.</p>`;
  }
  function league() {
    const people = [
      { name: "한양사자", xp: 240 },
      { name: "영어좋아", xp: 180 },
      { name: "화이팅", xp: 120 },
      { name: "열정", xp: 70 },
      { name: state.name, xp: state.xp, mine: true },
    ].sort((a, b) => b.xp - a.xp);
    return `<section class="league-page"><div class="storybook-pagehead"><span class="paper-tab honey">${icon("trophy", 18)} LITTLE ACHIEVEMENTS</span><h1>함께 자라는 별빛 리그</h1><p>작은 연습이 모여 반짝이는 별이 돼요.</p><span class="doodle-spark">✧</span></div><div class="league-badges" aria-label="리그 단계"><span class="shield bronze">${icon("star", 25)}</span><span class="shield silver">${icon("star", 29)}</span><span class="shield current-shield">${icon("trophy", 42)}</span><span class="shield emerald">${icon("star", 29)}</span><span class="shield future">${icon("star", 25)}</span></div><div class="league-title"><h2>새싹 리그</h2><span class="tag">시연용 샘플 리그</span></div><section class="card league-board"><div class="board-caption"><span>이번 여정의 참가자</span><span>활동 포인트</span></div>${people.map((p, i) => `<div class="leader ${p.mine ? "mine" : ""}"><span class="rank">${i + 1}</span><span class="lion-avatar"><img src="./hy-logo.jpeg" alt=""></span><span class="person">${esc(p.name)} ${p.mine ? `<span class="tag">나</span><button class="league-rename" data-act="settings" data-focus="name" aria-label="리그에 보이는 내 이름 바꾸기">${icon("edit", 12)} 이름 바꾸기</button>` : ""}<small>${p.mine ? "이 브라우저의 학습 기록" : "샘플 참가자"}</small></span><strong>${p.xp}<small> P</small></strong></div>`).join("")}</section><p class="league-note">참가자는 시연용 예시예요. 내 포인트는 실제 학습 참여 기록이며 발음 점수가 아니에요.</p><button class="textbtn points-help" data-act="rewards">포인트는 어떻게 모으나요? ${icon("info", 15)}</button></section>`;
  }
  // 교사 노트 (12/5 개념 정리): 교사가 단원을 골라 관찰한 부분 → 이유와 수정 방법 → 다음 연습을 써서
  // 저장하면, 그 노트가 학생의 그 단원 ③녹음·비교 화면에 보인다. 교사가 쓰고 학생은 받아 본다.
  // 입구는 학습 기록 → [교사 노트] 하나. AI 초안은 이 화면 안에서만 만든다 (AI가 생성 → 교사가 보완).
  let teacherLesson = 1;
  function teacherDraftHTML(id) {
    const f = state.aiFeedback[id];
    if (!f) return "";
    return `<div class="teacher-draft"><button class="outlinebtn ai-note-btn" type="button" data-act="noteDraft">${icon("spark", 14)} 학생의 최근 분석으로 초안 만들기</button><p class="modehint">최근 분석 ${esc(f.date)}${f.sentence ? ` · ${esc(f.sentence)}` : ""}. AI가 세 칸을 미리 채우면 선생님이 읽고 고쳐서 저장해요.</p></div>`;
  }
  function teacher() {
    return `<section class="teacher-page"><div class="storybook-pagehead"><span class="paper-tab">${icon("edit", 18)} TEACHER'S NOTE</span><h1>교사 노트</h1><p>선생님이 단원을 골라 관찰한 점과 고치는 방법을 남겨요.<br>저장한 노트는 학생의 그 단원 ③ 녹음 · 비교 화면에 보여요.</p><span class="doodle-spark">✎</span></div><div class="teachergrid"><form class="card paper-card" id="teacherForm"><span class="tag">선생님용</span><label class="field" for="noteLesson">어느 단원인가요?</label><select id="noteLesson">${lessons.map((l) => `<option value="${l.id}" ${l.id === teacherLesson ? "selected" : ""}>${l.id}단계. ${l.title}</option>`).join("")}</select><div id="teacherDraft">${teacherDraftHTML(teacherLesson)}</div><label class="field" for="noteWhere">① 어디서 알아듣기 어려웠나요?</label><textarea id="noteWhere" required maxlength="500" placeholder="예: pick it up을 단어마다 끊어서 말했어요."></textarea><label class="field" for="noteHow">② 왜 그렇게 들렸고, 어떻게 고칠까요?</label><textarea id="noteHow" required maxlength="500" placeholder="예: pick_it 구간을 느리게 이어 말한 뒤 모델과 비교해보세요."></textarea><label class="field" for="noteNext">③ 다음에 연습할 문장</label><input class="input" id="noteNext" required maxlength="200" placeholder="예: Can you pick it up?"><button class="primary" type="submit" style="margin-top:19px">노트 저장 ${icon("check", 15)}</button><p class="modehint">시연용이라 교사 계정 없이 이 브라우저에만 저장돼요.</p></form><section class="card paper-card"><div class="cardhead"><h2>저장한 교사 노트</h2><span class="tag">${state.notes.length}개</span></div>${
      state.notes.length
        ? state.notes
            .slice()
            .reverse()
            .map(
              (n) =>
                `<article class="teacherentry"><span class="tag">${esc(n.lesson)}단계 · ${lessonBy(n.lesson).tag} · ${esc(n.date)}</span><h4 style="margin-top:10px">${esc(n.where)}</h4><p>${esc(n.how)}</p><p style="margin-top:8px"><strong>다음 연습</strong> ${esc(n.next)}</p><button class="textbtn" data-act="deleteNote" data-id="${n.id}" style="font-size:10px;margin-top:8px">이 노트 삭제</button></article>`,
            )
            .join("")
        : `<div class="empty">${icon("edit", 36)}<h3>아직 저장한 노트가 없어요</h3><p>위 칸을 채워 첫 노트를 남겨 보세요.<br>학습 단원에 들어가면 바로 보여요.</p></div>`
    }</section></div></section>`;
  }
  function activity() {
    showModal(
      modalHeader("MY LITTLE STEPS", "나의 학습 기록") +
        `<div class="modalbody"><div class="activity-summary"><div><strong>${streak()}</strong><span>연속 출석</span></div><div><strong>${state.completed.length}<small> / 6</small></strong><span>완료한 단원</span></div><div><strong>${state.xp}</strong><span>활동 포인트</span></div></div>${weekdays()}${quests()}<div class="smallrow" style="justify-content:flex-start;margin:12px 0"><button class="outlinebtn" data-act="settings">프로필 설정</button><button class="outlinebtn" data-act="nav" data-to="teacher">교사 노트</button></div><button class="textbtn" data-act="about">앱 이용 안내 ${icon("info", 14)}</button></div>`,
      true,
    );
  }
  function rewards() {
    showModal(
      modalHeader("SMALL WINS", "포인트를 모으는 방법") +
        `<div class="modalbody"><div class="rewardtile">${icon("star", 22)}<span>오늘의 출석</span><strong>+10 P</strong></div><div class="rewardtile">${icon("check", 22)}<span>단원 첫 학습 완료</span><strong>+50 P</strong></div><div class="rewardtile">${icon("repeat", 22)}<span>완료한 단원 재도전</span><strong>+15 P</strong></div><p class="subtle">재도전 보상은 하루 3회까지 받을 수 있어요. 포인트는 발음 평가 점수가 아닌 활동 보상이에요.</p></div>`,
      true,
    );
  }
  function celebrateCheckin() {
    showModal(
      `<div class="celebration"><button class="celebration-close" data-act="close" aria-label="닫기">${icon("close", 20)}</button><span class="celebration-tag">${streak()}일 연속 학습</span><div class="celebration-lion"><img src="./hy-logo.jpeg" alt="출석을 축하하는 하이리온"></div><div class="celebration-ribbon">${icon("star", 18)} 오늘의 출석 완료 ${icon("star", 18)}</div><h2>오늘도 와줬구나!</h2><p>조금씩 꾸준히,<br>하이리온과 함께 성장하고 있어요.</p><strong class="celebration-points">+10 P</strong><button class="primary" data-act="close">칭찬 힘난다! ${icon("spark", 18)}</button></div>`,
      true,
    );
  }
  // 부드러운 잠금(12/3): 순서를 권하되 막지는 않는다. 발표에서 5·6단원을 바로 보여 줄 수 있게.
  // [먼저 ○단계로]는 아직 끝내지 않은 첫 단계로 보낸다. 포인트 규칙은 openLesson 쪽 그대로.
  function softLockConfirm(id) {
    const l = lessonBy(id),
      first = nextLesson();
    showModal(
      modalHeader(`${l.id}단계 · ${esc(l.tag)}`, `${l.id}단계를 열기 전에`) +
        `<div class="modalbody softlock"><p><strong>${first.id}단계를 먼저 하면 더 쉬워요.</strong><br>그래도 열어 볼까요?</p><div class="softlock-actions"><button class="primary" data-act="softLockGo" data-id="${first.id}">먼저 ${first.id}단계로 ${icon("arrow", 15)}</button><button class="outlinebtn" data-act="softLockGo" data-id="${l.id}">그래도 열기</button></div></div>`,
      true,
    );
  }
  function render() {
    if (!["home", "curriculum", "ipa", "league", "teacher"].includes(view)) view = "home";
    const body = { home, curriculum, ipa: ipaPage, league, teacher }[view]();
    $("#app").innerHTML =
      '<div class="shell story-shell page-' +
      view +
      '">' +
      sidebar() +
      '<main class="main">' +
      topbar() +
      body +
      footer() +
      "</main></div>";
  }
  function showModal(content, small = false) {
    lastFocus = document.activeElement;
    $("#overlay").innerHTML =
      `<div class="modalback"><section class="modal ${small ? "small" : ""}" role="dialog" aria-modal="true" aria-label="학습 창" tabindex="-1">${content}</section></div>`;
    document.body.style.overflow = "hidden";
    $(".modal").focus();
  }
  function modalHeader(label, title) {
    return `<header class="modalhead"><div><div class="eyebrow">${label}</div><h2>${title}</h2></div><button class="close" data-act="close" aria-label="닫기">${icon("close", 18)}</button></header>`;
  }
  function cleanRecording() {
    if (recorder && recorder.state === "recording") {
      recorder.onstop = null;
      recorder.stop();
    }
    if (stream) stream.getTracks().forEach((t) => t.stop());
    stream = null;
    recording = false;
    clearInterval(recordTimer);
    recorder = null;
    if (blobURL) URL.revokeObjectURL(blobURL);
    blobURL = null;
    blob = null;
  }
  function closeModal() {
    cleanRecording();
    stopSpeech();
    working = null;
    $("#overlay").innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus?.isConnected) lastFocus.focus();
  }
  // ②원리 이해하기에서 "1. 먼저 들어요" 위에 두는 듣기 버튼.
  // 1단원은 sit과 seat를 번갈아 듣도록 두 버튼을 나란히 둔다.
  // 듣기 버튼 아래 안내. 아이폰은 무음 모드면 브라우저 음성(TTS)이 들리지 않는다.
  const muteHint =
    '<p class="subtle" style="margin:6px 0 0;text-align:center;font-size:12px">소리가 안 들리면 무음 모드를 꺼 주세요.</p>';
  function listenButtons(l) {
    const words = l.id === 1 ? l.choices : null;
    if (words)
      return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:-8px 0 20px">${words.map((w) => `<button class="soundbtn full" data-act="speak" data-text="${esc(w)}">${icon("speaker", 18)} ${esc(w)} 듣기</button>`).join("")}</div>`;
    return `<button class="soundbtn full" data-act="speak" data-text="${esc(l.sample)}" style="margin:-8px 0 20px">${icon("speaker", 18)} 모델 음성 듣기</button>`;
  }
  // ── 모델 음성 ──
  // Azure 신경망 음성(/api/tts, 기본 Ava)으로 재생하고, 실패하거나 3초 안에 소리가 시작되지 않으면
  // 기기 음성(speechSynthesis)으로 자동으로 바꿔 읽는다. 로컬처럼 키가 없으면 바로 기기 음성을 쓴다.
  // voice: "default" 또는 쇼츠 등장인물 역할(clips[].talk.voice). 목소리 이름은 서버가 정한다.
  // 목소리나 속도를 바꾸면 TTS_VERSION을 올린다 (저장해 둔 옛 소리를 쓰지 않게).
  const TTS_VERSION = 3; // 12/5: 바리스타 Jenny (등장인물 속도는 비교 후 다시 -10%)
  const ttsAudio = new Audio();
  ttsAudio.preload = "none";
  const ttsCache = new Map(); // 주소 → 받아 둔 소리 (같은 문장을 다시 누르면 바로 재생)
  let ttsTry = 0,
    ttsTimer = null,
    ttsAbort = null,
    audioReady = false,
    deviceVoiceReady = false;
  function stopSpeech() {
    ttsTry++;
    clearTimeout(ttsTimer);
    ttsAbort?.abort();
    ttsAudio.onplaying = ttsAudio.onerror = null;
    ttsAudio.pause();
    window.speechSynthesis?.cancel();
  }
  // 아이폰은 누른 순간에 시작한 소리만 허락한다. 첫 터치 때 같은 <audio>로 소리 없는 짧은 소리를
  // 재생해 두면, 그 뒤 Azure 음성을 받아 온 다음이나 쇼츠 등장인물이 자동으로 말할 때도 재생된다.
  function wakeAudio() {
    if (audioReady) return;
    audioReady = true;
    ttsAudio.src =
      "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
    ttsAudio.play().catch(() => (audioReady = false));
  }
  // 아이폰은 버튼을 누른 순간에 시작한 소리만 허락한다. Azure를 기다리다 3초 뒤 기기 음성으로 바꿀 때
  // 막히지 않도록, 누른 순간에 기기 음성을 소리 없이 한 번 깨워 둔다.
  function wakeDeviceVoice() {
    if (deviceVoiceReady || !("speechSynthesis" in window)) return;
    deviceVoiceReady = true;
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    speechSynthesis.speak(u);
  }
  function deviceSpeak(text, rate) {
    if (!("speechSynthesis" in window)) {
      toast("이 브라우저는 모델 음성 재생을 지원하지 않아요. 대사를 보며 연습할 수 있어요.");
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate;
    const voice =
      speechSynthesis
        .getVoices()
        .find(
          (v) => v.lang === "en-US" && /Samantha|Google US|Jenny|Aria|Microsoft David/.test(v.name),
        ) || speechSynthesis.getVoices().find((v) => v.lang === "en-US");
    if (voice) u.voice = voice;
    u.onerror = () => toast("음성 재생이 제한되어 있어요. 기기의 음성 설정을 확인해주세요.");
    speechSynthesis.speak(u);
  }
  function speak(text, rate = 0.88, voice = "default") {
    stopSpeech();
    if (!state.listenDays.includes(today())) {
      state.listenDays.push(today());
      save();
    }
    speaking = true;
    if (!ttsAvailable) {
      deviceSpeak(text, rate);
      return;
    }
    wakeDeviceVoice();
    wakeAudio();
    const attempt = ++ttsTry;
    const ctrl = new AbortController();
    ttsAbort = ctrl;
    const fallback = () => {
      if (attempt !== ttsTry) return; // 그 사이 다른 소리를 눌렀거나 멈췄으면 무시
      ttsTry++;
      clearTimeout(ttsTimer);
      ctrl.abort();
      ttsAudio.onplaying = ttsAudio.onerror = null;
      ttsAudio.pause();
      deviceSpeak(text, rate);
    };
    ttsTimer = setTimeout(fallback, 3000);
    const speed = rate <= 0.75 ? "slow" : "normal";
    const url = `/api/tts?v=${TTS_VERSION}&voice=${encodeURIComponent(voice)}&speed=${speed}&text=${encodeURIComponent(text)}`;
    // 아이폰 Safari는 <audio>에 서버 주소를 바로 넣으면 조각(Range) 요청을 보내는데, 서버 함수는
    // 조각으로 답하지 않는다. 그래서 소리를 통째로 받아 브라우저 안의 주소(blob)로 재생한다.
    const got = ttsCache.has(url)
      ? Promise.resolve(ttsCache.get(url))
      : fetch(url, { signal: ctrl.signal })
          .then((r) => {
            if (!r.ok || !(r.headers.get("content-type") || "").startsWith("audio/")) throw 0;
            return r.blob();
          })
          .then((b) => {
            const local = URL.createObjectURL(b);
            ttsCache.set(url, local);
            if (ttsCache.size > 60) {
              const [oldKey, oldURL] = ttsCache.entries().next().value;
              URL.revokeObjectURL(oldURL);
              ttsCache.delete(oldKey);
            }
            return local;
          });
    got
      .then((local) => {
        if (attempt !== ttsTry) return;
        ttsAudio.onplaying = () => {
          if (attempt === ttsTry) clearTimeout(ttsTimer);
        };
        ttsAudio.onerror = fallback;
        ttsAudio.src = local;
        return ttsAudio.play();
      })
      .catch(fallback);
  }
  function openLesson(id) {
    cleanRecording();
    working = {
      type: "lesson",
      id: Number(id),
      step: 0,
      quiz: null,
      correct: false,
      reviewed: false,
      assessment: null,
    };
    lessonModal();
  }
  function practiceObject() {
    if (working?.type === "ipa") {
      const x = ipaData.find((x) => x.id === working.ipa);
      return {
        sample: x.word,
        title: "/" + x.symbol + "/ 녹음 연습",
        tag: "IPA 복습",
        marked: `<b>${x.word}</b><small>/${x.symbol}/ · ${x.name}</small>`,
        guide: x.instructions,
        apply: x.word,
      };
    }
    // 쇼츠 ③되돌아보기: 연결 단원의 설명을 쓰되, 연습 문장은 대화에서 내가 말한 문장으로 바꾼다.
    // (자동 분석 analyze가 이 sample을 정답 문장으로 Azure에 보낸다.)
    if (working?.type === "clip") {
      const l = lessonBy(clips[working.clip].lesson);
      const s = reviewSentence();
      return {
        ...l,
        sample: s,
        marked: esc(s),
        guide: [l.guide[0], ...reviewTurn().point],
        apply: s,
      };
    }
    return lessonBy(working?.id);
  }
  // 지금 연습이 어느 단원 기준인지 (결과 그림·AI 피드백용). 발음 사전 연습이면 null.
  function practiceLessonId(w = working) {
    if (w?.type === "lesson") return Number(w.id);
    if (w?.type === "clip") return clips[w.clip].lesson;
    return null;
  }
  function stepTabs() {
    return `<div class="steptabs">${["듣고 발견하기", "원리 이해하기", "녹음 · 비교", "새 문장에 적용"].map((x, i) => `<button class="steptab lessontab ${working.step === i ? "active" : ""}" data-act="step" data-step="${i}" aria-label="${i + 1}. ${x}"${working.step === i ? ' aria-current="step"' : ""}><b>${i + 1}</b><span>${x}</span></button>`).join("")}</div>`;
  }
  // ②원리 이해하기: 1. 먼저 들어요 → 그림(조음 그림·원리 그림) → 2. 소리를 발견해요
  // → 3. 다시 말해요 + 따라 말하기 버튼. 듣고, 보고, 이해하고, 말하는 순서로 둔다.
  function principleSteps(l) {
    const titles = ["먼저 들어요", "소리를 발견해요", "다시 말해요"];
    const row = (i) =>
      `<div class="explainrow"><span>${i + 1}</span><div><h4>${titles[i]}</h4><p>${l.guide[i] || ""}</p></div></div>`;
    const figure = l.ipa ? mouthModel(ipaData.find((x) => x.id === l.ipa)) : principleFigure(l.id);
    // 듣기 / 보고 발견하기 / 다시 말하기를 점선으로 나눈다.
    const divider =
      '<hr style="border:0;border-top:1.5px dashed #e5d8bc;margin:18px 4px" aria-hidden="true">';
    const sayAgain = `<button class="soundbtn full" data-act="speak" data-text="${esc(l.sample)}" style="margin-top:10px">${icon("speaker", 18)} 다시 듣고 천천히 따라 말하기</button>`;
    return `<div class="explainrows">${row(0)}</div>${divider}<div class="principle-figure" style="margin:0 0 12px">${figure}</div><div class="explainrows">${row(1)}</div>${divider}<div class="explainrows">${row(2)}</div>${sayAgain}`;
  }
  function lessonModal() {
    const l = practiceObject();
    let body = "";
    if (working.type === "ipa") {
      showModal(
        modalHeader("PRONUNCIATION PRACTICE", l.title) +
          `<div class="modalbody"><div class="modeltext">${l.marked}</div><button class="soundbtn full" data-act="speak" data-text="${esc(l.sample)}">${icon("speaker", 18)} 모델 음성 듣기</button>${muteHint}${recordUI(l)}<div id="analysisArea"></div></div><footer class="modalfoot"><p class="subtle">목소리는 이 화면에서만 보관돼요.</p><button class="primary" data-act="close">연습 마치기</button></footer>`,
      );
      return;
    }
    if (working.step === 0) {
      body = `<div class="lessonheading"><span class="tag">${l.tag} · ${l.time}분</span><h3>${l.title}</h3><p>${l.description}</p></div>${l.id === 1 ? '<div class="modeltext">두 소리의 차이에 귀 기울여요.<small>모델 음성을 듣고 어느 쪽으로 들리는지 골라 보세요.</small></div>' : [2, 3, 4, 5, 6].includes(l.id) ? `<div class="modeltext">${esc(l.sample)}<small>표시 없이 먼저 들어 보세요. 어떻게 들리는지 귀 기울여요.</small></div>` : `<div class="modeltext">${l.marked}</div>`}<button class="soundbtn full" data-act="speak" data-text="${esc(l.sample)}">${icon("speaker", 18)} 모델 음성 듣기</button>${muteHint}<div class="quiz"><h4>${l.question}</h4><div class="choices">${l.choices.map((c, i) => `<button class="choice ${working.quiz === i ? "selected" : ""} ${working.correct && working.quiz === i ? "correct" : ""}" data-act="answer" data-option="${i}" aria-pressed="${working.quiz === i}">${esc(c)}</button>`).join("")}</div><div class="feedbackline ${working.quiz === null ? "" : working.correct ? "ok" : "warn"}">${working.quiz === null ? "소리를 들은 뒤 선택해보세요." : working.correct ? icon("check", 14) + " " + l.answer : "한 번 더 모델 음성을 듣고 비교해볼까요?"}</div></div>`;
    }
    if (working.step === 1) {
      body = `<div class="lessonheading"><span class="tag">NOTICE THE DIFFERENCE</span><h3>한 가지씩, 원리를 발견해요.</h3><p>표시를 따라 소리의 차이를 눈으로 확인해보세요.</p></div><div class="modeltext paper-card">${l.marked}</div>${listenButtons(l)}<p class="subtle" style="margin:-12px 0 16px;text-align:center;font-size:12px">소리가 안 들리면 무음 모드를 꺼 주세요.</p>${principleSteps(l)}`;
    }
    if (working.step === 2) {
      body = `<div class="lessonheading"><span class="tag">RECORD & COMPARE</span><h3>이번에는 나의 목소리로.</h3><p>아래 단어나 문장을 녹음하고, 모델 음성과 비교해보세요.</p></div><div class="modeltext">${l.marked}</div><button class="soundbtn full" data-act="speak" data-text="${esc(l.sample)}">${icon("speaker", 18)} 모델 음성 듣기</button>${muteHint}${recordUI(l)}<div id="analysisArea">${working.assessment ? assessmentHTML(working.assessment) : ""}</div>${teacherForLesson(l.id)}`;
    }
    if (working.step === 3) {
      const sentence = personalSentence(l);
      body = `<div class="lessonheading"><span class="tag">MAKE IT YOURS</span><h3>배운 소리를 새로운 문장에.</h3><p>오늘의 특징을 아래 문장에서도 사용해보세요.</p></div><div class="modeltext">${esc(sentence)}<small>선택한 관심 주제와 연결한 교사 작성 연습문장</small></div>${topicPick(l)}<button class="soundbtn full" data-act="speak" data-text="${esc(sentence)}">${icon("speaker", 18)} 새 문장 모델 듣기</button><div class="explainrow" style="margin-top:18px"><span>${icon("info", 16)}</span><div><h4>확인해보세요</h4><p>모델을 가리고도 말할 수 있나요? 오늘 배운 특징을 적용하고, 교사나 짝이 어떤 의미로 이해했는지 확인해보세요.</p></div></div><label class="reviewcheck"><input type="checkbox" id="reviewed" ${working.reviewed ? "checked" : ""}>모델과 내 발화를 비교하며 오늘의 발음 특징을 확인했어요.</label>${!working.correct ? '<p class="subtle">첫 단계의 듣기·이해 퀴즈를 맞힌 뒤 학습을 완료할 수 있어요.</p>' : ""}`;
    }
    showModal(
      modalHeader(`${l.id}단계 · ${esc(l.tag)}`, l.title) +
        `<div class="modalbody">${stepTabs()}${body}</div><footer class="modalfoot ${footRetryOn() ? "has-retry" : ""}"><span class="subtle">단원 완료는 학습 참여 기록이에요.</span><div class="stepactions"><button class="outlinebtn footretry" data-act="retryRecord" ${footRetryOn() ? "" : "hidden"}>${icon("mic", 14)} 다시 녹음</button>${working.step > 0 ? '<button class="outlinebtn" data-act="prev">이전</button>' : ""}<button class="primary" data-act="${working.step === 3 ? "complete" : "next"}">${working.step === 3 ? "학습 완료하기" : "다음 단계"} ${icon(working.step === 3 ? "check" : "arrow", 14)}</button></div></footer>`,
    );
    if (working.step === 2 && blob) attachRecording();
  }
  function teacherForLesson(id) {
    let n = state.notes.filter((n) => n.lesson === id).at(-1);
    return n
      ? `<div class="notebox"><strong>교사 노트</strong><p>${esc(n.where)}</p><p>${esc(n.how)}</p><p>다음 연습: ${esc(n.next)}</p></div>`
      : `<div class="notebox">아직 선생님 노트가 없어요. 선생님이 이 단원에 노트를 남기면 여기에 보여요.</div>`;
  }
  // 6단계 ④에서 관심 주제를 바로 바꿀 수 있게 (12/7). 고른 주제를 맨 앞으로 옮긴다.
  function topicPick(l) {
    if (l.id !== 6) return "";
    const now = state.interests[0];
    return `<div class="topicpick"><span class="subtle">관심 주제를 눌러 문장을 바꿔 보세요</span><div class="checkeds">${["일상", "음식", "스포츠", "여행"].map((t) => `<button type="button" class="pillcheck ${now === t ? "" : "off"}" data-act="pickTopic" data-value="${t}" aria-pressed="${now === t}">${t}</button>`).join("")}</div></div>`;
  }
  function personalSentence(l) {
    if (l.id !== 6) return l.apply;
    const topic = state.interests[0];
    return topic === "스포츠"
      ? "Could we play soccer instead?"
      : topic === "음식"
        ? "Could I have water instead?"
        : topic === "여행"
          ? "Could we take the train instead?"
          : "Can we meet on Saturday instead?";
  }
  function recordUI() {
    return `<div class="recordzone"><span class="tag">${assessAvailable ? "자동 분석 연결됨" : "녹음 · 직접 비교"}</span><button class="micbutton ${recording ? "recording" : ""}" data-act="record" aria-label="${recording ? "녹음 멈추기" : "녹음 시작하기"}">${icon(recording ? "close" : "mic", 28)}</button><div class="recordstatus" id="recordStatus">${recording ? "녹음 중 · " + seconds + "초" : "마이크를 눌러 녹음을 시작해요"}</div><div class="waves ${recording ? "live" : ""}" id="waves">${Array.from({ length: 19 }, () => "<i></i>").join("")}</div><div class="audioarea" id="audioArea"></div><div class="smallrow"><button class="textbtn" id="analyzeButton" data-act="analyze" ${!blob || !assessAvailable ? "disabled" : ""}>${icon("spark", 14)} 자동 발음 분석</button><button class="textbtn" data-act="feedbackExample">${icon("info", 14)} 피드백 구성 예시</button></div><p class="modehint">${assessAvailable ? "분석 요청 시 녹음이 Azure Speech로 전달돼요." : "자동 평가는 아직 연결 전이에요. 녹음·재생과 모델 비교는 바로 사용할 수 있어요."}</p><div id="nextStep">${nextStepHTML()}</div></div>`;
  }
  // 다음에 할 일 안내 (12/5): 녹음이 끝났고 아직 이 녹음을 분석하지 않았으면 [발음 분석을 해 볼까요?].
  // 기존 [자동 발음 분석] 버튼과 같은 동작이다. 분석이 끝나면 결과 아래에 [다시 녹음해 볼까요?]가 나온다.
  function nextStepHTML() {
    if (!blob || recording || !assessAvailable || working?.assessedBlob === blob) return "";
    return `<button class="primary next-nudge" data-act="analyze">${icon("spark", 16)} 발음 분석을 해 볼까요?</button>`;
  }
  // ③에서 결과가 나오면 아래 고정 버튼 줄에도 [다시 녹음]을 띄운다 (12/7). 결과를 읽다가 스크롤 없이 바로 누르게.
  function footRetryOn() {
    return (
      working?.type === "lesson" &&
      working.step === 2 &&
      !!working.assessment?.metrics &&
      !recording
    );
  }
  function updateNextStep() {
    if ($("#nextStep")) $("#nextStep").innerHTML = nextStepHTML();
    const on = footRetryOn();
    $(".footretry")?.toggleAttribute("hidden", !on);
    $(".modalfoot")?.classList.toggle("has-retry", on);
  }
  async function toggleRecord() {
    if (recording) {
      stopRecord();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      toast("이 브라우저에서는 녹음을 지원하지 않아요. Safari 또는 Chrome에서 열어주세요.");
      return;
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
        video: false,
      });
      let mime = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm"].find((m) =>
        MediaRecorder.isTypeSupported(m),
      );
      recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      const chunks = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      recorder.onstop = () => {
        blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
        if (blobURL) URL.revokeObjectURL(blobURL);
        blobURL = URL.createObjectURL(blob);
        if (stream) stream.getTracks().forEach((t) => t.stop());
        stream = null;
        attachRecording();
        if ($("#talkSend")) $("#talkSend").disabled = false; // 쇼츠 ②대화하기
        if (!state.recordDays.includes(today())) {
          state.recordDays.push(today());
          save();
        }
      };
      seconds = 0;
      recording = true;
      recorder.start();
      $(".micbutton")?.classList.add("recording");
      if ($(".micbutton")) {
        $(".micbutton").innerHTML = icon("close", 28);
        $(".micbutton").setAttribute("aria-label", "녹음 멈추기");
      }
      $("#waves")?.classList.add("live");
      $("#recordStatus").textContent = "녹음 중 · 0초";
      updateNextStep();
      recordTimer = setInterval(() => {
        seconds++;
        if ($("#recordStatus")) $("#recordStatus").textContent = "녹음 중 · " + seconds + "초";
        if (seconds >= 25) stopRecord();
      }, 1000);
    } catch (e) {
      toast(
        e.name === "NotAllowedError"
          ? "마이크 권한이 꺼져 있어요. 브라우저에서 허용한 뒤 다시 시도해보세요."
          : "마이크를 사용할 수 없어요. 다른 앱에서 사용 중인지 확인해주세요.",
      );
      if (stream) stream.getTracks().forEach((t) => t.stop());
      stream = null;
    }
  }
  function stopRecord() {
    recording = false;
    clearInterval(recordTimer);
    if (recorder?.state === "recording") recorder.stop();
    $(".micbutton")?.classList.remove("recording");
    if ($(".micbutton")) {
      $(".micbutton").innerHTML = icon("mic", 28);
      $(".micbutton").setAttribute("aria-label", "다시 녹음하기");
    }
    $("#waves")?.classList.remove("live");
    if ($("#recordStatus")) $("#recordStatus").textContent = "녹음 완료 · " + seconds + "초";
  }
  function attachRecording() {
    if (!$("#audioArea") || !blobURL) return;
    $("#audioArea").innerHTML =
      '<audio controls aria-label="나의 녹음 재생" src="' +
      blobURL +
      '"></audio><button class="textbtn" style="font-size:10px;margin-top:7px" data-act="downloadRecording">' +
      icon("download", 13) +
      " 내 녹음 다운로드</button>";
    if ($("#analyzeButton")) $("#analyzeButton").disabled = !assessAvailable;
    updateNextStep();
  }
  async function toWav(input) {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") await audioCtx.resume();
    const decoded = await audioCtx.decodeAudioData(await input.arrayBuffer());
    if (decoded.duration < 0.3) throw Error("too-short");
    const frames = Math.ceil(decoded.duration * 16000);
    const offline = new OfflineAudioContext(1, frames, 16000);
    const source = offline.createBufferSource();
    source.buffer = decoded;
    source.connect(offline.destination);
    source.start();
    const rendered = await offline.startRendering();
    const pcm = rendered.getChannelData(0),
      buffer = new ArrayBuffer(44 + pcm.length * 2),
      v = new DataView(buffer);
    const str = (at, s) => {
      for (let i = 0; i < s.length; i++) v.setUint8(at + i, s.charCodeAt(i));
    };
    str(0, "RIFF");
    v.setUint32(4, 36 + pcm.length * 2, true);
    str(8, "WAVE");
    str(12, "fmt ");
    v.setUint32(16, 16, true);
    v.setUint16(20, 1, true);
    v.setUint16(22, 1, true);
    v.setUint32(24, 16000, true);
    v.setUint32(28, 32000, true);
    v.setUint16(32, 2, true);
    v.setUint16(34, 16, true);
    str(36, "data");
    v.setUint32(40, pcm.length * 2, true);
    for (let i = 0; i < pcm.length; i++)
      v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, pcm[i])) * 32767, true);
    return buffer;
  }
  async function analyze() {
    if (!blob || !assessAvailable) {
      toast("자동 평가 연결 전이에요. 모델과 내 녹음을 직접 비교해보세요.");
      return;
    }
    const button = $("#analyzeButton");
    button.disabled = true;
    button.textContent = "분석 중…";
    const nudge = $("#nextStep .next-nudge");
    if (nudge) {
      nudge.disabled = true;
      nudge.textContent = "분석 중…";
    }
    const current = working;
    const sample = practiceObject().sample;
    try {
      const audio = await toWav(blob);
      const r = await fetch("/api/assess", {
        method: "POST",
        headers: {
          "Content-Type": "audio/wav",
          "X-Reference-Text": encodeURIComponent(sample),
        },
        body: audio,
      });
      const data = await r.json();
      if (!r.ok) throw Error(data.message || "분석을 완료하지 못했어요.");
      if (working !== current) return;
      // 같은 문장을 다시 분석하면 지난번 결과와 한 줄로 비교한다 (changeLine).
      // 쇼츠 ③: 이번 대화 안에서만. 단원: 이번에 연 단원 안, 없으면 이 브라우저에 저장한 지난 결과.
      const sameVisit =
        working.assessmentFor === sample && working.assessment?.metrics ? working.assessment : null;
      working.prevAssessment =
        working.type === "clip"
          ? sameVisit
          : working.type === "lesson"
            ? sameVisit || (state.lastAssess[sample]?.metrics ? state.lastAssess[sample] : null)
            : null;
      working.assessmentFor = sample;
      working.assessment = data;
      working.assessedBlob = blob;
      if (working.type === "lesson" && data.metrics) rememberAssessment(sample, data);
      working.feedback = data.metrics ? { state: "loading" } : null;
      $("#analysisArea").innerHTML = assessmentHTML(data);
      updateNextStep();
      if (data.metrics) requestFeedback(current, data);
    } catch (e) {
      toast(
        e.message === "too-short"
          ? "0.3초 이상 녹음한 뒤 시도해주세요."
          : e.message || "자동 평가를 사용할 수 없어요.",
      );
    } finally {
      if (button.isConnected) {
        button.disabled = false;
        button.innerHTML = icon("spark", 14) + " 자동 발음 분석";
      }
      updateNextStep(); // 실패하면 [발음 분석을 해 볼까요?]가 다시 눌리게
    }
  }
  // 단원 재도전 비교용: 문장마다 가장 최근 결과 1개를 이 브라우저에만 저장한다(서버로 보내지 않음).
  // changeLine에 필요한 숫자만 남기고, 최대 20문장까지 둔다.
  function rememberAssessment(sample, data) {
    const store = state.lastAssess;
    delete store[sample];
    store[sample] = {
      metrics: {
        accuracy: data.metrics.accuracy,
        fluency: data.metrics.fluency,
        prosody: data.metrics.prosody,
      },
      words: (data.words || []).map((w) => ({
        word: w.word,
        accuracy: w.accuracy,
        errorType: w.errorType,
        phonemes: (w.phonemes || []).map((p) => ({ phoneme: p.phoneme, accuracy: p.accuracy })),
      })),
      date: today(),
    };
    const keys = Object.keys(store);
    keys.slice(0, Math.max(0, keys.length - 20)).forEach((k) => delete store[k]);
    save();
  }
  function assessmentHTML(data) {
    if (!data.metrics)
      return '<div class="notebox">목소리를 인식하지 못했어요. 주변 소음을 줄이고 다시 녹음해보세요.</div>';
    // 한 단어 녹음(예: 1단원 seat)은 단어 사이 연결과 억양을 볼 수 없어
    // 유창성·운율이 0처럼 엉뚱하게 나온다. 이때는 정확도만 보여준다.
    const singleWord = (data.words || []).length <= 1;
    const metrics = [
      ["정확도", data.metrics.accuracy],
      ["유창성", data.metrics.fluency],
      ["운율", data.metrics.prosody],
    ]
      .filter((x) => Number.isFinite(x[1]))
      .filter((x) => !singleWord || x[0] === "정확도");
    const singleWordNote = singleWord
      ? `<div class="metric" style="grid-column:span 2;display:flex;align-items:center;justify-content:center"><small style="font-size:12px;line-height:1.5;word-break:keep-all">한 단어 녹음은 유창성·운율을 재지 않아요.<br>문장 단원에서 확인할 수 있어요.</small></div>`
      : "";
    const change = working?.prevAssessment
      ? changeLineHTML(working.prevAssessment, data, changeTarget(practiceLessonId()))
      : "";
    return `<section class="card" style="margin-top:16px"><div class="cardhead"><h3>자동 발음 분석 결과</h3><span class="tag">Azure Speech</span></div>${change}<div class="metricgrid">${metrics.map(([label, val]) => `<div class="metric"><strong>${Math.round(val)}</strong><small>${label} / 100</small></div>`).join("")}${singleWordNote}</div><div class="resultwords">${(data.words || []).map((w) => (w.errorType === "Insertion" ? `<span class="wordresult" style="opacity:.6">+${esc(w.word)} 덧붙음</span>` : w.errorType === "Omission" ? `<span class="wordresult low">${esc(w.word)} 안 들림</span>` : `<span class="wordresult ${Number.isFinite(w.accuracy) && w.accuracy < 70 ? "low" : ""}">${esc(w.word)} ${Number.isFinite(w.accuracy) ? Math.round(w.accuracy) : ""}</span>`)).join("")}</div><p class="subtle">자동 분석은 참고 자료예요. 낮게 표시된 구간은 모델과 다시 비교하고, 교사에게 확인해보세요. 점수만으로 의사소통 능력을 판단하지 않아요.</p></section>${resultVisualHTML(data)}<div id="feedbackArea">${feedbackHTML()}</div><button class="secondary next-nudge retry-nudge" data-act="retryRecord">${icon("mic", 16)} 다시 녹음해 볼까요?</button>`;
  }
  // ── 결과 그림 (PR C2) ──────────────────────────────────────
  // Azure 숫자만으로 그린다. AI가 실패해도 점수 카드와 함께 바로 보인다.
  // 기준은 server/feedback.mjs와 같게 맞춘다: 소리 80점, 끊김 0.3초, 기능어 70%,
  // 들린 소리 후보 10점 차이, 강세 음절 1.2배, 단어 끝 파열음은 오류로 보지 않음.
  // 표현은 "알아듣기 쉬움 / 조금 더 분명하게"만 쓴다 ("원어민", "정답" 금지).
  const visStyle = {
    ok: "background:#e2e9d3;border:1.5px solid #b6c6a2;color:#4c5f40",
    low: "background:#f9e2d9;border:1.5px solid #d99a86;color:#8f3d28",
    mute: "background:#f3eedd;border:1.5px dashed #d8ccb0;color:#8a7a60",
  };
  const visIpa = (p) => ({ i: "iː", u: "uː" })[p] || p;
  const visFinalStop = (ps, i) =>
    i === ps.length - 1 && ["p", "t", "k", "b", "d", "g"].includes(ps[i].phoneme);
  const visWord = (w) =>
    String(w || "")
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[^a-z']/g, "");
  const visChip = (style, html) =>
    `<span style="display:inline-flex;align-items:center;gap:4px;padding:6px 10px;border-radius:10px;font-size:13px;line-height:1.3;${style}">${html}</span>`;
  const visLegend = (items, prefix = "") =>
    `<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px;font-size:11px;color:#7d6d55">${prefix ? `<span>${prefix}</span>` : ""}${items.map(([style, label]) => `<span style="display:inline-flex;align-items:center;gap:4px"><span style="display:inline-block;width:10px;height:10px;border-radius:3px;${style}"></span>${label}</span>`).join("")}</div>`;
  // 점수 칸 바로 아래에 둔다. 칸 색의 뜻이라는 걸 앞에 적는다.
  const visOkLow = visLegend(
    [
      [visStyle.ok, "알아듣기 쉬움"],
      [visStyle.low, "조금 더 분명하게"],
    ],
    "위 점수 칸 색:",
  );
  const visNote = (text, tone = "low") =>
    `<p style="margin:10px 0 0;font-size:13px;padding:8px 10px;border-radius:10px;${tone === "low" ? "background:#f9e2d9;color:#8f3d28" : "background:#eef1e2;color:#4c5f40"}">${text}</p>`;

  // 문장에 실제로 있는 단어만 (덧붙은 단어 제외), 단어 사이 빈 시간 계산
  function visSentence(data) {
    const words = (data.words || []).filter((w) => w.errorType !== "Insertion");
    return words.map((w, i) => {
      const prev = words[i - 1];
      let gap = null;
      if (
        prev &&
        Number.isFinite(prev.offsetMs) &&
        Number.isFinite(prev.durationMs) &&
        Number.isFinite(w.offsetMs)
      )
        gap = w.offsetMs - (prev.offsetMs + prev.durationMs);
      const omitted = w.errorType === "Omission" || prev?.errorType === "Omission";
      return {
        w,
        gap,
        azureBreak: !!w.break?.errorTypes?.includes("UnexpectedBreak"),
        missingBreak: !!w.break?.errorTypes?.includes("MissingBreak"),
        monotone: !!w.intonation?.errorTypes?.includes("Monotone"),
        omittedNear: omitted,
      };
    });
  }

  function visPhonemes(data, lesson) {
    const words = (data.words || []).filter((w) => w.errorType !== "Insertion");
    const w =
      words.find((x) => visWord(x.word) === visWord(lesson?.target?.word || lesson?.sample)) ||
      words[0];
    const ps = (w?.phonemes || []).filter((p) => Number.isFinite(p.accuracy));
    if (!ps.length) return "";
    const chips = ps
      .map((p, i) =>
        visFinalStop(ps, i)
          ? visChip(visStyle.mute, `<b>/${esc(visIpa(p.phoneme))}/</b> 끝소리`)
          : visChip(
              p.accuracy >= 80 ? visStyle.ok : visStyle.low,
              `<b>/${esc(visIpa(p.phoneme))}/</b> ${Math.round(p.accuracy)}`,
            ),
      )
      .join("");
    const target = ps.find((p) => visIpa(p.phoneme) === "iː");
    let heard = "";
    if (target && target.heard?.length) {
      const [first] = target.heard;
      const own = target.heard.find((h) => h.phoneme === target.phoneme);
      const top = target.heard.slice(0, 2);
      const bars = top
        .map(
          (h) =>
            `<div style="display:flex;align-items:center;gap:8px;font-size:12px"><span style="width:38px">/${esc(visIpa(h.phoneme))}/</span><span style="flex:1;height:10px;border-radius:5px;background:#efe7d0;overflow:hidden"><span style="display:block;height:10px;width:${Math.max(0, Math.min(100, Math.round(h.score)))}%;background:${h.phoneme === target.phoneme ? "#8fa77e" : "#d98a72"}"></span></span></div>`,
        )
        .join("");
      // 숫자는 위쪽 점수 칸과 헷갈려서 막대만 보여 준다 (12/5). 문장은 쉬운 말로.
      const word = esc(w.word),
        tip = "길게 끌기보다, 혀를 더 높고 앞쪽으로 올리고 입꼬리를 옆으로 당겨 힘을 줘 보세요!";
      let line = "";
      if (first && first.phoneme !== target.phoneme) {
        const gap = Math.round(first.score - (own?.score ?? 0));
        const other = visIpa(first.phoneme);
        const like = other === "ɪ" ? "sit의 /ɪ/" : `/${esc(other)}/ 소리`;
        line =
          gap >= 10
            ? `${word}의 /iː/가 ${like}처럼 들렸어요. ${tip}`
            : `${word}의 /iː/가 ${like}와 잘 구별되지 않았어요. ${tip}`;
      } else line = `${word}의 /iː/가 잘 들렸어요!`;
      heard = `<div style="margin-top:12px;padding:10px;border-radius:12px;background:#fbf8ea;border:1px solid #e5dcc2;display:flex;flex-direction:column;gap:6px"><p style="margin:0;font-size:13px;font-weight:600">/iː/ 자리에서 들린 소리</p><p style="margin:0;font-size:11px;color:#7d6d55">막대가 길수록 그 소리에 더 가깝게 들렸다는 뜻이에요.</p>${bars}<p style="margin:0;font-size:12px;color:#7d6d55">${line}</p></div>`;
    }
    return `<p class="subtle" style="margin:0 0 8px">${esc(w.word)} 단어의 소리별 점수예요. 끝소리 /t/ 같은 파열음은 약하게 내도 괜찮아서 점수를 표시하지 않아요.</p><div style="display:flex;flex-wrap:wrap;gap:6px">${chips}</div>${visOkLow}${heard}`;
  }

  function visSyllables(data, lesson) {
    const words = (data.words || []).filter((w) => w.errorType !== "Insertion");
    const w = words.find((x) => visWord(x.word) === visWord(lesson?.target?.word)) || words[0];
    const ys = (w?.syllables || []).filter(
      (y) => Number.isFinite(y.durationMs) && y.durationMs > 0,
    );
    const s = lesson?.target?.stressed ?? 1;
    if (ys.length <= s) return "";
    const max = Math.max(...ys.map((y) => y.durationMs));
    const others = ys.filter((_, i) => i !== s);
    const ratio = ys[s].durationMs / (others.reduce((t, y) => t + y.durationMs, 0) / others.length);
    // 화면에 보이는 숫자(소수 첫째 자리)로 판단해서 "1.2배인데 비슷해요"가 나오지 않게 한다.
    const flat = Math.round(ratio * 10) / 10 < 1.2;
    const boxes = ys
      .map((y, i) => {
        const h = Math.round(24 + (32 * y.durationMs) / max);
        const style = i === s ? (flat ? visStyle.low : visStyle.ok) : visStyle.mute;
        return `<div style="flex:${y.durationMs};min-width:44px;height:${h}px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:${i === s ? 16 : 13}px;font-weight:${i === s ? 700 : 400};${style}">${esc(y.syllable || y.grapheme || "")}</div>`;
      })
      .join("");
    return `<p class="subtle" style="margin:0 0 8px">상자 넓이와 높이는 음절을 말한 길이예요. 강세 음절은 ${s + 1}번째예요.</p><div style="display:flex;align-items:flex-end;gap:6px">${boxes}</div>${flat ? visNote(`강세 음절이 다른 음절과 길이가 비슷해요 (${ratio.toFixed(1)}배). 강세 음절을 조금 더 길고 분명하게 말해 보세요.`) : visNote(`강세 음절이 다른 음절보다 ${ratio.toFixed(1)}배 길어서 강세가 잘 드러나요.`, "ok")}`;
  }

  function visRhythm(data, lesson) {
    const content = lesson?.target?.content || ["like", "cup", "tea", "please"];
    const func = lesson?.target?.function || ["a", "of"];
    const words = (data.words || []).filter(
      (w) => w.errorType !== "Insertion" && Number.isFinite(w.durationMs),
    );
    if (words.length < 2) return "";
    const cs = words.filter((w) => content.includes(visWord(w.word)));
    const cAvg = cs.length ? cs.reduce((t, w) => t + w.durationMs, 0) / cs.length : null;
    const max = Math.max(...words.map((w) => w.durationMs));
    let worst = null;
    const cols = words
      .map((w) => {
        const k = visWord(w.word);
        const isC = content.includes(k);
        const isF = func.includes(k);
        const pct = cAvg && isF ? Math.round((w.durationMs / cAvg) * 100) : null;
        if (pct !== null && pct >= 70 && (!worst || pct > worst.pct)) worst = { word: w.word, pct };
        const color = isC ? "#8fa77e" : pct !== null && pct >= 70 ? "#d98a72" : "#d9cfb5";
        const h = Math.max(6, Math.round((72 * w.durationMs) / max));
        return `<div style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:4px"><div style="height:76px;display:flex;align-items:flex-end;width:100%;justify-content:center"><div style="width:70%;max-width:40px;height:${h}px;border-radius:6px 6px 2px 2px;background:${color}"></div></div><span style="font-size:12px;${isC ? "font-weight:700" : ""};${pct !== null && pct >= 70 ? "color:#8f3d28" : ""};white-space:nowrap;font-size:11px;text-align:center">${esc(w.word)}</span></div>`;
      })
      .join("");
    return `<p class="subtle" style="margin:0 0 8px">막대 높이는 단어를 말한 길이예요. 내용어는 길고 분명하게, a·of 같은 기능어는 짧게 말하면 알아듣기 쉬워요.</p><div style="display:flex;gap:4px;border-bottom:1.5px solid #e5d8bc;padding-bottom:4px">${cols}</div>${visLegend(
      [
        ["background:#8fa77e", "내용어"],
        ["background:#d9cfb5", "기능어 (짧게 잘 말함)"],
        ["background:#d98a72", "기능어가 조금 길어요"],
      ],
    )}${worst ? visNote(`${esc(worst.word)} 단어가 내용어 평균 길이의 ${worst.pct}%예요. 더 짧고 가볍게 말해 보세요.`) : cAvg ? visNote("기능어를 짧고 가볍게 말해서 리듬이 잘 드러나요.", "ok") : ""}`;
  }

  // 4단원: 단어 사이 끊김 (빈 시간 0.3초 이상 또는 Azure 끊김 표시)
  // 5단원: Azure의 끊김·억양 표시 기준 (의미 단위 사이 쉼은 괜찮으므로 빈 시간만으로는 표시하지 않음)
  function visFlow(data, mode) {
    const items = visSentence(data);
    if (!items.length) return "";
    let breaks = 0;
    let flat = 0;
    const parts = items
      .map((it, i) => {
        let joint = "";
        if (i > 0) {
          const long = it.gap !== null && it.gap >= 300;
          const isBreak = !it.omittedNear && (it.azureBreak || (mode === "linking" && long));
          if (isBreak) {
            breaks += 1;
            joint = `<span style="color:#b04a33;font-weight:700;padding:0 6px">‖${long ? ` <small style="font-weight:400">${(it.gap / 1000).toFixed(1)}초</small>` : ""}</span>`;
          } else if (mode === "flow" && it.missingBreak)
            joint = `<span style="color:#7a6224;font-size:12px;padding:0 2px">(여기서 잠깐 쉬어요)</span>`;
          else if (mode === "linking" && !it.omittedNear)
            joint = `<span style="color:#8fa77e;padding:0 2px" aria-label="잘 이어짐">⌣</span>`;
        }
        if (it.monotone) flat += 1;
        const om = it.w.errorType === "Omission";
        const low = !om && Number.isFinite(it.w.accuracy) && it.w.accuracy < 70;
        const deco =
          mode === "flow" && it.monotone
            ? "text-decoration:underline wavy #d98a72;text-underline-offset:5px;"
            : "";
        const word = om
          ? visChip(visStyle.low, `${esc(it.w.word)} 안 들림`)
          : `<span style="font-size:18px;${low ? "color:#8f3d28;" : ""}${deco}">${esc(it.w.word)}</span>`;
        return joint + word;
      })
      .join(" ");
    const legend =
      mode === "linking"
        ? visLegend([
            ["background:#b04a33", "‖ 쉬지 않아도 되는 곳에서 쉼"],
            ["background:#8fa77e", "⌣ 잘 이어짐"],
          ])
        : visLegend([
            ["background:#b04a33", "‖ 예상하지 못한 끊김"],
            ["background:#d98a72", "물결 밑줄: 높낮이가 평평하게 들림"],
          ]);
    const note =
      mode === "linking"
        ? breaks
          ? visNote("빨간 ‖ 자리에서 앞 단어 끝 자음을 다음 단어 첫 모음에 붙여 말해 보세요.")
          : visNote("단어 사이를 쉬지 않고 이어서 말했어요.", "ok")
        : breaks || flat
          ? visNote(
              "Do you have / coconut milk? 처럼 의미 단위 안에서는 이어 말하고, 끝으로 갈수록 높낮이를 살려 보세요.",
            )
          : visNote("의미 단위로 자연스럽게 이어 말했어요.", "ok");
    const sub =
      mode === "linking"
        ? "단어 사이에 0.3초 넘게 쉬면 ‖로 표시해요."
        : "억양 곡선 대신, 끊긴 곳과 높낮이가 평평하게 들린 단어를 표시해요.";
    return `<p class="subtle" style="margin:0 0 8px">${sub}</p><p style="margin:0;line-height:2.2;font-family:'DM Sans',sans-serif">${parts}</p>${legend}${note}`;
  }

  // 단어별 칩 (6단원에서 소리가 가장 약할 때)
  function visWords(items) {
    const chips = items
      .map((it) =>
        it.w.errorType === "Omission"
          ? visChip(visStyle.low, `${esc(it.w.word)} 안 들림`)
          : visChip(
              Number.isFinite(it.w.accuracy) && it.w.accuracy < 70 ? visStyle.low : visStyle.ok,
              `${esc(it.w.word)} ${Number.isFinite(it.w.accuracy) ? Math.round(it.w.accuracy) : ""}`,
            ),
      )
      .join("");
    const weak =
      items.find((it) => it.w.errorType === "Omission") ||
      items
        .filter((it) => Number.isFinite(it.w.accuracy))
        .sort((a, b) => a.w.accuracy - b.w.accuracy)[0];
    return `<div style="display:flex;flex-wrap:wrap;gap:6px">${chips}</div>${visOkLow}${weak ? visNote(`${esc(weak.w.word)} 단어를 모델 음성과 비교하고 조금 더 분명하게 말해 보세요.`) : ""}`;
  }

  // 6단원: 안 들린 단어·낮은 단어 → 끊김 → 억양 순으로 가장 약한 것 하나
  function visWeakest(data) {
    const items = visSentence(data);
    const lowWord = items.some(
      (it) =>
        it.w.errorType === "Omission" || (Number.isFinite(it.w.accuracy) && it.w.accuracy < 70),
    );
    const brk = items.some(
      (it, i) => i > 0 && !it.omittedNear && (it.azureBreak || (it.gap !== null && it.gap >= 300)),
    );
    const flat = items.some((it) => it.monotone);
    const kind = lowWord ? "소리" : brk ? "연결" : flat ? "억양" : null;
    const tags = ["소리", "연결", "억양"]
      .map((k) =>
        visChip(k === kind ? visStyle.low : visStyle.mute, k === kind ? `${k} ← 이번엔 이것` : k),
      )
      .join(" ");
    const body =
      kind === "소리"
        ? visWords(items)
        : kind === "억양"
          ? visFlow(data, "flow")
          : visFlow(data, "linking");
    return `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">${tags}</div>${kind ? "" : visNote("소리·연결·억양 모두 알아듣기 쉽게 들렸어요.", "ok")}${body}`;
  }

  // ── 녹음 전후 비교 한 줄 ("지난번 → 이번") ────────────────────
  // 원래 기획서의 "녹음 전후 변화 비교". 같은 문장을 두 번 분석했을 때 무엇이 달라졌는지
  // 한 줄로 보여 준다. 화면과 상관없는 함수라 단원 재도전에도 그대로 쓸 수 있다.
  // target(선택): { word, phoneme }. 비교할 것을 고르는 순서:
  //   ① 목표 단어 안의 목표 소리 (예: seat의 /iː/ 40 → 78)
  //   ② 목표 단어 (예: together 55 → 80)
  //   ③ 지난번에 가장 낮았던 단어 (빠진 단어가 있으면 그 단어: "안 들림 → 81")
  //   ④ 전체 정확도
  // 결과: { label, before, after, dir } (dir: "up" | "same" | "down"), 비교할 수 없으면 null
  function changeLine(prev, next, target = {}) {
    if (!prev?.metrics || !next?.metrics) return null;
    const real = (d) => (d.words || []).filter((w) => w.errorType !== "Insertion");
    const find = (d, word) => real(d).find((w) => visWord(w.word) === visWord(word));
    // 빠진 단어는 0점으로 비교하고 "안 들림"으로 보여 준다.
    const val = (w) =>
      !w
        ? null
        : w.errorType === "Omission"
          ? { n: 0, text: "안 들림" }
          : Number.isFinite(w.accuracy)
            ? { n: Math.round(w.accuracy), text: String(Math.round(w.accuracy)) }
            : null;
    const num = (x) =>
      Number.isFinite(x) ? { n: Math.round(x), text: String(Math.round(x)) } : null;
    let label = null,
      a = null,
      b = null;
    if (target.word && target.phoneme) {
      const sound = (d) =>
        find(d, target.word)?.phonemes?.find((p) => visIpa(p.phoneme) === target.phoneme);
      a = num(sound(prev)?.accuracy);
      b = num(sound(next)?.accuracy);
      if (a && b) label = `${target.word}의 /${target.phoneme}/`;
    }
    if (!label && target.word) {
      a = val(find(prev, target.word));
      b = val(find(next, target.word));
      if (a && b) label = target.word;
    }
    if (!label) {
      const lowest = real(prev)
        .filter((w) => val(w))
        .sort((x, y) => val(x).n - val(y).n)[0];
      a = val(lowest);
      b = lowest ? val(find(next, lowest.word)) : null;
      if (a && b) label = lowest.word;
    }
    if (!label) {
      a = num(prev.metrics.accuracy);
      b = num(next.metrics.accuracy);
      if (a && b) label = "정확도";
    }
    if (!label) return null;
    const diff = b.n - a.n;
    return {
      label,
      before: a.text,
      after: b.text,
      dir: diff >= 5 ? "up" : diff <= -5 ? "down" : "same",
    };
  }
  function changeLineHTML(prev, next, target) {
    const c = changeLine(prev, next, target);
    if (!c) return "";
    const say = { up: "더 분명해졌어요", same: "비슷해요", down: "이번엔 조금 낮아요" }[c.dir];
    return visNote(
      `<b>지난번 → 이번</b> · ${esc(c.label)} ${esc(c.before)} → ${esc(c.after)} · ${say}`,
      c.dir === "down" ? "low" : "ok",
    );
  }
  // 단원별 비교 기준 (1단원은 seat의 /iː/, 2단원은 together, 나머지는 가장 낮았던 단어)
  function changeTarget(lessonId) {
    if (lessonId === 1) return { word: "seat", phoneme: "iː" };
    return { word: visLessons[lessonId]?.target?.word };
  }
  function resultVisualHTML(data) {
    const id = practiceLessonId();
    if (!data?.metrics || !id) return "";
    const lesson = visLessons[id];
    const title = {
      1: "소리별 점수",
      2: "음절 길이 비교",
      3: "단어 길이 막대",
      4: "어디서 끊겼을까?",
      5: "말의 흐름 지도",
      6: "이번에 가장 다시 볼 것 하나",
    }[id];
    let body = "";
    try {
      if (id === 1) body = visPhonemes(data, lesson);
      else if (id === 2) body = visSyllables(data, lesson);
      else if (id === 3) body = visRhythm(data, lesson);
      else if (id === 4) body = visFlow(data, "linking");
      else if (id === 5) body = visFlow(data, "flow");
      else if (id === 6) body = visWeakest(data);
    } catch {
      body = "";
    }
    if (!body || !title) return "";
    return `<section class="card" style="margin-top:16px"><div class="cardhead"><h3>${title}</h3><span class="tag">내 녹음 그대로</span></div>${body}</section>`;
  }
  // ── 원리 그림 (PR D) ──────────────────────────────────────
  // ②원리 이해하기에 두는 고정 그림. 녹음 데이터와 무관하다.
  // 녹음 후 결과 그림(resultVisualHTML)과 같은 상자·점·⌣ 모양과 색을 써서 이어지게 한다.
  // 고정 그림이라 판정 색(코랄)은 쓰지 않고 세이지로만 강조한다.
  const pfStrong = "background:#cfdcbd;border:1.5px solid #9fb38b;color:#3f5234";
  const pfWeak = "background:#f3eedd;border:1.5px solid #e1d6bb;color:#8a7a60";
  const pfCaption = (text) =>
    `<p style="margin:10px 0 0;font-size:13px;line-height:1.6;color:#6a5c45">${text}</p>`;

  function principleFigure(id) {
    let body = "";
    if (id === 2) {
      const syl = [
        ["to", "/tə/", 56, 34, pfWeak, 14],
        ["GE", "/ˈɡe/", 110, 60, pfStrong, 20],
        ["ther", "/ðər/", 64, 34, pfWeak, 14],
      ];
      body = `<div style="display:flex;align-items:flex-end;gap:6px">${syl
        .map(
          ([t, ipa, w, h, st, fs]) =>
            `<div style="flex:${w} 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:4px"><div style="width:100%;height:${h}px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:${fs}px;font-weight:${fs > 14 ? 700 : 400};${st}">${t}</div><small style="font-size:11px;color:#8a7a60">${ipa}</small></div>`,
        )
        .join(
          "",
        )}</div>${pfCaption("GE는 더 길고 분명하게, to와 ther는 짧고 가볍게. 강세 없는 to는 '투'가 아니라 약한 /tə/(schwa)예요.")}`;
    } else if (id === 3) {
      const words = [
        ["I'd", 0],
        ["like", 1],
        ["a", 0],
        ["cup", 1],
        ["of", 0],
        ["tea,", 1],
        ["please", 1],
      ];
      body = `<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:2px">${words
        .map(
          ([w, big]) =>
            `<div style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px"><div style="height:30px;display:flex;align-items:center"><span style="display:block;width:${big ? 26 : 10}px;height:${big ? 26 : 10}px;border-radius:50%;background:${big ? "#8fa77e" : "#d9cfb5"}"></span></div><span style="font-size:12px;white-space:nowrap;${big ? "font-weight:700;color:#3f5234" : "color:#8a7a60"}">${w}</span></div>`,
        )
        .join("")}</div>${visLegend([
        ["background:#8fa77e;border-radius:50%", "내용어: 크고 분명하게"],
        ["background:#d9cfb5;border-radius:50%", "기능어: 작고 가볍게"],
      ])}${pfCaption("큰 점이 박자를 만들어요. a는 /ə/, of는 /əv/처럼 약한 형태(weak form)로 짧게 지나가요.")}`;
    } else if (id === 4) {
      const link = `<span style="color:#8fa77e;font-size:20px;padding:0 2px" aria-label="이어서">⌣</span>`;
      body = `<p style="margin:0;font-size:24px;font-family:'DM Sans',sans-serif;text-align:center">Pick${link}it${link}up</p><p style="margin:4px 0 0;text-align:center;font-size:15px;color:#3f5234;font-weight:600">피 · 키 · 럽</p><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px">${visChip(pfStrong, "pick의 /k/ → it 앞에 붙여요")}${visChip(pfStrong, "it up의 t는 플랩 [ɾ]")}</div>${pfCaption("it up의 /t/는 모음 사이에서 혀를 한 번 튕기는 소리(플랩 [ɾ])로 바뀌어 '피키럽'처럼 들려요. 끝 자음 뒤에 '으'를 넣으면(피크 이트) 끊겨 들려요.")}`;
    } else if (id === 5) {
      body = `<div style="display:flex;flex-wrap:wrap;align-items:flex-end;gap:8px;justify-content:center;padding-top:30px">${visChip(pfWeak, "Do you have")}<span style="color:#b6a888;font-size:18px">/</span><span style="display:inline-flex;align-items:flex-end;gap:4px;padding:6px 10px;border-radius:10px;font-size:13px;${pfStrong}"><b style="font-size:16px">CO</b>conut <b style="position:relative;font-size:16px">milk?<svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true" style="position:absolute;right:-14px;top:-26px"><path d="M3 22 C 14 22, 22 16, 28 5" fill="none" stroke="#5f7350" stroke-width="2.2" stroke-linecap="round"/><path d="M21 6 L29 3 L29 12" fill="none" stroke="#5f7350" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></b></span></div>${pfCaption("의미 단위 안에서는 쉬지 않고 이어 말하고, 묶음 사이에서만 짧게 쉬어요. coconut milk는 두 단어가 합쳐진 이름이라 앞 단어 CO-에 힘이 가장 많이 들어가요. 예/아니오 질문이라 CO-에서 낮게 시작해 milk까지 올라가요. do you는 짧고 가볍게 이어 말해요.")}`;
    } else if (id === 6) {
      const small = (w) => `<span style="font-size:14px;color:#8a7a60">${w}</span>`;
      body = `<p style="margin:0;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;font-family:'DM Sans',sans-serif">${small("Could")}${small("I")}${small("have")}<span style="font-size:26px;font-weight:700;padding:2px 10px;border-radius:10px;${pfStrong}">JUICE</span><span><span style="font-size:14px;color:#8a7a60">in-</span><span style="font-size:19px;font-weight:700;color:#4c5f40">STEAD</span><span style="font-size:14px;color:#8a7a60">?</span></span></p>${visLegend(
        [
          [pfStrong, "가장 두드러짐 (tonic accent)"],
          ["background:#4c5f40", "강세 음절"],
        ],
      )}${pfCaption("juice가 대조·새 정보라 가장 두드러져요(tonic accent). instead는 둘째 음절 -STEAD에 강세가 있지만 juice보다 약해요. could I는 '쿠다이'처럼 이어 말해요.")}`;
    }
    if (!body) return "";
    return `<section class="card" style="margin-top:16px"><div class="cardhead"><h3>원리 그림</h3><span class="tag">소리의 모양</span></div>${body}</section>`;
  }

  // 그림에 필요한 단원 정보 (server/feedback-lessons.mjs의 target과 같게)
  const visLessons = {
    1: { target: { word: "seat" } },
    2: { target: { word: "together", stressed: 1 } },
    3: { target: { content: ["like", "cup", "tea", "please"], function: ["a", "of"] } },
  };
  // ── AI 피드백 (/api/feedback) ──────────────────────────────
  // 점수 카드는 바로 보여 주고, AI 칸은 "작성하고 있어요…" 뒤에 채운다.
  // 10초 안에 답이 없거나 실패하면 고정 안내 카드를 보여 준다.
  async function requestFeedback(current, data) {
    const lessonId = practiceLessonId(current);
    if (!lessonId || !feedbackAvailable) {
      current.feedback = { state: "fallback" };
      showFeedback(current);
      return;
    }
    // 쇼츠 대화 문장은 서버의 허용 목록(feedback-lessons.mjs의 shorts)에 있는 문장만 받는다.
    const extra = current.type === "clip" ? { sentence: reviewSentence(current) } : {};
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    let result = { state: "fallback", reason: "timeout" };
    try {
      const r = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lesson: lessonId, assessment: data, ...extra }),
        signal: controller.signal,
      });
      const body = await r.json();
      if (r.ok && body.location) result = { state: "done", ...body };
      else result.reason = body.reason || "server";
    } catch {
      // 시간 초과나 연결 실패: 고정 안내 카드
    } finally {
      clearTimeout(timer);
    }
    // 교사 노트 초안용으로 단원별 가장 최근 AI 피드백만 이 브라우저에 남긴다.
    if (result.state === "done") {
      state.aiFeedback[lessonId] = {
        location: result.location || "",
        reasonAndFix: result.reasonAndFix || "",
        practice: (result.practice || []).slice(0, 2),
        sentence: current.assessmentFor || "",
        date: today(),
      };
      save();
    }
    // 그사이 다시 녹음해서 분석했다면 이 답은 버린다.
    if (current.assessment !== data) return;
    current.feedback = result;
    showFeedback(current);
  }
  function showFeedback(current) {
    const area = $("#feedbackArea");
    if (area && working === current) area.innerHTML = feedbackHTML();
  }
  // 기본 안내 카드에 작게 보여 줄 실패 원인 (시험할 때 원인을 바로 알 수 있게)
  const feedbackReasons = {
    rate: "짧은 시간에 요청이 많았어요. 1분 뒤에 다시 해 보세요.",
    "gemini-rate": "AI 서비스의 무료 사용 한도에 잠시 걸렸어요. 1분 뒤에 다시 해 보세요.",
    gemini: "AI 서비스가 응답하지 않았어요.",
    format: "AI 답이 정해진 형식에 맞지 않았어요.",
    timeout: "응답이 10초를 넘었어요.",
    server: "서버에서 요청을 처리하지 못했어요.",
  };
  function feedbackRow(n, title, content) {
    return `<div class="explainrow"><span>${n}</span><div><h4>${title}</h4>${content}</div></div>`;
  }
  function feedbackHTML() {
    const f = working?.feedback;
    if (!f) return "";
    if (f.state === "loading")
      return `<section class="card" style="margin-top:16px" aria-live="polite"><div class="cardhead"><h3>AI 피드백</h3><span class="tag">작성 중</span></div><p class="subtle">피드백을 작성하고 있어요…</p></section>`;
    if (f.state === "done")
      return `<section class="card" style="margin-top:16px" aria-live="polite"><div class="cardhead"><h3>${icon("spark", 16)} AI 피드백</h3><span class="tag">참고용</span></div><p class="notebox" style="margin:0 0 12px">잘한 점 · ${esc(f.strength)}</p><div class="explainrows">${feedbackRow(1, f.good ? "잘된 부분" : "수정할 위치", `<p>${esc(f.location)}</p>`)}${feedbackRow(2, f.good ? "이렇게 유지해요" : "왜 그렇게 들렸는지와 고치는 방법", `<p>${esc(f.reasonAndFix)}</p>`)}${feedbackRow(3, f.good ? "한 단계 더 연습" : "다시 연습", `<div class="smallrow" style="justify-content:flex-start">${f.practice.map((t) => `<button class="secondary" data-act="speak" data-text="${esc(t)}">${icon("speaker", 15)} ${esc(t)}</button>`).join("")}</div>${f.pickReason ? `<p class="subtle" style="margin-top:8px">이 문장을 고른 이유: ${esc(f.pickReason)}</p>` : ""}`)}</div><p class="subtle">AI가 위 분석 결과를 바탕으로 쓴 참고 의견이에요. 기준은 듣는 사람이 알아듣기 쉬운지예요.</p></section>`;
    const l = practiceObject();
    return `<section class="card" style="margin-top:16px"><div class="cardhead"><h3>연습 안내</h3><span class="tag yellow">기본 안내</span></div><p class="subtle">지금은 AI 피드백을 불러오지 못했어요. 위 결과에서 낮게 표시된 곳을 보고 연습해요.${f.reason ? `<br><small>원인: ${esc(feedbackReasons[f.reason] || "알 수 없음")}</small>` : ""}</p><div class="explainrows">${feedbackRow(1, "수정할 위치", "<p>낮게 표시된 단어를 모델 음성과 비교해요.</p>")}${feedbackRow(2, "이유와 방법", `<p>${esc(l.guide[1] || l.guide[0])}</p>`)}${feedbackRow(3, "다시 연습", "<p>모델을 한 번 더 듣고 느리게 말한 뒤 다시 녹음해요.</p>")}</div></section>`;
  }
  function feedbackExample() {
    const l = practiceObject();
    const box = $("#analysisArea") || $("#audioArea");
    if (!box) return;
    box.insertAdjacentHTML(
      "beforeend",
      `<section class="feedbacksample"><span class="tag yellow">설명 예시 · 내 녹음 분석 결과 아님</span><div class="explainrows"><div class="explainrow"><span>1</span><div><h4>수정할 위치</h4><p>오늘 연습하는 ${esc(l.tag)} 구간을 모델 표시와 비교해요.</p></div></div><div class="explainrow"><span>2</span><div><h4>이유와 방법</h4><p>${esc(l.guide[1] || l.guide[0])}</p></div></div><div class="explainrow"><span>3</span><div><h4>다시 연습</h4><p>모델을 한 번 더 듣고 느리게 말한 뒤 녹음을 비교해요.</p></div></div></div></section>`,
    );
  }
  function completeLesson() {
    if (!working.correct) {
      working.step = 0;
      lessonModal();
      toast("먼저 듣기·이해 퀴즈를 풀어보세요.");
      return;
    }
    if (!working.reviewed) {
      toast("목표 발음 특징을 확인한 뒤 체크해보세요.");
      $("#reviewed")?.focus();
      return;
    }
    const l = lessonBy(working.id);
    let points = 0;
    const first = !state.completed.includes(l.id);
    const key = today() + ":" + l.id;
    const repeats = Object.entries(state.practiceDays)
      .filter(([k]) => k.startsWith(today()))
      .reduce((s, [, v]) => s + Number(v || 0), 0);
    if (first) {
      state.completed.push(l.id);
      points = 50;
    } else if (repeats < 3) {
      points = 15;
    }
    state.practiceDays[key] = (state.practiceDays[key] || 0) + 1;
    state.xp += points;
    save();
    cleanRecording();
    showModal(
      modalHeader("ONE STEP FORWARD", "오늘도 한 단계 자랐어요") +
        `<div class="modalbody"><div class="success"><div class="successmark">${icon("check", 38)}</div><h3>${l.title} 완료!</h3><p>듣고, 발견하고, 다시 말한 나를 응원해요.<br>${points ? '<strong style="color:var(--blue)">+' + points + " P</strong>의 활동 포인트를 받았어요." : "오늘의 재도전 포인트는 모두 받았어요. 연습은 계속할 수 있어요."}</p><div class="notebox">녹음의 정확도를 자동 채점한 결과가 아니라<br>직접 확인한 학습 활동의 완료 기록이에요.</div><button class="primary" style="margin-top:20px" data-act="finishLesson">학습 목록으로 돌아가기 ${icon("arrow", 15)}</button></div></div>`,
      true,
    );
    render();
  }
  function settings(focusName = false) {
    showModal(
      modalHeader("MY CAMPUS", "나에게 맞게 설정해요") +
        `<form id="settingsForm"><div class="modalbody"><label class="field" for="displayName">이름 <small>(리그에 보이는 이름, 12자까지)</small></label><input class="input" id="displayName" maxlength="12" value="${esc(state.name)}" required><label class="field">관심 주제</label><div class="checkeds">${["일상", "음식", "스포츠", "여행"].map((t) => `<button type="button" class="pillcheck ${state.interests.includes(t) ? "" : "off"}" data-act="interest" data-value="${t}" aria-pressed="${state.interests.includes(t)}">${t}</button>`).join("")}</div><p class="subtle">새로운 상황 연습에 관심 주제를 반영해요. 연습 문장은 미리 작성한 교육용 예문이에요.</p><button class="textbtn" style="margin-top:23px;color:#b98173" type="button" data-act="reset">이 기기의 학습 기록 초기화</button></div><footer class="modalfoot"><span class="subtle">이 브라우저에 저장돼요.</span><button class="primary" type="submit">설정 저장</button></footer></form>`,
      true,
    );
    // 리그의 [이름 바꾸기]로 열면 이름 칸을 바로 고칠 수 있게 선택해 둔다.
    if (focusName) $("#displayName")?.select();
  }
  // 알림 빨간 점: 오늘 알림 창을 아직 안 열었으면 보인다. 알림 내용(출석·다음 미션)이 날마다 바뀌기 때문.
  const unreadNotice = () => state.notifSeen !== today();
  function notifications() {
    if (unreadNotice()) {
      state.notifSeen = today();
      save();
      const bell = $(".bell");
      bell?.classList.remove("unread");
      bell?.setAttribute("aria-label", "학습 알림");
    }
    // 알림 줄은 누를 수 있다: 출석 줄 → 출석(+10), 다음 미션 줄 → 그 단원 열기.
    // 포인트 줄은 상단 별 숫자와 겹쳐서 뺐다.
    const checked = state.checkins.includes(today()),
      next = nextLesson();
    showModal(
      modalHeader("A LITTLE REMINDER", "오늘의 캠퍼스 알림") +
        `<div class="modalbody"><div class="explainrows"><button class="explainrow explainrow-btn" data-act="checkin" aria-label="${checked ? "오늘 출석 완료" : "오늘 출석하고 10포인트 받기"}"><span>${icon(checked ? "check" : "star", 15)}</span><div><h4>${checked ? "오늘 출석했어요" : "오늘의 출석 보상이 기다려요"}</h4><p>${checked ? "작은 연습도 이어가볼까요?" : "누르면 출석하고 +10 P를 받아요."}</p></div>${checked ? "" : `<i class="explainrow-go">${icon("arrow", 14)}</i>`}</button><button class="explainrow explainrow-btn" data-act="softLockGo" data-id="${next.id}" aria-label="다음 미션 ${next.title} 열기"><span>${icon("map", 15)}</span><div><h4>다음 미션: ${next.title}</h4><p>누르면 바로 시작해요. 하루 ${next.time}분, 나의 목소리에 집중해봐요.</p></div><i class="explainrow-go">${icon("arrow", 14)}</i></button></div><p class="subtle">현재 알림은 앱 안에서 제공돼요. 브라우저가 닫힌 동안 푸시 알림을 보내지는 않아요.</p></div>`,
      true,
    );
  }
  function about() {
    const row = (n, title, text) =>
      `<div class="explainrow"><span>${n}</span><div><h4>${title}</h4><p>${text}</p></div></div>`;
    showModal(
      modalHeader("WELCOME TO HY-FLUENCY", "하이리온과 함께 시작해요") +
        `<div class="modalbody"><p class="subtle">「영어음성학연구」 팀 프로젝트로 만든 영어 발음 연습 웹앱이에요. 기준은 듣는 사람이 알아듣기 쉬운 발음이에요.</p><div class="explainrows">${row(1, "학습 · 6단계", "단어 강세, 문장 리듬, 연결 발음을 6단계로 연습해요. 단계마다 ① 듣고 발견하기 ② 원리 이해하기 ③ 녹음 · 비교 ④ 새 문장에 적용 순서예요.")}${row(2, "쇼츠", "유튜브 장면의 대사 구간을 보고, 등장인물과 말로 대화한 뒤, 내가 한 말을 되돌아봐요.")}${row(3, "녹음 분석과 AI 피드백", `${assessAvailable ? "녹음을 Azure Speech로 분석해 소리 · 끊김 · 리듬을 그림으로 보여 줘요." : "Azure Speech 자동 분석은 지금 연결되어 있지 않아요. 녹음하고 모델과 직접 비교할 수 있어요."} ${feedbackAvailable ? "생성형 AI가 분석 결과를 보고 고칠 곳과 연습 문장을 골라 줘요. AI에게는 녹음이 아니라 분석 숫자만 보내요." : "생성형 AI 피드백은 지금 연결되어 있지 않아요. 대신 기본 연습 안내를 보여 줘요."}`)}${row(4, "발음 사전 · 교사 노트 · 리그", "발음 사전에서 조음 그림으로 입 모양을 보고, 선생님이 교사 노트에 남긴 피드백은 그 단원 ③에서 볼 수 있어요. 리그 참가자는 시연용 샘플이고, 포인트는 발음 점수가 아닌 활동 보상이에요.")}</div><p class="subtle">녹음은 서버에 저장하지 않아요. 자동 분석을 누를 때만 Azure Speech로 보내요. 학습 기록과 교사 노트는 이 브라우저에만 저장돼요. 연습 예문과 퀴즈는 팀이 미리 작성한 것이에요.</p></div>`,
      true,
    );
  }
  // 유튜브 공식 임베드 주소. start~end 대사 구간만 재생하고, playsinline은 아이폰에서
  // 전체 화면으로 튀지 않게, cc_load_policy는 자막을 켜 둔다.
  function clipEmbedURL(c, autoplay = false) {
    const q = new URLSearchParams({
      start: String(c.start),
      end: String(c.end),
      playsinline: "1",
      rel: "0",
      cc_load_policy: "1",
    });
    if (autoplay) q.set("autoplay", "1");
    return `https://www.youtube.com/embed/${encodeURIComponent(c.videoId)}?${q}`;
  }
  const clipTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  // ── 쇼츠 장면 창: ①보기(유튜브) → ②대화하기(장면 그림·말풍선·TTS) → ③되돌아보기 ──
  // working(쇼츠): phase 0~2, turn(지금 턴), asked(이번 턴에 이미 되물었는지),
  // sub(speak 녹음 · judging 판정 중 · self 스스로 판단 · done 끝), log(말풍선),
  // results(턴별 결과), reviewIdx(③에서 볼 턴)
  function clipModal(id) {
    const c = clips[id] || clips[0];
    cleanRecording();
    working = { type: "clip", clip: clips[id] ? id : 0, phase: 0, started: false };
    // 영상 재생은 iframe 안에서 일어나 감지할 수 없으므로, 장면을 연 날을 듣기한 날로 센다.
    if (!state.listenDays.includes(today())) {
      state.listenDays.push(today());
      save();
    }
    showModal(clipModalHTML(c));
  }
  function renderClip(focusNow = false) {
    const modal = $(".modal");
    if (!modal || working?.type !== "clip") return;
    modal.innerHTML = clipModalHTML(clips[working.clip]);
    if (blob && $("#audioArea")) attachRecording();
    // 턴이 넘어가면 새 말풍선이 보이는 만큼만 부드럽게 내린다 (12/5).
    // 예전에는 아래 녹음 칸까지 내려가서 위쪽 대화 흐름이 가려졌다.
    if (focusNow)
      $(".chatlog .speechbubble:last-child")?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
  }
  function clipModalHTML(c) {
    const p = working.phase;
    const tabs = `<div class="steptabs">${["보기", "대화하기", "되돌아보기"].map((x, i) => `<button class="steptab ${p === i ? "active" : ""}" data-act="clipPhase" data-step="${i}">${i + 1}. ${x}</button>`).join("")}</div>`;
    const practice = (cls) =>
      `<button class="${cls}" data-act="lesson" data-id="${c.lesson}">대사 연습하기 ${icon("arrow", 15)}</button>`;
    let body, actions;
    if (p === 0) {
      body = clipWatchHTML(c);
      actions = `${practice("outlinebtn")}<button class="primary" data-act="clipPhase" data-step="1">대화하기로 ${icon("arrow", 15)}</button>`;
    } else if (p === 1) {
      body = talkHTML(c);
      actions =
        working.sub === "done"
          ? `<button class="outlinebtn" data-act="talkRestart">다시 대화하기</button><button class="primary" data-act="clipPhase" data-step="2">되돌아보기로 ${icon("arrow", 15)}</button>`
          : `<button class="outlinebtn" data-act="talkRestart">처음부터</button>`;
    } else {
      body = reviewHTML(c);
      actions = practice("primary");
    }
    return (
      modalHeader("SHORTS LAB · " + ["WATCH", "TALK", "LOOK BACK"][p], c.title) +
      `<div class="modalbody">${tabs}${body}</div><footer class="modalfoot"><span class="subtle">${c.subtitle}</span><div class="stepactions">${actions}</div></footer>`
    );
  }
  function clipWatchHTML(c) {
    const lines = c.lines
      .map(
        (t, i) =>
          `<p class="speechbubble ${i === c.focus ? "focus" : ""}">${i === c.focus ? `<span class="tag green">따라 말할 대사</span>` : ""}${esc(t)}</p>`,
      )
      .join("");
    return `<span class="tag green">${c.topic} · 유튜브 쇼츠</span><div class="shortplayer"><iframe id="clipFrame" src="${clipEmbedURL(c)}" title="${esc(c.title)} (유튜브 영상)" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p class="shortsource">출처: <a href="https://www.youtube.com/shorts/${encodeURIComponent(c.videoId)}" target="_blank" rel="noopener">${esc(c.channel)} · YouTube</a> · 대사 구간 ${clipTime(c.start)}~${clipTime(c.end)}</p><div class="smallrow" style="justify-content:center;margin-top:10px"><button class="secondary" data-act="replayClip" data-id="${working.clip}">${icon("play", 16)} 대사 구간 다시 보기</button></div><div class="shortlines">${lines}</div><div class="notebox">${esc(c.note)}</div>`;
  }

  // ── ②대화하기 ──
  // 턴 t에서 등장인물이 할 말 (tts가 있으면 소리는 그걸로 읽는다)
  function talkLine(c, t) {
    const turn = c.talk.turns[t];
    return { say: turn.say, tts: turn.tts || turn.say };
  }
  // 쇼츠 등장인물의 목소리 역할
  const talkVoice = () => clips[working?.clip]?.talk?.voice || "default";
  function talkSay(entry, rate) {
    if (entry) speak(entry.tts || entry.text, rate, entry.who === "char" ? talkVoice() : "default");
  }
  // 말풍선 기록에 한 줄 넣는다. who: "char"(등장인물) 또는 "me"(나)
  function talkPush(who, text, tts, kind) {
    const entry = { who, text, tts, kind };
    working.log.push(entry);
    return entry;
  }
  function startTalk() {
    const c = clips[working.clip];
    cleanRecording();
    Object.assign(working, {
      started: true,
      turn: 0,
      asked: false,
      slowShown: false,
      sub: "speak",
      log: [],
      results: [],
      reviewIdx: null,
      reviewKey: null,
      assessment: null,
      feedback: null,
    });
    const line = talkLine(c, 0);
    const entry = talkPush("char", line.say, line.tts);
    renderClip();
    talkSay(entry);
  }
  // 등장인물이 되묻는 기준: 빠진 단어가 있거나 정확도 60 미만. 시연 때 계속 되묻지 않도록
  // 일부러 느슨하게 둔다. 숫자는 학생에게 보여 주지 않는다.
  function talkUnderstood(data) {
    if (!data?.metrics) return false;
    const words = (data.words || []).filter((w) => w.errorType !== "Insertion");
    if (words.some((w) => w.errorType === "Omission")) return false;
    return !(Number.isFinite(data.metrics.accuracy) && data.metrics.accuracy < 60);
  }
  async function talkSend() {
    const w = working;
    if (w?.type !== "clip" || w.sub !== "speak" || !blob) return;
    // Azure가 꺼져 있으면 학생이 직접 판단한다. 대화는 멈추지 않는다.
    if (!assessAvailable) {
      w.sub = "self";
      renderClip(true);
      return;
    }
    w.sub = "judging";
    renderClip(true);
    const sentence = clips[w.clip].talk.turns[w.turn].line.text;
    let data = null;
    try {
      const audio = await toWav(blob);
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      try {
        const r = await fetch("/api/assess", {
          method: "POST",
          headers: {
            "Content-Type": "audio/wav",
            "X-Reference-Text": encodeURIComponent(sentence),
          },
          body: audio,
          signal: controller.signal,
        });
        const body = await r.json();
        if (r.ok) data = body;
      } finally {
        clearTimeout(timer);
      }
    } catch (e) {
      if (e.message === "too-short" && working === w) {
        toast("0.3초 이상 말한 뒤 다시 녹음해 주세요.");
        cleanRecording();
        w.sub = "speak";
        renderClip(true);
        return;
      }
    }
    if (working !== w) return;
    // 분석이 실패하면(연결 끊김, 시간 초과 등) 학생이 직접 판단하는 화면으로 넘어간다.
    if (!data) {
      w.sub = "self";
      renderClip(true);
      return;
    }
    talkJudge(talkUnderstood(data), data);
  }
  function talkJudge(ok, data = null, self = false) {
    const w = working,
      c = clips[w.clip],
      opt = c.talk.turns[w.turn].line;
    const r = (w.results[w.turn] ||= { asked: false, recast: false, self: false, data: null });
    r.text = opt.text;
    if (data) r.data = data;
    if (self) r.self = true;
    if (!ok && !w.asked) {
      // 첫 번째로 못 알아들었을 때: 등장인물이 되묻고, 같은 문장을 다시 녹음한다.
      w.asked = r.asked = true;
      talkPush("me", opt.text, null, "unclear");
      const ask = talkPush("char", "Sorry, what?", null, "ask");
      cleanRecording();
      w.sub = "speak";
      renderClip(true);
      talkSay(ask);
      return;
    }
    // 두 번째도 못 알아들으면 맞는 표현으로 되받아 말해 주고(리캐스트) 다음 턴으로 넘어간다.
    if (!ok) {
      r.recast = true;
      talkPush("me", opt.text, null, "unclear");
      talkPush("char", opt.recast, null, "recast");
    } else talkPush("me", opt.text);
    talkNext(ok ? "" : opt.recast);
  }
  function talkNext(prefix) {
    const w = working,
      c = clips[w.clip];
    cleanRecording();
    w.turn += 1;
    w.asked = false;
    w.slowShown = false;
    let line;
    if (w.turn >= c.talk.turns.length) {
      line = { say: c.talk.closing, tts: c.talk.closing };
      w.sub = "done";
    } else {
      line = talkLine(c, w.turn);
      w.sub = "speak";
    }
    talkPush("char", line.say, line.tts);
    renderClip(true);
    // 리캐스트한 말과 다음 대사를 이어서 읽는다.
    speak(prefix ? `${prefix} ${line.tts}` : line.tts, undefined, talkVoice());
  }
  // 등장인물의 마지막 대사 (되묻는 "Sorry, what?"은 빼고)
  function talkLastLine() {
    return [...(working.log || [])].reverse().find((b) => b.who === "char" && b.kind !== "ask");
  }
  function talkHTML(c) {
    const w = working,
      T = c.talk;
    const bubbles = w.log
      .map(
        (b) =>
          `<div class="speechbubble ${b.who === "me" ? "me" : ""} ${b.kind || ""}"><small>${b.who === "me" ? "나" : esc(T.who)}${b.kind === "unclear" ? " · 잘 안 들렸어요" : b.kind === "recast" ? " · 맞는 표현으로 되받아 말해요" : b.kind === "slow" ? " · 천천히" : ""}</small>${esc(b.text)}</div>`,
      )
      .join("");
    const stage = `<div class="shortstage" style="background:${c.color}">${sceneSvg(w.clip)}<div class="chatlog" aria-live="polite">${bubbles}</div></div><div class="smallrow talkcontrols"><button class="secondary" data-act="talkPlay">${icon("speaker", 16)} 대사 음성 재생</button><button class="outlinebtn" data-act="talkStop">${icon("close", 15)} 재생 멈추기</button><button class="outlinebtn" data-act="talkSlow">Sorry, what?</button></div><p class="modehint" style="text-align:center;margin-top:6px">못 알아들었으면 Sorry, what?을 눌러요. ${esc(T.who)}가 천천히 다시 말해요.</p>${muteHint}`;
    if (w.sub === "done")
      return `${stage}<div id="talkNow" class="notebox talkpoint">${icon("check", 14)} 대화를 끝까지 마쳤어요. 되돌아보기에서 내가 말한 문장을 다시 살펴봐요.</div>`;
    const turn = T.turns[w.turn];
    const point = `<div class="notebox talkpoint"><strong>${w.turn + 1} / ${T.turns.length}턴 발음 포인트</strong><ul>${turn.point.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>`;
    // 상황 안내: 등장인물 말풍선과 내 대사 사이에 둔다 (point = 발음 요령은 그대로).
    const hint = turn.situation
      ? `<p class="talkhint">${icon("info", 14)} ${esc(turn.situation)}</p>`
      : "";
    let action = talkSpeakHTML(T, turn.line);
    if (w.sub === "judging")
      action = `<p class="subtle" style="text-align:center" aria-live="polite">${esc(T.who)}가 듣고 있어요…</p>`;
    if (w.sub === "self") action = talkSelfHTML(T);
    return `${stage}<div id="talkNow">${hint}${point}${action}</div>`;
  }
  function talkSpeakHTML(T, opt) {
    return `<div class="recordzone talkrecord">${working.asked ? `<p class="talkask">${esc(T.who)}가 잘 못 알아들었어요. 같은 문장을 한 번 더, 또박또박 말해 봐요.</p>` : ""}<span class="tag green">이번에 말할 문장</span><div class="modeltext" style="margin:8px 0 6px">${esc(opt.text)}</div><button class="textbtn" data-act="speak" data-text="${esc(opt.text)}">${icon("speaker", 14)} 이 문장 들어 보기</button><button class="micbutton ${recording ? "recording" : ""}" data-act="record" aria-label="${recording ? "녹음 멈추기" : "녹음 시작하기"}">${icon(recording ? "close" : "mic", 28)}</button><div class="recordstatus" id="recordStatus">${recording ? "녹음 중 · " + seconds + "초" : "마이크를 누르고 말한 뒤, 다시 눌러 멈춰요"}</div><div class="waves ${recording ? "live" : ""}" id="waves">${Array.from({ length: 19 }, () => "<i></i>").join("")}</div><div class="audioarea" id="audioArea"></div><div class="smallrow" style="justify-content:center"><button class="primary" id="talkSend" data-act="talkSend" ${blob ? "" : "disabled"}>이렇게 말하기 ${icon("arrow", 14)}</button></div><button class="textbtn talknomic" data-act="talkNoMic">마이크가 안 되나요? 녹음 없이 소리 내어 말했어요</button></div>`;
  }
  function talkSelfHTML(T) {
    return `<div class="recordzone talkrecord"><h4 style="margin:0">${esc(T.who)}가 알아들었을까요?</h4><p class="subtle" style="margin:6px 0 0">${blob ? "내 녹음을 다시 듣고 골라요." : "방금 말한 것을 떠올리며 골라요."}${assessAvailable ? " (지금은 자동 판정을 쓸 수 없어요.)" : ""}</p><div class="audioarea" id="audioArea"></div><div class="smallrow" style="justify-content:center"><button class="primary" data-act="talkSelf" data-ok="1">네, 알아들었을 거예요</button><button class="outlinebtn" data-act="talkSelf" data-ok="0">아니요, 잘 안 들렸을 거예요</button></div></div>`;
  }

  // ── ③되돌아보기 ──
  // 기본으로 볼 턴: 되물음·리캐스트를 받은 첫 턴, 없으면 1턴
  function reviewIndex(w = working) {
    if (Number.isInteger(w.reviewIdx)) return w.reviewIdx;
    const i = (w.results || []).findIndex((r) => r && (r.asked || r.recast));
    return i >= 0 ? i : 0;
  }
  function reviewTurn(w = working) {
    return clips[w.clip].talk.turns[reviewIndex(w)];
  }
  function reviewSentence(w = working) {
    const r = (w.results || [])[reviewIndex(w)];
    return r?.text || reviewTurn(w).line.text;
  }
  // ③에 들어오거나 볼 문장을 바꿀 때: 대화 중 받은 Azure 결과가 있으면 보여 주고,
  // AI 피드백은 여기서 한 번만 부른다 (Gemini 무료 횟수를 아끼려고 턴마다 부르지 않는다).
  function prepareReview() {
    const w = working;
    const r = (w.results || [])[reviewIndex(w)];
    const key = `${reviewIndex(w)}|${reviewSentence(w)}|${r?.data ? 1 : 0}`;
    if (w.reviewKey === key) return;
    w.reviewKey = key;
    cleanRecording();
    w.assessment = r?.data?.metrics ? r.data : null;
    w.assessmentFor = reviewSentence(w);
    w.prevAssessment = null;
    w.feedback = w.assessment ? { state: "loading" } : null;
    if (w.assessment) setTimeout(() => requestFeedback(w, w.assessment), 0);
  }
  function reviewHTML(c) {
    const w = working,
      T = c.talk,
      idx = reviewIndex(w);
    const rows = T.turns
      .map((turn, i) => {
        const r = (w.results || [])[i];
        const [label, tone] = !r
          ? ["아직 말하지 않음", "mute"]
          : r.recast
            ? ["되받아 말해 줌", "low"]
            : r.asked
              ? ["되물음 뒤 통함", "low"]
              : r.self
                ? ["스스로 판단 · 통함", "ok"]
                : ["한 번에 통함", "ok"];
        return `<div class="reviewrow ${i === idx ? "active" : ""}"><span class="tag">${i + 1}턴</span><p>${esc(r?.text || turn.line.text)}</p>${visChip(visStyle[tone], label)}<button class="textbtn" data-act="reviewPick" data-id="${i}" ${i === idx ? "disabled" : ""}>${i === idx ? "보는 중" : "이 문장 보기"}</button></div>`;
      })
      .join("");
    const compare = T.compare
      ? `<section class="card" style="margin-top:16px"><div class="cardhead"><h3>억양 비교</h3><span class="tag">올라감 ↗ · 내려감 ↘</span></div>${T.compare.map((x) => `<div class="comparerow"><span class="tonearrow ${x.up ? "up" : "down"}" aria-hidden="true">${x.up ? "↗" : "↘"}</span><div><p>${esc(x.text)}</p><small>${esc(x.label)}</small></div><button class="textbtn" data-act="speak" data-text="${esc(x.up ? x.text : x.text.replace(/\?$/, "."))}">${icon("speaker", 14)} 듣기</button></div>`).join("")}${pfCaption("예/아니오 질문은 끝으로 갈수록 올라가고, 둘 중 하나를 고르는 질문은 마지막 선택지에서 내려가요.")}</section>`
      : "";
    const s = reviewSentence(w);
    return `<div class="lessonheading"><span class="tag">LOOK BACK</span><h3>대화에서 내가 한 말을 다시 봐요.</h3><p>상대가 되물었던 문장을 골라 해설을 보고, 다시 녹음해 봐요.</p></div><section class="card"><div class="cardhead"><h3>내가 말한 문장</h3></div>${rows}</section>${compare}<section class="card" style="margin-top:16px"><div class="cardhead"><h3>다시 연습할 문장</h3><span class="tag">${idx + 1}턴</span></div><div class="modeltext">${esc(s)}</div><button class="soundbtn full" data-act="speak" data-text="${esc(s)}">${icon("speaker", 18)} 모델 음성 듣기</button>${muteHint}<div class="notebox talkpoint"><strong>발음 포인트</strong><ul>${reviewTurn(
      w,
    )
      .point.map((t) => `<li>${esc(t)}</li>`)
      .join(
        "",
      )}</ul></div>${recordUI()}<div id="analysisArea">${w.assessment ? assessmentHTML(w.assessment) : ""}</div></section>`;
  }
  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-act]");
    if (!target) return;
    const a = target.dataset.act,
      id = target.dataset.id;
    switch (a) {
      case "nav":
        if ($(".modal")) closeModal();
        go(target.dataset.to);
        break;
      case "lesson":
        stopSpeech();
        // 부드러운 잠금: 잠긴 카드는 막지 않고 확인 창을 띄운다.
        if (target.dataset.locked === "true") softLockConfirm(id);
        else openLesson(id);
        break;
      case "softLockGo":
        closeModal();
        openLesson(id);
        break;
      case "homeMode":
        state.homeMode = target.dataset.mode;
        save();
        render();
        break;
      case "checkin":
        if (!state.checkins.includes(today())) {
          state.checkins.push(today());
          state.xp += 10;
          save();
          render();
          celebrateCheckin();
        } else toast("오늘은 이미 출석했어요. 내일 또 만나요!");
        break;
      case "activity":
        activity();
        break;
      case "rewards":
        rewards();
        break;
      case "navFeed":
        state.homeMode = "feed";
        save();
        go("curriculum");
        break;
      case "notifications":
        notifications();
        break;
      case "about":
        about();
        break;
      case "settings":
        settings(target.dataset.focus === "name");
        break;
      case "close":
        closeModal();
        render();
        break;
      case "ipaFilter":
        ipaFilter = target.dataset.value;
        render();
        break;
      case "ipaSelect":
        selectedIpa = id;
        render();
        $("#ipaDetail")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        break;
      case "speak":
        speak(target.dataset.text);
        break;
      case "ipaPractice":
        cleanRecording();
        working = { type: "ipa", ipa: id, step: 2, assessment: null };
        lessonModal();
        break;
      case "answer":
        working.quiz = Number(target.dataset.option);
        working.correct = working.quiz === lessonBy(working.id).correct;
        lessonModal();
        break;
      case "pickTopic": {
        const t = target.dataset.value;
        state.interests = [t, ...state.interests.filter((x) => x !== t)];
        save();
        lessonModal();
        break;
      }
      case "step":
        if (recording) {
          toast("먼저 녹음을 멈춰주세요.");
          break;
        }
        working.step = Number(target.dataset.step);
        lessonModal();
        break;
      case "next":
        if (recording) {
          toast("먼저 녹음을 멈춰주세요.");
          break;
        }
        working.step = Math.min(3, working.step + 1);
        lessonModal();
        break;
      case "prev":
        if (recording) stopRecord();
        working.step = Math.max(0, working.step - 1);
        lessonModal();
        break;
      case "record":
        toggleRecord();
        break;
      case "retryRecord":
        $(".micbutton")?.scrollIntoView({ behavior: "smooth", block: "center" });
        if (!recording) toggleRecord();
        break;
      case "analyze":
        analyze();
        break;
      // 교사 노트의 [학생의 최근 분석으로 초안 만들기]: 그 단원의 최근 AI 피드백으로 세 칸을 미리 채운다.
      case "noteDraft": {
        const f = state.aiFeedback[teacherLesson];
        if (!f || !$("#noteWhere")) break;
        $("#noteWhere").value = f.location;
        $("#noteHow").value = f.reasonAndFix;
        $("#noteNext").value = f.practice.join(" / ");
        $("#noteWhere").focus();
        toast("AI 초안으로 세 칸을 채웠어요. 읽고 고친 뒤 [노트 저장]을 눌러 주세요.");
        break;
      }
      case "feedbackExample":
        feedbackExample();
        break;
      case "downloadRecording":
        if (blobURL) {
          const a = document.createElement("a");
          a.href = blobURL;
          a.download =
            "HY-fluency-recording." + ((blob?.type || "").includes("mp4") ? "m4a" : "webm");
          a.click();
        }
        break;
      case "complete":
        completeLesson();
        break;
      case "finishLesson":
        closeModal();
        go("home");
        break;
      case "clip":
        clipModal(Number(id));
        break;
      case "clipPhase": {
        if (working?.type !== "clip") break;
        const step = Number(target.dataset.step);
        if (recording) stopRecord();
        cleanRecording();
        stopSpeech();
        working.phase = step;
        if (step === 1 && !working.started) {
          startTalk();
          $(".modal")?.scrollTo(0, 0); // ②대화하기는 맨 위(장면 그림)부터 시작
          break;
        }
        if (step === 2) prepareReview();
        renderClip();
        $(".modal")?.scrollTo(0, 0);
        break;
      }
      case "talkSend":
        talkSend();
        break;
      case "talkNoMic":
        if (working?.type !== "clip" || working.sub !== "speak") break;
        if (recording) stopRecord();
        cleanRecording();
        working.sub = "self";
        renderClip(true);
        break;
      case "talkSelf":
        if (working?.type !== "clip" || working.sub !== "self") break;
        talkJudge(target.dataset.ok === "1", null, true);
        break;
      case "talkPlay":
        if (working?.type === "clip") talkSay(talkLastLine());
        break;
      case "talkStop":
        stopSpeech();
        break;
      case "talkSlow": {
        // 학생이 되묻기: 등장인물 대사를 0.7배 속도로 천천히 다시 읽는다.
        // 말풍선은 턴마다 한 번만 남기고, 그 뒤로는 소리만 다시 들려준다.
        if (working?.type !== "clip") break;
        const line = talkLastLine();
        if (!line) break;
        if (!working.slowShown && working.sub !== "done") {
          working.slowShown = true;
          talkPush("me", "Sorry, what?", null, "ask");
          talkPush("char", line.text, line.tts, "slow");
          renderClip(true);
        }
        talkSay(line, 0.7);
        break;
      }
      case "talkRestart":
        if (working?.type !== "clip") break;
        if (recording) stopRecord();
        stopSpeech();
        startTalk();
        $(".modal")?.scrollTo(0, 0);
        break;
      case "reviewPick":
        if (working?.type !== "clip") break;
        working.reviewIdx = Number(id);
        prepareReview();
        renderClip();
        break;
      case "replayClip": {
        // 주소를 다시 넣으면 플레이어가 대사 구간 처음부터 다시 시작한다.
        const frame = $("#clipFrame");
        const c = clips[Number(id)];
        if (frame && c) frame.src = clipEmbedURL(c, true);
        break;
      }
      case "toggleReminder":
        state.reminders = !state.reminders;
        save();
        render();
        toast(state.reminders ? "앱 내 학습 알림을 켰어요." : "앱 내 학습 알림을 껐어요.");
        break;
      case "deleteNote":
        state.notes = state.notes.filter((n) => n.id !== id);
        save();
        render();
        toast("노트를 삭제했어요.");
        break;
      case "interest": {
        const value = target.dataset.value;
        state.interests = state.interests.includes(value)
          ? state.interests.filter((v) => v !== value)
          : [value, ...state.interests];
        target.classList.toggle("off");
        target.setAttribute("aria-pressed", String(state.interests.includes(value)));
        break;
      }
      case "reset":
        if (confirm("이 브라우저의 학습 기록·포인트·교사 노트를 초기화할까요?")) {
          state = {
            ...defaults,
            completed: [],
            checkins: [],
            notes: [],
            practiceDays: {},
            recordDays: [],
            listenDays: [],
            interests: ["일상", "음식"],
            lastAssess: {},
            aiFeedback: {},
          };
          save();
          closeModal();
          go("home");
          toast("학습 기록을 초기화했어요.");
        }
        break;
    }
  });
  document.addEventListener("change", (e) => {
    if (e.target.id === "reviewed" && working) working.reviewed = e.target.checked;
    // 교사 노트: 단원을 바꾸면 그 단원에 최근 AI 피드백이 있을 때만 초안 버튼을 보여 준다.
    if (e.target.id === "noteLesson") {
      teacherLesson = Number(e.target.value);
      $("#teacherDraft").innerHTML = teacherDraftHTML(teacherLesson);
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "rotation") {
      $("#mouthmodel").style.transform = "perspective(550px) rotateY(" + e.target.value + "deg)";
    }
    if (e.target.id === "ipaSearch") {
      ipaSearch = e.target.value;
      const start = e.target.selectionStart;
      render();
      $("#ipaSearch").focus();
      $("#ipaSearch").setSelectionRange(start, start);
    }
  });
  document.addEventListener("submit", (e) => {
    if (e.target.id === "settingsForm") {
      e.preventDefault();
      state.name = $("#displayName").value.trim().slice(0, 12) || "학습자";
      if (!state.interests.length) state.interests = ["일상"];
      save();
      closeModal();
      render();
      toast("설정을 저장했어요.");
    }
    if (e.target.id === "teacherForm") {
      e.preventDefault();
      const where = $("#noteWhere").value.trim(),
        how = $("#noteHow").value.trim(),
        next = $("#noteNext").value.trim();
      if (!where || !how || !next) return;
      state.notes.push({
        id: crypto.randomUUID(),
        lesson: Number($("#noteLesson").value),
        where,
        how,
        next,
        date: today(),
      });
      save();
      render();
      toast("교사 노트를 저장했어요. 그 단원의 ③ 녹음 · 비교에서 볼 수 있어요.");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && $(".modal")) {
      closeModal();
      render();
    }
    if (e.key === "Tab" && $(".modal")) {
      const controls = [
        ...$(".modal").querySelectorAll(
          "button:not([disabled]),input,textarea,select,a[href],audio",
        ),
      ].filter((e) => e.offsetParent !== null);
      const first = controls[0],
        last = controls.at(-1);
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
  });
  window.addEventListener("hashchange", () => {
    const v = location.hash.slice(1) || "home";
    if (v !== view) {
      view = v;
      render();
    }
  });
  window.addEventListener("pagehide", () => {
    cleanRecording();
    stopSpeech();
  });
  render();
  fetch("/api/config")
    .then((r) => r.json())
    .then((c) => {
      assessAvailable = !!c.assessmentEnabled;
      feedbackAvailable = !!c.feedbackEnabled;
      ttsAvailable = !!c.ttsEnabled;
    })
    .catch(() => {});
})();
