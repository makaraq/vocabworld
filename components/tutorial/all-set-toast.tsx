'use client'

// The last word of onboarding, "You're all set!", as a notification rather
// than a pop-up to dismiss: on an iPhone with a Dynamic Island it grows out of
// the island (lib/native/island-toast.ts); elsewhere a pill drops in under the
// status bar, in the XP pop-up's style, and goes by itself, or sooner when
// swiped away (up or sideways) or tapped.

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { haptic } from '@/lib/haptics'
import { useT } from '@/components/providers/translation-provider'
import { showMessageInIsland } from '@/lib/native/island-toast'
import { GUIDE_AVATAR } from './guide-character'

interface Props {
  open: boolean
  onDone: () => void
}

// How long it stays before going by itself.
const SHOW_MS = 3000
// A drag this far up, or this far sideways, sends it away.
const AWAY_UP = 24
const AWAY_SIDE = 70

type Phase = 'hidden' | 'entering' | 'shown' | 'leaving'

export function AllSetToast({ open, onDone }: Props) {
  const { t } = useT()
  const [mounted, setMounted] = useState(false)
  const [phase, setPhase] = useState<Phase>('hidden')
  // Where the finger has dragged it, while dragging; where it flies on leaving.
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const start = useRef<{ x: number; y: number } | null>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  useEffect(() => {
    setMounted(true)
    return () => {
      setMounted(false)
      clearTimeout(hideTimer.current)
    }
  }, [])

  const leave = (to: { x: number; y: number }) => {
    clearTimeout(hideTimer.current)
    setDragging(false)
    setOffset(to)
    setPhase('leaving')
    setTimeout(() => {
      setPhase('hidden')
      setOffset({ x: 0, y: 0 })
      doneRef.current()
    }, 280)
  }

  const scheduleHide = () => {
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => leave({ x: 0, y: -90 }), SHOW_MS)
  }

  useEffect(() => {
    if (!open) return
    let cancelled = false
    void showMessageInIsland(t('tutorial.ready.title')).then((inIsland) => {
      if (cancelled) return
      // The island shows it and puts it away itself.
      if (inIsland) return doneRef.current()
      haptic.success()
      setOffset({ x: 0, y: 0 })
      setPhase('entering')
      // Drawn once above the screen, then dropped in.
      requestAnimationFrame(() => requestAnimationFrame(() => { if (!cancelled) setPhase('shown') }))
      scheduleHide()
    })
    return () => { cancelled = true }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const onPointerDown = (e: React.PointerEvent) => {
    if (phase !== 'shown') return
    start.current = { x: e.clientX, y: e.clientY }
    clearTimeout(hideTimer.current)
    setDragging(true)
    try { e.currentTarget.setPointerCapture(e.pointerId) } catch {}
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!start.current) return
    const dx = e.clientX - start.current.x
    const dy = e.clientY - start.current.y
    // Free upwards and sideways; pulled down, it only gives a little.
    setOffset({ x: dx, y: dy < 0 ? dy : dy * 0.25 })
  }

  const onPointerUp = () => {
    if (!start.current) return
    start.current = null
    const { x, y } = offset
    if (Math.hypot(x, y) < 6) return leave({ x: 0, y: -90 }) // a tap
    if (Math.abs(x) > AWAY_SIDE && Math.abs(x) > -y) return leave({ x: Math.sign(x) * window.innerWidth, y })
    if (y < -AWAY_UP) return leave({ x, y: -140 })
    // Not far enough: back into place, and the wait starts again.
    setDragging(false)
    setOffset({ x: 0, y: 0 })
    scheduleHide()
  }

  if (!mounted || phase === 'hidden') return null

  const up = phase === 'entering'
  const y = up ? -110 : offset.y
  const transition = dragging
    ? 'none'
    : phase === 'leaving'
      ? 'transform 280ms cubic-bezier(0.4, 0, 1, 1), opacity 240ms ease-in'
      : 'transform 460ms cubic-bezier(0.2, 0.9, 0.3, 1.2), opacity 220ms ease-out'

  return createPortal(
    <div
      role="status"
      aria-live="polite"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="fixed left-1/2 z-[10001] w-max max-w-[92vw] flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-black/55 backdrop-blur-xl border border-white/20 shadow-2xl select-none cursor-grab"
      style={{
        top: 'calc(env(safe-area-inset-top, 0px) + 10px)',
        transform: `translate(calc(-50% + ${offset.x}px), ${y}px)`,
        opacity: up || phase === 'leaving' ? 0 : 1,
        transition,
        touchAction: 'none',
      }}
    >
      <div aria-hidden className="relative shrink-0 w-8 h-8 rounded-full overflow-hidden bg-white/15 border border-white/25">
        <img src={GUIDE_AVATAR} alt="" draggable={false} className="absolute inset-0 w-full h-full object-cover" />
      </div>
      <span className="text-white text-[15px] font-bold whitespace-nowrap">{t('tutorial.ready.title')}</span>
    </div>,
    document.body,
  )
}
