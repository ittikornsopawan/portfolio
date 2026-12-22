'use client'

import { Briefcase, Layers, Link2 } from '@/components/PixelIcon'
import { businessImpacts } from './business-impact'
import s from './presentation.module.css'
import type { Lang } from '@/lib/i18n'

const featuredProjects = [
  { company: 'Buzzebees', Icon: Link2 },
  { company: 'GoFive', Icon: Layers },
  { company: 'SCB TechX', Icon: Briefcase },
].map(({ company, Icon }) => {
  const project = businessImpacts.find(item => item.company === company)
  if (!project) throw new Error(`Missing selected project data for ${company}`)
  return { project, Icon }
})

export function ProjectsComposition({ lang, motion }: { lang: Lang; motion: boolean }) {
  const t = (en: string, th: string) => lang === 'th' ? th : en

  return <div className={s.projectShowcase} data-motion={motion ? 'on' : 'off'}>
    {featuredProjects.map(({ project, Icon }, index) => <article className={s.projectHighlight} key={project.company}>
      <header className={s.projectHighlightHeader}>
        <span className={s.projectHighlightNumber}>0{index + 1}</span>
        <span className={s.projectHighlightIcon}><Icon size={20} aria-hidden="true" /></span>
        <strong>{project.company}</strong>
      </header>
      <h3>{project.title[lang]}</h3>
      <div className={s.projectHighlightMetric}>
        <strong>{project.metric}</strong>
        <span>{project.measure[lang]}</span>
      </div>
      <p className={s.projectHighlightContext}>{project.context[lang]}</p>
      <div className={s.projectHighlightOutcome}>
        <span>{t('Outcome', 'ผลลัพธ์')}</span>
        <p>{project.outcome[lang]}</p>
      </div>
    </article>)}
  </div>
}
