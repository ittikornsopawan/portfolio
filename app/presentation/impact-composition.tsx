'use client'

import { useEffect, useState } from 'react'
import type { Lang } from '@/lib/i18n'
import { businessImpacts } from './business-impact'
import { ImpactVisual } from './impact-visual'
import s from './presentation.module.css'

export function ImpactComposition({ lang, motion }: { lang: Lang; motion: boolean }) {
  const [hovered, setHovered] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const [pinned, setPinned] = useState<number | null>(null)
  const active = hovered ?? focused ?? pinned
  useEffect(() => {
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setHovered(null); setFocused(null); setPinned(null) }
    }
    window.addEventListener('keydown', dismiss)
    return () => window.removeEventListener('keydown', dismiss)
  }, [])

  const column = (start: number) => <div className={s.impactFacts}>
    {businessImpacts.slice(start, start + 4).map((impact, offset) => {
      const index = start + offset
      const selected = active === index
      return <div key={impact.company} className={s.impactFact} data-active={selected}
        onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(index) }}
        onPointerLeave={e => { if (e.pointerType === 'mouse') setHovered(previous => previous === index ? null : previous) }}>
        <button type="button" className={s.factButton} aria-pressed={pinned === index}
          onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setFocused(index) }}
          onBlur={() => setFocused(previous => previous === index ? null : previous)}
          onClick={() => { setFocused(null); setPinned(previous => previous === index ? null : index) }}>
          <span className={s.factSource}><span>{String(index + 1).padStart(2, '0')}</span>{impact.company}</span>
          <span className={s.factMeasure}><strong>{impact.metric}</strong><span>{impact.measure[lang]}</span></span>
          <span className={s.factTitle}>{impact.title[lang]}</span>
          <span className={s.factOutcome}>{impact.outcome[lang]}</span>
        </button>
        {selected && <div className={s.mobileImpactVisual} data-motion={motion ? 'on' : 'off'}>
          <ImpactVisual index={index} impact={impact} lang={lang} />
        </div>}
      </div>
    })}
  </div>

  return <div className={s.impactComposition} data-motion={motion ? 'on' : 'off'}>
    {column(0)}
    <div className={s.impactArt}>
      {active === null ? <img className={s.defaultImpactArt} src="/presentation/business-orbit.svg" alt="" />
        : <div key={active} className={s.desktopImpactVisual}>
          <ImpactVisual index={active} impact={businessImpacts[active]} lang={lang} />
        </div>}
    </div>
    {column(4)}
  </div>
}
