'use client'

import { Briefcase, Layers, Users, Sparkles } from './PixelIcon'
import RevealWrapper from './RevealWrapper'
import SectionHeading from './SectionHeading'
import { useLang } from '@/app/lang-context'
import { i18n } from '@/lib/i18n'

const ICONS = [Briefcase, Layers, Users]

/** Each perspective opens with a real number and where it came from, so it reads as proof, not a claim. */
export default function WhatIBring() {
  const { lang } = useLang()
  const T = i18n.whatIBring

  return (
    <section id="what-i-bring" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <SectionHeading Icon={Sparkles} eyebrow={T.eyebrow[lang]} title={T.title[lang]} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {T.items.map((item, i) => {
          const Icon = ICONS[i]
          return (
            <RevealWrapper key={item.title.en} delay={i * 80}>
              <div className="glass-card flex h-full flex-col p-6">
                <div className="mb-5 flex items-center gap-3">
                  <span className="icon-box flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 text-white shadow-[0_6px_16px_rgba(124,58,237,0.32)]">
                    <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-[1.05rem] font-bold text-theme">{item.title[lang]}</h3>
                </div>

                <div className="mb-5 rounded-2xl border border-violet-500/20 bg-violet-500/[0.06] p-4">
                  <p className="font-display text-[2.4rem] font-extrabold leading-none gradient-text">{item.metric}</p>
                  <p className="mt-2 text-[0.85rem] font-semibold leading-snug text-theme">{item.proof[lang]}</p>
                  <p className="mt-1 text-[0.75rem] font-bold uppercase tracking-[1.5px] text-violet-700 dark:text-violet-300">{item.source}</p>
                </div>

                <p className="mb-5 text-[0.92rem] leading-relaxed text-theme2">{item.desc[lang]}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5">
                  {item.chips.map(chip => (
                    <li key={chip} className="tag-chip tag-chip--neutral">{chip}</li>
                  ))}
                </ul>
              </div>
            </RevealWrapper>
          )
        })}
      </div>
    </section>
  )
}
