"use strict";

import { Platform } from 'react-native';
import { capitalize } from "./planner/letterCase.js";

/** iOS capitalizes and leaves a word that begins with a digit small; the rest of a word is small too. */
function capitalizeIos(text) {
  return text.split(' ').map(word => {
    const small = word.toLowerCase();
    return /^\d/.test(word) ? small : capitalize(small, {
      afterDot: true,
      afterDigit: true
    });
  }).join(' ');
}

/**
 * The letters a `<Text>` with this `textTransform` shows. Each platform has its own rules — Android
 * follows the device's language, iOS does not — and a board stands beside, or over, such a `<Text>`.
 */
export function applyTextTransform(text, transform) {
  const ios = Platform.OS === 'ios';
  switch (transform) {
    case 'uppercase':
      return ios ? text.toUpperCase() : text.toLocaleUpperCase();
    case 'lowercase':
      return ios ? text.toLowerCase() : text.toLocaleLowerCase();
    case 'capitalize':
      return ios ? capitalizeIos(text) : capitalize(text);
    default:
      return text;
  }
}
//# sourceMappingURL=textTransform.js.map