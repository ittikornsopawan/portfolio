'use client'

import { Briefcase, Layers, Users, Sparkles } from './PixelIcon'
import RevealWrapper from './RevealWrapper'
import SectionHeading from './SectionHeading'
import { useLang } from '@/app/lang-context'
import { i18n } from '@/lib/i18n'

const ICONS = [Briefcase, Layers, Users]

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
              <div className="glass-card h-full p-6">
                <span className="icon-box mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-500 text-white shadow-[0_6px_16px_rgba(124,58,237,0.32)]">
                  <Icon size={20} strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="mb-2 font-display text-[1.1rem] font-bold text-theme">{item.title[lang]}</h3>
                <p className="text-[0.92rem] leading-relaxed text-theme2">{item.desc[lang]}</p>
              </div>
            </RevealWrapper>
          )
        })}
      </div>
    </section>
  )
}
