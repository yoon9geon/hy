// /api/feedback: Azure 발음 평가 결과로 Gemini에게 짧은 한국어 피드백을 받는다.
// 녹음 파일은 보내지 않고 숫자와 단어만 보낸다. 실패하면 화면이 고정 안내 카드를 보여 준다.
import { feedbackLessons, exampleFor, pickPractice, shortlist } from "./feedback-lessons.mjs";

const GEMINI_TIMEOUT_MS = 8500; // Netlify 함수는 10초에 끊기므로 그보다 먼저 포기한다.
const PER_CLIENT_PER_MINUTE = 6;
const PER_INSTANCE_PER_DAY = 400; // 무료 하루 500회보다 여유 있게

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

// ── 기호 정리 ───────────────────────────────────────────────────
// Azure(en-US, IPA)는 긴 모음을 길이 기호 없이 적는다. 예: seat → s i t
// 단원 설명은 /iː/처럼 적으므로 학생에게 보여 줄 기호로 바꾼다.
const IPA_FOR_STUDENT = { i: "iː", u: "uː" };
export const showIpa = (p) => IPA_FOR_STUDENT[p] ?? p;

// 단어 끝 파열음(/t/ 등)은 미국 영어에서 약하게 내거나 터뜨리지 않는 일이 흔해서
// 점수가 낮아도 오류로 다루지 않는다. 고칠 곳 고르기와 AI에게 보내는 근거에서 뺀다.
const FINAL_STOPS = new Set(["p", "t", "k", "b", "d", "g"]);
export const isFinalStop = (ps, i) => i === ps.length - 1 && FINAL_STOPS.has(ps[i].phoneme);
const judged = (w) =>
  w.phonemes.filter((p, i) => p.accuracy !== null && !isFinalStop(w.phonemes, i));

const num = (v) => (Number.isFinite(v) ? Math.round(v) : null);
const okWord = (w) => typeof w === "string" && /^[A-Za-z'’-]{1,30}$/.test(w);
const okIpa = (p) => typeof p === "string" && p.length > 0 && p.length <= 4 && !/[\s<>{}]/.test(p);
const clean = (w) => w.toLowerCase().replace(/[’']/g, "'");

// 브라우저가 보낸 Azure 결과에서 필요한 값만, 정해진 모양으로 다시 꺼낸다.
// 이상한 값은 버린다. 프롬프트에 들어가는 글은 이 함수가 만든 값뿐이다.
export function sanitizeAssessment(a) {
  if (!a || typeof a !== "object" || !Array.isArray(a.words)) return null;
  const m = a.metrics || {};
  const words = a.words
    .slice(0, 25)
    .filter((w) => w && okWord(w.word))
    .map((w) => ({
      word: clean(w.word),
      accuracy: num(w.accuracy),
      errorType: typeof w.errorType === "string" ? w.errorType.slice(0, 30) : "None",
      offsetMs: num(w.offsetMs),
      durationMs: num(w.durationMs),
      phonemes: (Array.isArray(w.phonemes) ? w.phonemes : [])
        .slice(0, 15)
        .filter((p) => p && okIpa(p.phoneme))
        .map((p) => ({
          phoneme: p.phoneme,
          accuracy: num(p.accuracy),
          heard: (Array.isArray(p.heard) ? p.heard : [])
            .slice(0, 5)
            .filter((h) => h && okIpa(h.phoneme))
            .map((h) => ({ phoneme: h.phoneme, score: num(h.score) })),
        })),
      syllables: (Array.isArray(w.syllables) ? w.syllables : [])
        .slice(0, 8)
        .map((y) => ({ accuracy: num(y?.accuracy), durationMs: num(y?.durationMs) })),
      unexpectedBreak: !!w.break?.errorTypes?.includes?.("UnexpectedBreak"),
      missingBreak: !!w.break?.errorTypes?.includes?.("MissingBreak"),
      breakMs: num(w.break?.lengthMs),
      monotone: !!w.intonation?.errorTypes?.includes?.("Monotone"),
    }));
  if (!words.length) return null;
  return {
    metrics: {
      accuracy: num(m.accuracy),
      fluency: num(m.fluency),
      prosody: num(m.prosody),
    },
    words,
  };
}

// ── 근거 고르기 (AI가 아니라 코드가 한다) ──────────────────────────
// 결과: 프롬프트의 [평가 결과]에 들어갈 줄들과, 잘한 점 한 줄.
// sentence: 쇼츠 대화 문장 (handleFeedback이 허용 목록에서 확인한 것). 없으면 단원 예문.
export function buildEvidence(lessonId, a, sentence) {
  const lesson = feedbackLessons[lessonId];
  // Azure가 문장에 없는 단어를 "끼워 넣은 단어(Insertion)"로, 못 알아들은 단어를
  // "빠뜨린 단어(Omission, 0점)"로 잡을 때가 있다. 점수 비교와 끊김 계산에서는
  // 문장에 실제로 있는 단어만 쓴다.
  const inserted = a.words.filter((w) => w.errorType === "Insertion").map((w) => w.word);
  const words = a.words.filter((w) => w.errorType !== "Insertion");
  const single = words.length <= 1;
  const lines = [];
  const scored = words.filter((w) => w.accuracy !== null && w.errorType !== "Omission");
  const lowestWord = scored.reduce((lo, w) => (lo && lo.accuracy <= w.accuracy ? lo : w), null);

  lines.push(`- 연습 ${single ? "단어" : "문장"}: ${sentence || lesson.sample}`);
  lines.push(`- 정확도: ${a.metrics.accuracy ?? "없음"}점`);
  if (!single) {
    if (a.metrics.fluency !== null) lines.push(`- 유창성: ${a.metrics.fluency}점`);
    if (a.metrics.prosody !== null) lines.push(`- 운율: ${a.metrics.prosody}점`);
    lines.push(
      `- 단어별 정확도: ${scored.map((w) => `${w.word} ${w.accuracy}점`).join(", ") || "없음"}`,
    );
  }
  const omitted = words.filter((w) => w.errorType === "Omission").map((w) => w.word);
  if (omitted.length) lines.push(`- 알아듣지 못한(빠뜨린) 단어: ${omitted.join(", ")}`);
  if (inserted.length) lines.push(`- 문장에 없는데 덧붙어 들린 소리: ${inserted.join(", ")}`);

  // 끊김: Azure의 표시 + 4·6단원은 단어 사이 빈 시간을 코드가 직접 잰다 (0.3초 이상).
  // Azure는 크게 끊어 읽어도 끊김 표시를 하지 않을 때가 있었다 (12/2 시험).
  const measureGaps = lesson.focus === "linking" || lesson.focus === "weakest";
  const breaks = [];
  const breakPairs = []; // 약점 태그용: { prev, word, gapMs }
  words.forEach((w, i) => {
    if (i === 0) return;
    const prev = words[i - 1];
    if (prev.errorType === "Omission" || w.errorType === "Omission") return;
    const gap =
      prev.offsetMs !== null && prev.durationMs !== null && w.offsetMs !== null
        ? w.offsetMs - (prev.offsetMs + prev.durationMs)
        : null;
    if (w.unexpectedBreak || (measureGaps && gap !== null && gap >= 300)) {
      breakPairs.push({ prev: prev.word, word: w.word, gapMs: gap });
      breaks.push(
        `${prev.word} ‖ ${w.word} 사이${gap !== null && gap >= 300 ? ` (${(gap / 1000).toFixed(1)}초 쉼)` : ""}`,
      );
    }
  });
  const missing = words.filter((w, i) => i > 0 && w.missingBreak).map((w) => w.word);
  const monotone = words.some((w) => w.monotone);

  const phonemeLine = (w) => {
    const ps = judged(w);
    if (!ps.length) return null;
    return `- ${w.word}의 소리별 점수: ${ps.map((p) => `/${showIpa(p.phoneme)}/ ${p.accuracy}점`).join(", ")}`;
  };

  // 들린 소리 후보: 1등 후보가 목표 소리와 다르고, 10점 이상 앞설 때만 근거로 쓴다.
  const heardLine = (p) => {
    const [first, second] = p.heard;
    if (!first || first.phoneme === p.phoneme) return null;
    const own = p.heard.find((h) => h.phoneme === p.phoneme);
    const gap = (first.score ?? 0) - (own?.score ?? second?.score ?? 0);
    return gap >= 10
      ? `- /${showIpa(p.phoneme)}/ 자리에서 /${showIpa(first.phoneme)}/에 더 가깝게 들렸어요 (후보 점수 차이 ${gap}점)`
      : `- /${showIpa(p.phoneme)}/ 자리의 소리가 /${showIpa(first.phoneme)}/와 잘 구별되지 않았어요 (후보 점수 차이가 작음)`;
  };

  let focus = "";
  let unitIssue = false; // 단원별 기준(목표 소리, 강세, 리듬, 억양)에서 문제가 보였는지
  const focusType = lesson.focus;

  if (focusType === "phoneme") {
    const w = words.find((x) => x.word === lesson.target.word) || lowestWord;
    if (w) {
      const line = phonemeLine(w);
      if (line) lines.push(line);
      const target = w.phonemes.find((p) => showIpa(p.phoneme) === lesson.target.phoneme);
      if (target && target.accuracy !== null && target.accuracy < 80) {
        unitIssue = true;
        focus = `목표 소리 /${lesson.target.phoneme}/`;
        const h = heardLine(target);
        if (h) lines.push(h);
      } else {
        const lowest = judged(w).reduce(
          (lo, p) => (lo && lo.accuracy <= p.accuracy ? lo : p),
          null,
        );
        if (lowest) focus = `목표 소리는 괜찮아요. 가장 낮은 소리 /${showIpa(lowest.phoneme)}/`;
      }
    }
  }

  if (focusType === "stress") {
    const w = words.find((x) => x.word === lesson.target.word) || lowestWord;
    const { ys, ratio } = stressRatio(w, lesson.target.stressed);
    const s = lesson.target.stressed;
    if (ratio !== null) {
      lines.push(
        `- 음절 길이: ${ys.map((y, i) => `${i + 1}번째 ${y.durationMs}ms`).join(", ")} (강세 음절은 ${s + 1}번째)`,
      );
      lines.push(`- 강세 음절 길이 ÷ 나머지 음절 평균 = ${ratio}`);
      unitIssue = ratio < 1.2;
      focus =
        ratio < 1.2
          ? "강세 음절이 다른 음절과 길이가 비슷해요"
          : "강세 음절 길이는 드러나요. 가장 낮은 소리를 보세요";
    } else {
      focus = "음절 정보가 없어요. 단어 정확도와 운율 점수만 근거로 하세요";
    }
    if (w) {
      const line = phonemeLine(w);
      if (line) lines.push(line);
    }
  }

  if (focusType === "rhythm") {
    const dur = (list) => {
      const found = list.map((x) => words.find((w) => w.word === x)).filter((w) => w?.durationMs);
      return found.length ? found.reduce((t, w) => t + w.durationMs, 0) / found.length : null;
    };
    const c = dur(lesson.target.content);
    const f = dur(lesson.target.function);
    if (c && f) {
      const ratio = Math.round((f / c) * 100);
      lines.push(
        `- 단어 길이: ${words
          .filter((w) => w.durationMs)
          .map((w) => `${w.word} ${w.durationMs}ms`)
          .join(", ")}`,
      );
      lines.push(
        `- 기능어(${lesson.target.function.join(", ")}) 평균 길이는 내용어(${lesson.target.content.join(", ")}) 평균의 ${ratio}%`,
      );
      unitIssue = ratio >= 70;
      focus =
        ratio >= 70
          ? "기능어가 내용어와 비슷하게 길어요"
          : "리듬 대비는 드러나요. 가장 낮은 단어를 보세요";
    } else focus = "단어 길이 정보가 부족해요. 단어 정확도와 운율 점수만 근거로 하세요";
  }

  if (focusType === "linking" || focusType === "flow" || focusType === "weakest") {
    lines.push(`- 예상하지 못한 끊김: ${breaks.length ? breaks.join(", ") : "없음"}`);
    if (missing.length && focusType !== "linking")
      lines.push(`- 쉬어야 하는데 쉬지 않은 곳: ${missing.join(", ")} 앞`);
    if (monotone && focusType !== "linking")
      lines.push("- 억양: 높낮이가 평평하게 들린 구간이 있음");
    if (focusType !== "linking" && (monotone || missing.length)) unitIssue = true;
    if (omitted.length) focus = `알아듣지 못한 단어 ${omitted[0]}`;
    else if (breaks.length) focus = `${breaks[0]}의 끊김`;
    else if (focusType !== "linking" && monotone) focus = "평평한 억양";
    else if (lowestWord && lowestWord.accuracy < 80) focus = `가장 낮은 단어 ${lowestWord.word}`;
    else
      focus =
        "큰 문제 없음. 잘못했다거나 끊겼다고 말하지 말고, 잘 이어진 점을 짚은 뒤 같은 방법으로 한 번 더 연습하도록 권하세요";
    if (lowestWord && lowestWord.accuracy < 80) {
      const line = phonemeLine(lowestWord);
      if (line) lines.push(line);
    }
  }

  // 약점 태그: 문항 은행에서 어떤 문항을 후보로 보낼지 코드가 정한다.
  // 쇼츠 문장처럼 단원 예문이 아닌 문장은 기준 단어가 없을 수 있어서 단원 기본 태그를 쓴다.
  let tag = lesson.defaultTag;
  if (!sentence || sentence === lesson.sample)
    tag = weakTag(lesson, { words, unitIssue, breakPairs, monotone, missing }) || lesson.defaultTag;

  // 고칠 곳이 없으면 카드를 "잘했을 때" 모드로 보여 준다.
  // 기준: 끊김 없음, 빠뜨린 단어 없음, 단어 점수 모두 85 이상
  // (한 단어면 끝 파열음을 뺀 소리 점수도 모두 80 이상)
  const good =
    !unitIssue &&
    !breaks.length &&
    !omitted.length &&
    scored.length > 0 &&
    scored.every((w) => w.accuracy >= 85) &&
    (!single || judged(words[0]).every((p) => p.accuracy >= 80));
  if (good)
    lines.push(
      "- 코드 판단: 고칠 곳 없음. 잘못했다고 말하지 말고, 잘된 점과 유지하는 방법, 한 단계 더 연습할 거리를 써요",
    );
  else lines.push(`- 코드가 고른 고칠 곳: ${focus || "가장 낮은 점수의 단어"}`);

  return { lines, strength: strengthLine(words, single), good, tag };
}

// 강세 음절 길이 ÷ 나머지 음절 평균. 음절 정보가 모자라면 ratio는 null.
function stressRatio(w, s) {
  const ys = w?.syllables?.filter((y) => y.durationMs) || [];
  if (ys.length <= s) return { ys, ratio: null };
  const others = ys.filter((_, i) => i !== s);
  const avg = others.reduce((t, y) => t + y.durationMs, 0) / others.length;
  return { ys, ratio: Math.round((ys[s].durationMs / avg) * 100) / 100 };
}

// 단원별 약점 태그 (프로젝트 문서 "AI-문항은행-후보와-검수"의 표). 문제가 없으면 null.
function weakTag(lesson, { words, unitIssue, breakPairs, monotone }) {
  const find = (x) => words.find((w) => w.word === x);
  switch (lesson.focus) {
    case "phoneme":
      return unitIssue ? "iː" : null;
    case "stress": {
      const { ys, ratio } = stressRatio(find(lesson.target.word), lesson.target.stressed);
      if (ratio === null) return null;
      const s = lesson.target.stressed;
      // 강세 없는 to-가 강세 음절만큼 길면 줄여 말하기(reduction) 문제로 본다.
      if (s > 0 && ys[0].durationMs >= ys[s].durationMs * 0.8) return "reduction";
      return ratio < 1.2 ? "stress" : null;
    }
    case "rhythm":
      return unitIssue ? "weak-form" : null;
    case "linking": {
      const [a, b] = lesson.flapPair;
      const flapBreak = breakPairs.some((x) => x.prev === a && x.word === b);
      // 순서: it‖up 끊김 → 다른 끊김 → it 점수가 낮음 (피드백이 짚는 끊김과 맞추려고)
      if (flapBreak) return "flap";
      if (breakPairs.length) return "gap";
      const flapWord = find(a);
      return flapWord && flapWord.accuracy !== null && flapWord.accuracy < 80 ? "flap" : null;
    }
    case "flow": {
      const unitOf = (x) => lesson.units.findIndex((u) => u.includes(x));
      const inside = breakPairs.some(
        (x) => unitOf(x.prev) !== -1 && unitOf(x.prev) === unitOf(x.word),
      );
      if (inside) return "chunk";
      return monotone ? "rise" : null;
    }
    case "weakest": {
      // 6단원: 끊김·강세·억양 가운데 기준을 가장 많이 벗어난 것 (1을 넘으면 문제)
      const worst = Math.max(0, ...breakPairs.map((x) => x.gapMs ?? 300));
      const { ratio } = stressRatio(find(lesson.target.word), lesson.target.stressed);
      const scores = [
        ["gap", worst / 300],
        ["stress", ratio ? 1.2 / ratio : 0],
        ["rise", monotone ? 1.1 : 0],
      ].filter(([, v]) => v >= 1);
      scores.sort((x, y) => y[1] - x[1]);
      return scores[0]?.[0] || null;
    }
  }
  return null;
}

// 잘한 점 한 줄은 AI가 아니라 코드가 만든다 (가장 높은 단어나 소리).
function strengthLine(words, single) {
  if (single) {
    const ps = judged(words[0]);
    const best = ps.reduce((hi, p) => (hi && hi.accuracy >= p.accuracy ? hi : p), null);
    if (best && best.accuracy >= 75) return `/${showIpa(best.phoneme)}/ 소리는 또렷하게 들렸어요.`;
    return "끝까지 또박또박 녹음했어요.";
  }
  const best = words
    .filter((w) => w.accuracy !== null)
    .reduce((hi, w) => (hi && hi.accuracy >= w.accuracy ? hi : w), null);
  if (best && best.accuracy >= 80) return `${best.word} 부분은 알아듣기 쉽게 들렸어요.`;
  return "문장을 끝까지 말했어요.";
}

// ── 프롬프트 ────────────────────────────────────────────────────
const SYSTEM = [
  "당신은 중학교 3학년~고등학교 1학년 한국인 학생에게 영어 발음 피드백을 주는 선생님이에요.",
  '모든 문장을 "~해요" 말투로 써요. 반말("~해", "~봐")은 쓰지 않아요.',
  "[평가 결과]와 [단원 설명]에 있는 내용만 근거로 써요. 단원 설명에 없는 발음 원리는 새로 만들지 않아요.",
  "결과 데이터로 확인할 수 없는 입 모양이나 원인은 단정하지 않아요.",
  "영어 단어 뒤에 조사를 바로 붙이지 않아요. 'it 소리', 'pick이라는 단어', 'up 단어의 모음'처럼 써요.",
  "[평가 결과]에 없는 문제(끊김, 습관 등)가 있었다고 말하지 않아요. 단원 설명의 습관은 결과에 그 문제가 있을 때만 이유로 써요.",
  '기준은 듣는 사람이 알아듣기 쉬운지예요. "원어민", "정답", "완벽" 같은 말은 쓰지 않아요.',
  "단어 끝 /t/처럼 끝소리를 약하게 내는 것은 오류로 다루지 않아요.",
  "reasonAndFix는 location에 쓴 문제 하나만 설명해요. 다른 문제의 이유를 섞지 않아요.",
  '고칠 곳은 하나만 골라요. [평가 결과]의 "코드가 고른 고칠 곳"을 따르세요. 점수를 그대로 반복하지 않아요.',
].join("\n");

// candidates: 은행에서 코드가 뽑은 연습 후보 (번호는 1부터).
export function buildPrompt(lessonId, evidenceLines, good = false, candidates = []) {
  const lesson = feedbackLessons[lessonId];
  const ex = exampleFor(lessonId);
  return [
    "[평가 결과]",
    ...evidenceLines,
    "",
    "[단원 설명]",
    `- 목표: ${lesson.goal}`,
    ...lesson.guide.map((g) => `- ${g}`),
    "",
    "[쓰는 방법]",
    ...(good
      ? [
          "- location: 잘된 부분 하나를 짧게 (40자 이내)",
          "- reasonAndFix: 왜 알아듣기 쉽게 들렸는지와 그대로 유지하는 방법을 2문장으로. 문제가 있었다고 말하지 않아요.",
        ]
      : [
          "- location: 고칠 곳 하나를 짧게 (40자 이내)",
          "- reasonAndFix: 왜 그렇게 들렸는지와 고치는 방법을 2~3문장으로. 단원 설명의 한국어 습관과 연결해요.",
        ]),
    ...(candidates.length
      ? [
          "- picks: 아래 [연습 후보]에서 이 학생에게 가장 도움이 될 번호 2개. 목록의 번호만 써요.",
          "- pickReason: 그 2개를 고른 이유 한 줄 (50자 이내, ~해요 말투). [평가 결과]와 연결해요. 영어 문장을 새로 쓰지 않아요.",
          "",
          "[연습 후보]",
          ...candidates.map((t, i) => `${i + 1}. ${t}`),
        ]
      : []),
    "",
    "[답 예시 - 이런 말투와 길이로, 내용은 베끼지 말고]",
    JSON.stringify(ex),
  ].join("\n");
}

const SCHEMA = {
  type: "object",
  properties: {
    location: { type: "string" },
    reasonAndFix: { type: "string" },
    picks: { type: "array", items: { type: "integer" } },
    pickReason: { type: "string" },
  },
  required: ["location", "reasonAndFix", "picks", "pickReason"],
  propertyOrdering: ["location", "reasonAndFix", "picks", "pickReason"],
};

// 답 검사: 칸이 비었거나, 너무 길거나, 쓰지 말라고 한 말이 있으면 실패로 본다.
const BANNED = /원어민|정답|완벽|네이티브/;
const BANMAL = /(해|봐|라|자)\s*[.!]?\s*$/;
export function checkAnswer(x) {
  if (!x || typeof x !== "object") return null;
  const location = typeof x.location === "string" ? x.location.trim() : "";
  const reasonAndFix = typeof x.reasonAndFix === "string" ? x.reasonAndFix.trim() : "";
  if (!location || location.length > 60) return null;
  if (!reasonAndFix || reasonAndFix.length > 320) return null;
  if (BANNED.test(location + reasonAndFix)) return null;
  const sentences = reasonAndFix.split(/(?<=[.!?])\s+/);
  if (sentences.some((s) => BANMAL.test(s) && !/요\s*[.!]?\s*$/.test(s))) return null;
  return { location, reasonAndFix };
}

// 고른 번호 검사: 후보 안의 서로 다른 번호 2개와 짧은 이유 한 줄일 때만 받는다.
// 받으면 { practice, pickReason }, 아니면 null (그때는 practiceList에서 무작위로 고른다).
export function checkPicks(x, candidates) {
  const picks = Array.isArray(x?.picks) ? x.picks : [];
  if (picks.length !== 2 || picks[0] === picks[1]) return null;
  if (!picks.every((n) => Number.isInteger(n) && n >= 1 && n <= candidates.length)) return null;
  const pickReason = typeof x.pickReason === "string" ? x.pickReason.trim() : "";
  if (!pickReason || pickReason.length > 80) return null;
  if (BANNED.test(pickReason)) return null;
  if (!/요\s*[.!]?$/.test(pickReason)) return null;
  // 영어 단어가 4개 넘게 이어지면 문장을 새로 쓴 것으로 본다.
  if (/(?:[A-Za-z'’-]+[\s,]+){4}[A-Za-z'’-]+/.test(pickReason)) return null;
  return { practice: picks.map((n) => candidates[n - 1]), pickReason };
}

// ── 짧은 시간 많은 호출 막기 ────────────────────────────────────────
// 서버 함수 하나(인스턴스)의 메모리에만 기억한다. 새 인스턴스가 뜨면 처음부터 센다.
const recent = new Map();
let day = "";
let dayCount = 0;
export function allow(client, now = Date.now()) {
  const today = new Date(now + 9 * 3600e3).toISOString().slice(0, 10); // 한국 날짜
  if (today !== day) {
    day = today;
    dayCount = 0;
  }
  if (dayCount >= PER_INSTANCE_PER_DAY) return false;
  const list = (recent.get(client) || []).filter((t) => now - t < 60e3);
  if (list.length >= PER_CLIENT_PER_MINUTE) return false;
  list.push(now);
  recent.set(client, list);
  if (recent.size > 2000) recent.clear();
  dayCount += 1;
  return true;
}
export function resetLimits() {
  recent.clear();
  day = "";
  dayCount = 0;
}

// ── 요청 처리 ───────────────────────────────────────────────────
export async function handleFeedback(request, env = {}) {
  if (request.method !== "POST") return json({ message: "POST 요청이 필요합니다." }, 405);
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin)
    return json({ message: "허용되지 않은 요청입니다." }, 403);
  if (!env.GEMINI_API_KEY) return json({ message: "AI 피드백 연결 전이에요." }, 503);
  if (Number(request.headers.get("content-length")) > 60000)
    return json({ message: "요청이 너무 커요." }, 413);

  let body;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return json({ message: "요청 형식을 확인해주세요." }, 400);
  }
  const lessonId = Number(body?.lesson);
  if (!feedbackLessons[lessonId]) return json({ message: "단원을 확인해주세요." }, 400);
  const assessment = sanitizeAssessment(body?.assessment);
  if (!assessment) return json({ message: "평가 결과를 확인해주세요." }, 400);
  // 쇼츠 대화 문장은 허용 목록에 있는 것만 받는다 (아무 글이나 프롬프트에 넣지 않게).
  const sentence = body?.sentence;
  if (sentence !== undefined && !feedbackLessons[lessonId].shorts?.includes(sentence))
    return json({ message: "문장을 확인해주세요." }, 400);

  const client =
    request.headers.get("x-nf-client-connection-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  if (!allow(client)) return json({ message: "잠시 후 다시 시도해주세요.", reason: "rate" }, 429);

  const { lines, strength, good, tag } = buildEvidence(lessonId, assessment, sentence);
  const candidates = shortlist(lessonId, tag);
  const model = /^[a-z0-9.-]{3,60}$/.test(env.GEMINI_MODEL || "")
    ? env.GEMINI_MODEL
    : "gemini-3.5-flash-lite";
  const level = ["minimal", "low", "medium", "high"].includes(
    (env.GEMINI_THINKING || "").toLowerCase(),
  )
    ? env.GEMINI_THINKING.toLowerCase()
    : "low";

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);
  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM }] },
          contents: [
            { role: "user", parts: [{ text: buildPrompt(lessonId, lines, good, candidates) }] },
          ],
          generationConfig: {
            responseMimeType: "application/json",
            responseJsonSchema: SCHEMA,
            maxOutputTokens: 600,
            thinkingConfig: { thinkingLevel: level },
          },
        }),
      },
    );
    if (!r.ok) {
      // Netlify 함수 로그에 남긴다 (키는 남기지 않음)
      // Google이 준 오류 종류(예: RESOURCE_EXHAUSTED)만 돌려준다. 키나 요청 내용은 넣지 않는다.
      const err = await r.json().catch(() => ({}));
      const code = String(err?.error?.status || "").slice(0, 40);
      console.log(
        "feedback: gemini",
        r.status,
        code,
        String(err?.error?.message || "").slice(0, 200),
      );
      return json(
        {
          message: "AI 피드백을 받지 못했어요.",
          reason: r.status === 429 || code === "RESOURCE_EXHAUSTED" ? "gemini-rate" : "gemini",
          gemini: `${r.status} ${code}`.trim(),
        },
        502,
      );
    }
    const data = await r.json();
    const text = (data?.candidates?.[0]?.content?.parts || [])
      .filter((p) => !p.thought && typeof p.text === "string")
      .map((p) => p.text)
      .join("");
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      console.log("feedback: not json");
      return json({ message: "AI 답 형식이 맞지 않아요.", reason: "format" }, 502);
    }
    const answer = checkAnswer(parsed);
    if (!answer) {
      console.log("feedback: answer rejected", JSON.stringify(parsed).slice(0, 400));
      return json({ message: "AI 답 형식이 맞지 않아요.", reason: "format" }, 502);
    }
    // 연습 문장: AI는 검수된 은행 후보에서 번호만 고른다. 번호가 이상하면 지금처럼 무작위.
    const picked = checkPicks(parsed, candidates);
    if (!picked)
      console.log("feedback: picks rejected", String(JSON.stringify(parsed?.picks)).slice(0, 60));
    return json({
      strength,
      good,
      ...answer,
      ...(picked || { practice: pickPractice(lessonId) }),
    });
  } catch {
    console.log("feedback: timeout or network");
    return json({ message: "AI 피드백이 늦어지고 있어요.", reason: "timeout" }, 504);
  } finally {
    clearTimeout(timer);
  }
}
