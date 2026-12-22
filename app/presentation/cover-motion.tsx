import s from './presentation.module.css'
import type { Lang } from '@/lib/i18n'

export function CoverMotion({ lang }: { lang: Lang }) {
  const isThai = lang === 'th'

  return <div
    className={s.coverMotion}
    role="img"
    aria-label={isThai ? 'ภาพเคลื่อนไหวสื่อถึงประสบการณ์กว่า 10 ปีด้านระบบ ผลิตภัณฑ์ และการส่งมอบงาน' : 'Animated illustration of 10+ years across systems, products, and delivery'}
  >
    <div className={s.coverMotionAura} />
    <div className={`${s.coverOrbit} ${s.coverOrbitWide}`}><span /></div>
    <div className={`${s.coverOrbit} ${s.coverOrbitTall}`}><span /></div>
    <div className={`${s.coverOrbit} ${s.coverOrbitInner}`}><span /></div>
    <div className={s.coverMotionCore}>
      <strong>10<span>+</span></strong>
      <small>{isThai ? 'ปีในสายเทคโนโลยี' : 'YEARS IN TECH'}</small>
    </div>
    <span className={`${s.coverMotionBadge} ${s.coverMotionBadgeSystems}`}>{isThai ? 'ระบบ' : 'SYSTEMS'}</span>
    <span className={`${s.coverMotionBadge} ${s.coverMotionBadgeProduct}`}>{isThai ? 'ผลิตภัณฑ์' : 'PRODUCT'}</span>
    <span className={`${s.coverMotionBadge} ${s.coverMotionBadgeDelivery}`}>{isThai ? 'ส่งมอบงาน' : 'DELIVERY'}</span>
  </div>
}
