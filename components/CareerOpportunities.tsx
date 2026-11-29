'use client'

import { Briefcase, ArrowUpRight } from './PixelIcon'
import RevealWrapper from './RevealWrapper'
import SectionHeading from './SectionHeading'
import { useLang } from '@/app/lang-context'
import { i18n } from '@/lib/i18n'
import { OPEN_TO_WORK_EVENT } from '@/lib/open-to-work'

/** The roles from the Open to Work dialog, on the page; the dialog keeps the full detail. */
export default function CareerOpportunities() {
  const { lang } = useLang()
  const T = i18n.opportunities
  const roles = i18n.hero.openToWork.roles

  return (
    <section id="opportunities" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <SectionHeading Icon={Briefcase} eyebrow={T.eyebrow[lang]} title={T.title[lang]} subtitle={T.subtitle[lang]} />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {roles.map((role, i) => (
          <RevealWrapper key={role.name} delay={i * 80}>
            <div className="glass-card flex h-full flex-col p-6">
              <h3 className="mb-2 font-display text-[1.15rem] font-bold text-theme">{role.name}</h3>
              <p className="mb-5 text-[0.9rem] leading-relaxed text-theme2">{role.tagline[lang]}</p>
              <ul className="mt-auto space-y-2">
                {role.metrics.map(m => (
                  <li key={m.value} className="flex items-center gap-3 rounded-xl border border-[var(--border2)] bg-[var(--surface2)] px-3 py-2">
                    <span className="w-24 shrink-0 font-display text-[0.92rem] font-extrabold leading-tight gradient-text">{m.value}</span>
                    <span className="text-[0.78rem] leading-snug text-theme3">{m.label[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealWrapper>
        ))}
      </div>
      <RevealWrapper className="mt-6 text-center">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(OPEN_TO_WORK_EVENT))}
          aria-haspopup="dialog"
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/[0.06] px-5 text-[0.88rem] font-semibold text-violet-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-500/55 hover:bg-violet-500/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-violet-200"
        >
          {T.details[lang]}
          <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </RevealWrapper>
    </section>
  )
}
