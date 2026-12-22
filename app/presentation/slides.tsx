'use client'

import { ChibiViewer } from './chibi-viewer'
import { CareerTimeline } from './career-timeline'
import { ImpactComposition } from './impact-composition'
import { ApproachComposition } from './approach-composition'
import { SkillsComposition } from './skills-composition'
import { i18n, type Lang } from '@/lib/i18n'
import { PHONE } from '@/lib/contact'
import s from './presentation.module.css'

export const slideNames = [
  ['Portfolio', 'Portfolio'], ['Profile', 'แนะนำตัว'],
  ['Experience', 'ประสบการณ์'], ['Business Impact', 'ผลงานเชิงธุรกิจ'],
  ['My Approach', 'วิธีทำงาน'], ['Skills & Education', 'ทักษะและการศึกษา'],
  ['Career Direction', 'เป้าหมายอาชีพ'], ['Contact', 'ติดต่อ'],
] as const

export function SlideView({ index, lang, motion }: { index: number; lang: Lang; motion: boolean }) {
  const t = (en: string, th: string) => lang === 'th' ? th : en
  const title = slideNames[index][lang === 'th' ? 1 : 0]
  const heading = <h2 className={s.chapterTitle}>{title}</h2>
  const label = <p className={s.chapterLabel}>{String(index + 1).padStart(2, '0')} / {String(slideNames.length).padStart(2, '0')}</p>
  if (index === 1) return (
    <div className={s.profileLayout}>
      <div>
        {label}{heading}
        <h3 className={s.profileName}>{i18n.aboutQuote.by[lang]}</h3>
        <p className={s.roleLine}>{i18n.aboutQuote.role[lang]}</p>
        <p className={s.lead}>{t('10 years in technology, including 7 as a System Analyst and 3 as a developer. I connect business requirements with system design and delivery.', 'ประสบการณ์เทคโนโลยี 10 ปี เป็น System Analyst 7 ปี และ Developer 3 ปี เชื่อมความต้องการธุรกิจกับการออกแบบและส่งมอบระบบ')}</p>
        <div className={s.chips}>
          {(['empathetic', 'principled', 'collaborative'] as const).map(key => <span key={key}>{i18n.mbti.traits[key][lang]}</span>)}
        </div>
      </div>
      <ChibiViewer label={t('Interactive 3D chibi avatar in a purple hoodie', 'Avatar Chibi 3D ในเสื้อฮู้ดสีม่วง')} />
    </div>
  )
  if (index === 2) return <div className={s.careerSlide}>{label}{heading}<CareerTimeline lang={lang} motion={motion} /></div>
  if (index === 3) {
    return <div className={s.impactSlide}>{label}{heading}
      <div className={s.impactOverview}>
        <p className={s.impactIntro}>{t('How my work supported business operations and delivery.', 'ผลงานที่ช่วยสนับสนุนการดำเนินธุรกิจและการส่งมอบ')}</p>
        <p className={s.impactInstruction}>{t('Hover to explore · Select to keep open', 'วางเมาส์ดูภาพ · เลือกเพื่อเปิดค้าง')}</p>
      </div>
      <ImpactComposition lang={lang} motion={motion} />
    </div>
  }
  if (index === 4) return <div className={s.approachSlide}>{label}
    <h2 className={s.chapterTitle}>{t('How I turn business needs into delivery', 'วิธีทำงานจากโจทย์ธุรกิจสู่การส่งมอบ')}</h2>
    <p className={s.approachIntro}>{t('A working approach shaped by development, analysis, product ownership and leadership.', 'วิธีทำงานที่สั่งสมจากการพัฒนา วิเคราะห์ ดูแลผลิตภัณฑ์ และนำทีม')}</p>
    <ApproachComposition lang={lang} motion={motion} />
  </div>
  if (index === 5) return <div className={s.skillsSlide}>{label}
    <h2 className={s.chapterTitle}>{i18n.skills.title[lang]}</h2>
    <p className={s.approachIntro}>{i18n.skills.subtitle[lang]}</p>
    <SkillsComposition lang={lang} motion={motion} />
  </div>
  if (index === 6) return <>{label}{heading}<p className={s.lead}>{i18n.contact.subtitle[lang]}</p>
    <div className={s.steps}>
      <article><span className={s.stepNumber}>01</span><h3>Technical Product Owner</h3><p>{t('Own the backlog and align delivery with business outcomes.', 'ดูแล Backlog และเชื่อมการส่งมอบกับผลลัพธ์ธุรกิจ')}</p></article>
      <article><span className={s.stepNumber}>02</span><h3>System Analyst</h3><p>{t('Translate requirements into clear specs and workflows.', 'แปลง Requirement เป็น Spec และ Workflow ที่ชัดเจน')}</p></article>
      <article><span className={s.stepNumber}>03</span><h3>Solution Architect</h3><p>{t('Design architecture and integrations with delivery teams.', 'ออกแบบ Architecture และ Integration ร่วมกับทีมส่งมอบ')}</p></article>
    </div>
  </>
  return <div className={s.contactSlide}>{label}{heading}<p className={s.lead}>{i18n.aboutQuote.by[lang]}</p>
    <div className={s.contactActions}>
      <a href="mailto:ittikorn.sopawan@gmail.com">Email</a>
      <a href={PHONE.href}>{PHONE.label}</a>
      <a href="https://linkedin.com/in/ittikorn-sopawan">LinkedIn</a>
      <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
    </div>
    <p>{i18n.contact.details.thailand[lang]} · {i18n.contact.details.noticePeriod[lang]}</p>
  </div>
}
