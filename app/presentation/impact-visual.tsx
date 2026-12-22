'use client'

import { useId } from 'react'
import type { Lang } from '@/lib/i18n'
import type { businessImpacts } from './business-impact'
import s from './presentation.module.css'

type Impact = (typeof businessImpacts)[number]

export function ImpactVisual({ index, impact, lang }: { index: number; impact: Impact; lang: Lang }) {
  const id = useId().replace(/:/g, '')
  const t = (en: string, th: string) => lang === 'th' ? th : en
  const gradient = `url(#${id}-gradient)`
  const ink = '#e9e0ff'
  const line = '#a984f4'
  const cyan = '#64ddff'
  const lime = '#ccfa51'
  const text = (x: number, y: number, label: string, color = ink) =>
    <text x={x} y={y} fill={color} fontSize="12" textAnchor="middle">{label}</text>
  const node = (x: number, y: number, label: string, color = line) => <g>
    <circle cx={x} cy={y} r="20" fill="#23163f" stroke={color} strokeWidth="1.6" />
    <circle cx={x} cy={y} r="13" fill={color} opacity=".2" />
    {text(x, y + 4, label, color)}
  </g>
  let drawing
  if (index === 0) drawing = <g>
    {[0, 1, 2, 3].map(i => <g key={i} transform={`translate(${38 + i * 53} ${196 - i * 23})`}>
      <rect width="37" height="65" rx="5" fill={gradient} opacity={.45 + i * .17} />
      <path d="M8 15h21M8 24h16M8 33h20" stroke="#f0dcff" strokeWidth="2" opacity=".8"/>
    </g>)}
    <path d="M30 173 Q145 150 247 65" stroke={lime} strokeWidth="2.5" fill="none"/>
    <path d="m235 67 13-3-4 13" stroke={lime} strokeWidth="2.5" fill="none"/>
    {text(150, 283, t('Billing restored', 'กลับมาออกบิลได้'), lime)}
  </g>
  else if (index === 1) drawing = <g fill="none" strokeLinecap="round">
    {[0, 1, 2, 3].map(i => <path key={i} d={`M24 ${70 + i * 44} C95 ${70 + i * 44} 90 145 150 145 S207 ${83 + i * 34} 276 ${83 + i * 34}`} stroke={gradient} strokeWidth="5" opacity=".85"/>)}
    <circle cx="150" cy="145" r="25" fill="#28164a" stroke={cyan} strokeWidth="2"/>
    <path d="m140 145 7 7 14-16" stroke={lime} strokeWidth="3"/>
    {text(150, 275, t('Standard API flow', 'API มาตรฐาน'), lime)}
  </g>
  else if (index === 2) drawing = <g>
    {Array.from({ length: 13 }, (_, i) => {
      const angle = (i / 13) * Math.PI * 2 - Math.PI / 2
      const x = 150 + 97 * Math.cos(angle), y = 145 + 97 * Math.sin(angle)
      return <g key={i}><path d={`M150 145L${x} ${y}`} stroke={line} opacity=".5"/><circle cx={x} cy={y} r="10" fill={i < 3 ? cyan : line}/></g>
    })}
    <circle cx="150" cy="145" r="32" fill={gradient} />
    {text(150, 150, '13', '#fff')}
    {text(150, 283, t('Team delivery', 'ทีมส่งมอบงาน'), lime)}
  </g>
  else if (index === 3) drawing = <g>
    <path d="M50 145H250" stroke={gradient} strokeWidth="4" />
    {node(50, 145, '01', line)}{node(150, 145, '02', cyan)}{node(250, 145, '03', lime)}
    {text(50, 188, t('Loan', 'สินเชื่อ'))}
    {text(150, 188, t('Drawdown', 'เบิกเงิน'))}
    {text(250, 188, t('Disburse', 'เบิกจ่าย'))}
    {text(150, 273, t('Loan disbursement flow', 'ขั้นตอนเบิกจ่ายสินเชื่อ'), lime)}
  </g>
  else if (index === 4) drawing = <g>
    {[55, 150, 245].map((x, i) => <g key={x}>
      <path d={`M${x} 100 Q${x} 150 150 189`} stroke={gradient} strokeWidth="2.5" fill="none"/>
      {node(x, 80, String(i + 1), [line, cyan, lime][i])}
      {text(x, 49, ['empeo', 'Venio', 'Salebear'][i])}
    </g>)}
    <path d="M117 188v35c0 20 66 20 66 0v-35" fill="#32205c" stroke={cyan} strokeWidth="2"/>
    <ellipse cx="150" cy="188" rx="33" ry="12" fill={gradient}/>
    {text(150, 278, t('Shared data source', 'แหล่งข้อมูลร่วม'), lime)}
  </g>
  else if (index === 5) drawing = <g>
    {[0, 1, 2, 3, 4].map(i => <g key={i}>
      <path d={`M58 145 Q100 145 140 ${58 + i * 43}`} stroke={line} strokeWidth="1.5" fill="none"/>
      <circle cx="151" cy={58 + i * 43} r="11" fill={i === 4 ? 'none' : i % 2 ? cyan : line} stroke={i === 4 ? line : 'none'} strokeDasharray={i === 4 ? '3 3' : undefined}/>
      <path d={`M163 ${58 + i * 43} L225 145`} stroke={cyan} opacity=".5"/>
    </g>)}
    {node(42, 145, 'i-BOX', line)}{node(246, 145, t('Quote', 'ราคา'), lime)}
    {text(150, 285, t('Demo and proposals', 'สาธิตและเสนอราคา'), lime)}
  </g>
  else if (index === 6) drawing = <g>
    {Array.from({ length: 8 }, (_, i) => {
      const y = 48 + i * 27
      return <g key={i}><path d={`M44 ${y} H112 Q130 ${y} 150 151 H247`} stroke={i % 2 ? cyan : line} strokeWidth="2" fill="none"/><circle cx="44" cy={y} r="4" fill={line}/></g>
    })}
    {node(250, 151, 'K2', lime)}
    {text(150, 281, t('Approval workflows', 'กระบวนการอนุมัติ'), lime)}
  </g>
  else drawing = <g>
    {[92, 208].map((x, i) => <g key={x}>
      <path d={`M150 74 Q${x} 85 ${x} 150`} stroke={gradient} strokeWidth="3" fill="none"/>
      {node(x, 172, i ? 'TMH' : 'TO', i ? cyan : line)}
    </g>)}
    {node(150, 63, t('Offer', 'ข้อเสนอ'), lime)}
    <path d="M92 198 Q150 259 208 198" stroke={gradient} strokeWidth="2" fill="none"/>
    {text(150, 280, t('Personalized renewal', 'ต่ออายุเฉพาะบุคคล'), lime)}
  </g>

  return <div className={s.activeImpactVisual}>
    <svg viewBox="0 0 300 310" role="img" aria-label={impact.title[lang]}>
      <defs>
        <linearGradient id={`${id}-gradient`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#a65cff"/><stop offset=".55" stopColor="#63bfff"/><stop offset="1" stopColor="#b9f854"/>
        </linearGradient>
        <radialGradient id={`${id}-halo`}><stop stopColor="#7540d0" stopOpacity=".35"/><stop offset="1" stopColor="#7540d0" stopOpacity="0"/></radialGradient>
      </defs>
      <ellipse cx="150" cy="150" rx="145" ry="145" fill={`url(#${id}-halo)`}/>
      {drawing}
    </svg>
    <p>{impact.company}</p>
    <strong>{impact.metric} <span>{impact.measure[lang]}</span></strong>
    <p className={s.visualContext}>{impact.context[lang]}</p>
  </div>
}
