"use strict";

import { useLayoutEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { isSplitflapNativeAvailable, ON_TEXT, Splitflap } from "./Splitflap.js";

// Omit over a union would lose which settings each transition takes.
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// What belongs to the letters; everything else in a style places the view around them.
const TEXT_STYLES = new Set(['color', 'fontFamily', 'fontSize', 'fontStyle', 'fontVariant', 'fontWeight', 'includeFontPadding', 'letterSpacing', 'lineHeight', 'textAlign', 'textAlignVertical', 'textDecorationColor', 'textDecorationLine', 'textDecorationStyle', 'textShadowColor', 'textShadowOffset', 'textShadowRadius', 'textTransform', 'userSelect', 'verticalAlign', 'writingDirection']);
function splitStyle(style) {
  const entries = Object.entries(StyleSheet.flatten(style) ?? {});
  const pick = ofText => Object.fromEntries(entries.filter(([name]) => TEXT_STYLES.has(name) === ofText));
  return {
    text: pick(true),
    box: pick(false)
  };
}

/** Read at once: with the New Architecture a view answers `measure` before it returns. */
function heightOf(view) {
  let taken = 0;
  view?.measure((_x, _y, _width, height) => {
    taken = height;
  });
  return taken;
}
const HELD = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end'
};

/**
 * Plain text that turns when it changes: a `<Text>` all the time, and a board over it only while the
 * letters move. For screens with many words, any of which may change — a board for each would be
 * there for nothing. The new text takes its room at once, so its neighbours never move. It wraps as
 * any text; a board is one line, so a new text that takes several changes without a turn.
 */
export function SplitflapText({
  text,
  style,
  allowFontScaling,
  maxFontSizeMultiplier,
  numberOfLines,
  accessibilityLabel,
  onTransitionEnd,
  ...props
}) {
  const [turn, setTurn] = useState({
    shown: text,
    from: null
  });
  const turns = props.reduceMotion !== 'always' && isSplitflapNativeAvailable();
  let {
    from
  } = turn;
  if (turn.shown !== text) {
    // While rendering, so the plain text never shows the new word before the board covers it.
    from = turns ? from ?? turn.shown : null;
    setTurn({
      shown: text,
      from
    });
  }
  const textRef = useRef(null);
  const stageRef = useRef(null);
  // Before the first frame: the text is laid out by now, and the board's stage is one line high.
  useLayoutEffect(() => {
    if (from === null) return;
    const taken = heightOf(textRef.current);
    const line = heightOf(stageRef.current);
    if (line <= 0 || taken < line * 1.5) return;
    setTurn(now => now.shown === text ? {
      ...now,
      from: null
    } : now);
    onTransitionEnd?.({
      text,
      interrupted: false
    });
    // The change is the text's, not the handler's.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, text]);
  const styles = splitStyle(style);
  // With the default tabular digits a board's numbers would not stand on the text's own.
  const letters = {
    fontVariant: ['tabular-nums'],
    ...styles.text
  };
  const align = styles.text.textAlign;
  const held = align === 'center' || align === 'right' ? align : 'left';
  const {
    transition,
    surfaceColor,
    direction,
    duration,
    stagger,
    maxTotalStagger,
    staggerOrder,
    alphabet,
    seed,
    reduceMotion,
    onTransitionStart,
    ...viewProps
  } = props;
  // A board a rounded pixel short of its text would end in "…".
  const extra = 1;
  const room = {
    left: held === 'left' ? 0 : -extra,
    right: held === 'right' ? 0 : -extra
  };
  const board = {
    transition,
    surfaceColor,
    cellWidth: ON_TEXT,
    direction,
    duration,
    stagger,
    maxTotalStagger,
    staggerOrder,
    alphabet,
    seed,
    reduceMotion,
    onTransitionStart,
    text,
    startingText: from ?? undefined,
    allowFontScaling,
    maxFontSizeMultiplier,
    accessibilityLabel
  };
  return /*#__PURE__*/_jsxs(View, {
    ...viewProps,
    style: styles.box,
    children: [/*#__PURE__*/_jsx(Text, {
      ref: textRef,
      numberOfLines: numberOfLines,
      allowFontScaling: allowFontScaling,
      maxFontSizeMultiplier: maxFontSizeMultiplier,
      accessibilityLabel: accessibilityLabel
      // The board speaks for the text while it is there.
      ,
      accessibilityElementsHidden: from !== null,
      importantForAccessibility: from === null ? 'auto' : 'no',
      style: from === null ? letters : [letters, hidden.text],
      children: text
    }), from !== null && /*#__PURE__*/_jsx(View, {
      ref: stageRef,
      pointerEvents: "none",
      style: [hidden.stage, room, {
        alignItems: HELD[held]
      }],
      children: /*#__PURE__*/_jsx(Splitflap, {
        ...board,
        style: letters,
        onTransitionEnd: event => {
          if (!event.interrupted) {
            setTurn(now => now.shown === event.text ? {
              ...now,
              from: null
            } : now);
          }
          onTransitionEnd?.(event);
        }
      })
    })]
  });
}
const hidden = StyleSheet.create({
  text: {
    opacity: 0
  },
  // A longer word leaving would lie over the neighbours, so it is cut at the new one's room.
  stage: {
    position: 'absolute',
    top: 0,
    overflow: 'hidden'
  }
});
//# sourceMappingURL=SplitflapText.js.map