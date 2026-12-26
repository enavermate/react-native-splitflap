export type Capitalizing = {
    /** A letter after a dot starts a word: «E.G.», as most browsers have it. */
    afterDot?: boolean;
    /** And one after a digit or an underscore, as iOS has it. */
    afterDigit?: boolean;
    upper?: (letter: string) => string;
};
/** The first letter of each word in capitals, the rest as it is. */
export declare function capitalize(text: string, { afterDot, afterDigit, upper, }?: Capitalizing): string;
//# sourceMappingURL=letterCase.d.ts.map