// 모델 음성(/api/tts) 검사. 실제 Azure 키 없이 가짜 응답으로 확인한다.
import test from "node:test";
import assert from "node:assert/strict";
import { handleTts, buildSsml, VOICE_CANDIDATES, TRIAL_SENTENCES } from "./tts.mjs";

const env = { AZURE_SPEECH_KEY: "test-key", AZURE_SPEECH_REGION: "koreacentral" };
const req = (text, voice = "ava", headers = { "sec-fetch-site": "same-origin" }) =>
  new Request(
    `https://example.netlify.app/api/tts?voice=${voice}&text=${encodeURIComponent(text)}`,
    { headers },
  );
const okFetch = async (url, opts) => {
  okFetch.last = { url, opts };
  return new Response(new Uint8Array([1, 2, 3]), { status: 200 });
};

test("후보 목소리는 모두 일반 Neural 음성(HD 아님)", () => {
  for (const v of Object.values(VOICE_CANDIDATES)) {
    assert.match(v.name, /^en-US-[A-Za-z]+Neural$/);
    assert.doesNotMatch(v.name, /HD|DragonHD/);
  }
});

test("시험 문장은 MP3로 돌아온다", async () => {
  const res = await handleTts(req(TRIAL_SENTENCES[0], "andrew"), env, okFetch);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "audio/mpeg");
  assert.match(okFetch.last.url, /^https:\/\/koreacentral\.tts\.speech\.microsoft\.com\//);
  assert.match(okFetch.last.opts.body, /en-US-AndrewNeural/);
});

test("목록 밖 문장, 없는 목소리, 다른 사이트 요청은 거절", async () => {
  assert.equal((await handleTts(req("Say anything you want."), env, okFetch)).status, 400);
  assert.equal((await handleTts(req(TRIAL_SENTENCES[0], "zira"), env, okFetch)).status, 400);
  const cross = req(TRIAL_SENTENCES[0], "ava", { "sec-fetch-site": "cross-site" });
  assert.equal((await handleTts(cross, env, okFetch)).status, 403);
  const noHeader = req(TRIAL_SENTENCES[0], "ava", {});
  assert.equal((await handleTts(noHeader, env, okFetch)).status, 403);
  const sameReferer = req(TRIAL_SENTENCES[0], "ava", {
    referer: "https://example.netlify.app/voice-test.html",
  });
  assert.equal((await handleTts(sameReferer, env, okFetch)).status, 200);
});

test("키가 없거나 Azure가 실패하면 오류로 돌려준다", async () => {
  assert.equal((await handleTts(req(TRIAL_SENTENCES[0]), {}, okFetch)).status, 503);
  const bad = async () => new Response("no", { status: 401 });
  assert.equal((await handleTts(req(TRIAL_SENTENCES[0]), env, bad)).status, 502);
  const boom = async () => {
    throw new Error("timeout");
  };
  assert.equal((await handleTts(req(TRIAL_SENTENCES[0]), env, boom)).status, 502);
});

test("SSML은 특수 문자를 안전하게 바꾼다", () => {
  assert.match(buildSsml(`a<b & "c"`, "en-US-AvaNeural"), /a&lt;b &amp; &quot;c&quot;/);
});
