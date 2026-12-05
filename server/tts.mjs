// 모델 음성(TTS)을 Azure 신경망 음성으로 만들어 MP3로 돌려준다 (계획표 22번).
// 키는 발음 평가와 같은 AZURE_SPEECH_KEY, AZURE_SPEECH_REGION(Netlify 환경 변수)을 쓴다.
// 브라우저는 목소리 이름 대신 역할(voice)과 속도 단계(speed)만 보낸다.
// 사이트에 있는 문장(server/tts-texts.mjs)만 소리로 만들고, 그 밖의 글은 거절한다.
import list from "./tts-texts.mjs";
import { splitSentences } from "./tts-text.mjs";

// 무료(F0) 범위의 일반 Neural 음성 (HD 아님). 12/4 목소리 고르기에서 기본은 Ava로 정함.
// 쇼츠 등장인물은 기본 목소리와 구분되게 배정했다.
export const VOICES = {
  default: "en-US-AvaNeural", // 기본 (단원 예문, 발음 사전, AI 피드백 연습 문장 등)
  barista: "en-US-JennyNeural", // 쇼츠 카페: 바리스타 (여성, 영상과 같게. 12/5 Andrew에서 바꿈)
  coworker: "en-US-EmmaNeural", // 쇼츠 점심: 동료, Rachel's English 영상 (여성)
  friend: "en-US-BrianNeural", // 쇼츠 주말: 친구 (남성)
};

// 학습용으로 조금 느리게. slow는 쇼츠의 Sorry, what? 버튼 (기기 TTS의 0.88, 0.7과 비슷하게)
export const SPEEDS = { normal: "-10%", slow: "-30%" };
// 쇼츠 등장인물 대사는 영상 목소리와 톤이 비슷하게 감속하지 않는다 (12/5). Sorry, what?은 그대로 느리게.
export const CHARACTER_SPEEDS = { normal: "0%", slow: "-30%" };

// 목소리 비교(?voicelab, 12/5): 등장인물 대사를 세 가지로 들어 보고 귀로 고르기 위한 임시 설정.
//   a = 예전 그대로(-10%), b = 감속 없음(지금 설정), c = 말투 설정(express-as)을 지원하는 목소리 + 말투
// Ava·Andrew·Emma·Brian은 말투 설정(style)을 지원하지 않아서, c는 지원하는 목소리로 바꿔 들려준다.
// 고른 뒤에는 이 표와 화면의 비교 칸을 지운다.
export const LAB = {
  a: () => ({ rate: "-10%" }),
  b: () => ({ rate: "0%" }),
  c: (role) =>
    ({
      barista: { voice: "en-US-JennyNeural", style: "customerservice", rate: "0%" },
      coworker: { voice: "en-US-AriaNeural", style: "chat", rate: "0%" },
      friend: { voice: "en-US-DavisNeural", style: "chat", rate: "0%" },
    })[role],
};

const allowed = new Set(list.sentences);

export function isAllowedText(text) {
  if (typeof text !== "string" || !text.trim() || text.length > 300) return false;
  const parts = splitSentences(text);
  return parts.length > 0 && parts.every((p) => allowed.has(p));
}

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

// SSML: 음성에게 목소리와 속도를 알려 주는 형식
// style: 말투 설정 (mstts:express-as, 지원하는 목소리만). 없으면 기본 말투.
export function buildSsml(text, voiceName, rate = SPEEDS.normal, style = "") {
  const body = `<prosody rate="${rate}">${escapeXml(text)}</prosody>`;
  const styled = style ? `<mstts:express-as style="${style}">${body}</mstts:express-as>` : body;
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="http://www.w3.org/2001/mstts" xml:lang="en-US"><voice name="${voiceName}">${styled}</voice></speak>`;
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
  const role = url.searchParams.get("voice") || "default";
  let voice = VOICES[role];
  let rate = (role === "default" ? SPEEDS : CHARACTER_SPEEDS)[
    url.searchParams.get("speed") || "normal"
  ];
  let style = "";
  if (!voice || !rate) return json({ message: "목소리나 속도를 확인해주세요." }, 400);
  const labKey = url.searchParams.get("lab");
  if (labKey) {
    const lab = role !== "default" && LAB[labKey]?.(role);
    if (!lab) return json({ message: "비교 설정을 확인해주세요." }, 400);
    voice = lab.voice || voice;
    rate = lab.rate;
    style = lab.style || "";
  }
  if (!isAllowedText(text)) return json({ message: "사이트에 없는 문장이에요." }, 400);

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
      body: buildSsml(text, voice, rate, style),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return json({ message: "음성 서비스에 연결하지 못했어요." }, 502);
  }
  if (!res.ok) return json({ message: "음성을 만들지 못했어요.", status: res.status }, 502);
  const audio = await res.arrayBuffer();
  if (!audio.byteLength) return json({ message: "음성을 만들지 못했어요." }, 502);
  return new Response(audio, {
    status: 200,
    headers: {
      "Content-Type": "audio/mpeg",
      // 브라우저는 7일 보관
      "Cache-Control": "public, max-age=604800",
      // Netlify CDN은 1년 보관 (목소리를 바꾸면 app.js의 TTS_VERSION을 올려 주소를 바꾼다)
      "Netlify-CDN-Cache-Control": "public, durable, max-age=31536000",
      // CDN이 주소 뒤 ?text=... 를 무시하지 않고 문장마다 따로 저장하게 한다
      "Netlify-Vary": "query=text|voice|speed|v|lab",
    },
  });
}
