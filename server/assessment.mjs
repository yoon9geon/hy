const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
export async function handleApi(request, env = {}) {
  const path = new URL(request.url).pathname;
  const enabled = !!(
    env.AZURE_SPEECH_KEY &&
    (env.AZURE_SPEECH_REGION || env.AZURE_SPEECH_ENDPOINT)
  );
  if (path === "/api/config") return json({ assessmentEnabled: enabled });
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
    const result = await response.json();
    const best = result.NBest?.[0];
    if (!best) return json({ metrics: null, words: [], recognizedText: "" });
    const scores = best.PronunciationAssessment || best;
    return json({
      metrics: {
        accuracy: scores.AccuracyScore,
        fluency: scores.FluencyScore,
        prosody: scores.ProsodyScore,
      },
      recognizedText: best.Display || "",
      words: (best.Words || []).map((w) => ({
        word: w.Word,
        accuracy: w.AccuracyScore ?? w.PronunciationAssessment?.AccuracyScore,
      })),
    });
  } catch {
    return json({ message: "음성 평가 요청이 지연되었어요. 다시 시도해주세요." }, 502);
  } finally {
    clearTimeout(timeout);
  }
}
