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
        "/iː/는 혀의 앞부분을 높게, /ɪ/는 그보다 조금 낮고 덜 앞쪽에 두는 제공된 조음 그림을 확인해요.",
        "입을 과하게 벌리지 말고 두 모음이 구별되도록 말해보세요.",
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
      question: "위 연습 모델에서 두드러지게 표시한 내용어는?",
      choices: ["a · of", "cup · tea", "모든 단어"],
      correct: 1,
      answer:
        "이 모델에서는 cup과 tea에 주목해요. 강조 위치는 상황과 전달하려는 의미에 따라 바뀔 수 있어요.",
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
        '<span class="link">Pick_it_up.</span><small>단어 사이를 이어 말하는 연습 구간</small>',
      question: "이 대사를 연결해서 연습할 때 사용할 표시는?",
      choices: ["pick_it_up", "pick / it / up"],
      correct: 0,
      answer:
        "pick 다음의 it, it 다음의 up을 이어 연습해요. 단어마다 불필요하게 쉬지 않고 의미를 전해보세요.",
      guide: [
        "먼저 각 단어를 알고 있는지 확인해요.",
        "모델을 듣고 pick_it, it_up 구간을 연결해보세요.",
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
      sample: "Can I get a cup of tea?",
      marked: "Can I get a <b>CUP</b> of <b>TEA</b>?<small>자체 제작 학습 장면 · 카페 주문</small>",
      question: "장면에서 손님이 주문한 것은 무엇일까요?",
      choices: ["a cup of tea", "a basketball", "a new book"],
      correct: 0,
      answer: "차 한 잔을 주문하는 장면이에요. 상황을 이해한 뒤 짧은 구절부터 따라 해보세요.",
      guide: [
        "먼저 전체 장면과 대사의 뜻을 이해해요.",
        "대사를 한 구간씩 듣고 멈춘 다음 따라 말해요.",
        "강세·리듬·연결 중 오늘 집중할 한 가지를 골라 다시 말해보세요.",
      ],
      apply: "Can I get a glass of juice?",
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
      question: "음료 주문을 주스로 바꿀 때 어울리는 표현은?",
      choices: ["Could I have juice instead?", "See you next week."],
      correct: 0,
      answer:
        "같은 상황에서도 필요한 단어를 바꾸어 말할 수 있어요. 이전에 연습한 발음 특징을 새 문장에도 사용해보세요.",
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
        "모양 하나를 유일한 정답으로 생각하지 않아요.",
      ],
      level: 0.65,
    },
  ];
  const clips = [
    {
      title: "A little tea break",
      subtitle: "캠퍼스 카페에서 주문하기",
      topic: "음식",
      color: "#e9f0e6",
      lines: ["What would you like?", "Can I get a cup of tea?"],
      lesson: 5,
    },
    {
      title: "One more game?",
      subtitle: "친구와 운동 약속 잡기",
      topic: "스포츠",
      color: "#f6eadf",
      lines: ["Do you want to play?", "Let's play together."],
      lesson: 2,
    },
    {
      title: "See you this weekend",
      subtitle: "주말 계획 이야기하기",
      topic: "일상",
      color: "#e9edf7",
      lines: ["What are you doing this weekend?", "Let's pick it up on Saturday."],
      lesson: 4,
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
    clipPlaying = false,
    lastFocus = null;
  const today = () => new Date().toLocaleDateString("en-CA");
  const nav = [
    ["home", "map", "학습 지도"],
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
    return `<header class="topbar story-topbar"><button class="storybook-brand" data-act="nav" data-to="home" aria-label="HY-fluency 학습 지도"><span class="mini-lion"><img src="./hy-logo.jpeg" alt=""></span><strong>HY-fluency</strong></button><div class="topactions"><button class="statpill flame" data-act="activity" aria-label="나의 학습 기록">${icon("flame", 16)} ${streak()}일</button><button class="statpill points" data-act="nav" data-to="league" aria-label="나의 포인트와 리그">${icon("star", 16)} ${state.xp}</button><button class="bell" data-act="notifications" aria-label="학습 알림">${icon("bell", 18)}</button></div></header>`;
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
      .join("")}</div>`;
  }
  function rightColumn() {
    let checked = state.checkins.includes(today());
    return `<aside class="rightcol"><section class="card checkbanner"><span class="tag yellow">${icon("spark", 12)} DAILY CHECK-IN</span><h3>${checked ? "오늘도 한 걸음, 잘 왔어요!" : "오늘의 첫걸음에 +10 P"}</h3><p>${checked ? "작은 연습이 쌓여 나의 문장이 돼요." : "출석하고 오늘의 발음 여정을 시작해요."}</p><button class="primary" data-act="checkin" ${checked ? "disabled" : ""}>${checked ? icon("check", 14) + " 출석 완료" : "오늘 출석하기"}</button></section>${quests()}<section class="card"><div class="cardhead"><h2>꾸준함의 기록</h2><span class="tag green">${streak()}일 연속</span></div><p class="subtle">하루 한 번, 나를 위한 연습 시간.</p>${weekdays()}</section></aside>`;
  }
  function sceneSvg(kind = 0) {
    const art =
      kind === 1
        ? '<circle cx="84" cy="67" r="32" fill="#d49d68"/><path d="M52 67h64M84 35v64M63 42q40 25 0 50M105 42q-40 25 0 50" fill="none" stroke="#946c48" stroke-width="2.3"/><path d="M18 112h128" stroke="#b7ac99" stroke-width="2"/>'
        : kind === 2
          ? '<path d="m32 52 58-22 49 28-55 21z" fill="#a7b6d3"/><path d="M33 54v44l50 23 55-35V59L84 80z" fill="#ced8e8"/><path d="M84 80v40M43 69l29 13M43 80l29 13M97 78l30-15" stroke="#9fafd0" stroke-width="2"/><circle cx="128" cy="26" r="14" fill="#f4d788"/>'
          : '<path d="M42 45h71v42a24 24 0 0 1-24 24H66a24 24 0 0 1-24-24z" fill="#fbfaf4"/><path d="M113 55h9a15 15 0 0 1 0 30h-9" fill="none" stroke="#fbfaf4" stroke-width="9"/><ellipse cx="78" cy="45" rx="35" ry="9" fill="#ddc5a3"/><path d="M65 30q-10-10 0-22M81 28q-10-10 0-22M96 28q-10-10 0-22" fill="none" stroke="#bbcdb7" stroke-width="3" stroke-linecap="round"/><ellipse cx="80" cy="117" rx="51" ry="5" fill="#ccd6c6"/>';
    return `<svg viewBox="0 0 170 135" xmlns="http://www.w3.org/2000/svg"><circle cx="148" cy="14" r="16" fill="#fff" opacity=".35"/><circle cx="19" cy="88" r="25" fill="#fff" opacity=".25"/>${art}</svg>`;
  }
  function shorts() {
    return `<div class="shortsgrid">${clips.map((c, i) => `<button class="shortcard" data-act="clip" data-id="${i}"><div class="shortscene" style="background:${c.color}">${sceneSvg(i)}<span class="sceneplay">${icon("play", 15)}</span></div><div class="shortinfo"><span class="tag ${i === 1 ? "orange" : i === 2 ? "" : "green"}">${c.topic} · 학습 클립</span><h3>${c.title}</h3><p>${c.subtitle}</p></div></button>`).join("")}</div><p class="modehint">팀프로젝트용으로 직접 구성한 애니메이션·음성 학습 장면이에요.</p>`;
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
        return `<button class="home-step-card ${done ? "done" : current ? "current" : "locked"}" ${locked ? `data-locked="true" aria-disabled="true" title="${l.id - 1}단계를 완료하면 열려요"` : `data-act="lesson" data-id="${l.id}"`} aria-label="${l.id}단계 ${l.title}, ${l.tag}, 약 ${l.time}분${done ? ", 완료" : current ? ", 지금 학습 가능" : `, 잠금 상태. ${l.id - 1}단계를 완료하면 열려요`}" ><div class="home-step-scene" style="background:${pastels[i]}">${homeSceneSvg(l.id)}<span class="home-step-badge ${done ? "done" : current ? "current" : "locked"}">${done ? icon("check", 15) : "0" + l.id}</span></div><div class="home-step-info"><div class="home-step-meta"><span class="tag ${tone}">${l.id}단계 · ${l.tag}</span><span class="home-step-time">${icon("clock", 11)} ${l.time}분</span>${done ? `<span class="tag green home-state-tag">${icon("check", 11)} 완료</span>` : current ? '<span class="tag home-state-tag current-pill">지금 학습 가능</span>' : `<span class="home-step-lock" aria-hidden="true">${icon("lock", 13)}</span>`}</div><h3>${l.title}</h3><p>${l.description}</p></div></button>`;
      })
      .join("")}</div><p class="modehint home-hint">${allDone ? "여섯 단계를 모두 마쳤어요! 원하는 카드를 눌러 다시 연습해보세요." : "열려 있는 단계를 완료하면 다음 단계가 순서대로 열려요."}</p></section>`;
  }
  function curriculum() {
    return `<section class="learning-page story-shorts"><div class="storybook-pagehead"><span class="paper-tab coral">${icon("play", 18)} SHORTS GARDEN</span><h1>짧은 장면 속으로!</h1><p>듣고, 따라 하고, 나의 대사로 말해요.</p><span class="doodle-spark">✦</span></div><section class="shorts-paper">${shorts()}</section><button class="story-backlink" data-act="nav" data-to="home">${icon("map", 17)} 발음 캠퍼스로 돌아가기</button></section>`;
  }
  function mouthModel(item) {
    const file = articulationImages[item.id];
    return `<figure class="modelbox uploaded-articulation"><span class="tag">팀 제공 조음 자료 · /${esc(item.symbol)}/</span><img src="${file.src}" alt="${esc(item.word)}의 ${esc(item.symbol)} 발음: ${esc(item.name)}의 입 모양과 혀 위치를 보여주는 사용자 제공 그림" decoding="async"><figcaption>${esc(item.word)} · /${esc(item.symbol)}/<small>팀프로젝트 자료 ${file.page}페이지</small></figcaption></figure>`;
  }
  function ipaPage() {
    const options = ipaData.filter(
      (x) =>
        (ipaFilter === "전체" || x.type === ipaFilter) &&
        (!ipaSearch ||
          [x.symbol, x.word, x.name].join(" ").toLowerCase().includes(ipaSearch.toLowerCase())),
    );
    const s = ipaData.find((x) => x.id === selectedIpa) || ipaData[0];
    return `<div class="storybook-pagehead"><span class="paper-tab sage">${icon("book", 18)} SOUND NOTEBOOK</span><h1>하이리온의 발음 노트</h1><p>궁금한 소리를 골라, 입 모양부터 살펴봐요.</p><span class="doodle-spark">✿</span></div><input class="input search" id="ipaSearch" type="search" placeholder="발음 기호나 단어 검색 (예: seat)" value="${esc(ipaSearch)}" aria-label="발음 검색"><div class="filters">${["전체", "모음", "자음"].map((f) => `<button class="filter ${ipaFilter === f ? "active" : ""}" data-act="ipaFilter" data-value="${f}">${f}</button>`).join("")}</div><div class="ipagrid">${options.length ? options.map((x) => `<button class="card ipacard ${selectedIpa === x.id ? "selected" : ""}" data-act="ipaSelect" data-id="${x.id}" aria-pressed="${selectedIpa === x.id}"><img class="ipa-card-picture" src="${articulationImages[x.id].src}" alt="" loading="lazy"><span class="ipa">/${x.symbol}/</span><h3>${x.word}</h3><small>${x.name}</small></button>`).join("") : '<p class="subtle">검색 결과가 없어요. 다른 단어로 검색해보세요.</p>'}</div><section class="card ipapanel" id="ipaDetail">${mouthModel(s)}<div class="guide"><span class="tag">${s.type} · IPA REVIEW</span><h3>/${s.symbol}/ · ${s.word}</h3><p>${s.tip}</p><ol>${s.instructions.map((t) => `<li>${t}</li>`).join("")}</ol><div class="smallrow" style="justify-content:flex-start"><button class="secondary" data-act="speak" data-text="${esc(s.word)}">${icon("speaker", 16)} ${s.word} 듣기</button><button class="outlinebtn" data-act="speak" data-text="${esc(s.pair)}">${s.pair} 비교</button><button class="primary" data-act="ipaPractice" data-id="${s.id}">${icon("mic", 16)} 녹음 연습</button></div></div></section><p class="modehint">제공된 조음 그림을 보며 입 모양과 혀 위치를 확인해보세요.</p>`;
  }
  function league() {
    const people = [
      { name: "한양사자", xp: 240 },
      { name: "영어좋아", xp: 180 },
      { name: "화이팅", xp: 120 },
      { name: "열정", xp: 70 },
      { name: state.name, xp: state.xp, mine: true },
    ].sort((a, b) => b.xp - a.xp);
    return `<section class="league-page"><div class="storybook-pagehead"><span class="paper-tab honey">${icon("trophy", 18)} LITTLE ACHIEVEMENTS</span><h1>함께 자라는 별빛 리그</h1><p>작은 연습이 모여 반짝이는 별이 돼요.</p><span class="doodle-spark">✧</span></div><div class="league-badges" aria-label="리그 단계"><span class="shield bronze">${icon("star", 25)}</span><span class="shield silver">${icon("star", 29)}</span><span class="shield current-shield">${icon("trophy", 42)}</span><span class="shield emerald">${icon("star", 29)}</span><span class="shield future">${icon("star", 25)}</span></div><div class="league-title"><h2>새싹 리그</h2><span class="tag">시연용 샘플 리그</span></div><section class="card league-board"><div class="board-caption"><span>이번 여정의 참가자</span><span>활동 포인트</span></div>${people.map((p, i) => `<div class="leader ${p.mine ? "mine" : ""}"><span class="rank">${i + 1}</span><span class="lion-avatar"><img src="./hy-logo.jpeg" alt=""></span><span class="person">${esc(p.name)} ${p.mine ? '<span class="tag">나</span>' : ""}<small>${p.mine ? "이 브라우저의 학습 기록" : "샘플 참가자"}</small></span><strong>${p.xp}<small> P</small></strong></div>`).join("")}</section><p class="league-note">참가자는 시연용 예시예요. 내 포인트는 실제 학습 참여 기록이며 발음 점수가 아니에요.</p><button class="textbtn points-help" data-act="rewards">포인트는 어떻게 모으나요? ${icon("info", 15)}</button></section>`;
  }
  function teacher() {
    return `<div class="pageintro"><span class="microtag">TEACHER'S CORNER · 시연</span><h2>어디를, 어떻게 바꿀지<br>함께 이야기해요.</h2><p>교사의 관찰 → 수정 방법 → 다음 연습 순서로 피드백을 남겨요.</p></div><div class="teachergrid"><form class="card" id="teacherForm"><span class="tag">교사 역할 체험</span><label class="field" for="noteLesson">학습 단원</label><select id="noteLesson">${lessons.map((l) => `<option value="${l.id}">${l.id}. ${l.title}</option>`).join("")}</select><label class="field" for="noteWhere">관찰한 부분</label><textarea id="noteWhere" required maxlength="500" placeholder="예: pick it up을 단어마다 끊어서 말했어요."></textarea><label class="field" for="noteHow">이유와 수정 방법</label><textarea id="noteHow" required maxlength="500" placeholder="예: pick_it 구간을 느리게 이어 말한 뒤 모델과 비교해보세요."></textarea><label class="field" for="noteNext">다음 연습</label><input class="input" id="noteNext" required maxlength="200" placeholder="예: Can you pick it up?"><button class="primary" type="submit" style="margin-top:19px">피드백 저장 ${icon("check", 15)}</button><p class="modehint">실제 교사가 접속한 결과가 아닌 역할 체험 화면이에요. 작성 내용은 이 브라우저에 저장돼요.</p></form><section class="card"><div class="cardhead"><h2>나의 피드백 노트</h2><span class="tag">${state.notes.length}개</span></div>${
      state.notes.length
        ? state.notes
            .slice()
            .reverse()
            .map(
              (n) =>
                `<article class="teacherentry"><span class="tag">${lessonBy(n.lesson).tag} · ${esc(n.date)}</span><h4 style="margin-top:10px">${esc(n.where)}</h4><p>${esc(n.how)}</p><p style="margin-top:8px"><strong>다음 연습</strong> ${esc(n.next)}</p><button class="textbtn" data-act="deleteNote" data-id="${n.id}" style="font-size:10px;margin-top:8px">이 노트 삭제</button></article>`,
            )
            .join("")
        : `<div class="empty">${icon("edit", 36)}<h3>아직 작성된 노트가 없어요</h3><p>왼쪽에서 교사 역할로<br>피드백을 작성해볼 수 있어요.</p></div>`
    }</section></div>`;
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
    window.speechSynthesis?.cancel();
    clipPlaying = false;
    working = null;
    $("#overlay").innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus?.isConnected) lastFocus.focus();
  }
  // ②원리 이해하기에서 "1. 먼저 들어요" 위에 두는 듣기 버튼.
  // 1단원은 sit과 seat를 번갈아 듣도록 두 버튼을 나란히 둔다.
  function listenButtons(l) {
    const words = l.id === 1 ? l.choices : null;
    if (words)
      return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:-8px 0 20px">${words.map((w) => `<button class="soundbtn full" data-act="speak" data-text="${esc(w)}">${icon("speaker", 18)} ${esc(w)} 듣기</button>`).join("")}</div>`;
    return `<button class="soundbtn full" data-act="speak" data-text="${esc(l.sample)}" style="margin:-8px 0 20px">${icon("speaker", 18)} 모델 음성 듣기</button>`;
  }
  function speak(text, rate = 0.88) {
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
    if (!state.listenDays.includes(today())) {
      state.listenDays.push(today());
      save();
    }
    speaking = true;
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
    return lessonBy(working?.id);
  }
  function stepTabs() {
    return `<div class="steptabs">${["듣고 발견하기", "원리 이해하기", "녹음 · 비교", "새 문장에 적용"].map((x, i) => `<button class="steptab ${working.step === i ? "active" : ""}" data-act="step" data-step="${i}">${i + 1}. ${x}</button>`).join("")}</div>`;
  }
  function lessonModal() {
    const l = practiceObject();
    let body = "";
    if (working.type === "ipa") {
      showModal(
        modalHeader("PRONUNCIATION PRACTICE", l.title) +
          `<div class="modalbody"><div class="modeltext">${l.marked}</div><button class="soundbtn full" data-act="speak" data-text="${esc(l.sample)}">${icon("speaker", 18)} 모델 음성 듣기</button>${recordUI(l)}<div id="analysisArea"></div></div><footer class="modalfoot"><p class="subtle">목소리는 이 화면에서만 보관돼요.</p><button class="primary" data-act="close">연습 마치기</button></footer>`,
      );
      return;
    }
    if (working.step === 0) {
      body = `<div class="lessonheading"><span class="tag">${l.tag} · ${l.time}분</span><h3>${l.title}</h3><p>${l.description}</p></div>${l.id === 1 ? '<div class="modeltext">두 소리의 차이에 귀 기울여요.<small>정답은 모델 음성을 듣고 골라보세요.</small></div>' : `<div class="modeltext">${l.marked}</div>`}<button class="soundbtn full" data-act="speak" data-text="${esc(l.sample)}">${icon("speaker", 18)} 모델 음성 듣기</button><div class="quiz"><h4>${l.question}</h4><div class="choices">${l.choices.map((c, i) => `<button class="choice ${working.quiz === i ? "selected" : ""} ${working.correct && working.quiz === i ? "correct" : ""}" data-act="answer" data-option="${i}" aria-pressed="${working.quiz === i}">${esc(c)}</button>`).join("")}</div><div class="feedbackline ${working.quiz === null ? "" : working.correct ? "ok" : "warn"}">${working.quiz === null ? "소리를 들은 뒤 선택해보세요." : working.correct ? icon("check", 14) + " " + l.answer : "한 번 더 모델 음성을 듣고 비교해볼까요?"}</div></div>`;
    }
    if (working.step === 1) {
      body = `<div class="lessonheading"><span class="tag">NOTICE THE DIFFERENCE</span><h3>한 가지씩, 원리를 발견해요.</h3><p>표시를 따라 소리의 차이를 눈으로 확인해보세요.</p></div><div class="modeltext">${l.marked}</div>${listenButtons(l)}<div class="explainrows">${l.guide.map((g, i) => `<div class="explainrow"><span>${i + 1}</span><div><h4>${["먼저 들어요", "소리를 발견해요", "다시 말해요"][i]}</h4><p>${g}</p></div></div>`).join("")}</div>${l.ipa ? mouthModel(ipaData.find((x) => x.id === l.ipa)) : ""}<button class="soundbtn full" data-act="speak" data-text="${esc(l.sample)}">${icon("speaker", 18)} 다시 듣고 천천히 따라 말하기</button>`;
    }
    if (working.step === 2) {
      body = `<div class="lessonheading"><span class="tag">RECORD & COMPARE</span><h3>이번에는 나의 목소리로.</h3><p>아래 문장을 녹음하고, 모델 음성과 비교해보세요.</p></div><div class="modeltext">${l.marked}</div><button class="soundbtn full" data-act="speak" data-text="${esc(l.sample)}">${icon("speaker", 18)} 모델 음성 듣기</button>${recordUI(l)}<div id="analysisArea">${working.assessment ? assessmentHTML(working.assessment) : ""}</div>${teacherForLesson(l.id)}`;
    }
    if (working.step === 3) {
      const sentence = personalSentence(l);
      body = `<div class="lessonheading"><span class="tag">MAKE IT YOURS</span><h3>배운 소리를 새로운 문장에.</h3><p>오늘의 특징을 아래 문장에서도 사용해보세요.</p></div><div class="modeltext">${esc(sentence)}<small>선택한 관심 주제와 연결한 교사 작성 연습문장</small></div><button class="soundbtn full" data-act="speak" data-text="${esc(sentence)}">${icon("speaker", 18)} 새 문장 모델 듣기</button><div class="explainrow" style="margin-top:18px"><span>${icon("info", 16)}</span><div><h4>확인해보세요</h4><p>모델을 가리고도 말할 수 있나요? 오늘 배운 특징을 적용하고, 교사나 짝이 어떤 의미로 이해했는지 확인해보세요.</p></div></div><label class="reviewcheck"><input type="checkbox" id="reviewed" ${working.reviewed ? "checked" : ""}>모델과 내 발화를 비교하며 오늘의 발음 특징을 확인했어요.</label>${!working.correct ? '<p class="subtle">첫 단계의 듣기·이해 퀴즈를 맞힌 뒤 학습을 완료할 수 있어요.</p>' : ""}`;
    }
    showModal(
      modalHeader("CHAPTER 01 · STEP 0" + l.id, l.title) +
        `<div class="modalbody">${stepTabs()}${body}</div><footer class="modalfoot"><span class="subtle">단원 완료는 학습 참여 기록이에요.</span><div class="stepactions">${working.step > 0 ? '<button class="outlinebtn" data-act="prev">이전</button>' : ""}<button class="primary" data-act="${working.step === 3 ? "complete" : "next"}">${working.step === 3 ? "학습 완료하기" : "다음 단계"} ${icon(working.step === 3 ? "check" : "arrow", 14)}</button></div></footer>`,
    );
    if (working.step === 2 && blob) attachRecording();
  }
  function teacherForLesson(id) {
    let n = state.notes.filter((n) => n.lesson === id).at(-1);
    return n
      ? `<div class="notebox"><strong>교사 노트</strong><p>${esc(n.where)}</p><p>${esc(n.how)}</p><p>다음 연습: ${esc(n.next)}</p></div>`
      : '<div class="notebox">아직 이 단원의 교사 노트가 없어요. 교사 노트 화면에서 역할을 체험하고 구조적인 피드백을 작성해볼 수 있어요.</div>';
  }
  function personalSentence(l) {
    if (l.id !== 6) return l.apply;
    const topic = state.interests[0];
    return topic === "스포츠"
      ? "Could we play together after school?"
      : topic === "음식"
        ? "Could I have water instead?"
        : "Can we meet on Saturday instead?";
  }
  function recordUI() {
    return `<div class="recordzone"><span class="tag">${assessAvailable ? "자동 분석 연결됨" : "녹음 · 직접 비교"}</span><button class="micbutton ${recording ? "recording" : ""}" data-act="record" aria-label="${recording ? "녹음 멈추기" : "녹음 시작하기"}">${icon(recording ? "close" : "mic", 28)}</button><div class="recordstatus" id="recordStatus">${recording ? "녹음 중 · " + seconds + "초" : "마이크를 눌러 녹음을 시작해요"}</div><div class="waves ${recording ? "live" : ""}" id="waves">${Array.from({ length: 19 }, () => "<i></i>").join("")}</div><div class="audioarea" id="audioArea"></div><div class="smallrow"><button class="textbtn" id="analyzeButton" data-act="analyze" ${!blob || !assessAvailable ? "disabled" : ""}>${icon("spark", 14)} 자동 발음 분석</button><button class="textbtn" data-act="feedbackExample">${icon("info", 14)} 피드백 구성 예시</button></div><p class="modehint">${assessAvailable ? "분석 요청 시 녹음이 Azure Speech로 전달돼요." : "자동 평가는 아직 연결 전이에요. 녹음·재생과 모델 비교는 바로 사용할 수 있어요."}</p></div>`;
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
    const current = working;
    try {
      const audio = await toWav(blob);
      const r = await fetch("/api/assess", {
        method: "POST",
        headers: {
          "Content-Type": "audio/wav",
          "X-Reference-Text": encodeURIComponent(practiceObject().sample),
        },
        body: audio,
      });
      const data = await r.json();
      if (!r.ok) throw Error(data.message || "분석을 완료하지 못했어요.");
      if (working !== current) return;
      working.assessment = data;
      working.feedback = data.metrics ? { state: "loading" } : null;
      $("#analysisArea").innerHTML = assessmentHTML(data);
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
    }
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
    return `<section class="card" style="margin-top:16px"><div class="cardhead"><h3>자동 발음 분석 결과</h3><span class="tag">Azure Speech</span></div><div class="metricgrid">${metrics.map(([label, val]) => `<div class="metric"><strong>${Math.round(val)}</strong><small>${label} / 100</small></div>`).join("")}${singleWordNote}</div><div class="resultwords">${(data.words || []).map((w) => (w.errorType === "Insertion" ? `<span class="wordresult" style="opacity:.6">+${esc(w.word)} 덧붙음</span>` : w.errorType === "Omission" ? `<span class="wordresult low">${esc(w.word)} 안 들림</span>` : `<span class="wordresult ${Number.isFinite(w.accuracy) && w.accuracy < 70 ? "low" : ""}">${esc(w.word)} ${Number.isFinite(w.accuracy) ? Math.round(w.accuracy) : ""}</span>`)).join("")}</div><p class="subtle">자동 분석은 참고 자료예요. 낮게 표시된 구간은 모델과 다시 비교하고, 교사에게 확인해보세요. 점수만으로 의사소통 능력을 판단하지 않아요.</p></section><div id="feedbackArea">${feedbackHTML()}</div>`;
  }
  // ── AI 피드백 (/api/feedback) ──────────────────────────────
  // 점수 카드는 바로 보여 주고, AI 칸은 "작성하고 있어요…" 뒤에 채운다.
  // 10초 안에 답이 없거나 실패하면 고정 안내 카드를 보여 준다.
  async function requestFeedback(current, data) {
    if (current.type !== "lesson" || !feedbackAvailable) {
      current.feedback = { state: "fallback" };
      showFeedback(current);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    let result = { state: "fallback", reason: "timeout" };
    try {
      const r = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lesson: current.id, assessment: data }),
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
      return `<section class="card" style="margin-top:16px" aria-live="polite"><div class="cardhead"><h3>${icon("spark", 16)} AI 피드백</h3><span class="tag">참고용</span></div><p class="notebox" style="margin:0 0 12px">잘한 점 · ${esc(f.strength)}</p><div class="explainrows">${feedbackRow(1, f.good ? "잘된 부분" : "수정할 위치", `<p>${esc(f.location)}</p>`)}${feedbackRow(2, f.good ? "이렇게 유지해요" : "왜 그렇게 들렸는지와 고치는 방법", `<p>${esc(f.reasonAndFix)}</p>`)}${feedbackRow(3, f.good ? "한 단계 더 연습" : "다시 연습", `<div class="smallrow" style="justify-content:flex-start">${f.practice.map((t) => `<button class="secondary" data-act="speak" data-text="${esc(t)}">${icon("speaker", 15)} ${esc(t)}</button>`).join("")}</div>`)}</div><p class="subtle">AI가 위 분석 결과를 바탕으로 쓴 참고 의견이에요. 기준은 듣는 사람이 알아듣기 쉬운지예요.</p></section>`;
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
        `<div class="modalbody"><div class="success"><div class="successmark">${icon("check", 38)}</div><h3>${l.title} 완료!</h3><p>듣고, 발견하고, 다시 말한 나를 응원해요.<br>${points ? '<strong style="color:var(--blue)">+' + points + " P</strong>의 활동 포인트를 받았어요." : "오늘의 재도전 포인트는 모두 받았어요. 연습은 계속할 수 있어요."}</p><div class="notebox">녹음의 정확도를 자동 채점한 결과가 아니라<br>직접 확인한 학습 활동의 완료 기록이에요.</div><button class="primary" style="margin-top:20px" data-act="finishLesson">나의 지도에 돌아가기 ${icon("arrow", 15)}</button></div></div>`,
      true,
    );
    render();
  }
  function settings() {
    showModal(
      modalHeader("MY CAMPUS", "나에게 맞게 설정해요") +
        `<form id="settingsForm"><div class="modalbody"><label class="field" for="displayName">이름</label><input class="input" id="displayName" maxlength="12" value="${esc(state.name)}" required><label class="field">관심 주제</label><div class="checkeds">${["일상", "음식", "스포츠", "여행"].map((t) => `<button type="button" class="pillcheck ${state.interests.includes(t) ? "" : "off"}" data-act="interest" data-value="${t}" aria-pressed="${state.interests.includes(t)}">${t}</button>`).join("")}</div><p class="subtle">새로운 상황 연습에 관심 주제를 반영해요. 연습 문장은 미리 작성한 교육용 예문이에요.</p><button class="textbtn" style="margin-top:23px;color:#b98173" type="button" data-act="reset">이 기기의 학습 기록 초기화</button></div><footer class="modalfoot"><span class="subtle">이 브라우저에 저장돼요.</span><button class="primary" type="submit">설정 저장</button></footer></form>`,
      true,
    );
  }
  function notifications() {
    showModal(
      modalHeader("A LITTLE REMINDER", "오늘의 캠퍼스 알림") +
        `<div class="modalbody"><div class="explainrows"><div class="explainrow"><span>${icon("star", 15)}</span><div><h4>${state.checkins.includes(today()) ? "오늘 출석했어요" : "오늘의 출석 보상이 기다려요"}</h4><p>${state.checkins.includes(today()) ? "작은 연습도 이어가볼까요?" : "출석하면 +10 P를 받을 수 있어요."}</p></div></div><div class="explainrow"><span>${icon("map", 15)}</span><div><h4>다음 미션: ${nextLesson().title}</h4><p>하루 ${nextLesson().time}분, 나의 목소리에 집중해봐요.</p></div></div><div class="explainrow"><span>${icon("trophy", 15)}</span><div><h4>나의 활동 포인트 ${state.xp} P</h4><p>학습을 완료하거나 다시 도전하며 꾸준함을 쌓아요.</p></div></div></div><p class="subtle">현재 알림은 앱 안에서 제공돼요. 브라우저가 닫힌 동안 푸시 알림을 보내지는 않아요.</p></div>`,
      true,
    );
  }
  function about() {
    showModal(
      modalHeader("WELCOME TO HY-FLUENCY", "하이리온과 함께 시작해요") +
        `<div class="modalbody"><p class="subtle">영어음성학연구 팀프로젝트의 체험용 웹앱이에요. 커리큘럼, IPA 복습, 녹음·재생, 학습 기록과 포인트를 직접 사용할 수 있어요.</p><div class="explainrows"><div class="explainrow"><span>1</span><div><h4>실제로 사용할 수 있어요</h4><p>모델 음성 재생, 듣기·이해 퀴즈, 마이크 녹음과 재생, 학습 완료·출석·포인트, 기기 내 교사 노트.</p></div></div><div class="explainrow"><span>2</span><div><h4>시연용으로 준비했어요</h4><p>팀 제공 발음별 조음 그림, 자체 제작 학습 장면, 샘플 리그. 다른 참가자와 실제로 연결된 리그는 아니에요.</p></div></div><div class="explainrow"><span>3</span><div><h4>자동 평가와 맞춤 생성</h4><p>${assessAvailable ? "Azure Speech 자동 평가가 연결되어 있어요." : "Azure Speech 자동 평가는 아직 연결 전이에요."} 실시간 생성형 AI 문항 기능은 포함하지 않았고, 관심 주제에 맞춘 미리 작성된 예문으로 연습해요.</p></div></div></div><p class="subtle">녹음은 자동으로 서버에 저장하지 않아요. 학습 기록과 교사 노트는 이 브라우저에 저장돼요.</p></div>`,
      true,
    );
  }
  function clipModal(id) {
    const c = clips[id] || clips[0];
    working = { type: "clip", clip: id };
    showModal(
      modalHeader("SHORTS LAB · ORIGINAL LEARNING CLIP", c.title) +
        `<div class="modalbody"><span class="tag green">${c.topic} · 자체 제작 학습 장면</span><div class="shortstage" id="clipStage" style="background:${c.color}">${sceneSvg(id)}${c.lines.map((t, i) => `<div class="speechbubble" style="text-align:${i ? "right" : "left"}">${esc(t)}</div>`).join("")}</div><div class="smallrow" style="margin-top:18px"><button class="secondary" data-act="playClip" data-id="${id}">${icon("speaker", 17)} 장면 음성 재생</button><button class="outlinebtn" data-act="stopClip">${icon("close", 16)} 재생 멈추기</button></div><div class="notebox">장면을 듣고 상황을 이해한 뒤, 대사에 있는 발음 특징을 연습해요. 영어 모델 음성은 기기의 음성 합성으로 재생돼요.</div></div><footer class="modalfoot"><span class="subtle">${c.subtitle}</span><button class="primary" data-act="lesson" data-id="${c.lesson}">대사 연습하기 ${icon("arrow", 15)}</button></footer>`,
    );
  }
  function playClip(id) {
    const c = clips[id] || clips[0];
    if (!("speechSynthesis" in window)) {
      toast("이 브라우저에서 음성 재생을 지원하지 않아요.");
      return;
    }
    speechSynthesis.cancel();
    clipPlaying = true;
    $("#clipStage")?.classList.add("playing");
    let i = 0;
    function next() {
      if (!clipPlaying || i >= c.lines.length) {
        clipPlaying = false;
        $("#clipStage")?.classList.remove("playing");
        return;
      }
      const u = new SpeechSynthesisUtterance(c.lines[i++]);
      u.lang = "en-US";
      u.rate = 0.9;
      u.onend = next;
      u.onerror = () => {
        clipPlaying = false;
        $("#clipStage")?.classList.remove("playing");
        toast("모델 음성을 재생할 수 없어요.");
      };
      speechSynthesis.speak(u);
    }
    next();
    if (!state.listenDays.includes(today())) {
      state.listenDays.push(today());
      save();
    }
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
        if (target.dataset.locked === "true") return;
        window.speechSynthesis?.cancel();
        clipPlaying = false;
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
        }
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
        settings();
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
      case "analyze":
        analyze();
        break;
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
      case "playClip":
        playClip(Number(id));
        break;
      case "stopClip":
        clipPlaying = false;
        window.speechSynthesis?.cancel();
        $("#clipStage")?.classList.remove("playing");
        break;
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
      toast("구조적 피드백 노트를 저장했어요.");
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
    window.speechSynthesis?.cancel();
  });
  render();
  fetch("/api/config")
    .then((r) => r.json())
    .then((c) => {
      assessAvailable = !!c.assessmentEnabled;
      feedbackAvailable = !!c.feedbackEnabled;
    })
    .catch(() => {});
})();
