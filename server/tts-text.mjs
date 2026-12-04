// 모델 음성 허용 목록에서 쓰는 문장 규칙. 서버(/api/tts)와 목록 만드는 스크립트가 같이 쓴다.

// 영어 문장으로 볼 글: 알파벳·숫자·공백·문장부호만, 300자 이하, 알파벳 하나 이상
export const looksEnglish = (s) =>
  typeof s === "string" &&
  s.length <= 300 &&
  /[A-Za-z]/.test(s) &&
  /^[A-Za-z0-9 .,?!'’\-:;"]+$/.test(s);

// 문장 단위로 자른다. "Oh, coconut milk? Do you want..."처럼 이어 읽는 글도 문장마다 확인하려고.
export const splitSentences = (text) =>
  String(text)
    .split(/(?<=[.?!])\s+/)
    .map(normalize)
    .filter(Boolean);

// 대소문자와 문장부호는 비교할 때 무시한다 (소리를 만들 때는 원래 글을 그대로 쓴다).
export function normalize(s) {
  return String(s)
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
