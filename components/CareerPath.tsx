'use client'

import { TrendingUp, Compass, Crown, Map } from './PixelIcon'
import RevealWrapper from './RevealWrapper'
import { useLang } from '@/app/lang-context'
import { i18n } from '@/lib/i18n'

// Specialist depth first (2027–2032), then running the function (2032–2037).
const phases = [
  {
    Icon: TrendingUp,
    years: '2027 – 2029',
    track: 'specialist' as const,
    roles: 'Lead System Analyst · Solution Architect',
    gradient: 'from-violet-600 to-blue-500',
    goals: [
      { en: 'Go deeper in architecture and integration design across larger systems.', th: 'ลงลึกด้านการออกแบบ Architecture และ Integration ในระบบที่ใหญ่ขึ้น' },
      { en: 'Set standards and templates for AI-assisted system analysis that teams can reuse.', th: 'วางมาตรฐานและ Template ของงาน System Analysis ที่ใช้ AI ช่วย ให้ทีมนำไปใช้ซ้ำได้' },
      { en: 'Be the expert teams come to for designs and specs, without managing people.', th: 'เป็นผู้เชี่ยวชาญที่ทีมมาปรึกษาเรื่อง Design และ Spec โดยไม่ต้องดูแลลูกน้อง' },
    ],
  },
  {
    Icon: Compass,
    years: '2029 – 2032',
    track: 'specialist' as const,
    roles: 'Principal Solution Architect · Enterprise / Business Solution Architect · Principal System Analyst',
    gradient: 'from-blue-500 to-cyan-400',
    goals: [
      { en: 'Own architecture across business domains, not single projects.', th: 'ดูแล Architecture ข้าม Domain ธุรกิจ ไม่ใช่แค่รายโปรเจกต์' },
      { en: 'Shape platform and integration strategy with business and technology leaders.', th: 'กำหนดกลยุทธ์ Platform และ Integration ร่วมกับผู้นำฝั่งธุรกิจและเทคโนโลยี' },
      { en: 'Mentor architects and analysts through design reviews.', th: 'ถ่ายทอดความรู้ให้ Architect และ Analyst ผ่านการ Review Design' },
    ],
  },
  {
    Icon: Crown,
    years: '2032 – 2037',
    track: 'management' as const,
    roles: 'Head of Business & Technology Solutions',
    gradient: 'from-fuchsia-500 to-violet-600',
    goals: [
      { en: 'Run the solutions function: strategy, budget, and team structure.', th: 'บริหารสายงาน Solution ทั้งกลยุทธ์ งบประมาณ และโครงสร้างทีม' },
      { en: 'Set technology direction that serves the business plan.', th: 'กำหนดทิศทางเทคโนโลยีให้ตอบแผนธุรกิจ' },
      { en: 'Grow the next generation of specialists and leads.', th: 'พัฒนา Specialist และ Lead รุ่นถัดไป' },
    ],
  },
]

export default function CareerPath() {
  const { lang } = useLang()
  const T = i18n.careerPath

  return (
    <section id="careerpath" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Supporting section: compact left-aligned header so the main sections keep the big centered ones */}
      <RevealWrapper className="mb-6 flex items-center gap-4 sm:mb-8">
        <div className="icon-box flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-500 text-white shadow-[0_6px_16px_rgba(124,58,237,0.32)]">
          <Map size={22} strokeWidth={2} aria-hidden="true" />
        </div>
        <div>
          <p className="text-[0.75rem] font-bold uppercase tracking-[1.5px] text-violet-700 dark:text-violet-300">{T.eyebrow[lang]}</p>
          <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-extrabold leading-tight tracking-tight text-theme">
            {T.title[lang]}
          </h2>
          <p className="text-[0.92rem] text-theme2">{T.subtitle[lang]}</p>
        </div>
      </RevealWrapper>

      {/* Timeline: a vertical rail on phones, a horizontal one on wide screens, one dot per phase */}
      <ol className="relative grid grid-cols-1 gap-5 pl-9 lg:grid-cols-3 lg:pl-0 lg:pt-10">
        <span aria-hidden="true" className="absolute bottom-6 left-[11px] top-6 w-0.5 rounded-full bg-gradient-to-b from-violet-600 via-blue-500 to-fuchsia-500 lg:bottom-auto lg:left-6 lg:right-6 lg:top-[11px] lg:h-0.5 lg:w-auto lg:bg-gradient-to-r" />
        {phases.map((phase, i) => (
          <li key={phase.years} className="relative">
            <span aria-hidden="true" className={`absolute -left-9 top-6 z-10 h-6 w-6 rounded-full bg-gradient-to-br ${phase.gradient} ring-4 ring-[var(--surface)] lg:-top-10 lg:left-6`} />
          <RevealWrapper delay={i * 120} className="h-full">
            <div className="glass-card flex h-full flex-col p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className={`icon-box flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${phase.gradient} text-white`}>
                  <phase.Icon size={20} strokeWidth={2} aria-hidden="true" />
                </div>
                <span className={`tag-chip ${phase.track === 'management' ? 'tag-chip--contractor' : 'tag-chip--fulltime'}`}>
                  <span className="employment-chip-dot" aria-hidden="true" />
                  {T[phase.track][lang]}
                </span>
              </div>
              <p className="font-display text-[1.25rem] font-extrabold leading-none gradient-text">{phase.years}</p>
              <h3 className="mb-4 mt-2 font-display text-[0.98rem] font-bold leading-snug text-theme">{phase.roles}</h3>
              <div className={`mb-4 h-0.5 rounded-full bg-gradient-to-r ${phase.gradient} opacity-30`} />
              <ul className="space-y-2.5">
                {phase.goals.map(goal => (
                  <li key={goal.en} className="flex items-start gap-3 text-[0.875rem] leading-relaxed text-theme2">
                    <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br ${phase.gradient}`} />
                    {goal[lang]}
                  </li>
                ))}
              </ul>
            </div>
          </RevealWrapper>
          </li>
        ))}
      </ol>
    </section>
  )
}
