'use client'

import { useState } from 'react'
import type { Lang } from '@/lib/i18n'
import { StoryTransitionVisual } from './approach-visual'
import career from './career.json'
import s from './presentation.module.css'

type Copy = { en: string; th: string }
type Evidence = { company: string; work: Copy }
type Stage = { title: Copy; summary: Copy; evidence: Evidence[] }

const stages: Stage[] = [
  {
    title: { en: 'Understand the problem', th: 'เข้าใจปัญหา' },
    summary: { en: 'Trace the process and identify what users need.', th: 'ศึกษากระบวนการและความต้องการของผู้ใช้' },
    evidence: [
      { company: 'Hoya Lens Thailand', work: { en: 'Mapped production output against each line’s plan.', th: 'วิเคราะห์ผลผลิตเทียบแผนของแต่ละสายการผลิต' } },
      { company: 'Pruksa Real Estate', work: { en: 'Mapped approval roles and sequential or parallel rules.', th: 'วิเคราะห์บทบาทและกฎอนุมัติแบบลำดับและขนาน' } },
      { company: 'PTG Energy', work: { en: 'Mapped submission and approval for 10+ request types.', th: 'วิเคราะห์ขั้นตอนยื่นและอนุมัติคำขอกว่า 10 ประเภท' } },
    ],
  },
  {
    title: { en: 'Design the solution', th: 'ออกแบบแนวทางแก้ไข' },
    summary: { en: 'Turn requirements into workflows, data models and APIs.', th: 'แปลงความต้องการเป็น Workflow, Data Model และ API' },
    evidence: [
      { company: 'PTT Digital', work: { en: 'Built asset registration, repair and claim features.', th: 'พัฒนาฟีเจอร์ทะเบียน ซ่อม และเคลมทรัพย์สิน' } },
      { company: 'Ngern Tid Lor', work: { en: 'Built insurance services and comparison for up to 5 plans.', th: 'พัฒนาบริการประกันและเปรียบเทียบได้สูงสุด 5 แผน' } },
      { company: 'True e-Logistics', work: { en: 'Designed dispatch by cluster, zone and driver.', th: 'ออกแบบการจ่ายงานตาม Cluster, Zone และคนขับ' } },
      { company: 'GoFive', work: { en: 'Designed APIs and schemas for 3 connected SaaS products.', th: 'ออกแบบ API และ Schema เชื่อม SaaS 3 ผลิตภัณฑ์' } },
      { company: 'SCB TechX', work: { en: 'Designed loan disbursement flows and 10+ API specs.', th: 'ออกแบบขั้นตอนเบิกจ่ายสินเชื่อและข้อกำหนด API กว่า 10 ตัว' } },
    ],
  },
  {
    title: { en: 'Align delivery teams', th: 'ประสานทีมส่งมอบ' },
    summary: { en: 'Review scope with stakeholders and guide delivery.', th: 'ทบทวนขอบเขตกับผู้เกี่ยวข้องและนำทีมส่งมอบ' },
    evidence: [
      { company: 'True Corporation', work: { en: 'Led Scrum ceremonies for 10+ people on contract renewals.', th: 'นำ Scrum ให้ทีมกว่า 10 คนในงานต่ออายุสัญญา' } },
      { company: 'NetBay', work: { en: 'Demoed i-BOX to 4–5 clients and prepared pricing proposals.', th: 'สาธิต i-BOX ให้ลูกค้า 4–5 รายและจัดทำข้อเสนอราคา' } },
      { company: 'Socket9', work: { en: 'Led 13 analysts and developers across 10+ projects.', th: 'ดูแลทีม Analyst และ Developer 13 คนในกว่า 10 โครงการ' } },
      { company: 'True Universal Communication', work: { en: 'Led 5 releases through CAB and production deployment.', th: 'นำการส่งมอบ 5 รอบผ่าน CAB และขึ้น Production' } },
    ],
  },
  {
    title: { en: 'Validate and improve', th: 'ตรวจผลและปรับปรุง' },
    summary: { en: 'Test assumptions and check the outcome with real data.', th: 'ทดสอบแนวทางและตรวจผลด้วยข้อมูลจริง' },
    evidence: [
      { company: 'Buzzebees', work: { en: 'Standardized integration APIs, reducing errors by 30%+.', th: 'วางมาตรฐาน API ลดข้อผิดพลาดการเชื่อมระบบกว่า 30%' } },
      { company: 'True IDC', work: { en: 'Validated billing logic and restored correct billing for 190+ accounts.', th: 'ตรวจสูตร Billing และแก้ให้ออกบิลถูกต้องกว่า 190 บัญชี' } },
      { company: 'AI Application Development', work: { en: 'Built RAG applications and LangGraph agents to test ideas.', th: 'สร้าง RAG และ LangGraph Agents เพื่อทดลองแนวทาง' } },
    ],
  },
]

const startingPoints: Record<string, Copy> = {
  'Hoya Lens Thailand': { en: 'Needed visibility into output against production plans.', th: 'ต้องการเห็นผลผลิตเทียบแผนของแต่ละสาย' },
  'Pruksa Real Estate': { en: 'Approval rules varied by role and sequence.', th: 'กฎอนุมัติแตกต่างตามบทบาทและลำดับ' },
  'PTG Energy': { en: '10+ request types needed clear approval paths.', th: 'คำขอกว่า 10 ประเภทต้องมีเส้นทางอนุมัติชัดเจน' },
  'PTT Digital': { en: 'Asset registration, repairs and claims needed system features.', th: 'งานทะเบียน ซ่อม และเคลมทรัพย์สินต้องมีฟีเจอร์รองรับ' },
  'Ngern Tid Lor': { en: 'Brokers needed to compare suitable insurance plans.', th: 'นายหน้าต้องเปรียบเทียบแผนประกันที่เหมาะสม' },
  'True e-Logistics': { en: 'Last-mile jobs needed routing by area and driver.', th: 'งานส่งปลายทางต้องจัดสรรตามพื้นที่และคนขับ' },
  'GoFive': { en: 'Three SaaS products needed a common data source.', th: 'SaaS 3 ผลิตภัณฑ์ต้องใช้แหล่งข้อมูลร่วมกัน' },
  'SCB TechX': { en: 'Loan drawdowns needed a defined flow and interfaces.', th: 'การเบิกจ่ายสินเชื่อต้องมีขั้นตอนและจุดเชื่อมต่อชัดเจน' },
  'True Corporation': { en: 'Renewals needed personalized promotion offers.', th: 'การต่ออายุสัญญาต้องรองรับข้อเสนอเฉพาะบุคคล' },
  'NetBay': { en: 'Prospective clients needed to see document workflows in practice.', th: 'ลูกค้าต้องการเห็นขั้นตอนจัดการเอกสารจากการใช้งานจริง' },
  'Socket9': { en: 'Multiple projects needed coordinated analysis and development.', th: 'หลายโครงการต้องประสานทีมวิเคราะห์และพัฒนา' },
  'True Universal Communication': { en: 'Each production release needed CAB review and a deployment plan.', th: 'แต่ละรอบขึ้นระบบต้องผ่าน CAB และมีแผน Deployment' },
  'Buzzebees': { en: 'Client integrations needed a consistent transaction interface.', th: 'การเชื่อมระบบลูกค้าต้องมีรูปแบบส่งรายการที่สม่ำเสมอ' },
  'True IDC': { en: 'Billing calculations were incorrect for 200+ accounts.', th: 'สูตร Billing ไม่ถูกต้องสำหรับบัญชีกว่า 200 บัญชี' },
  'AI Application Development': { en: 'AI use cases needed practical prototypes for validation.', th: 'กรณีใช้งาน AI ต้องมีต้นแบบเพื่อทดลองแนวทาง' },
}

export function ApproachComposition({ lang, motion }: { lang: Lang; motion: boolean }) {
  const [hovered, setHovered] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const [pinned, setPinned] = useState<number | null>(null)
  const active = hovered ?? focused ?? pinned
  const t = (en: string, th: string) => lang === 'th' ? th : en
  const workplaces = career.filter(job => job.role !== 'Career Break').length

  return <div className={s.approachStory} data-motion={motion ? 'on' : 'off'}
    onPointerLeave={e => { if (e.pointerType === 'mouse') setHovered(null) }}>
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
    <div className={s.storyResult}>
      <div className={s.storyMetric}>
        <span>{active === null ? t('Career experience', 'ประสบการณ์ทำงาน') : t('Work examples', 'ตัวอย่างงาน')}</span>
        <strong>{active === null ? workplaces : `0${active + 1}`}</strong>
        <span>{active === null ? t('organizations', 'องค์กร') : stages[active].title[lang]}</span>
      </div>
      <div className={s.storyResultCopy} key={active ?? 'overview'}>
        {active === null ? <>
          <h3>{t('One approach across diverse roles', 'วิธีทำงานที่ใช้ตลอดเส้นทางอาชีพ')}</h3>
          <p>{t('From hands-on development to system analysis, product ownership and team leadership. Explore each step for examples across my career.', 'จากการพัฒนาระบบสู่การวิเคราะห์ ดูแลผลิตภัณฑ์ และนำทีม เลือกแต่ละขั้นตอนเพื่อดูตัวอย่างจากประสบการณ์ทั้งหมด')}</p>
        </> : <>
          <h3>{stages[active].title[lang]}</h3>
          <ul className={s.storyEvidence}>{stages[active].evidence.map(item => <li key={item.company}>
            <strong>{item.company}</strong>
            <span className={s.evidenceBefore}><b>{t('Before', 'ก่อน')}</b> {startingPoints[item.company][lang]}</span>
            <span><b>{t('After', 'หลัง')}</b> {item.work[lang]}</span>
          </li>)}</ul>
        </>}
      </div>
    </div>
    <p className={s.storyHint}>{t('Hover to replay the change and explore examples. Select to keep open.', 'วางเมาส์เพื่อดูภาพก่อนและหลังพร้อมตัวอย่าง หรือเลือกเพื่อเปิดค้าง')}</p>
  </div>
}
