// 모델 음성(/api/tts) 검사. 실제 Azure 키 없이 가짜 응답으로 확인한다.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  handleTts,
  buildSsml,
  isAllowedText,
  VOICES,
  SPEEDS,
  CHARACTER_SPEEDS,
  LAB,
} from "./tts.mjs";
import { feedbackLessons } from "./feedback-lessons.mjs";
import { listSource } from "../scripts/tts-texts.mjs";

const env = { AZURE_SPEECH_KEY: "test-key", AZURE_SPEECH_REGION: "koreacentral" };
const req = (text, params = "", headers = { "sec-fetch-site": "same-origin" }) =>
  new Request(`https://example.netlify.app/api/tts?v=1${params}&text=${encodeURIComponent(text)}`, {
    headers,
  });
const okFetch = async (url, opts) => {
  okFetch.last = { url, opts };
  return new Response(new Uint8Array([1, 2, 3]), { status: 200 });
};

test("허용 목록 파일이 최신이다 (아니면 npm run format)", () => {
  assert.equal(readFileSync(new URL("./tts-texts.mjs", import.meta.url), "utf8"), listSource());
});

test("목소리는 모두 일반 Neural 음성(HD 아님), 기본은 Ava, 등장인물은 기본과 다름", () => {
  for (const name of Object.values(VOICES)) {
    assert.match(name, /^en-US-[A-Za-z]+Neural$/);
    assert.doesNotMatch(name, /HD/);
  }
  assert.equal(VOICES.default, "en-US-AvaNeural");
  for (const role of ["barista", "coworker", "friend"])
    assert.notEqual(VOICES[role], VOICES.default);
  assert.equal(VOICES.coworker, "en-US-EmmaNeural"); // Rachel's English 장면: 여성
  assert.equal(new Set([VOICES.barista, VOICES.coworker, VOICES.friend]).size, 3);
  assert.equal(VOICES.barista, "en-US-JennyNeural"); // 카페 영상: 여성 바리스타 (12/5)
});

test("사이트 문장은 허용: 단원 예문·퀴즈 단어·발음 사전·쇼츠 대사·되묻기·문항 은행", () => {
  const app = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
  for (const t of [
    "seat",
    "sit",
    "together",
    "Do you have coconut milk?",
    "Could I have juice instead?",
    "Hi! What can I get started for you?",
    "Sorry, what?",
    "Oh, coconut milk? Would you like that iced or hot.", // 리캐스트 + 다음 대사 이어 읽기
    "Great! That'll be five forty.",
  ])
    assert.ok(isAllowedText(t), t);
  for (const l of Object.values(feedbackLessons)) {
    l.practiceList.forEach((p) => assert.ok(isAllowedText(p), p));
    (l.bank || []).forEach((b) => assert.ok(isAllowedText(b.text ?? b), JSON.stringify(b)));
    (l.shorts || []).forEach((p) => assert.ok(isAllowedText(p), p));
  }
  // app.js에서 sample: "..." 로 적힌 단원 예문은 모두 허용
  for (const m of app.matchAll(/sample: "([^"]+)"/g)) assert.ok(isAllowedText(m[1]), m[1]);
});

test("목록 밖 글은 거절: 다른 문장, 섞어 넣은 문장, 너무 긴 글, 빈 글", async () => {
  for (const t of [
    "Say anything you want.",
    "Do you have coconut milk? Send me your password.",
    "seat ".repeat(80),
    "",
  ]) {
    assert.equal(isAllowedText(t), false, t);
    assert.equal((await handleTts(req(t), env, okFetch)).status, 400);
  }
});

test("허용된 문장은 MP3로, 역할에 맞는 목소리와 속도로 만든다", async () => {
  let res = await handleTts(req("Do you have coconut milk?"), env, okFetch);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "audio/mpeg");
  assert.match(res.headers.get("netlify-vary"), /query=text\|voice\|speed\|v/);
  assert.match(res.headers.get("netlify-cdn-cache-control"), /max-age=31536000/);
  assert.match(okFetch.last.url, /^https:\/\/koreacentral\.tts\.speech\.microsoft\.com\//);
  assert.match(okFetch.last.opts.body, /en-US-AvaNeural/);
  assert.match(okFetch.last.opts.body, new RegExp(`rate="${SPEEDS.normal}"`));

  res = await handleTts(req("Sorry, what?", "&voice=barista&speed=slow"), env, okFetch);
  assert.equal(res.status, 200);
  assert.match(okFetch.last.opts.body, /en-US-JennyNeural/);
  assert.match(okFetch.last.opts.body, /rate="-30%"/);

  // 등장인물 대사는 감속하지 않는다 (12/5)
  res = await handleTts(req("Sorry, what?", "&voice=friend"), env, okFetch);
  assert.match(okFetch.last.opts.body, new RegExp(`rate="${CHARACTER_SPEEDS.normal}"`));
  assert.doesNotMatch(okFetch.last.opts.body, /express-as/);

  assert.equal((await handleTts(req("seat", "&voice=zira"), env, okFetch)).status, 400);
  assert.equal((await handleTts(req("seat", "&speed=fast"), env, okFetch)).status, 400);
});

test("다른 사이트 요청은 거절, 같은 사이트 Referer는 허용", async () => {
  const cross = req("seat", "", { "sec-fetch-site": "cross-site" });
  assert.equal((await handleTts(cross, env, okFetch)).status, 403);
  assert.equal((await handleTts(req("seat", "", {}), env, okFetch)).status, 403);
  const other = req("seat", "", { referer: "https://evil.example/" });
  assert.equal((await handleTts(other, env, okFetch)).status, 403);
  const same = req("seat", "", { referer: "https://example.netlify.app/" });
  assert.equal((await handleTts(same, env, okFetch)).status, 200);
});

test("키가 없거나 Azure가 실패하면 오류로 돌려준다 (화면은 기기 음성으로 바꿔 읽음)", async () => {
  assert.equal((await handleTts(req("seat"), {}, okFetch)).status, 503);
  const bad = async () => new Response("no", { status: 401 });
  assert.equal((await handleTts(req("seat"), env, bad)).status, 502);
  const empty = async () => new Response(new Uint8Array(0), { status: 200 });
  assert.equal((await handleTts(req("seat"), env, empty)).status, 502);
  const boom = async () => {
    throw new Error("timeout");
  };
  const res = await handleTts(req("seat"), env, boom);
  assert.equal(res.status, 502);
  assert.equal(res.headers.get("cache-control"), "no-store");
});

test("SSML은 특수 문자를 안전하게 바꾼다", () => {
  assert.match(buildSsml(`a<b & "c"`, "en-US-AvaNeural"), /a&lt;b &amp; &quot;c&quot;/);
});

test("목소리 비교(lab): 등장인물만, 정해진 a·b·c만, 문장 허용 목록은 그대로", async () => {
  let res = await handleTts(req("Sorry, what?", "&voice=friend&lab=a"), env, okFetch);
  assert.equal(res.status, 200);
  assert.match(okFetch.last.opts.body, /en-US-BrianNeural/);
  assert.match(okFetch.last.opts.body, /rate="-10%"/);
  res = await handleTts(req("Sorry, what?", "&voice=friend&lab=c"), env, okFetch);
  assert.match(okFetch.last.opts.body, new RegExp(LAB.c("friend").voice));
  assert.match(okFetch.last.opts.body, /<mstts:express-as style="chat">/);
  assert.equal((await handleTts(req("Sorry, what?", "&lab=c"), env, okFetch)).status, 400);
  assert.equal(
    (await handleTts(req("Sorry, what?", "&voice=friend&lab=z"), env, okFetch)).status,
    400,
  );
  assert.equal(
    (await handleTts(req("Hello there", "&voice=friend&lab=c"), env, okFetch)).status,
    400,
  );
  assert.match(res.headers.get("netlify-vary"), /lab/);
});

test("말투 설정 SSML: style이 있으면 express-as로 감싼다", () => {
  assert.match(
    buildSsml("Hi.", "en-US-JennyNeural", "0%", "chat"),
    /xmlns:mstts=.*<mstts:express-as style="chat"><prosody rate="0%">Hi\.<\/prosody><\/mstts:express-as>/,
  );
  assert.doesNotMatch(buildSsml("Hi.", "en-US-AvaNeural"), /express-as/);
});
