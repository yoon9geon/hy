const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

// ── Azure 결과 정리 ─────────────────────────────────────────────
// Azure 응답은 매우 길고 버전에 따라 점수가 단어에 바로 붙거나
// PronunciationAssessment 안에 들어 있다. 화면과 AI 피드백에서 쓰기 쉽게
// 필요한 값만 같은 모양으로 꺼낸다. 값이 없으면 null이나 빈 배열로 둔다.
// 시간 값은 Azure 단위(100나노초)를 밀리초(ms)로 바꾼다.

const score = (v) => (Number.isFinite(v) ? v : null);
const ms = (ticks) => (Number.isFinite(ticks) ? Math.round(ticks / 10000) : null);
const pa = (x) => x?.PronunciationAssessment || x || {};
// 끊김·억양 오류 목록에서 "None"(오류 없음)은 뺀다.
const errors = (list) => (Array.isArray(list) ? list.filter((e) => e && e !== "None") : []);

function phonemeOf(p) {
  const s = pa(p);
  return {
    phoneme: p.Phoneme ?? "",
    accuracy: score(s.AccuracyScore ?? p.AccuracyScore),
    offsetMs: ms(p.Offset),
    durationMs: ms(p.Duration),
    // 실제로 들린 소리 후보 (점수가 높은 순)
    heard: (s.NBestPhonemes || []).map((n) => ({
      phoneme: n.Phoneme ?? "",
      score: score(n.Score),
    })),
  };
}

function syllableOf(y) {
  return {
    syllable: y.Syllable ?? "",
    grapheme: y.Grapheme ?? "",
    accuracy: score(pa(y).AccuracyScore ?? y.AccuracyScore),
    offsetMs: ms(y.Offset),
    durationMs: ms(y.Duration),
  };
}

function wordOf(w) {
  const s = pa(w);
  const prosody = s.Feedback?.Prosody || {};
  const brk = prosody.Break || {};
  const tone = prosody.Intonation || {};
  return {
    word: w.Word,
    accuracy: score(w.AccuracyScore ?? s.AccuracyScore),
    // None / Mispronunciation(잘못 발음) / Omission(빠뜨림) / Insertion(끼워 넣음)
    // 운율 평가를 켜면 UnexpectedBreak, MissingBreak, Monotone도 올 수 있다.
    errorType: w.ErrorType ?? s.ErrorType ?? "None",
    offsetMs: ms(w.Offset),
    durationMs: ms(w.Duration),
    syllables: (w.Syllables || []).map(syllableOf),
    phonemes: (w.Phonemes || []).map(phonemeOf),
    // 이 단어 앞의 끊김: 예상 못 한 끊김 / 필요한데 없는 끊김
    break: {
      errorTypes: errors(brk.ErrorTypes),
      unexpectedConfidence: score(brk.UnexpectedBreak?.Confidence),
      missingConfidence: score(brk.MissingBreak?.Confidence),
      lengthMs: ms(brk.BreakLength),
    },
    // 억양: 단조로움(Monotone) 등
    intonation: {
      errorTypes: errors(tone.ErrorTypes),
      monotoneConfidence: score(tone.Monotone?.SyllablePitchDeltaConfidence),
    },
  };
}

export function summarizeAssessment(result) {
  const best = result?.NBest?.[0];
  if (!best) return { metrics: null, words: [], recognizedText: "" };
  const s = pa(best);
  return {
    metrics: {
      accuracy: score(s.AccuracyScore),
      fluency: score(s.FluencyScore),
      prosody: score(s.ProsodyScore),
      completeness: score(s.CompletenessScore),
      pronunciation: score(s.PronScore),
    },
    recognizedText: best.Display || "",
    words: (best.Words || []).map(wordOf),
  };
}

export async function handleApi(request, env = {}) {
  const path = new URL(request.url).pathname;
  const enabled = !!(
    env.AZURE_SPEECH_KEY &&
    (env.AZURE_SPEECH_REGION || env.AZURE_SPEECH_ENDPOINT)
  );
  if (path === "/api/config")
    return json({
      assessmentEnabled: enabled,
      feedbackEnabled: !!env.GEMINI_API_KEY,
      ttsEnabled: !!(env.AZURE_SPEECH_KEY && /^[a-z0-9-]+$/.test(env.AZURE_SPEECH_REGION || "")),
    });
  if (path !== "/api/assess") return json({ message: "찾을 수 없는 요청입니다." }, 404);
  if (request.method !== "POST") return json({ message: "POST 요청이 필요합니다." }, 405);
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return json({ message: "허용되지 않은 요청입니다." }, 403);
  if (!enabled)
    return json({ message: "자동 발음 평가 연결 전입니다. 모델 음성과 녹음을 비교해보세요." }, 503);
  if (Number(request.headers.get("content-length")) > 1100000)
    return json({ message: "녹음은 25초 이내로 해주세요." }, 413);
  let reference;
  try {
    reference = decodeURIComponent(request.headers.get("X-Reference-Text") || "");
  } catch {
    return json({ message: "연습 문장을 확인해주세요." }, 400);
  }
  if (!reference || reference.length > 500 || !/^[\x20-\x7e]+$/.test(reference))
    return json({ message: "영어 연습 문장을 확인해주세요." }, 400);
  const reader = request.body?.getReader();
  if (!reader) return json({ message: "녹음 파일이 없습니다." }, 400);
  let size = 0;
  const chunks = [];
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 1100000) {
      await reader.cancel();
      return json({ message: "녹음은 25초 이내로 해주세요." }, 413);
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let pos = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, pos);
    pos += chunk.length;
  }
  if (
    size < 44 ||
    new TextDecoder().decode(bytes.slice(0, 4)) !== "RIFF" ||
    new TextDecoder().decode(bytes.slice(8, 12)) !== "WAVE"
  )
    return json({ message: "WAV 형식 녹음이 필요합니다." }, 400);
  const region = env.AZURE_SPEECH_REGION || "";
  if (!env.AZURE_SPEECH_ENDPOINT && !/^[a-z0-9-]+$/.test(region))
    return json({ message: "음성 서비스 설정을 확인해주세요." }, 503);
  let endpoint;
  try {
    endpoint = new URL(env.AZURE_SPEECH_ENDPOINT || `https://${region}.stt.speech.microsoft.com`);
    if (endpoint.protocol !== "https:") throw Error();
    endpoint.pathname = "/speech/recognition/conversation/cognitiveservices/v1";
    endpoint.search = "language=en-US&format=detailed";
  } catch {
    return json({ message: "음성 서비스 설정을 확인해주세요." }, 503);
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Ocp-Apim-Subscription-Key": env.AZURE_SPEECH_KEY,
        "Content-Type": "audio/wav; codecs=audio/pcm; samplerate=16000",
        Accept: "application/json",
        "Pronunciation-Assessment": btoa(
          JSON.stringify({
            ReferenceText: reference,
            GradingSystem: "HundredMark",
            Granularity: "Phoneme",
            Dimension: "Comprehensive",
            EnableProsodyAssessment: "True",
            EnableMiscue: true,
            // 음소를 iː처럼 IPA 기호로 받는다 (기본값은 미국식 SAPI 기호).
            PhonemeAlphabet: "IPA",
            // 음소마다 "실제로 들린 소리 후보"를 5개까지 받는다.
            NBestPhonemeCount: 5,
          }),
        ),
      },
      body: bytes,
    });
    if (!response.ok)
      return json(
        { message: "음성 평가 서비스에 연결하지 못했어요. 잠시 후 다시 시도해주세요." },
        502,
      );
    return json(summarizeAssessment(await response.json()));
  } catch {
    return json({ message: "음성 평가 요청이 지연되었어요. 다시 시도해주세요." }, 502);
  } finally {
    clearTimeout(timeout);
  }
}
