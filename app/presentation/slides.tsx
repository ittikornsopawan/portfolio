'use client'

import Image from 'next/image'
import { CareerTimeline } from './career-timeline'
import { ImpactComposition } from './impact-composition'
import { ApproachComposition } from './approach-composition'
import { ProjectsComposition } from './projects-composition'
import { RoleComparison } from './role-comparison'
import { SkillsComposition } from './skills-composition'
import { TestimonialsComposition } from './testimonials-composition'
import { i18n, type Lang } from '@/lib/i18n'
import { PHONE } from '@/lib/contact'
import s from './presentation.module.css'

export const slideNames = [
  ['Portfolio', 'Portfolio'], ['Profile', 'แนะนำตัว'],
  ['Experience', 'ประสบการณ์'], ['Business Impact', 'ผลงานเชิงธุรกิจ'],
  ['Case Study', 'กรณีศึกษา'], ['Selected Projects', 'ตัวอย่างโปรเจกต์'],
  ['Skills & Education', 'ทักษะและการศึกษา'], ['Testimonials', 'คำรับรอง'],
  ['Role Fit', 'เปรียบเทียบบทบาท'], ['Contact', 'ติดต่อ'],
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
      <div className={s.profilePortrait}>
        <Image
          src="/presentation/profile-cutout.png"
          alt={t('Portrait of Ittikorn Sopawan', 'ภาพถ่ายของอิทธิกร โสภาวรรณ')}
          fill
          priority
          sizes="(max-width: 760px) 180px, 30vw"
        />
      </div>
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
    <h2 className={s.chapterTitle}>{t('Rebuilding trust in cloud billing', 'ฟื้นความเชื่อมั่นในระบบ Cloud Billing')}</h2>
    <p className={s.approachIntro}>{t('A True IDC case study: from zero billable accounts to 190+ correctly billed.', 'กรณีศึกษา True IDC: จากเดิมออกบิลไม่ได้ สู่การออกบิลได้ถูกต้องกว่า 190 บัญชี')}</p>
    <ApproachComposition lang={lang} motion={motion} />
  </div>
  if (index === 5) return <div className={s.projectsSlide}>{label}
    <h2 className={s.chapterTitle}>{t('Selected project work', 'ตัวอย่างผลงานที่คัดสรร')}</h2>
    <p className={s.approachIntro}>{t('A few examples of system design, integration, and delivery across different domains.', 'ตัวอย่างงานด้านการออกแบบระบบ การเชื่อมต่อ และการส่งมอบในหลากหลายธุรกิจ')}</p>
    <ProjectsComposition lang={lang} motion={motion} />
  </div>
  if (index === 6) return <div className={s.skillsSlide}>{label}
    <h2 className={s.chapterTitle}>{i18n.skills.title[lang]}</h2>
    <p className={s.approachIntro}>{i18n.skills.subtitle[lang]}</p>
    <SkillsComposition lang={lang} motion={motion} />
  </div>
  if (index === 7) return <div className={s.testimonialsSlide}>{label}
    <h2 className={s.chapterTitle}>{t('Selected recommendations', 'เสียงตอบรับจากผู้ร่วมงาน')}</h2>
    <p className={s.approachIntro}>{t('A few words from people I have worked with across delivery and consulting.', 'ส่วนหนึ่งจากผู้ที่เคยร่วมงานในด้านการส่งมอบและให้คำปรึกษา')}</p>
    <TestimonialsComposition lang={lang} motion={motion} />
  </div>
  if (index === 8) return <div className={s.directionSlide}>{label}
    <h2 className={s.chapterTitle}>{t('Three roles. One business-to-tech bridge.', 'สามบทบาท เชื่อมธุรกิจกับเทคโนโลยี')}</h2>
    <p className={s.directionIntro}>{t('Compare my proven impact and 90-day outcomes for each role.', 'เปรียบเทียบผลงานที่ยืนยันได้และเป้าหมาย 90 วันแรกของแต่ละบทบาท')}</p>
    <RoleComparison lang={lang} motion={motion} />
    <p className={s.directionAvailability}>
      {i18n.hero.openToWork.celebrate[lang]} · {i18n.hero.openToWork.employment[0].title} · {i18n.hero.openToWork.location[lang]} · {i18n.hero.openToWork.conditions.map(condition => condition.title).join(' / ')}
    </p>
  </div>
  return <div className={s.contactSlide}>{label}{heading}
    <div className={s.contactLayout}>
      <div className={s.contactCopy}>
        <p className={s.contactEyebrow}>{t('NEXT STEP', 'โอกาสถัดไป')}</p>
        <h3>{t('Let’s build something that matters.', 'มาสร้างสิ่งที่มีความหมายไปด้วยกัน')}</h3>
        <p className={s.lead}>{i18n.contact.subtitle[lang]}</p>
        <div className={s.contactMeta}>
          <span>{i18n.contact.details.thailand[lang]}</span>
          <span>{i18n.contact.details.noticePeriod[lang]}</span>
        </div>
      </div>
      <div className={s.contactCard}>
        <a className={s.contactPrimary} href="mailto:ittikorn.sopawan@gmail.com">
          <span>{i18n.contact.details.email[lang]}</span><strong>ittikorn.sopawan@gmail.com</strong><span aria-hidden="true">↗</span>
        </a>
        <div className={s.contactLinks}>
          <a href={PHONE.href}>{i18n.contact.details.phone[lang]} <strong>{PHONE.label}</strong></a>
          <a href="https://linkedin.com/in/ittikorn-sopawan" target="_blank" rel="noreferrer">{i18n.contact.details.linkedin[lang]} <strong>ittikorn-sopawan</strong></a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer">{i18n.contact.resume[lang]} <strong>{t('View résumé', 'ดูเรซูเม่')} ↗</strong></a>
        </div>
      </div>
    </div>
  </div>
}
