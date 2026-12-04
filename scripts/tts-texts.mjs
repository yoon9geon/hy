// 모델 음성 허용 목록(server/tts-texts.mjs)을 만든다. npm run format이 자동으로 실행한다.
// 서버 함수가 실행 중에 public/app.js를 읽으면 Netlify에서는 그 파일이 함수에 들어가 있지 않을 수
// 있어서, 사이트에 있는 영어 문장을 미리 뽑아 파일로 저장하고 서버가 import한다.
//
// 뽑는 곳
//   public/app.js: const lessons(예문·퀴즈), const ipaData(발음 사전), const clips(쇼츠 대사·되묻기)
//                  + 그 밖에 코드에 직접 쓴 영어 문장 (예: "Sorry, what?")
//   server/feedback-lessons.mjs: practiceList, 문항 은행(bank), shorts
//
// 사용: node scripts/tts-texts.mjs          → 파일을 새로 씀
//       node scripts/tts-texts.mjs --check  → 파일이 최신이 아니면 실패
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { looksEnglish, splitSentences } from "../server/tts-text.mjs";
import { feedbackLessons } from "../server/feedback-lessons.mjs";

const root = new URL("..", import.meta.url);
const OUT = fileURLToPath(new URL("server/tts-texts.mjs", root));

// app.js의 `const 이름 = [ ... ]` 배열을 글자 그대로 잘라 와서 값으로 만든다.
function grabArray(src, name) {
  const start = src.indexOf(`const ${name} = [`);
  if (start < 0) throw new Error(`public/app.js에서 const ${name}을 찾지 못했어요.`);
  let i = src.indexOf("[", start);
  const from = i;
  let depth = 0;
  let quote = null;
  for (; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") quote = c;
    else if (c === "/" && src[i + 1] === "/") i = src.indexOf("\n", i);
    else if (c === "[") depth++;
    else if (c === "]" && --depth === 0) break;
  }
  return new Function(`return ${src.slice(from, i + 1)}`)();
}

function walk(value, out) {
  if (typeof value === "string") {
    if (looksEnglish(value)) out.push(value);
  } else if (Array.isArray(value)) value.forEach((v) => walk(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => walk(v, out));
}

// 코드 안에 직접 쓴 문자열 가운데 영어 문장처럼 보이는 것 (공백이 있거나 문장부호로 끝남)
function literals(src) {
  const out = [];
  const re = /"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'/g;
  for (const m of src.matchAll(re)) {
    const s = (m[1] ?? m[2]).replace(/\\(.)/g, "$1");
    if (looksEnglish(s) && /\s|[.?!]$/.test(s)) out.push(s);
  }
  return out;
}

export function buildList() {
  const app = readFileSync(new URL("public/app.js", root), "utf8");
  const texts = [];
  for (const name of ["lessons", "ipaData", "clips"]) walk(grabArray(app, name), texts);
  texts.push(...literals(app));
  walk(feedbackLessons, texts);
  const sentences = [...new Set(texts.flatMap(splitSentences))].sort();
  return { note: "자동 생성 파일. 직접 고치지 말고 npm run format을 실행하세요.", sentences };
}

export const listSource = () =>
  `// ${buildList().note}\nexport default ${JSON.stringify(buildList(), null, 2)};\n`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const next = listSource();
  if (process.argv.includes("--check")) {
    let now = "";
    try {
      now = readFileSync(OUT, "utf8");
    } catch {}
    if (now !== next) {
      console.error("server/tts-texts.mjs이 최신이 아니에요. npm run format을 실행하세요.");
      process.exit(1);
    }
  } else {
    writeFileSync(OUT, next);
    console.log(`모델 음성 허용 목록: ${buildList().sentences.length}문장`);
  }
}
