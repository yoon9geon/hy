// AI 피드백용 단원 설명. public/app.js의 const lessons(guide, answer)에서 옮겼다.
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

export const feedbackLessons = {
  1: {
    title: "비슷한 소리 구별하기",
    sample: "seat",
    goal: "seat의 /iː/와 sit의 /ɪ/ 구별하기",
    guide: [
      "seat의 /iː/와 sit의 /ɪ/는 소리의 길이뿐 아니라 혀의 위치와 모음의 질도 달라요.",
      "/iː/는 혀의 앞부분을 높게, /ɪ/는 그보다 조금 낮고 덜 앞쪽에 둬요.",
      "입을 과하게 벌리지 말고 두 모음이 구별되도록 말해요.",
      "한국인 학습자는 두 소리를 한국어 '이' 하나로 발음하기 쉬워요.",
    ],
    focus: "phoneme",
    target: { word: "seat", phoneme: "iː", contrast: "ɪ" },
    practice: "seat-sit은 빼고, /iː/와 /ɪ/가 짝인 다른 단어 2쌍 (예: 단어-단어 형식)",
    avoid: ["seat", "sit"],
  },
  2: {
    title: "단어의 강세 찾기",
    sample: "together",
    goal: "together의 두 번째 음절 강세 살리기",
    guide: [
      "together는 두 번째 음절 GE에 강세가 있어요.",
      "강세 음절은 더 길고 분명하게, 강세가 없는 음절은 상대적으로 가볍게 말해요.",
      "한국인 학습자는 모든 음절을 고르게 말해서 강세 음절이 잘 드러나지 않기 쉬워요.",
    ],
    focus: "stress",
    target: { word: "together", stressed: 1 },
    practice: "together처럼 두 번째 음절에 강세가 있는 다른 단어 2개",
    avoid: ["together"],
  },
  3: {
    title: "문장의 리듬 익히기",
    sample: "I'd like a cup of tea, please.",
    goal: "내용어(cup, tea)는 분명하게, 기능어(a, of)는 짧고 가볍게",
    guide: [
      "이 문장에서는 cup과 tea가 의미를 전하는 중요한 단어예요.",
      "a, of 같은 기능어는 짧고 가볍게 이어 말해요.",
      "한국인 학습자는 모든 단어를 같은 길이로 말하기 쉬워요.",
      "정해진 박자에 억지로 맞추기보다 의미가 잘 전달되는 리듬으로 말해요.",
    ],
    focus: "rhythm",
    target: { content: ["cup", "tea"], function: ["a", "of"] },
    practice: "같은 리듬(내용어는 분명하게, a·of는 가볍게)을 연습할 수 있는 다른 짧은 문장 2개",
    avoid: ["I'd like a cup of tea, please."],
  },
  4: {
    title: "단어를 연결해서 말하기",
    sample: "Pick it up.",
    goal: "자음으로 끝나는 단어와 모음으로 시작하는 단어를 이어 말하기",
    guide: [
      "pick 다음의 it, it 다음의 up을 이어서 말해요.",
      "앞 단어 끝 자음을 다음 단어 첫 모음에 붙인다고 생각해요.",
      "한국인 학습자는 단어마다 끊어 말하기 쉬워서 표현이 단어 여러 개로 따로 들릴 수 있어요.",
      "너무 빨리 말하려 하지 말고 천천히 이어 말한 뒤 속도를 조절해요.",
    ],
    focus: "linking",
    practice: "자음+모음 연결이 들어 있는 다른 짧은 표현 2개",
    avoid: ["Pick it up."],
  },
  5: {
    title: "쇼츠 대사 섀도잉",
    sample: "Can I get a cup of tea?",
    goal: "대사를 의미 단위로 묶어 자연스럽게 따라 말하기",
    guide: [
      "대사를 한 구간씩 듣고 멈춘 다음 따라 말해요.",
      "Can I get / a cup of tea? 처럼 의미 단위로 묶어 말하면 듣는 사람이 이해하기 쉬워요.",
      "의미 단위 안에서는 쉬지 않고, 단위 사이에서만 짧게 쉬어요.",
      "질문 문장은 높낮이가 너무 평평하면 질문으로 들리지 않을 수 있어요.",
    ],
    focus: "flow",
    practice: "카페 주문처럼 의미 단위로 나눠 말할 수 있는 다른 짧은 문장 2개",
    avoid: ["Can I get a cup of tea?"],
  },
  6: {
    title: "새로운 상황에서 활용하기",
    sample: "Could I have juice instead?",
    goal: "앞 단원에서 배운 특징(소리, 강세, 리듬, 연결) 중 하나를 새 문장에 적용하기",
    guide: [
      "배운 강세·리듬·연결 발음 중 하나를 직접 적용해요.",
      "중요한 단어(juice)는 분명하게, 나머지는 가볍게 이어 말해요.",
      "앞 단어 끝 자음과 다음 단어 첫 모음은 이어서 말해요.",
      "교사나 짝이 어떤 의미로 이해했는지 확인하면 좋아요.",
    ],
    focus: "weakest",
    practice: "같은 상황(주문을 바꿔 말하기)에서 쓸 수 있는 다른 짧은 문장 2개",
    avoid: ["Could I have juice instead?"],
  },
};

// 답 예시. 같은 단원 예시를 넣으면 모델이 그대로 베끼므로 항상 다른 단원 예시를 쓴다.
const exampleLinking = {
  location: "pick과 it 사이의 연결",
  reasonAndFix:
    "단어마다 끊어 말하는 습관 때문에 세 단어가 따로 들렸어요. pick 끝의 /k/를 it 앞에 붙인다고 생각하고 이어서 말해 보세요.",
  practice: ["Check it out.", "Look it up."],
};
const exampleVowel = {
  location: "seat의 모음 /iː/",
  reasonAndFix:
    "두 소리를 한국어 '이' 하나로 말하는 습관 때문에 sit의 /ɪ/와 잘 구별되지 않았어요. 혀의 앞부분을 조금 더 높게 두고, 두 모음이 구별되도록 말해 보세요.",
  practice: ["feel - fill", "leave - live"],
};

export function exampleFor(lessonId) {
  return lessonId === 4 || lessonId === 5 || lessonId === 6 ? exampleVowel : exampleLinking;
}
