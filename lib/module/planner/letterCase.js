"use strict";

/** What stands between words. An apostrophe, a dot and an underscore inside a word do not. */
const BREAK = /[\s!-&(-\-/:-@[-^`{-\u00a9\u00ab\u00ac\u00ae-\u00b4\u00b6-\u00b9\u00bb-\u00bf\u00d7\u00f7\u2000-\u200b\u2010-\u2018\u201a-\u206f\u20a0-\u2bff\u3000-\u9fff]/;
const isCased = ch => ch.toLowerCase() !== ch.toUpperCase();
/** The first letter of each word in capitals, the rest as it is. */
export function capitalize(text, {
  afterDot = false,
  afterDigit = false,
  upper = letter => letter.toUpperCase()
} = {}) {
  let out = '';
  let inWord = false;
  for (const ch of Array.from(text)) {
    if (isCased(ch)) {
      out += inWord ? ch : upper(ch);
      inWord = true;
      continue;
    }
    out += ch;
    if (ch === "'" || ch === '\u2019' || ch === '.' && !afterDot) continue;
    inWord = ch !== '.' && !BREAK.test(ch) && (ch.codePointAt(0) ?? 0) < 0x1f000 && !(afterDigit && /[\d_]/.test(ch));
  }
  return out;
}
//# sourceMappingURL=letterCase.js.map