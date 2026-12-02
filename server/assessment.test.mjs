// Azure 결과 정리 검사. 실제 Azure 키 없이 가짜 응답으로 확인한다.
// 실행: npm run check (또는 node --test server/)
import test from "node:test";
import assert from "node:assert/strict";
import { handleApi, summarizeAssessment } from "./assessment.mjs";

// Azure 짧은 녹음 REST 응답 모양을 줄여서 흉내 낸 것 ("pick it up", 끊김 1곳)
const azureSample = {
  RecognitionStatus: "Success",
  NBest: [
    {
      Display: "Pick it up.",
      AccuracyScore: 72,
      FluencyScore: 64,
      ProsodyScore: 61,
      CompletenessScore: 100,
      PronScore: 68.4,
      Words: [
        {
          Word: "pick",
          Offset: 5000000,
          Duration: 3000000,
          PronunciationAssessment: { AccuracyScore: 90, ErrorType: "None" },
          Syllables: [
            {
              Syllable: "pɪk",
              Grapheme: "pick",
              PronunciationAssessment: { AccuracyScore: 90 },
              Offset: 5000000,
              Duration: 3000000,
            },
          ],
          Phonemes: [
            {
              Phoneme: "p",
              PronunciationAssessment: {
                AccuracyScore: 95,
                NBestPhonemes: [{ Phoneme: "p", Score: 100 }],
              },
              Offset: 5000000,
              Duration: 800000,
            },
          ],
        },
        {
          Word: "it",
          Offset: 12000000,
          Duration: 1500000,
          PronunciationAssessment: {
            AccuracyScore: 62,
            ErrorType: "UnexpectedBreak",
            Feedback: {
              Prosody: {
                Break: {
                  ErrorTypes: ["UnexpectedBreak"],
                  UnexpectedBreak: { Confidence: 0.92 },
                  MissingBreak: { Confidence: 0.01 },
                  BreakLength: 4000000,
                },
                Intonation: { ErrorTypes: [], Monotone: { SyllablePitchDeltaConfidence: 0.4 } },
              },
            },
          },
          Phonemes: [
            {
              Phoneme: "ɪ",
              PronunciationAssessment: {
                AccuracyScore: 55,
                NBestPhonemes: [
                  { Phoneme: "iː", Score: 80 },
                  { Phoneme: "ɪ", Score: 40 },
                ],
              },
              Offset: 12000000,
              Duration: 700000,
            },
          ],
        },
        {
          Word: "up",
          PronunciationAssessment: { AccuracyScore: 0, ErrorType: "Omission" },
        },
      ],
    },
  ],
};

test("전체 점수 5가지를 돌려준다", () => {
  const r = summarizeAssessment(azureSample);
  assert.deepEqual(r.metrics, {
    accuracy: 72,
    fluency: 64,
    prosody: 61,
    completeness: 100,
    pronunciation: 68.4,
  });
  assert.equal(r.recognizedText, "Pick it up.");
});

test("기존 화면이 쓰는 word, accuracy 이름은 그대로다", () => {
  const r = summarizeAssessment(azureSample);
  assert.deepEqual(
    r.words.map((w) => [w.word, w.accuracy]),
    [
      ["pick", 90],
      ["it", 62],
      ["up", 0],
    ],
  );
});

test("오류 종류, 시작 시점·길이(ms), 음절, 음소, 들린 소리 후보", () => {
  const [pick, it, up] = summarizeAssessment(azureSample).words;
  assert.equal(pick.errorType, "None");
  assert.equal(up.errorType, "Omission");
  assert.equal(pick.offsetMs, 500);
  assert.equal(pick.durationMs, 300);
  assert.equal(up.offsetMs, null);
  assert.deepEqual(pick.syllables, [
    { syllable: "pɪk", grapheme: "pick", accuracy: 90, offsetMs: 500, durationMs: 300 },
  ]);
  assert.equal(it.phonemes[0].phoneme, "ɪ");
  assert.equal(it.phonemes[0].accuracy, 55);
  assert.deepEqual(it.phonemes[0].heard[0], { phoneme: "iː", score: 80 });
});

test("끊김과 억양 정보 (None은 빼고)", () => {
  const [pick, it] = summarizeAssessment(azureSample).words;
  assert.deepEqual(it.break, {
    errorTypes: ["UnexpectedBreak"],
    unexpectedConfidence: 0.92,
    missingConfidence: 0.01,
    lengthMs: 400,
  });
  assert.deepEqual(it.intonation, { errorTypes: [], monotoneConfidence: 0.4 });
  assert.deepEqual(pick.break.errorTypes, []);
});

test("점수가 단어에 바로 붙은 옛 형식도 읽는다", () => {
  const r = summarizeAssessment({
    NBest: [{ AccuracyScore: 50, Words: [{ Word: "seat", AccuracyScore: 48, ErrorType: "None" }] }],
  });
  assert.equal(r.metrics.accuracy, 50);
  assert.equal(r.metrics.fluency, null);
  assert.equal(r.words[0].accuracy, 48);
  assert.deepEqual(r.words[0].phonemes, []);
});

test("인식 결과가 없으면 빈 결과", () => {
  assert.deepEqual(summarizeAssessment({ RecognitionStatus: "NoMatch" }), {
    metrics: null,
    words: [],
    recognizedText: "",
  });
});

test("/api/assess가 IPA와 들린 소리 후보를 요청하고 정리한 결과를 돌려준다", async () => {
  const wav = new Uint8Array(64);
  wav.set(new TextEncoder().encode("RIFF"), 0);
  wav.set(new TextEncoder().encode("WAVE"), 8);
  let sentOptions;
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    sentOptions = JSON.parse(atob(init.headers["Pronunciation-Assessment"]));
    return new Response(JSON.stringify(azureSample), { status: 200 });
  };
  try {
    const res = await handleApi(
      new Request("https://example.test/api/assess", {
        method: "POST",
        headers: { "X-Reference-Text": "Pick it up." },
        body: wav,
      }),
      { AZURE_SPEECH_KEY: "test-only", AZURE_SPEECH_REGION: "koreacentral" },
    );
    assert.equal(res.status, 200);
    assert.equal(sentOptions.PhonemeAlphabet, "IPA");
    assert.equal(sentOptions.NBestPhonemeCount, 5);
    const body = await res.json();
    assert.equal(body.words[1].errorType, "UnexpectedBreak");
  } finally {
    globalThis.fetch = realFetch;
  }
});
