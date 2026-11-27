'use client'

// First-run question, between choosing the language to learn and the topic
// tour: Speedrun or take it slow. One tap picks and moves on; Skip keeps the
// settings as they are. Neither preset touches pronunciation speed (lib/pace.ts).

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Icon } from '@iconify/react'
import { haptic } from '@/lib/haptics'
import { useT } from '@/components/providers/translation-provider'
import type { UiKey } from '@/lib/i18n/ui-strings'
import { MORPH_CALM, fadeOutFromNow, fadeParts } from '@/lib/morph-modal'
import { PACES, type Pace } from '@/lib/pace'
import { CardGuide, cardGuideHeight, GUIDE_AVATAR, GUIDE_FRAMES } from './guide-character'

interface Props {
  open: boolean
  onPick: (pace: Pace) => void
  onSkip: () => void
}

const PACE_ICON: Record<Pace, string> = {
  speedrun: 'solar:bolt-bold',
  slow: 'solar:tea-cup-bold',
}

const PACE_TEXT = {
  speedrun: { title: 'pace.speedrun.title', desc: 'pace.speedrun.desc' },
  slow: { title: 'pace.slow.title', desc: 'pace.slow.desc' },
} as const satisfies Record<Pace, { title: UiKey; desc: UiKey }>

// Long enough to see the tick land before it goes.
const PICKED_HOLD_MS = 280

export function PacePicker({ open, onPick, onSkip }: Props) {
  const { t } = useT()
  const [mounted, setMounted] = useState(false)
  const [picked, setPicked] = useState<Pace | null>(null)
  const [leaving, setLeaving] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  useEffect(() => {
    if (!open) return
    setPicked(null)
    setLeaving(false)
    for (const src of GUIDE_FRAMES) new Image().src = src
  }, [open])

  // Fades out the way the app's glass does (each part its own look), then hands over.
  const leave = (then: () => void) => {
    setLeaving(true)
    const root = rootRef.current
    if (!root) return then()
    const fades = fadeOutFromNow(fadeParts([root]))({ duration: 260, easing: MORPH_CALM })
    Promise.all(fades.map((a) => a.finished)).then(then, then)
  }

  const handleCard = (pace: Pace) => {
    if (leaving) return
    haptic.select()
    setPicked(pace)
    setLeaving(true)
    setTimeout(() => leave(() => onPick(pace)), PICKED_HOLD_MS)
  }

  const handleSkip = () => {
    if (leaving) return
    haptic.tap()
    leave(onSkip)
  }

  if (!open || !mounted) return null

  const guideRoom = cardGuideHeight('listen')

  const content = (
    <div ref={rootRef} className="fixed inset-0 z-[10000]">
      {/* Holds the app still underneath, the same dim as the tour's scenes */}
      <div aria-hidden className="absolute inset-0 bg-black/30 backdrop-blur-[6px] dim-in" style={{ touchAction: 'none' }} />

      <div className="absolute inset-0 flex items-center justify-center px-4 pointer-events-none">
        <div className="relative w-full max-w-sm pointer-events-auto" style={{ marginTop: guideRoom }}>
          <CardGuide name="listen" />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pace-picker-title"
            className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl sm:rounded-[32px] shadow-2xl p-4 space-y-3 guide-caption-in"
          >
            <div className="flex items-center gap-3">
              <div aria-hidden className="relative shrink-0 w-11 h-11 rounded-full overflow-hidden bg-white/15 border border-white/25">
                <img src={GUIDE_AVATAR} alt="" draggable={false} className="absolute inset-0 w-full h-full object-cover select-none" />
              </div>
              <h3 id="pace-picker-title" className="min-w-0 flex-1 text-white text-base font-bold leading-tight">
                {t('pace.title')}
              </h3>
            </div>

            <div className="space-y-2" role="radiogroup" aria-labelledby="pace-picker-title">
              {PACES.map((pace) => {
                const on = picked === pace
                return (
                  <button
                    key={pace}
                    role="radio"
                    aria-checked={on}
                    onClick={() => handleCard(pace)}
                    className={`w-full flex items-center gap-3 text-left rounded-xl sm:rounded-2xl p-3 border transition-colors duration-200 ${
                      on ? 'bg-white/20 border-white/40' : 'bg-black/20 border-white/10 active:bg-black/30'
                    }`}
                  >
                    <div aria-hidden className="shrink-0 w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center">
                      <Icon icon={PACE_ICON[pace]} width="22" height="22" className="text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-white text-[15px] font-semibold leading-tight">{t(PACE_TEXT[pace].title)}</p>
                      <p className="text-white/60 text-[13px] leading-snug mt-0.5">{t(PACE_TEXT[pace].desc)}</p>
                    </div>
                    {/* One fixed-size slot: a ring, or a tick once picked */}
                    <div aria-hidden className="shrink-0 w-6 h-6 flex items-center justify-center">
                      {on ? (
                        <Icon icon="solar:check-circle-bold" width="22" height="22" className="text-white" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-white/30" />
                      )}
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleSkip}
                className="text-white/45 text-xs font-medium active:text-white/80 transition-colors px-3 py-1.5"
              >
                {t('tutorial.skip')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  return createPortal(content, document.body)
}
