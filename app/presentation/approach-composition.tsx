'use client'

import { useState } from 'react'
import type { Lang } from '@/lib/i18n'
import { StoryTransitionVisual } from './approach-visual'
import s from './presentation.module.css'

type Copy = { en: string; th: string }
type Stage = { title: Copy; summary: Copy; detail: Copy }

const stages: Stage[] = [
  {
    title: { en: 'Find the billing gap', th: 'ค้นหาปัญหา Billing' },
    summary: { en: '200+ accounts, but none could be billed correctly.', th: 'มีบัญชีกว่า 200 ราย แต่ยังออกบิลได้ไม่ถูกต้อง' },
    detail: { en: 'I worked with internal users to understand customer-specific billing rules and the product requirements behind them.', th: 'ผมทำงานกับผู้ใช้ภายในเพื่อทำความเข้าใจกฎ Billing ของลูกค้าแต่ละรายและความต้องการของ Product' },
  },
  {
    title: { en: 'Prove the logic', th: 'ทดสอบ Logic ก่อน' },
    summary: { en: 'Built a small app to validate billing rules before implementation.', th: 'สร้างแอปขนาดเล็กเพื่อตรวจสอบกฎ Billing ก่อนพัฒนาระบบจริง' },
    detail: { en: 'I validated the business logic with a mini application before changing the production data flow.', th: 'ผมทดสอบ Business Logic ด้วย Mini Application ก่อนปรับ Data Flow สำหรับใช้งานจริง' },
  },
  {
    title: { en: 'Unify cloud data', th: 'รวมข้อมูลจากหลาย Cloud' },
    summary: { en: 'Designed ELT pipelines across AWS, Google Cloud and Huawei Cloud.', th: 'ออกแบบ ELT Pipeline เชื่อม AWS, Google Cloud และ Huawei Cloud' },
    detail: { en: 'I designed the data workflows and integration across three cloud platforms so billing data could be combined consistently.', th: 'ผมออกแบบ Data Workflow และ Integration ระหว่าง Cloud ทั้งสาม เพื่อรวมข้อมูล Billing ให้เป็นมาตรฐานเดียวกัน' },
  },
  {
    title: { en: 'Measure the recovery', th: 'วัดผลการแก้ปัญหา' },
    summary: { en: 'Restored correct billing for 190+ of 200+ accounts.', th: 'กลับมาออกบิลได้ถูกต้องกว่า 190 จาก 200+ บัญชี' },
    detail: { en: 'Billing data accuracy rose above 90%, and more than 190 customer accounts could be billed correctly.', th: 'ความแม่นยำของข้อมูล Billing เพิ่มขึ้นมากกว่า 90% และบัญชีกว่า 190 รายกลับมาออกบิลได้ถูกต้อง' },
  },
]

export function ApproachComposition({ lang, motion }: { lang: Lang; motion: boolean }) {
  const [hovered, setHovered] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const [pinned, setPinned] = useState<number | null>(null)
  const active = hovered ?? focused ?? pinned
  const t = (en: string, th: string) => lang === 'th' ? th : en

  return <div className={s.approachStory} data-motion={motion ? 'on' : 'off'}
    onPointerLeave={e => { if (e.pointerType === 'mouse') setHovered(null) }}>
    <div className={s.caseMeta}>
      <span>True IDC · AriseIDC</span>
      <span>{t('Product Owner · System Analyst', 'Product Owner · System Analyst')}</span>
    </div>
    <div className={s.storyStages}>
      {stages.map((step, index) => <button type="button" key={step.title.en} className={s.storyStage}
        data-active={active === index} aria-pressed={pinned === index}
        onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(index) }}
        onPointerLeave={e => { if (e.pointerType === 'mouse') setHovered(null) }}
        onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setFocused(index) }}
        onBlur={() => setFocused(null)}
        onClick={() => { setFocused(null); setPinned(previous => previous === index ? null : index) }}>
        <span className={s.storyFigure} aria-hidden="true">
          <StoryTransitionVisual step={index} lang={lang} active={active === index} motion={motion} />
        </span>
        <span className={s.storyStageHeading}>
          <span className={s.storyNumber} aria-label={`${t('Step', 'ขั้นตอน')} ${index + 1}`}>0{index + 1}</span>
          <strong>{step.title[lang]}</strong>
        </span>
        <span className={s.storyStageCopy}>{step.summary[lang]}</span>
      </button>)}
    </div>
    <div className={s.caseOutcome}>
      <div className={s.caseMetric}>
        <span>{t('Correctly billed', 'ออกบิลได้ถูกต้อง')}</span>
        <strong>190+</strong>
        <span>{t('of 200+ customer accounts', 'จากบัญชีลูกค้ากว่า 200 ราย')}</span>
      </div>
      <div className={s.caseResultCopy} key={active ?? 'overview'}>
        <div className={s.caseAccuracy}><strong>&gt;90%</strong><span>{t('billing data accuracy', 'ความแม่นยำของข้อมูล Billing')}</span></div>
        <h3>{active === null ? t('From validated rules to a working product', 'จากกฎที่ผ่านการตรวจสอบสู่ Product ที่ใช้งานได้') : stages[active].title[lang]}</h3>
        <p>{active === null
          ? t('Owned the backlog and roadmap, validated billing logic, and designed the multi-cloud data pipeline.', 'ดูแล Backlog และ Roadmap ตรวจสอบ Billing Logic และออกแบบ Data Pipeline ข้าม Cloud')
          : stages[active].detail[lang]}</p>
        <div className={s.caseClouds} aria-label={t('Cloud platforms', 'แพลตฟอร์ม Cloud')}>
          <span>AWS</span><span>Google Cloud</span><span>Huawei Cloud</span>
        </div>
      </div>
    </div>
    <p className={s.storyHint}>{t('Select a step to see how I approached it.', 'เลือกขั้นตอนเพื่อดูแนวทางที่ผมใช้')}</p>
  </div>
}
