// Learning pace presets: the two ways to learn offered on first run (the pace
// picker) and at the top of the settings sheet. A preset sets what you hear,
// the pauses, the repeats, the pronunciation line and the rewind loop in one
// go. It never touches pronunciation speed (Slow / Normal / Fast): that stays
// whatever the user has set, in both modes.

export type Pace = 'speedrun' | 'slow'

// What `settings.pace` holds once the user has been asked: a preset they
// picked, or 'custom' when they skipped the question. Unset means they've
// never been asked, which is what lets the first-run picker show.
export type SavedPace = Pace | 'custom'

export interface PaceSettings {
  autoPlay: boolean
  playTargetOnly: boolean
  pauseBetweenTranslations: number
  pauseForNextWord: number
  repeatTargetLanguage: number
  repeatMainLanguage: number
  showPhonetics: boolean
  rewindEnabled: boolean
  rewindAfterWords: number
}

export const PACE_PRESETS: Record<Pace, PaceSettings> = {
  // The language they're learning only, at the shortest pauses the sliders allow.
  speedrun: {
    autoPlay: true,
    playTargetOnly: true,
    pauseBetweenTranslations: 0.2,
    pauseForNextWord: 0.2,
    repeatTargetLanguage: 1,
    repeatMainLanguage: 1,
    showPhonetics: false,
    rewindEnabled: false,
    rewindAfterWords: 5,
  },
  // Both languages, room to repeat after each word, every word twice, the
  // pronunciation shown, and a look back over the last five words.
  slow: {
    autoPlay: true,
    playTargetOnly: false,
    pauseBetweenTranslations: 1.5,
    pauseForNextWord: 2,
    repeatTargetLanguage: 2,
    repeatMainLanguage: 1,
    showPhonetics: true,
    rewindEnabled: true,
    rewindAfterWords: 5,
  },
}

export const PACES: Pace[] = ['speedrun', 'slow']

// Which preset the settings match right now, or 'custom' once any of them
// has been changed by hand. Worked out from the values rather than stored,
// so moving a slider back puts the preset back too.
export function paceOf(s: Partial<PaceSettings>): Pace | 'custom' {
  for (const pace of PACES) {
    const p = PACE_PRESETS[pace]
    const same =
      s.autoPlay === p.autoPlay &&
      s.playTargetOnly === p.playTargetOnly &&
      s.pauseBetweenTranslations === p.pauseBetweenTranslations &&
      s.pauseForNextWord === p.pauseForNextWord &&
      s.repeatTargetLanguage === p.repeatTargetLanguage &&
      // Their main language is never heard in a target-only preset, so its
      // repeat count doesn't matter there.
      (p.playTargetOnly || s.repeatMainLanguage === p.repeatMainLanguage) &&
      s.showPhonetics === p.showPhonetics &&
      s.rewindEnabled === p.rewindEnabled &&
      (!p.rewindEnabled || s.rewindAfterWords === p.rewindAfterWords)
    if (same) return pace
  }
  return 'custom'
}
