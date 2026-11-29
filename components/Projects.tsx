'use client'

import { Cloud, Factory, ShoppingCart, FileCode2, Building2, Lock, FolderKanban, CheckCircle2, MapPin } from './PixelIcon'
import RevealWrapper from './RevealWrapper'
import type { PixelIconComponent } from './PixelIcon'
import { useLang } from '@/app/lang-context'
import { i18n } from '@/lib/i18n'

type Accent = 'violet' | 'blue' | 'indigo'

interface Project {
  Icon: PixelIconComponent
  accent: Accent
  impact: { en: string; th: string }
  metric?: { value: string; label: { en: string; th: string } } // a hard number, shown big instead of the impact pill
  name: { en: string; th: string }
  desc: { en: string; th: string }
  tags: string[]
}

const projects: Project[] = [
  {
    Icon: Factory,
    accent: 'violet',
    impact: { en: 'Multi-Platform', th: 'หลายแพลตฟอร์ม' },
    name: { en: 'Manufacturing & Logistics System', th: 'ระบบการผลิตและโลจิสติกส์' },
    desc: { en: 'Led system design for manufacturing and logistics projects covering factory operations and distribution workflows. Designed architecture, database schemas, and API specifications.', th: 'นำการออกแบบระบบการผลิตและโลจิสติกส์ ครอบคลุมการปฏิบัติงานในโรงงานและกระบวนการกระจายสินค้า พร้อมออกแบบ Architecture, Database Schema และ API Spec' },
    tags: ['System Architecture', 'Database Design', 'Workflow Design', 'API Design', 'Pre-Sales'],
  },
  {
    Icon: ShoppingCart,
    accent: 'indigo',
    impact: { en: '−30% Int. Errors', th: 'ลดข้อผิดพลาด 30%' },
    metric: { value: '−30%', label: { en: 'integration errors', th: 'ข้อผิดพลาดในการเชื่อมต่อลดลง' } },
    name: { en: 'E-Commerce Integration Platform', th: 'แพลตฟอร์มเชื่อมต่อ E-Commerce' },
    desc: { en: 'Designed standardized integration interfaces and APIs reducing integration errors by 30%+. Modernized legacy .NET Framework to .NET and validated e-commerce APIs.', th: 'ออกแบบ Interface และ API มาตรฐาน ลดข้อผิดพลาดการเชื่อมต่อกว่า 30% ปรับระบบเดิมจาก .NET Framework เป็น .NET และตรวจสอบ API สำหรับ E-Commerce' },
    tags: ['.NET', 'API Integration', 'Workflow Optimization', 'Legacy Migration'],
  },
  {
    Icon: FileCode2,
    accent: 'violet',
    impact: { en: 'DDD + Microservices', th: 'DDD + Microservices' },
    name: { en: 'Contract Renewal System', th: 'ระบบต่ออายุสัญญา' },
    desc: { en: 'Designed and delivered a contract renewal system with personalized promotion-based offers. Translated business requirements into API specs using DDD and microservices.', th: 'ออกแบบและส่งมอบระบบต่ออายุสัญญาพร้อมโปรโมชันเฉพาะบุคคล แปลงความต้องการธุรกิจเป็น API Spec ด้วย DDD และ Microservices' },
    tags: ['DDD', 'Microservices', 'Database Design', 'API Spec', 'Scrum', 'Event-Driven'],
  },
  {
    Icon: Building2,
    accent: 'blue',
    impact: { en: 'Role-Based Workflow', th: 'Workflow ตามบทบาท' },
    name: { en: 'Approval Workflow', th: 'ระบบอนุมัติงาน' },
    desc: { en: 'Designed and implemented role-based approval workflows using K2 Black Pearl. Developed full-stack solutions using ASP.NET MVC and SQL Server.', th: 'ออกแบบและพัฒนา Approval Workflow ตามบทบาทผู้ใช้ด้วย K2 Black Pearl พร้อมพัฒนา Full-stack ด้วย ASP.NET MVC และ SQL Server' },
    tags: ['ASP.NET MVC', 'SQL Server', 'Database Design', 'K2 Black Pearl', 'Workflow Design'],
  },
  {
    Icon: Lock,
    accent: 'indigo',
    impact: { en: 'DB Performance', th: 'เพิ่มประสิทธิภาพ' },
    name: { en: 'Online Access Control System', th: 'ระบบควบคุมการเข้าใช้งานออนไลน์' },
    desc: { en: 'Built the asset module of an online access control system with .NET MVC, and introduced stored procedures that improved database performance.', th: 'พัฒนาโมดูล Asset ของระบบควบคุมการเข้าใช้งานออนไลน์ด้วย .NET MVC และริเริ่มใช้ Stored Procedure ที่ช่วยเพิ่ม Performance ของฐานข้อมูล' },
    tags: ['.NET MVC', 'SQL Server', 'Database Design', 'Stored Procedures', 'Waterfall'],
  },
  {
    Icon: MapPin,
    accent: 'violet',
    impact: { en: 'Cluster → Zone → Driver', th: 'Cluster → Zone → Driver' },
    name: { en: 'Last-mile Dispatch System', th: 'ระบบ Dispatch งานส่ง Last-mile' },
    desc: { en: 'Designed a last-mile dispatching system that assigns delivery jobs to drivers by cluster and zone, with zones mapped to Bangkok districts, and wrote the specifications for the developers.', th: 'ออกแบบระบบ Dispatch งานส่ง Last-mile ที่กระจายงานให้คนขับตาม Cluster และ Zone โดยแบ่ง Zone ตามเขตในกรุงเทพฯ และเขียน Specification ให้ทีมพัฒนา' },
    tags: ['System Design', 'Logistics', 'Specification', 'Node.js', 'MongoDB'],
  },
]

const accentIcon: Record<Accent, string> = {
  violet: 'from-violet-600 to-violet-500',
  blue:   'from-blue-600 to-blue-500',
  indigo: 'from-indigo-600 to-indigo-500',
}

const accentGlow: Record<Accent, string> = {
  violet: '0 8px 20px rgba(124,58,237,0.35)',
  blue:   '0 8px 20px rgba(59,130,246,0.35)',
  indigo: '0 8px 20px rgba(99,102,241,0.35)',
}

export default function Projects() {
  const { lang } = useLang()
  const T = i18n.projects

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <RevealWrapper className="text-center mb-10 sm:mb-14">
        <div className="eyebrow-pill mb-4 mx-auto w-fit">
          <FolderKanban size={12} />
          {T.eyebrow[lang]}
        </div>
        <h2 className="font-display font-extrabold tracking-tight text-theme text-[clamp(1.9rem,3vw,2.8rem)] mb-4">
          {T.title[lang]}
        </h2>
        <p className="text-theme2 text-base max-w-md mx-auto">
          {T.subtitle[lang]}
        </p>
      </RevealWrapper>

      <CaseStudy lang={lang} />

      <RevealWrapper>
        <h3 className="mb-5 mt-12 font-display text-[1.3rem] font-bold text-theme">{T.moreTitle[lang]}</h3>
      </RevealWrapper>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {projects.map((p, i) => (
          <RevealWrapper key={p.name.en} delay={i * 65} className="flex">
            <div className="glass-card flex flex-col w-full overflow-hidden group">
              {/* Top gradient bar */}
              <div className={`h-0.5 bg-gradient-to-r ${accentIcon[p.accent]}`} />

              <div className="flex flex-1 flex-col p-6">
                {/* Icon + impact */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${accentIcon[p.accent]} flex items-center justify-center icon-box`}
                    style={{ boxShadow: accentGlow[p.accent] }}
                  >
                    <p.Icon size={20} className="text-white" strokeWidth={2} />
                  </div>
                  {!p.metric && (
                    <span className="tag-chip tag-chip--highlight" style={{ animationDelay: `${i * 55}ms` }}>
                      <span className="tag-chip-dot" aria-hidden="true" />
                      {p.impact[lang]}
                    </span>
                  )}
                </div>

                {p.metric && (
                  <div className="mb-4">
                    <div className="font-display text-[2.4rem] font-extrabold leading-none gradient-text">{p.metric.value}</div>
                    <div className="mt-1 text-[0.8rem] font-medium text-theme2">{p.metric.label[lang]}</div>
                  </div>
                )}

                <h4 className="mb-1 font-display text-[1rem] font-bold text-theme transition-all duration-200 group-hover:gradient-text">
                  {p.name[lang]}
                </h4>
                <p className="mb-5 flex-1 text-[0.875rem] leading-relaxed text-theme2">{p.desc[lang]}</p>

                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map(tag => (
                    <span key={tag} className="tag-chip tag-chip--neutral">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </RevealWrapper>
        ))}
      </div>
    </section>
  )
}

/** The True IDC billing story told as Problem → My Role → Approach → Outcome. */
function CaseStudy({ lang }: { lang: 'en' | 'th' }) {
  const C = i18n.projects.caseStudy
  const label = 'mb-2 text-[0.75rem] font-bold uppercase tracking-[1.5px] text-violet-700 dark:text-violet-300'

  return (
    <RevealWrapper>
      <article className="glass-card overflow-hidden">
        <div className="h-0.5 bg-gradient-to-r from-blue-600 to-violet-500" />
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-start gap-4">
            <div className="icon-box flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-blue-500" style={{ boxShadow: accentGlow.blue }}>
              <Cloud size={22} className="text-white" strokeWidth={2} />
            </div>
            <div>
              <h3 className="font-display text-[1.4rem] font-bold leading-tight text-theme">{C.title[lang]}</h3>
              <p className="mt-1 text-[0.82rem] text-theme3">{C.context[lang]}</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-5">
              <div>
                <p className={label}>{C.problemLabel[lang]}</p>
                <p className="text-[0.92rem] leading-relaxed text-theme2">{C.problem[lang]}</p>
              </div>
              <div>
                <p className={label}>{C.roleLabel[lang]}</p>
                <p className="text-[0.92rem] leading-relaxed text-theme2">{C.role[lang]}</p>
              </div>
              <div>
                <p className={label}>{C.approachLabel[lang]}</p>
                <ol className="space-y-2">
                  {C.approach.map((step, i) => (
                    <li key={step.en} className="flex items-start gap-3 text-[0.92rem] leading-relaxed text-theme2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-[0.75rem] font-bold text-violet-700 dark:text-violet-300">{i + 1}</span>
                      {step[lang]}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="flex flex-col gap-5 rounded-2xl border border-[var(--border2)] bg-[var(--surface2)] p-5">
              <div>
                <p className={label}>{C.outcomeLabel[lang]}</p>
                <div className="font-display text-[clamp(2.6rem,5vw,3.6rem)] font-extrabold leading-none gradient-text">190+ / 200+</div>
                <p className="mt-1 text-[0.85rem] font-medium text-theme2">{C.after[lang].split(': ')[1]}</p>
              </div>
              {[
                { text: C.before[lang], pct: 1, bar: 'bg-[var(--border)]' },
                { text: C.after[lang], pct: 95, bar: 'bg-gradient-to-r from-violet-600 to-blue-500' },
              ].map(row => (
                <div key={row.text}>
                  <div className="mb-1.5 text-[0.8rem] font-semibold text-theme2">{row.text}</div>
                  <div className="h-2.5 overflow-hidden rounded-full surface-3">
                    <div className={`h-full rounded-full ${row.bar}`} style={{ width: `${row.pct}%` }} />
                  </div>
                </div>
              ))}
              <p className="flex items-start gap-2 text-[0.85rem] leading-relaxed text-theme2">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-violet-600 dark:text-violet-300" aria-hidden="true" />
                {C.outcome[lang]}
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {['AWS', 'GCP', 'Huawei', 'ELT', 'Data Pipeline', 'Database Design', 'Proof of Concept'].map(tag => (
                  <span key={tag} className="tag-chip tag-chip--neutral">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </RevealWrapper>
  )
}

