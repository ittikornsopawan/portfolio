'use client'

import { groups, practices } from '@/components/Skills'
import { BookOpen, Compass, Code2, Globe, Server, Sparkles, Users } from '@/components/PixelIcon'
import { i18n, type Lang } from '@/lib/i18n'
import s from './presentation.module.css'

const sections = [
  {
    key: 'skills',
    Icon: Compass,
    featured: ['System Design', 'Solution Architecture', 'Domain-Driven Design', 'RESTful API Design'],
    proof: {
      en: 'GoFive: unified data across three SaaS products.',
      th: 'GoFive: รวมข้อมูลจากผลิตภัณฑ์ SaaS ทั้ง 3 รายการ',
    },
  },
  {
    key: 'stacks',
    Icon: Code2,
    featured: ['C#', '.NET', 'TypeScript', 'Python'],
    proof: {
      en: 'Hoya Lens Thailand: built production monitoring and internal request apps with .NET.',
      th: 'Hoya Lens Thailand: พัฒนาระบบติดตามการผลิตและแอปคำขอภายในด้วย .NET',
    },
  },
  {
    key: 'technologies',
    Icon: Server,
    featured: ['AWS', 'Google Cloud', 'Docker', 'Git'],
    proof: {
      en: 'True IDC: designed billing data pipelines across AWS, Google Cloud and Huawei Cloud.',
      th: 'True IDC: ออกแบบ Data Pipeline สำหรับ Billing บน AWS, Google Cloud และ Huawei Cloud',
    },
  },
  {
    key: 'ai',
    Icon: Sparkles,
    featured: ['Claude', 'Codex', 'RAG', 'Prompt Engineering'],
    proof: {
      en: 'Socket9: built a RAG proof of concept for client presentations.',
      th: 'Socket9: สร้าง RAG Proof of Concept สำหรับนำเสนอลูกค้า',
    },
  },
] as const

const collaboration = {
  en: ['Stakeholder alignment', 'Team leadership', 'Scrum facilitation', 'Cross-functional delivery'],
  th: ['ประสานผู้เกี่ยวข้อง', 'นำทีม', 'ดำเนิน Scrum', 'ส่งมอบงานข้ามทีม'],
}

export function SkillsComposition({ lang, motion }: { lang: Lang; motion: boolean }) {
  const t = (en: string, th: string) => lang === 'th' ? th : en

  return <div className={s.skillsComposition} data-motion={motion ? 'on' : 'off'}>
    <div className={s.webSkillsGrid}>
      {sections.map((section, index) => {
        const group = groups.find(item => item.key === section.key)
        const items = section.key === 'skills'
          ? practices.filter(item => section.featured.some(name => name === item.name))
          : group?.subgroups.flatMap(sub => sub.items).filter(item =>
            'featured' in section && section.featured.some(name => name === item.name))
        return <section key={section.key} className={`glass-card ${s.webSkillCard}`} data-step={index}>
          <div className={s.webSkillHeading}>
            <span className={s.webSkillNumber}>0{index + 1}</span>
            <span className={s.webSkillIcon}><section.Icon size={22} aria-hidden="true"/></span>
            <span><strong>{i18n.skills.groups[section.key].title[lang]}</strong></span>
          </div>
          <ul className={s.webSkillChips}>
            {items?.map(item => <li key={item.name} className={s.webSkillChip} data-core={item.core}>
              <span aria-hidden="true" />{item.name}
            </li>)}
          </ul>
          <p className={s.webSkillProof}>{section.proof[lang]}</p>
        </section>
      })}
    </div>
    <div className={s.skillsFooterGrid}>
      <section className={`glass-card ${s.webSkillCard} ${s.supportCard}`}>
        <div className={s.webSkillHeading}>
          <span className={s.webSkillNumber}>05</span>
          <span className={s.webSkillIcon}><Users size={22} aria-hidden="true" /></span>
          <span><strong>{t('How I work with teams', 'การทำงานร่วมกับทีม')}</strong></span>
        </div>
        <ul className={`${s.webSkillChips} ${s.supportCardChips}`}>
          {collaboration[lang].map(item => <li key={item} className={s.webSkillChip}><span aria-hidden="true" />{item}</li>)}
        </ul>
      </section>
      <section className={`glass-card ${s.webSkillCard} ${s.supportCard}`}>
        <div className={s.webSkillHeading}>
          <span className={s.webSkillNumber}>06</span>
          <span className={s.webSkillIcon}><BookOpen size={22} aria-hidden="true" /></span>
          <span><strong>{t('Education', 'การศึกษา')}</strong>
            <small>{t('BEng · Computer Engineering', 'ปริญญาตรี · วิศวกรรมคอมพิวเตอร์')}</small></span>
        </div>
        <p className={s.supportCardDetail}>{t('Rajamangala University of Technology Thanyaburi', 'มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี')}</p>
      </section>
      <section className={`glass-card ${s.webSkillCard} ${s.supportCard}`}>
        <div className={s.webSkillHeading}>
          <span className={s.webSkillNumber}>07</span>
          <span className={s.webSkillIcon}><Globe size={22} aria-hidden="true" /></span>
          <span><strong>{t('Languages', 'ภาษา')}</strong></span>
        </div>
        <ul className={`${s.webSkillChips} ${s.supportCardChips}`}>
          <li className={s.webSkillChip}><span aria-hidden="true" />{t('Thai · Native', 'ไทย · ภาษาแม่')}</li>
          <li className={s.webSkillChip}><span aria-hidden="true" />{t('English · Intermediate', 'อังกฤษ · ระดับปานกลาง')}</li>
        </ul>
      </section>
    </div>
  </div>
}
