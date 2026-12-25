import { type SplitflapProps } from './Splitflap.js';
type Unused = 'loading' | 'loadingLength' | 'loadingWords' | 'loadingWordMs' | 'contentKey' | 'animateOnMount' | 'startingText' | 'cellWidth';
type Without<P, K extends PropertyKey> = P extends unknown ? Omit<P, K> : never;
export type SplitflapTextProps = Without<SplitflapProps, Unused> & {
    /** As on `<Text>`. Without it the text wraps, and one that needs several lines changes at once. */
    numberOfLines?: number;
};
/**
 * Plain text that turns when it changes: a `<Text>` all the time, and a board over it only while the
 * letters move. For screens with many words, any of which may change — a board for each would be
 * there for nothing. The new text takes its room at once, so its neighbours never move. It wraps as
 * any text; a board is one line, so a new text that takes several changes without a turn.
 */
export declare function SplitflapText({ text, style, allowFontScaling, maxFontSizeMultiplier, numberOfLines, accessibilityLabel, onTransitionEnd, ...props }: SplitflapTextProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=SplitflapText.d.ts.map