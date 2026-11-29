'use client'

import { Target } from './PixelIcon'
import RevealWrapper from './RevealWrapper'
import SectionHeading from './SectionHeading'
import { useLang } from '@/app/lang-context'
import { i18n } from '@/lib/i18n'

export default function BusinessValue() {
  const { lang } = useLang()
  const T = i18n.businessValue

  return (
    <section id="business-value" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <SectionHeading Icon={Target} eyebrow={T.eyebrow[lang]} title={T.title[lang]} subtitle={T.intro[lang]} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {T.steps.map((step, i) => (
          <RevealWrapper key={step.title.en} delay={i * 70}>
            <div className="glass-card h-full p-5">
              <span className="mb-3 block font-display text-[1.6rem] font-extrabold leading-none gradient-text">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mb-2 font-display text-[1rem] font-bold leading-snug text-theme">{step.title[lang]}</h3>
              <p className="text-[0.88rem] leading-relaxed text-theme2">{step.desc[lang]}</p>
            </div>
          </RevealWrapper>
        ))}
      </div>
    </section>
  )
}
