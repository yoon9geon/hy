// AI 피드백용 단원 설명. public/app.js의 const lessons(guide, answer)에서 옮겼고,
// 수업 PPT(4·6·7주차) 내용으로 보강했다(12/3). 학생용 존댓말, 수업 용어는 괄호로.
// 브라우저가 이 글을 보내게 하면 누구나 우리 Gemini 키로 아무 질문이나 할 수 있어서
// 서버에 복사본을 둔다. app.js의 단원 설명을 고치면 이 파일도 같이 고친다.
//
// focus: 코드가 무엇을 근거로 고를지
//   phoneme  목표 소리 (1단원)
//   stress   강세 음절 길이 (2단원)
//   rhythm   내용어와 기능어의 길이 비율 (3단원)
//   linking  단어 사이 끊김 (4단원)
//   flow     끊김과 억양 (5단원)
//   weakest  위 가운데 가장 약한 것 (6단원)
//
// practiceList: 다시 연습할 단어·문장. AI가 만들지 않고 코드가 여기서 2개를 고른다.
//   1단원 짝은 "feel, fill"처럼 쉼표로 적는다 (듣기 버튼이 "-"를 "마이너스"로 읽을 수 있어서).
//   (AI가 "Turn on it."처럼 어색한 문장을 만든 적이 있어서, 12/3부터 미리 정한 목록을 쓴다.)
//   구동사는 "Turn it on."처럼 목적어를 가운데에 둔다. 단원 예시 문장(sample)은 넣지 않는다.
//
// shorts: 쇼츠 ②대화하기에서 학생이 말하는 문장 (public/app.js의 clips[].talk.turns[].line과 같게).
//   ③되돌아보기의 AI 피드백은 이 목록에 있는 문장만 "연습 문장"으로 받는다.
//   브라우저가 아무 문장이나 보내 프롬프트에 끼워 넣지 못하게 하려는 것이다.
//
// bank: AI 맞춤 문항 은행 (12/3). 생성형 AI가 만든 후보 67개를 수업 PPT 기준으로 검수해
//   통과한 55개만 넣었다 (프로젝트 문서 "AI-문항은행-후보와-검수"). tags는 약점 태그다.
//   코드가 Azure 결과로 태그를 정하고, 그 태그 문항 가운데 Gemini가 번호로 2개를 고른다.
//   Gemini가 실패하면 practiceList에서 지금처럼 무작위로 고른다.
//   6단원은 은행이 없고 1~5단원 은행에서 가장 약한 태그의 문항을 가져온다.
// defaultTag: 문제가 보이지 않을 때(잘했을 때 포함) 쓸 태그.

export const feedbackLessons = {
  1: {
    title: "비슷한 소리 구별하기",
    sample: "seat",
    goal: "seat의 /iː/와 sit의 /ɪ/ 구별하기",
    guide: [
      "seat의 /iː/와 sit의 /ɪ/는 소리의 길이뿐 아니라 혀의 위치와 모음의 질도 달라요.",
      "/iː/는 혀에 힘이 들어간 긴장모음(tense), /ɪ/는 느슨한 이완모음(lax)이에요.",
      "/iː/는 혀의 앞부분을 높게, /ɪ/는 그보다 조금 낮고 덜 앞쪽에 둬요.",
      "/iː/는 입술을 옆으로 펴고, /ɪ/는 입을 조금 더 열고 덜 펴요.",
      "한국인 학습자는 두 소리를 한국어 '이' 하나로 발음하기 쉬워요.",
    ],
    focus: "phoneme",
    target: { word: "seat", phoneme: "iː", contrast: "ɪ" },
    practiceList: ["feel, fill", "leave, live", "beat, bit", "heat, hit", "sheep, ship", "eat, it"],
    defaultTag: "iː",
    bank: [
      ...["reach, rich", "green, grin", "deep, dip", "cheap, chip", "peel, pill", "least, list"],
      ...["seen, sin", "I need to sleep.", "We eat green beans.", "Can you see the sea?"],
      "Keep the key.",
    ].map((text) => ({ text, tags: ["iː"] })),
  },
  2: {
    title: "단어의 강세 찾기",
    sample: "together",
    goal: "together의 두 번째 음절 강세 살리기",
    guide: [
      "together는 두 번째 음절 GE에 강세가 있어요.",
      "강세 음절은 더 길고 분명하게, 강세가 없는 음절은 상대적으로 가볍게 말해요.",
      "강세 없는 음절의 모음은 약한 /ə/(schwa)로 줄어요. to-는 '투'가 아니라 /tə/예요.",
      "한국인 학습자는 모든 음절을 고르게 말해서 강세 음절이 잘 드러나지 않기 쉬워요.",
    ],
    focus: "stress",
    target: { word: "together", stressed: 1 },
    practiceList: ["another", "remember", "banana", "computer", "tomorrow", "important"],
    defaultTag: "stress",
    bank: [
      ...["potato", "delicious", "begin", "hotel", "guitar", "Japan", "between", "around"],
      ...["enjoy", "vanilla", "eleven", "museum", "dessert"],
    ]
      .map((text) => ({ text, tags: ["stress"] }))
      .concat(
        [
          "Let's go together.",
          "See you tomorrow.",
          "I like bananas.",
          "I forgot.",
          "Today is Friday.",
        ].map((text) => ({ text, tags: ["reduction"] })),
      ),
    // 점심 약속 장면
    shorts: ["Sure, I'd love to.", "Then we can walk to the cafeteria together."],
  },
  3: {
    title: "문장의 리듬 익히기",
    sample: "I'd like a cup of tea, please.",
    goal: "내용어(like, cup, tea, please)는 분명하게, 기능어(a, of)는 짧고 가볍게",
    guide: [
      "이 문장에서 의미를 전하는 내용어는 like, cup, tea, please이고, 그중 cup과 tea가 가장 두드러져요.",
      "a는 /ə/, of는 /əv/처럼 약한 형태(weak form)로 말해요. I'd도 짧게 말해요.",
      "한국인 학습자는 모든 단어를 같은 길이로 말하기 쉬워요.",
      "정해진 박자에 억지로 맞추기보다 의미가 잘 전달되는 리듬으로 말해요.",
    ],
    focus: "rhythm",
    target: { content: ["like", "cup", "tea", "please"], function: ["a", "of"] },
    practiceList: [
      "I'd like a glass of milk, please.",
      "I'd like a piece of cake, please.",
      "I'd like a bowl of soup, please.",
      "I'd like a bottle of water, please.",
    ],
    defaultTag: "weak-form",
    bank: [
      "A cup of tea and a piece of cake.",
      "Can I have a slice of pizza?",
      "I'd like a box of cookies, please.",
      "Two cups of coffee, please.",
      "What do you want for lunch?",
      "I want to go to the park.",
      "I'm going to the store.",
      "A lot of people are here.",
    ].map((text) => ({ text, tags: ["weak-form"] })),
  },
  4: {
    title: "단어를 연결해서 말하기",
    sample: "Pick it up.",
    goal: "자음으로 끝나는 단어와 모음으로 시작하는 단어를 이어 말하기",
    guide: [
      "pick 다음의 it, it 다음의 up을 이어서 말해요.",
      "앞 단어 끝 자음을 다음 단어 첫 모음에 붙인다고 생각해요.",
      "미국 영어에서는 it up의 /t/가 모음 사이에서 혀를 한 번 튕기는 소리(플랩 [ɾ])로 자주 바뀌어 '피키럽'처럼 들려요.",
      "끝 자음 뒤에 '으'를 넣으면(피크 이트) 단어가 끊겨 들려요.",
      "한국인 학습자는 단어마다 끊어 말하기 쉬워서 표현이 단어 여러 개로 따로 들릴 수 있어요.",
      "너무 빨리 말하려 하지 말고 천천히 이어 말한 뒤 속도를 조절해요.",
    ],
    focus: "linking",
    practiceList: [
      "Turn it on.",
      "Check it out.",
      "Look it up.",
      "Put it on.",
      "Take it off.",
      "Hold on.",
    ],
    defaultTag: "gap",
    bank: [
      { text: "Come on in.", tags: ["gap"] },
      { text: "Clean it up.", tags: ["gap", "flap"] },
      { text: "Fill it in.", tags: ["gap"] },
      { text: "Give it a try.", tags: ["gap", "flap"] },
      { text: "Wake up early.", tags: ["gap"] },
      { text: "Get up early.", tags: ["gap", "flap"] },
      { text: "Not at all.", tags: ["flap"] },
      { text: "Get it out.", tags: ["flap"] },
      { text: "What about it?", tags: ["flap"] },
      { text: "Put it away.", tags: ["flap"] },
      { text: "Let it go.", tags: ["flap"] },
    ],
    flapPair: ["it", "up"], // 모음 사이 t가 있는 곳 (it‿up)
    // 주말 장면
    shorts: ["Yes, I am.", "Sounds good! What's it about?"],
  },
  5: {
    title: "쇼츠 대사 섀도잉",
    sample: "Do you have coconut milk?",
    goal: "대사를 의미 단위로 묶어 자연스럽게 따라 말하기",
    guide: [
      "대사를 한 구간씩 듣고 멈춘 다음 따라 말해요.",
      "Do you have / coconut milk? 처럼 의미 단위로 묶어 말하면 듣는 사람이 이해하기 쉬워요.",
      "의미 단위 안에서는 쉬지 않고, 단위 사이에서만 짧게 쉬어요.",
      "예/아니오 질문은 낮게 시작해 올라가는 억양이에요. coconut milk는 앞 단어 CO-에 힘이 가장 많이 들어가고, 거기서부터 milk까지 올라가는 게 들리면 질문으로 들려요.",
      "do you는 짧고 가볍게 이어 말해요.",
    ],
    focus: "flow",
    practiceList: [
      "Do you have oat milk?",
      "Do you have a smaller size?",
      "Can I get a glass of water?",
      "Could I have a slice of cake?",
    ],
    defaultTag: "rise",
    // 모두 예/아니오 질문이라 rise. 의미 단위가 둘로 나뉘는 문장은 chunk도 단다.
    // Are you open on Sunday?는 open‿on 연결이 포인트라 경계를 두지 않는다(chunk 아님).
    bank: [
      { text: "Is this seat taken?", tags: ["rise"] },
      { text: "Can I pay by card?", tags: ["rise", "chunk"] },
      { text: "Do you have Wi-Fi here?", tags: ["rise", "chunk"] },
      { text: "Can I get it to go?", tags: ["rise", "chunk"] },
      { text: "Is there a table for two?", tags: ["rise", "chunk"] },
      { text: "Do you take credit cards?", tags: ["rise", "chunk"] },
      { text: "Are you open on Sunday?", tags: ["rise"] },
    ],
    units: [
      ["do", "you", "have"],
      ["coconut", "milk"],
    ], // 의미 단위: Do you have / coconut milk?
    // 카페 장면
    shorts: ["Do you have coconut milk?", "I'll do oat milk.", "Iced, please."],
  },
  6: {
    title: "새로운 상황에서 활용하기",
    sample: "Could I have juice instead?",
    goal: "앞 단원에서 배운 특징(소리, 강세, 리듬, 연결) 중 하나를 새 문장에 적용하기",
    guide: [
      "배운 강세·리듬·연결 발음 중 하나를 직접 적용해요.",
      "juice가 대조·새 정보라 가장 두드러져요(tonic accent). instead는 둘째 음절 -STEAD에 강세가 있지만 juice보다 약해요.",
      "could I는 '쿠다이'처럼 이어 말해요.",
      "앞 단어 끝 자음과 다음 단어 첫 모음은 이어서 말해요.",
      "교사나 짝이 어떤 의미로 이해했는지 확인하면 좋아요.",
    ],
    focus: "weakest",
    practiceList: [
      "Could I have tea instead?",
      "Could I have water instead?",
      "Can I get a salad instead?",
    ],
    defaultTag: "gap",
    target: { word: "instead", stressed: 1 },
  },
};

// 답 예시. 같은 단원 예시를 넣으면 모델이 그대로 베끼므로 항상 다른 단원 예시를 쓴다.
const exampleLinking = {
  location: "pick ‖ it 사이의 연결",
  reasonAndFix:
    "단어마다 끊어 말하는 습관 때문에 세 단어가 따로 들렸어요. pick 끝의 /k/ 소리를 it 앞에 붙인다고 생각하고 이어서 말해 보세요.",
};
const exampleVowel = {
  location: "seat 단어의 모음 /iː/",
  reasonAndFix:
    "두 소리를 한국어 '이' 하나로 말하는 습관 때문에 sit 단어의 /ɪ/와 잘 구별되지 않았어요. 혀의 앞부분을 조금 더 높게 두고, 입술을 옆으로 펴서 말해 보세요.",
};

export function exampleFor(lessonId) {
  return lessonId === 4 || lessonId === 5 || lessonId === 6 ? exampleVowel : exampleLinking;
}

// 연습 문장 2개를 고른다. 같은 학생이 다시 녹음하면 다른 짝이 나오도록 무작위로 고른다.
export function pickPractice(lessonId, random = Math.random) {
  const list = [...(feedbackLessons[lessonId]?.practiceList || [])];
  const picked = [];
  while (list.length && picked.length < 2)
    picked.push(list.splice(Math.floor(random() * list.length), 1)[0]);
  return picked;
}

// 약점 태그 → 은행 문항. 6단원은 1~5단원 은행 전체에서 찾는다.
export function bankFor(lessonId, tag) {
  const ids = lessonId === 6 ? [1, 2, 3, 4, 5] : [lessonId];
  return ids.flatMap((id) => feedbackLessons[id]?.bank || []).filter((x) => x.tags.includes(tag));
}

// Gemini에게 보낼 후보: 그 태그의 문항을 섞어서 최대 8개.
export function shortlist(lessonId, tag, random = Math.random) {
  const list = bankFor(lessonId, tag).map((x) => x.text);
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list.slice(0, 8);
}
