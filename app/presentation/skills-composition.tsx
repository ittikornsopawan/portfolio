'use client'

import { useState } from 'react'
import { Chip, TechTile, groups, practices, softSkills } from '@/components/Skills'
import { Compass, Code2, Server, Sparkles } from '@/components/PixelIcon'
import { i18n, type Lang } from '@/lib/i18n'
import s from './presentation.module.css'

const sections = [
  { key: 'skills', Icon: Compass, example: { en: 'At GoFive, I designed APIs and schemas to connect three SaaS products.', th: 'ที่ GoFive ผมออกแบบ API และ Schema เพื่อเชื่อม SaaS 3 ผลิตภัณฑ์' },
    sources: [{ label: 'DDD · Microsoft', url: 'https://learn.microsoft.com/en-us/azure/architecture/microservices/model/tactical-ddd' }, { label: 'BPMN · OMG', url: 'https://www.omg.org/spec/BPMN/' }] },
  { key: 'stacks', Icon: Code2, featured: ['C#', '.NET', 'TypeScript', 'Python', 'Node.js', 'SQL Server'],
    example: { en: 'At Hoya Lens Thailand, I built production monitoring and internal request applications with .NET.', th: 'ที่ Hoya Lens Thailand ผมพัฒนาระบบติดตามการผลิตและคำขอภายในด้วย .NET' },
    sources: [{ label: '.NET · Microsoft', url: 'https://learn.microsoft.com/en-us/dotnet/architecture/' }] },
  { key: 'technologies', Icon: Server, featured: ['AWS', 'Google Cloud', 'Docker', 'Git', 'GitHub'],
    example: { en: 'At True IDC, I designed billing data pipelines across AWS, GCP and Huawei Cloud.', th: 'ที่ True IDC ผมออกแบบ Data Pipeline สำหรับ Billing บน AWS, GCP และ Huawei Cloud' },
    sources: [{ label: 'Cloud computing · AWS', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/what-is-cloud-computing.html' }] },
  { key: 'ai', Icon: Sparkles, featured: ['Claude', 'Codex', 'Hermes Agent'],
    example: { en: 'I built RAG prototypes and LangGraph agents and used AI tools for design and documentation at Socket9.', th: 'ผมสร้างต้นแบบ RAG และ LangGraph Agents พร้อมใช้เครื่องมือ AI ในงานออกแบบและเอกสารที่ Socket9' },
    sources: [{ label: 'RAG · Microsoft', url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/retrieval-augmented-generation' }, { label: 'LangGraph · LangChain', url: 'https://docs.langchain.com/oss/python/langgraph/overview' }] },
] as const

export function SkillsComposition({ lang, motion }: { lang: Lang; motion: boolean }) {
  const [hovered, setHovered] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const [pinned, setPinned] = useState<number | null>(null)
  const active = hovered ?? focused ?? pinned
  const t = (en: string, th: string) => lang === 'th' ? th : en

  return <div className={s.skillsComposition} data-motion={motion ? 'on' : 'off'}>
    <div className={s.webSkillsGrid}>
      {sections.map((section, index) => {
        const group = groups.find(group => group.key === section.key)
        const items = group?.subgroups.flatMap(sub => sub.items) ?? []
        const featured = 'featured' in section
          ? section.featured.flatMap(name => items.filter(item => item.name === name))
          : []
        return <section key={section.key} className={`glass-card ${s.webSkillCard}`} data-active={active === index}
          onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(index) }}
          onPointerLeave={e => { if (e.pointerType === 'mouse') setHovered(null) }}
          onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setFocused(index) }}
          onBlur={() => setFocused(null)}>
          <button type="button" className={s.webSkillHeading} aria-pressed={pinned === index}
            onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setFocused(index) }}
            onBlur={() => setFocused(null)}
            onClick={() => setPinned(previous => previous === index ? null : index)}>
            <span className={s.webSkillIcon}><section.Icon size={22} aria-hidden="true"/></span>
            <span><strong>{i18n.skills.groups[section.key].title[lang]}</strong>
              <small>{i18n.skills.groups[section.key].desc[lang]}</small></span>
          </button>
          {section.key === 'skills' ? <ul className={s.webSkillChips}>
            {practices.map((item, i) => <Chip key={item.name} item={item} index={i}/>)}
          </ul> : <ul className={s.webSkillTiles}>
            {featured.map((item, i) => <TechTile key={item.name} item={item} coreLabel={i18n.skills.core[lang]} index={i}/>)}
          </ul>}
          {section.key === 'ai' && <ul className={s.webSkillChips}>
            {items.filter(item => item.name === 'RAG' || item.name === 'Prompt Engineering').map((item, i) =>
              <Chip key={item.name} item={item} index={i}/>)}
            <li className="tag-chip tag-chip--highlight">LangGraph</li>
          </ul>}
        </section>
      })}
    </div>
    <div className={s.capabilityDetail} key={active ?? 'overview'}>
      {active === null ? <div className={s.webSoftSkills}>
        <strong>{i18n.skills.softTitle[lang]}</strong>
        <div>{softSkills.map(skill => <span key={skill.label.en}>{skill.label[lang]}</span>)}</div>
      </div> : <>
        <p>{sections[active].example[lang]}</p>
        {groups.find(group => group.key === sections[active].key)?.subgroups.map(sub =>
          <p key={sub.label} className={s.webSkillSubgroup}><strong>{sub.label}</strong> · {sub.items.map(item => item.name).join(' · ')}</p>)}
        <div className={s.capabilitySources}>{sections[active].sources.map(source =>
          <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}</div>
      </>}
    </div>
    <div className={s.skillsEducation}>
      <div><span>{t('Education', 'การศึกษา')}</span><strong>{t('Computer Engineering', 'วิศวกรรมคอมพิวเตอร์')}</strong>
        <p>{t('Bachelor’s degree · Rajamangala University of Technology Thanyaburi', 'ปริญญาตรี · มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี')}</p></div>
      <div><span>{t('Languages', 'ภาษา')}</span><strong>{t('Thai · English', 'ไทย · อังกฤษ')}</strong>
        <p>{t('Native · Intermediate', 'ภาษาแม่ · ปานกลาง')}</p></div>
    </div>
  </div>
}
