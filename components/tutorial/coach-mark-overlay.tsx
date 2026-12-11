'use client'

import React, { useEffect, useLayoutEffect, useState, useCallback, useRef } from 'react'
import { haptic } from '@/lib/haptics'
import { createPortal } from 'react-dom'
import { Icon } from '@iconify/react'
import { useT } from '@/components/providers/translation-provider'
import { GuideCharacter, CardGuide, cardGuideHeight, GUIDE_AVATAR, GUIDE_FRAMES, type CardGuideName } from './guide-character'

export interface CoachMarkStep {
  selector: string
  title: string
  body: string
  placement?: 'auto' | 'top' | 'bottom'
  padding?: number
  // 'point': the guide peeks out from behind the target and points at it.
  // Any other name: she rises from behind the caption card in that pose
  // (phone, present, listen, cheer, settings).
  guide?: 'point' | CardGuideName
}

interface Props {
  open: boolean
  steps: CoachMarkStep[]
  onComplete: () => void
  onSkip: () => void
}

interface Rect {
  top: number
  left: number
  width: number
  height: number
}

const TOOLTIP_HEIGHT_FALLBACK = 200
const TOOLTIP_GAP = 14
const VIEWPORT_MARGIN = 16

// The element a step points at: the page's own, never the copy of a page
// that a topic opening or closing leaves on screen for a moment (the
// [data-morph-ghost] layer in language-selector.tsx keeps data-tour).
const target = (selector: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(selector)).find((el) => !el.closest('[data-morph-ghost]')) ?? null

export function CoachMarkOverlay({ open, steps, onComplete, onSkip }: Props) {
  const { t } = useT()
  const [mounted, setMounted] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const [rect, setRect] = useState<Rect | null>(null)
  const [missing, setMissing] = useState(false)
  const [tooltipHeight, setTooltipHeight] = useState(TOOLTIP_HEIGHT_FALLBACK)
  const tooltipRef = useRef<HTMLDivElement>(null)
  // On a guide step the caption waits until she has said hello.
  const [greeted, setGreeted] = useState(false)

  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  useEffect(() => {
    if (open) setStepIndex(0)
  }, [open])

  useEffect(() => {
    if (!open) return
    for (const src of GUIDE_FRAMES) new Image().src = src
  }, [open])

  useEffect(() => {
    setGreeted(false)
  }, [stepIndex, open])

  const step = steps[stepIndex]

  const measure = useCallback(() => {
    if (!step) return
    // No selector: a scene with nothing to point at, shown centred.
    const el = step.selector ? target(step.selector) : null
    if (!el) {
      setRect(null)
      setMissing(true)
      return
    }
    setMissing(false)
    const r = el.getBoundingClientRect()
    setRect({ top: r.top, left: r.left, width: r.width, height: r.height })
  }, [step])

  useLayoutEffect(() => {
    if (!open || !mounted) return
    measure()
    const ro = new ResizeObserver(measure)
    const el = step?.selector ? target(step.selector) : null
    if (el) ro.observe(el)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, true)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure, true)
    }
  }, [open, mounted, measure, step])

  // Measure the tooltip after every render so placement uses the real height,
  // not a guess. Avoids the body text overlapping the highlighted element.
  useLayoutEffect(() => {
    if (!open || !mounted || !tooltipRef.current) return
    const h = tooltipRef.current.offsetHeight
    if (h && Math.abs(h - tooltipHeight) > 2) setTooltipHeight(h)
  })

  if (!open || !mounted || !step) return null

  const isLast = stepIndex >= steps.length - 1
  const padding = step.padding ?? 8
  const showGuide = step.guide === 'point' && !!rect && !missing
  const captionReady = !showGuide || greeted

  const handleNext = () => {
    haptic.tap()
    if (isLast) onComplete()
    else setStepIndex(i => i + 1)
  }

  const handleBack = () => {
    haptic.tap()
    if (stepIndex > 0) setStepIndex(i => i - 1)
  }

  // Determine tooltip position. Pick the side with the most usable space,
  // honoring an explicit `placement` only when that side actually fits the tooltip.
  const vh = typeof window !== 'undefined' ? window.innerHeight : 0
  // A card guide sits on top of the card, so keep that much room above it.
  const cardGuide = step.guide && step.guide !== 'point' ? step.guide : null
  const guideRoom = cardGuide ? cardGuideHeight(cardGuide) : 0
  const requiredSpace = tooltipHeight + TOOLTIP_GAP + VIEWPORT_MARGIN + guideRoom

  let tooltipTop = 0
  let placement: 'top' | 'bottom' = 'bottom'
  let tooltipOverlapsTarget = false

  if (rect) {
    const spaceAbove = rect.top - padding
    const spaceBelow = vh - (rect.top + rect.height + padding)
    const fitsAbove = spaceAbove >= requiredSpace
    const fitsBelow = spaceBelow >= requiredSpace

    let placeBelow: boolean
    if (step.placement === 'bottom') placeBelow = fitsBelow || !fitsAbove
    else if (step.placement === 'top') placeBelow = !fitsAbove && fitsBelow
    else placeBelow = spaceBelow >= spaceAbove

    if (placeBelow) {
      placement = 'bottom'
      tooltipTop = rect.top + rect.height + padding + TOOLTIP_GAP + guideRoom
    } else {
      placement = 'top'
      tooltipTop = rect.top - padding - TOOLTIP_GAP - tooltipHeight
    }

    // If neither side fits, anchor the tooltip to the viewport edge with the
    // most room. The arrow is hidden in that case (see render below).
    if (!fitsAbove && !fitsBelow) {
      tooltipOverlapsTarget = true
      if (spaceBelow >= spaceAbove) {
        tooltipTop = vh - tooltipHeight - VIEWPORT_MARGIN
      } else {
        tooltipTop = VIEWPORT_MARGIN + guideRoom
      }
    } else {
      tooltipTop = Math.max(VIEWPORT_MARGIN + guideRoom, Math.min(tooltipTop, vh - tooltipHeight - VIEWPORT_MARGIN))
    }
  } else {
    tooltipTop = Math.max(VIEWPORT_MARGIN, vh / 2 - tooltipHeight / 2)
  }

  const content = (
    <div className="fixed inset-0 z-[10000] pointer-events-none">

      {/* Full-screen blocker — sits below everything else in the overlay but above the app.
          Captures all pointer and touch events so nothing in the app can be tapped or dragged
          while the tutorial is active. touch-action:none also prevents scroll/zoom gestures. */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-auto"
        style={{ touchAction: 'none' }}
      />

      {/* Spotlight: when target exists, use a div with massive box-shadow to dim everything except the cutout */}
      {rect && !missing ? (
        <div
          aria-hidden
          className="absolute rounded-2xl pointer-events-auto transition-all duration-300 ease-out"
          style={{
            top: rect.top - padding,
            left: rect.left - padding,
            width: rect.width + padding * 2,
            height: rect.height + padding * 2,
            boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.7)',
            touchAction: 'none',
          }}
          onClick={handleNext}
        />
      ) : (
        // Fallback: solid backdrop when target can't be found
        <div
          aria-hidden
          className="absolute inset-0 bg-black/30 backdrop-blur-[6px] pointer-events-auto"
          style={{ touchAction: 'none' }}
          onClick={handleNext}
        />
      )}

      {/* Pulse ring around the target */}
      {rect && !missing && (
        <div
          aria-hidden
          className="absolute rounded-2xl border-2 border-white/80 pointer-events-none animate-pulse"
          style={{
            top: rect.top - padding,
            left: rect.left - padding,
            width: rect.width + padding * 2,
            height: rect.height + padding * 2,
            boxShadow: '0 0 24px 4px rgba(255, 255, 255, 0.35)',
          }}
        />
      )}

      {/* Guide: peeks out from behind the target, waves, then points at it */}
      {showGuide && rect && (
        <GuideCharacter
          key={stepIndex}
          target={{
            top: rect.top - padding,
            left: rect.left - padding,
            width: rect.width + padding * 2,
            height: rect.height + padding * 2,
          }}
          onGreeted={() => setGreeted(true)}
        />
      )}

      {/* Tooltip card — a short speech bubble from the guide */}
      <div
        ref={tooltipRef}
        className={`absolute left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-sm ${
          captionReady ? 'pointer-events-auto' : 'pointer-events-none opacity-0'
        }`}
        style={{ top: tooltipTop }}
      >
        {cardGuide && <CardGuide key={stepIndex} name={cardGuide} />}
        <div
          key={captionReady ? `in-${stepIndex}` : 'waiting'}
          className={`relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl sm:rounded-[32px] shadow-2xl p-4 space-y-3 ${
            captionReady ? 'guide-caption-in' : ''
          }`}
        >

          {/* Body */}
          <div className="flex items-center gap-3">
            <div
              aria-hidden
              className="relative shrink-0 w-11 h-11 rounded-full overflow-hidden bg-white/15 border border-white/25"
            >
              <img
                src={GUIDE_AVATAR}
                alt=""
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover select-none"
              />
            </div>
            <div className="min-w-0 flex-1 space-y-0.5">
              <h3 className="text-white text-base font-bold leading-tight">
                {step.title}
              </h3>
              <p className="text-white/70 text-sm leading-snug">
                {step.body}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between">
            {/* A single scene (no tour to skip) leaves just its button */}
            <div className={`flex items-center gap-3 ${steps.length === 1 ? 'invisible' : ''}`}>
              <div
                className="flex items-center gap-1.5"
                aria-label={t('tutorial.stepOf', { current: stepIndex + 1, total: steps.length })}
              >
                {steps.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all ${
                      i === stepIndex
                        ? 'w-6 bg-white/80'
                        : i < stepIndex
                        ? 'w-1.5 bg-white/50'
                        : 'w-1.5 bg-white/20'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => { haptic.tap(); onSkip() }}
                className="text-white/45 text-xs font-medium active:text-white/80 transition-colors"
                aria-label={t('tutorial.skip.aria')}
              >
                {t('tutorial.skip')}
              </button>
            </div>
            <div className="flex items-center gap-2">
              {stepIndex > 0 && (
                <button
                  onClick={handleBack}
                  className="text-white/60 text-sm font-medium px-3 py-2 rounded-xl active:bg-white/5 transition-all"
                  aria-label={t('tutorial.back.aria')}
                >
                  {t('tutorial.back')}
                </button>
              )}
              <button
                onClick={handleNext}
                className="bg-white/10 backdrop-blur-sm border border-white/25 hover:bg-white/20 text-white text-sm font-semibold rounded-xl px-5 py-2.5 transition-all flex items-center gap-1.5"
                aria-label={isLast ? t('tutorial.finish.aria') : t('tutorial.next.aria')}
              >
                {isLast ? t('tutorial.finish') : t('tutorial.next')}
                <Icon
                  icon={isLast ? 'solar:check-circle-bold' : 'solar:arrow-right-bold'}
                  width="14"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Pointer arrow — hidden when the tooltip is anchored to the viewport edge */}
        {rect && !missing && !tooltipOverlapsTarget && (
          <div
            aria-hidden
            className={`absolute left-1/2 -translate-x-1/2 w-3 h-3 bg-white/10 backdrop-blur-2xl border border-white/20 rotate-45 ${
              placement === 'bottom'
                ? '-top-1.5 border-r-0 border-b-0'
                : '-bottom-1.5 border-l-0 border-t-0'
            }`}
          />
        )}
      </div>
    </div>
  )

  return createPortal(content, document.body)
}
