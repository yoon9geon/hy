// 모델 음성(TTS)을 Azure 신경망 음성으로 만들어 MP3로 돌려준다.
// 1단계(목소리 고르기): 후보 목소리 4개 × 시험 문장 3개만 허용한다.
// 키는 발음 평가와 같은 AZURE_SPEECH_KEY, AZURE_SPEECH_REGION(Netlify 환경 변수)을 쓴다.

// 무료(F0) 범위의 일반 Neural 음성 (HD 아님)
export const VOICE_CANDIDATES = {
  ava: { name: "en-US-AvaNeural", label: "Ava", gender: "여성" },
  emma: { name: "en-US-EmmaNeural", label: "Emma", gender: "여성" },
  andrew: { name: "en-US-AndrewNeural", label: "Andrew", gender: "남성" },
  brian: { name: "en-US-BrianNeural", label: "Brian", gender: "남성" },
};

// 목소리 고르기 화면에서 들려줄 문장
export const TRIAL_SENTENCES = [
  "Do you have coconut milk?",
  "Could I have juice instead?",
  "Together.",
];

// 학습용 기본 속도 (기기 TTS의 0.88과 비슷하게 조금 느리게)
const RATES = { normal: "-10%" };

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

const escapeXml = (s) =>
  s.replace(
    /[<>&'"]/g,
    (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c],
  );

export function buildSsml(text, voiceName, rate = RATES.normal) {
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><voice name="${voiceName}"><prosody rate="${rate}">${escapeXml(text)}</prosody></voice></speak>`;
}

// 같은 사이트에서 온 요청인지 확인한다.
// <audio>가 보내는 GET에는 Origin이 없으므로 Sec-Fetch-Site를 먼저 보고, 없으면 Referer를 본다.
export function sameSite(request) {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin";
  const referer = request.headers.get("referer");
  if (!referer) return false;
  try {
    return new URL(referer).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export async function handleTts(request, env = {}, fetchImpl = fetch) {
  if (request.method !== "GET") return json({ message: "GET 요청이 필요합니다." }, 405);
  if (!sameSite(request)) return json({ message: "허용되지 않은 요청입니다." }, 403);
  const region = env.AZURE_SPEECH_REGION || "";
  if (!env.AZURE_SPEECH_KEY || !/^[a-z0-9-]+$/.test(region))
    return json({ message: "음성 연결 전이에요." }, 503);

  const url = new URL(request.url);
  const text = url.searchParams.get("text") || "";
  const voice = VOICE_CANDIDATES[url.searchParams.get("voice") || ""];
  if (!voice) return json({ message: "목소리를 확인해주세요." }, 400);
  if (!TRIAL_SENTENCES.includes(text)) return json({ message: "허용되지 않은 문장이에요." }, 400);

  let res;
  try {
    res = await fetchImpl(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": env.AZURE_SPEECH_KEY,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
        "User-Agent": "hy-fluency",
      },
      body: buildSsml(text, voice.name),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return json({ message: "음성 서비스에 연결하지 못했어요." }, 502);
  }
  if (!res.ok) return json({ message: "음성을 만들지 못했어요.", status: res.status }, 502);
  const audio = await res.arrayBuffer();
  return new Response(audio, {
    status: 200,
    headers: {
      "Content-Type": "audio/mpeg",
      // 1단계는 시험용이라 짧게 보관
      "Cache-Control": "public, max-age=3600",
    },
  });
}
