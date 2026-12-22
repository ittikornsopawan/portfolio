import { i18n, type Lang } from '@/lib/i18n'
import s from './presentation.module.css'

export function RoleComparison({ lang, motion }: { lang: Lang; motion: boolean }) {
  const t = (en: string, th: string) => lang === 'th' ? th : en

  return <div className={s.roleComparison} data-motion={motion ? 'on' : 'off'}>
    {i18n.hero.openToWork.roles.map((role, index) => <article key={role.name} className={s.roleCompareCard}>
      <header className={s.roleCompareHeader}>
        <span>0{index + 1}</span>
        <h3>{role.name}</h3>
      </header>
      <p className={s.roleTagline}>{role.tagline[lang]}</p>
      <div className={s.roleMetrics}>
        {role.metrics.slice(0, 2).map(metric => <div key={metric.value}>
          <strong>{metric.value}</strong>
          <span>{metric.label[lang]}</span>
        </div>)}
      </div>
      <section className={s.roleProof}>
        <h4>{t('Proof from real work', 'ผลงานที่เกี่ยวข้อง')} · {role.evidence[0].company}</h4>
        <p>{role.evidence[0].text[lang]}</p>
      </section>
      <section className={s.rolePlan}>
        <h4>{t('90-day outcome', 'เป้าหมายใน 90 วัน')}</h4>
        <p>{role.plan[2][lang]}</p>
      </section>
    </article>)}
  </div>
}
