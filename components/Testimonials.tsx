'use client'

import { MessageSquare } from './PixelIcon'
import RevealWrapper from './RevealWrapper'
import SectionHeading from './SectionHeading'
import { useLang } from '@/app/lang-context'
import { i18n } from '@/lib/i18n'
import { testimonials } from '@/lib/testimonials'

/** Splits the quote so its own key phrases can be emphasized without changing any words. */
function Highlighted({ text, phrases }: { text: string; phrases: string[] }) {
  const pattern = new RegExp(`(${phrases.map(p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`)
  return (
    <>
      {text.split(pattern).map((part, i) =>
        phrases.includes(part) ? <mark key={i} className="testimonial-mark">{part}</mark> : part,
      )}
    </>
  )
}

export default function Testimonials() {
  const { lang } = useLang()
  const T = i18n.testimonials

  return (
    <section id="testimonials" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <SectionHeading Icon={MessageSquare} eyebrow={T.eyebrow[lang]} title={T.title[lang]} subtitle={T.subtitle[lang]} />

      {/* Star rating bar */}
      <RevealWrapper className="flex items-center justify-center gap-1.5 mb-12">
        {Array.from({ length: 5 }).map((_, i) => (
          <SolidStar key={i} size={20} />
        ))}
        <span className="text-sm font-semibold text-theme2 ml-2">{T.references[lang]}</span>
      </RevealWrapper>

      <p className="mb-5 text-center text-xs text-theme3">{T.originalQuote[lang]}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {testimonials.map((t, i) => (
          <RevealWrapper key={t.name} delay={i * 75} className={i === 4 ? 'md:col-span-2' : ''}>
            <div className={`testimonial-card glass-card group relative flex h-full flex-col gap-5 overflow-hidden p-5 sm:p-7 ${i === 4 ? 'md:p-9' : ''}`}>
              {/* Accent bar in the author's colour */}
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${t.gradient}`} />
              <div className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${t.gradient} opacity-[0.08] blur-3xl transition-opacity duration-500 group-hover:opacity-20`} />

              {/* Decorative quote mark */}
              <div className="absolute right-5 top-2 select-none font-display text-[6.5rem] font-extrabold leading-none gradient-text opacity-[0.14] transition-all duration-500 group-hover:-translate-y-1 group-hover:opacity-25 pointer-events-none">
                &ldquo;
              </div>

              {/* Stars + relation */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <SolidStar key={j} size={14} className="drop-shadow-[0_0_6px_rgba(251,191,36,0.45)]" />
                  ))}
                </div>
                <span className={`mr-14 rounded-full bg-gradient-to-r ${t.gradient} px-2.5 py-0.5 text-[0.75rem] font-bold uppercase tracking-wider text-white shadow-sm`}>
                  {T.relations[t.relation][lang]}
                </span>
              </div>

              {/* Quote */}
              <blockquote className={`relative flex-1 text-theme leading-[1.85] ${i === 4 ? 'text-[0.98rem] md:text-[1.05rem]' : 'text-[0.92rem]'}`}>
                &ldquo;<Highlighted text={t.text} phrases={t.highlights} />&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3.5 border-t border-[var(--border2)] pt-4">
                <div className={`relative h-12 w-12 shrink-0 rounded-full bg-gradient-to-br ${t.gradient} p-[2px] shadow-[0_6px_18px_rgba(124,58,237,0.35)]`}>
                  <div className={`flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br ${t.gradient} font-display text-sm font-bold text-white ring-2 ring-white/40`}>
                    {t.initials}
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="font-display text-[0.95rem] font-bold text-theme">{t.name}</div>
                  <div className="text-[0.8rem] text-theme2">{t.role}</div>
                  <div className="mt-0.5 text-[0.75rem] font-semibold gradient-text">{t.company}</div>
                </div>
              </div>
            </div>
          </RevealWrapper>
        ))}
      </div>
    </section>
  )
}

// Filled pixel star: [row, firstCol, lastCol] runs on a 12×11 grid. The outline glyph read as an empty rating.
const STAR_ROWS = [[0, 5, 6], [1, 5, 6], [2, 4, 7], [3, 0, 11], [4, 1, 10], [5, 2, 9], [6, 3, 8], [7, 2, 9], [8, 2, 4], [8, 7, 9], [9, 1, 3], [9, 8, 10], [10, 1, 2], [10, 9, 10]]
const STAR_PATH = STAR_ROWS.map(([y, a, b]) => `M${a} ${y}h${b - a + 1}v1h-${b - a + 1}z`).join('')

function SolidStar({ size, className = '' }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 11" aria-hidden="true" shapeRendering="crispEdges" className={`text-amber-400 ${className}`}>
      <path d={STAR_PATH} fill="currentColor" />
    </svg>
  )
}
