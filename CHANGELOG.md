# Changelog

## [0.7.1](https://github.com/enavermate/react-native-splitflap/compare/v0.7.0...v0.7.1) — 2026-12-29

### Fixed

- A `Splitflap` in a row with `alignItems: 'baseline'` stands on the line of the `<Text>` beside it,
  whatever its size, `lineHeight`, padding and border; its bottom edge used to stand there
- Random loading words turn without a pause: they stood still for a moment at the end of every eighth
  word, and after that the real text could land from a letter that was not on screen

## [0.7.0](https://github.com/enavermate/react-native-splitflap/compare/v0.6.0...v0.7.0) — 2026-12-26

### Added

- `textTransform` in `style`: the board draws its letters in that case, by the rules a `<Text>` follows
  on each platform, and so does `SplitflapText`. The starting text and the loading words follow it too.
  Events and screen readers keep the text you gave. A `textTransform` that a board already had in its
  `style` did nothing before and now works

### Fixed

- iOS: loading words go on after the app was in the background or its screen was covered by another;
  they used to stand still
- `padding` and `borderWidth` in `style` move the letters in, as they do in a `<Text>`
- Android: the borders and rounded corners of `style` are drawn; only their room was left
- iOS: a system colour (`PlatformColor`, `DynamicColorIOS`) follows a switch to the dark appearance
- Loading words go on when the font or the colour changes while they play
- A new font, colour or width no longer reports a transition; a turn it cuts short reports its end
- iOS: setting up the turn of a long line takes time by its length, no longer by the square of it,
  and letters hundreds of points tall never need an image larger than a layer can show
- An unknown `transition` or `staggerOrder` from plain JavaScript falls back to the default instead of
  throwing

## [0.6.0](https://github.com/enavermate/react-native-splitflap/compare/v0.5.3...v0.6.0) — 2026-12-25

### Added

- `SplitflapText`: a plain `<Text>` with a board over it only while it changes, for screens with many
  words. The new text takes its room at once, so its neighbours never move, and every
  letter turns in its own place: nothing shifts when the turn starts or ends. It wraps like a `<Text>`;
  a new text that takes several lines changes at once
- `startingText`: the text the first show turns from, instead of an empty board; `textAlign` in
  `style` says where a text of another width is held
- `loadingWords` and `loadingWordMs`: your own words while `loading`, each turning into the next, and
  the pace of the loading words
- `maxTotalStagger`: a long change takes a shorter `stagger`, so it settles about as soon as a short one
- `allowFontScaling` and `maxFontSizeMultiplier`, as on `<Text>`
- Checked on Expo SDK 58 (React Native 0.88)

### Changed

- `flip`, `scramble` and `uniform` cells take their new width while the letters turn; nothing moves
  sideways once they have stopped

### Fixed

- Loading words shorter than the text on the board show too, instead of the text standing still
- Random loading words with `reel` and `roll` show from the first word, instead of an empty board that
  widened over the whole loop
- iOS: `reel` and `roll` keep the font's kerning, as on Android: «Tomate» no longer stands 2 pt wider
  than its `<Text>`
- iOS: at rest the tops of accents and the bottoms of letters like «g» no longer stay faded; a settled
  board looks exactly like a `<Text>`, and costs less to draw
- Android: a board that shows its first text at once is no longer blank for its first frame
- Android: transition events no longer go through an API React Native has deprecated

## [0.5.3](https://github.com/enavermate/react-native-splitflap/compare/v0.5.2...v0.5.3) — 2026-10-05

### ⚠️ Breaking

- cellWidth is natural or uniform

## [0.5.2](https://github.com/enavermate/react-native-splitflap/compare/v0.5.0...v0.5.2) — 2026-10-04

- Maintenance only: nothing a consumer of the package sees changed

## [0.5.0] — 2026-10-04

### Added

- `<Splitflap>`: departure-board text played natively — Core Animation on iOS, a frame-driven
  Canvas on Android. Requires the New Architecture
- Four transitions: `flip`, `reel` (default), `roll` and `scramble`
- Cell width modes: `natural`, `stable`, `tiered` and `uniform`; tabular digits by default. Each
  transition defaults to its best: `natural` for `reel` and `roll`, `tiered` for `flip` and
  `scramble`, which do not accept `natural`
- Direction for `reel` and `roll`: `random` (default), `auto`, `up` and `down`
- `surfaceColor`, required by the types wherever the transition can be `flip`
- `animateOnMount`, `contentKey`, `loading`, `loadingLength` (a number of cells or a `{ min, max }`
  range), `reduceMotion`, `seed`
- `onTransitionStart` and `onTransitionEnd`
- Alphabets by script, not by language: Latin, Cyrillic, Greek, Armenian, Georgian, the Indic and
  Southeast Asian scripts, the kana and many numeral systems, or a custom alphabet. A word travels
  through its script's core and only the extra letters it contains. Any other character changes in
  one step, so no script can break a board
- One cell per character as a reader sees it: flags, skin tones, ZWJ families, keycaps, combining
  accents and Indic or Thai syllables stay whole
