'use client'

import { useEffect, useId, useState } from 'react'
import type { Lang } from '@/lib/i18n'
import s from './presentation.module.css'

const storyLabels = [
  [['0 billable', 'ออกบิลไม่ได้'], ['Rules mapped', 'เข้าใจกฎ Billing']],
  [['Billing rules', 'กฎ Billing'], ['Logic checked', 'ตรวจสอบ Logic']],
  [['3 cloud sources', 'ข้อมูล 3 Cloud'], ['ELT pipeline', 'ELT Pipeline']],
  [['0 / 200+', '0 / 200+'], ['190+ / 200+', '190+ / 200+']],
]

export function StoryTransitionVisual({ step, lang, active, motion }: {
  step: number; lang: Lang; active: boolean; motion: boolean
}) {
  const id = useId().replace(/:/g, '')
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    if (!active || !motion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase(0)
      return
    }
    let frame = 0
    let start: number | undefined
    const animate = (time: number) => {
      if (start === undefined) start = time
      setPhase(((time - start) % 3200) / 3200)
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [active, motion])

  const violet = '#bba1ff', cyan = '#69d9ff', lime = '#ccfa51'
  const gradient = `url(#${id}-story)`
  const glass = `url(#${id}-glass)`
  const wave = Math.sin(phase * Math.PI * 2)
  const pulse = (delay: number) => {
    const t = Math.max(0, Math.min(1, (phase - delay) / (1 - delay)))
    return Math.sin(Math.PI * t) ** 2
  }
  const stable = (value: number) => Number(value.toFixed(3))

  function artwork(target: boolean) {
    if (step === 0) {
      const scatter = [[49,65],[110,42],[219,51],[249,122],[186,167],[66,149]]
      return <g>
        {target && [70, 49, 28].map((r, i) => <circle key={r} cx="150" cy="99"
          r={r + 2 * pulse(i * .1)} fill={i === 0 ? glass : 'none'}
          stroke={i === 2 ? cyan : gradient} strokeWidth="2.5" opacity=".9"/>)}
        {scatter.map(([x,y], i) => {
          const t = (phase + i / scatter.length) % 1
          const travel = t * t * (3 - 2 * t)
          const envelope = Math.sin(Math.PI * phase) ** 2
          const angle = i * Math.PI * 2 / scatter.length
          const rimX = stable(150 + 70 * Math.cos(angle))
          const rimY = stable(99 + 70 * Math.sin(angle))
          return <circle key={i}
            cx={target ? rimX + (150 - rimX) * travel * envelope : x + 13 * Math.sin(phase * Math.PI * 2 + i) * Math.sin(phase * Math.PI)}
            cy={target ? rimY + (99 - rimY) * travel * envelope : y + 10 * Math.cos(phase * Math.PI * 2 + i) * Math.sin(phase * Math.PI)}
            r={target ? 4 + travel : 5} fill={i % 2 ? cyan : violet}
            opacity={target ? 1 - envelope + envelope * Math.sin(Math.PI * t) : 1}/>
        })}
        {target && <>
          <circle cx="150" cy="99" r={13 + 4 * pulse(.1)} fill={lime}/>
          <path d="m150 99 59-59 m-1 1 3-13 13-6-4 14Z" stroke={lime} strokeWidth="3" fill="#38284c"/>
        </>}
      </g>
    }
    if (step === 1) return <g strokeLinejoin="round">
      {[2, 1, 0].map(layer => {
        const shift = target ? 0 : [0, -24, 25][layer]
        const lift = pulse(layer * .12)
        const x = shift + (target ? 0 : (layer - 1) * 14 * wave)
        const y = 40 + layer * 32 + (target ? -13 * lift : 5 * wave * (layer - 1))
        const path = `M48 ${y + 35} L150 ${y - 12} 252 ${y + 35} 150 ${y + 82} Z`
        return <path key={layer} d={path} transform={`translate(${x} 0)`} fill={glass}
          stroke={layer === 0 ? cyan : gradient} strokeWidth="3"/>
      })}
      {target && <path d="m119 75 22 12 42-23" fill="none" stroke={lime} strokeWidth="4" strokeLinecap="round"
        pathLength="1" strokeDasharray="1" strokeDashoffset={active && motion ? pulse(.2) : 0}/>}
    </g>
    if (step === 2) {
      const separation = target ? 9 * pulse(.05) : 15 * wave
      return <g>
        <circle cx={(target ? 120 : 77) - separation} cy="98" r="55" fill={glass} stroke={violet} strokeWidth="3"/>
        <circle cx={(target ? 180 : 223) + separation} cy="98" r="55" fill="#52caff" fillOpacity=".17" stroke={cyan} strokeWidth="3"/>
        {target && <path d="m132 99 13 13 25-29" fill="none" stroke={lime} strokeWidth="4"
          strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1"
          strokeDashoffset={active && motion ? pulse(.12) : 0}/>}
      </g>
    }
    return <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="87" y="26" width="126" height="155" rx="10" fill={glass} stroke={gradient} strokeWidth="3"/>
      {[0, 1, 2].map(i => {
        const y = 55 + i * 42
        const checkOffset = target && active && motion ? pulse(i * .15) : 0
        return <g key={i}>
          <circle cx="111" cy={y} r={9 + (target ? 0 : 1.5 * pulse(i * .12))} fill="none" stroke={cyan} strokeWidth="2"/>
          {target && <path d={`m105 ${y} 5 5 8-11`} fill="none" stroke={lime} strokeWidth="2.8"
            pathLength="1" strokeDasharray="1" strokeDashoffset={checkOffset}/>}
          <path d={`M130 ${y}h${target ? 67 : 45}`} stroke={violet} strokeWidth="3"/>
        </g>
      })}
      {!target && active && motion && <rect x="94" y={32 + 140 * phase} width="112" height="3" rx="1.5"
        fill={cyan} opacity={Math.sin(Math.PI * phase) * .8}/>}
    </g>
  }

  return <svg className={s.storyTransitionSvg} viewBox="0 0 360 190" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-story`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#c16bff"/><stop offset=".55" stopColor="#64cfff"/><stop offset="1" stopColor="#ccfa51"/>
      </linearGradient>
      <radialGradient id={`${id}-halo`}><stop stopColor="#7833ce" stopOpacity=".25"/><stop offset="1" stopColor="#7833ce" stopOpacity="0"/></radialGradient>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2=".85" y2="1">
        <stop stopColor="#a376f5" stopOpacity=".38"/>
        <stop offset=".5" stopColor="#30214e" stopOpacity=".8"/>
        <stop offset="1" stopColor="#42b7da" stopOpacity=".22"/>
      </linearGradient>
    </defs>
    {[0, 1].map(side => <g key={side} transform={`translate(${side * 180 + 2} 0) scale(.59)`}>
      <ellipse cx="150" cy="99" rx="135" ry="97" fill={`url(#${id}-halo)`}/>
      {artwork(side === 1)}
    </g>)}
    {[0, 1].map(side => <g key={side}>
      <text className={s.comparisonLabel} x={90 + side * 180} y="131" textAnchor="middle"
        fill={side === 0 ? '#c0b7d5' : '#ccfa51'}>{side === 0 ? 'AS-IS' : 'TO-BE'}</text>
      <text className={s.comparisonCaption} x={90 + side * 180} y="153" textAnchor="middle">
        {storyLabels[step][side][lang === 'th' ? 1 : 0]}
      </text>
    </g>)}
  </svg>
}

export function ApproachVisual({ step, lang }: { step: number | null; lang: Lang }) {
  const id = useId().replace(/:/g, '')
  const t = (en: string, th: string) => lang === 'th' ? th : en
  const gradient = `url(#${id}-flow)`
  const violet = '#b586ff', cyan = '#69d9ff', lime = '#ccfa51'
  const label = (x: number, y: number, text: string, color = '#e6dcff') =>
    <text x={x} y={y} textAnchor="middle" fill={color} fontSize="12">{text}</text>
  let art
  if (step === null) art = <g>
    <path d="M18 65 C100 65 66 171 140 171 S214 65 282 65 M18 245 C95 245 77 171 140 171 S216 245 282 245" stroke={gradient} strokeWidth="2" fill="none" opacity=".7"/>
    {[{x: 36, y: 69}, {x: 36, y: 240}, {x: 264, y: 69}, {x: 264, y: 240}].map(({x,y}, i) => <g key={i}>
      <circle cx={x} cy={y} r="20" fill="#251841" stroke={i < 2 ? violet : cyan} strokeWidth="1.5"/>
      {label(x, y + 4, `0${i + 1}`, i < 2 ? violet : cyan)}
    </g>)}
    <ellipse cx="150" cy="157" rx="68" ry="33" transform="rotate(-30 150 157)" fill="none" stroke={gradient} strokeWidth="16"/>
    <path d="m150 140 12 17-12 18-12-18Z" fill={gradient}/>
    {label(150, 296, t('From goal to result', 'จากเป้าหมายสู่ผลลัพธ์'), lime)}
  </g>
  else if (step === 0) art = <g>
    {[82, 60, 38, 16].map((r, i) => <circle key={r} cx="150" cy="143" r={r} fill={i === 3 ? lime : 'none'} stroke={i > 1 ? cyan : violet} strokeWidth="2" opacity={1 - i * .08}/>)}
    <path d="M150 143 222 71m-2 1 2-16 12-8-2 18Z" stroke={lime} strokeWidth="2.5" fill="#38284c"/>
    {label(150, 266, t('Goal: restore billing', 'เป้าหมาย: กลับมาออกบิล'), lime)}
  </g>
  else if (step === 1) art = <g>
    <path d="M48 95 150 43l102 52-102 53Z M48 126l102 53 102-53 M48 157l102 53 102-53" stroke={gradient} strokeWidth="3" fill="none" strokeLinejoin="round"/>
    <path d="m118 96 23 13 43-24" stroke={lime} strokeWidth="4" fill="none" strokeLinecap="round"/>
    {label(150, 257, t('Validate a PoC', 'ตรวจสอบ PoC'), lime)}
    {label(150, 277, t('Then build the pipeline', 'แล้วสร้าง Pipeline'))}
  </g>
  else if (step === 2) art = <g>
    <circle cx="112" cy="143" r="66" fill="#8f51e8" fillOpacity=".22" stroke={violet} strokeWidth="2"/>
    <circle cx="188" cy="143" r="66" fill="#52caff" fillOpacity=".19" stroke={cyan} strokeWidth="2"/>
    <path d="m136 145 10 10 20-23" fill="none" stroke={lime} strokeWidth="3.5" strokeLinecap="round"/>
    {label(88, 147, t('Business', 'ธุรกิจ'), violet)}
    {label(214, 147, t('Engineering', 'ทีมพัฒนา'), cyan)}
    {label(150, 260, t('Shared understanding', 'เข้าใจตรงกัน'), lime)}
  </g>
  else art = <g>
    <path d="M40 216h220" stroke={violet} strokeWidth="2"/>
    <circle cx="92" cy="216" r="3" fill={violet}/>
    <rect x="186" y="77" width="44" height="139" rx="5" fill={gradient}/>
    {label(92, 193, '0', violet)}{label(208, 67, '190+', lime)}
    {label(92, 238, t('Before', 'ก่อน'))}{label(208, 238, t('After', 'หลัง'))}
    {label(150, 275, t('Accounts billed correctly', 'บัญชีที่ออกบิลถูกต้อง'), lime)}
  </g>
  const descriptions = [
    t('Target for restoring billing', 'เป้าหมายการแก้ปัญหาออกบิล'),
    t('Proof of concept before building the pipeline', 'พิสูจน์แนวทางก่อนสร้าง Pipeline'),
    t('Business and engineering agree on the solution', 'ทีมธุรกิจและทีมพัฒนาเข้าใจแนวทางร่วมกัน'),
    t('Billing improved from zero to 190 or more accounts', 'บัญชีที่ออกบิลได้เพิ่มจาก 0 เป็นกว่า 190 บัญชี'),
  ]
  return <svg className={s.approachSvg} viewBox={step === null ? '0 0 300 310' : '25 40 250 220'} role="img" aria-label={step === null ? t('Four steps from goal to result', '4 ขั้นตอนจากเป้าหมายสู่ผลลัพธ์') : descriptions[step]}>
    <defs>
      <linearGradient id={`${id}-flow`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c16bff"/><stop offset=".55" stopColor="#64cfff"/><stop offset="1" stopColor="#ccfa51"/></linearGradient>
      <radialGradient id={`${id}-glow`}><stop stopColor="#7833ce" stopOpacity=".34"/><stop offset="1" stopColor="#7833ce" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="150" cy="155" rx="148" ry="148" fill={`url(#${id}-glow)`}/>
    {art}
  </svg>
}
