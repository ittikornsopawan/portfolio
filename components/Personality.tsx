'use client'

import { Users, Target, Heart, MessageSquare, Brain } from './PixelIcon'
import RevealWrapper from './RevealWrapper'
import { useLang } from '@/app/lang-context'
import { i18n } from '@/lib/i18n'

const ICONS = [Users, Target, Heart, MessageSquare]

/** Working principles first; the MBTI type stays as a small badge. */
export default function Personality() {
  const { lang } = useLang()
  const T = i18n.personality

  return (
    <section id="personality" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Supporting section: compact left-aligned header so the main sections keep the big centered ones */}
      <RevealWrapper className="mb-6 flex flex-wrap items-center gap-4 sm:mb-8">
        <div className="icon-box flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-500 text-white shadow-[0_6px_16px_rgba(124,58,237,0.32)]">
          <Brain size={22} strokeWidth={2} aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[0.75rem] font-bold uppercase tracking-[1.5px] text-violet-700 dark:text-violet-300">{T.subtitle[lang]}</p>
          <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-extrabold leading-tight tracking-tight text-theme">
            {T.title[lang]}
          </h2>
        </div>
        <div className="w-full sm:w-auto">
          <span className="tag-chip tag-chip--highlight">
            <span className="tag-chip-dot" aria-hidden="true" />
            {T.mbti[lang]}
          </span>
          <p className="mt-1.5 text-[0.78rem] text-theme3">{T.mbtiNote[lang]}</p>
        </div>
      </RevealWrapper>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {T.principles.map((p, i) => {
          const Icon = ICONS[i]
          return (
            <RevealWrapper key={p.title.en} delay={i * 60}>
              <div className="glass-card flex h-full items-start gap-4 p-5">
                <span className="icon-box flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-gradient-to-br from-violet-600/15 to-blue-500/15 text-violet-600 dark:text-violet-300">
                  <Icon size={17} strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="mb-1 font-display text-[1rem] font-bold leading-snug text-theme">{p.title[lang]}</h3>
                  <p className="text-[0.88rem] leading-relaxed text-theme2">{p.desc[lang]}</p>
                </div>
              </div>
            </RevealWrapper>
          )
        })}
      </div>
    </section>
  )
}
