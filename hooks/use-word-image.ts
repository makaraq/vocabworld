import { useEffect, useState } from 'react'
import { getWordImageUrl } from '@/lib/word-images'
import { getCachedWordImageSrc, loadWordImage } from '@/lib/offline/word-image-cache'
import { whenQuiet } from '@/lib/quiet-window'

// The src to show for a word's flashcard art, or null while there is none yet
// (the card leaves the space blank rather than showing a spinner).
// A stored copy is used when there is one. Otherwise, online, the image loads
// straight from the network and is stored in the background; the src isn't
// swapped to the stored copy afterwards, so the image never flickers.
//
// `wait`: for a card nobody sees yet (the one under the top card). Unless its
// art is already in hand, it takes no src until a topic opening has played
// (lib/quiet-window.ts), so it isn't downloaded and decoded alongside the
// card that is growing on screen. It gets one at once if it comes to the top.
export function useWordImage(wordId: number | null, wait = false): string | null {
  const pick = (waiting: boolean) => {
    if (wordId == null) return null
    const cached = getCachedWordImageSrc(wordId)
    if (cached) return cached
    if (waiting) return null
    const online = typeof navigator === 'undefined' || navigator.onLine !== false
    return online ? getWordImageUrl(wordId) : null
  }
  const [state, setState] = useState(() => ({ wordId, src: pick(wait) }))
  const held = state.wordId === wordId && (state.src !== null || wait)
  const src = held ? state.src : pick(wait)

  useEffect(() => {
    if (wordId == null || !getWordImageUrl(wordId)) return
    let live = true
    setState(prev => (prev.wordId === wordId && (prev.src !== null || wait) ? prev : { wordId, src: pick(wait) }))
    loadWordImage(wordId).then(stored => {
      if (!live || !stored) return
      setState(prev => (prev.wordId === wordId && prev.src ? prev : { wordId, src: stored }))
    })
    if (wait) {
      whenQuiet().then(() => {
        if (!live) return
        setState(prev => (prev.wordId === wordId && prev.src ? prev : { wordId, src: pick(false) }))
      })
    }
    return () => { live = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordId, wait])

  return src
}
