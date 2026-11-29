'use client'

import { Target, ArrowRight } from './PixelIcon'
import RevealWrapper from './RevealWrapper'
import SectionHeading from './SectionHeading'
import { useLang } from '@/app/lang-context'
import { i18n } from '@/lib/i18n'

/** Four steps as a flow, each grounded in the same real project so the reader follows one story. */
export default function BusinessValue() {
  const { lang } = useLang()
  const T = i18n.businessValue

  return (
    <section id="business-value" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <SectionHeading Icon={Target} eyebrow={T.eyebrow[lang]} title={T.title[lang]} subtitle={T.intro[lang]} />
      <RevealWrapper>
        <p className="mb-5 text-center text-[0.75rem] font-bold uppercase tracking-[1.5px] text-violet-700 dark:text-violet-300">{T.exampleLabel[lang]}</p>
      </RevealWrapper>
      <ol className="grid grid-cols-1 gap-4 lg:grid-cols-4 lg:gap-5">
        {T.steps.map((step, i) => (
          <li key={step.title.en} className="relative">
            <RevealWrapper delay={i * 90} className="h-full">
              <div className="glass-card flex h-full flex-col p-5">
                <span className="mb-3 block font-display text-[1.6rem] font-extrabold leading-none gradient-text">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mb-2 font-display text-[1rem] font-bold leading-snug text-theme">{step.title[lang]}</h3>
                <p className="mb-4 text-[0.86rem] leading-relaxed text-theme2">{step.desc[lang]}</p>
                <p className="mb-4 rounded-xl border-l-2 border-violet-500 bg-violet-500/[0.07] px-3 py-2 text-[0.85rem] font-semibold leading-snug text-theme">
                  {step.example[lang]}
                </p>
                <ul className="mt-auto flex flex-wrap gap-1.5">
                  {step.chips.map(chip => (
                    <li key={chip} className="tag-chip tag-chip--neutral">{chip}</li>
                  ))}
                </ul>
              </div>
            </RevealWrapper>
            {/* Arrow to the next step: down on narrow screens, right on wide ones */}
            {i < T.steps.length - 1 && (
              <span aria-hidden="true" className="absolute -bottom-[22px] left-1/2 z-10 flex h-7 w-7 -translate-x-1/2 rotate-90 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-blue-500 text-white shadow-[0_4px_12px_rgba(124,58,237,0.4)] lg:-right-6 lg:bottom-auto lg:left-auto lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0 lg:rotate-0">
                <ArrowRight size={14} strokeWidth={2.5} />
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
