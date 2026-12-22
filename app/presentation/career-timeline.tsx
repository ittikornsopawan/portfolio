'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Lang } from '@/lib/i18n'
import career from './career.json'
import s from './presentation.module.css'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
type Job = (typeof career)[number]
type Preview = { job: Job; anchor: HTMLButtonElement }

function workDuration(period: string, lang: Lang, today: Date) {
  const dates = period.split(' – ')
  const parseMonth = (value: string) => {
    const [month, year] = value.split(' ')
    return Number(year) * 12 + months.indexOf(month)
  }
  const start = parseMonth(dates[0])
  const end = !dates[1] ? start : dates[1] === 'Present'
    ? today.getFullYear() * 12 + today.getMonth()
    : parseMonth(dates[1])
  const total = Math.max(0, end - start + 1)
  const years = Math.floor(total / 12)
  const remainder = total % 12
  return [
    years ? (lang === 'th' ? `${years} ปี` : `${years} yr${years === 1 ? '' : 's'}`) : '',
    remainder ? (lang === 'th' ? `${remainder} เดือน` : `${remainder} mo${remainder === 1 ? '' : 's'}`) : '',
  ].filter(Boolean).join(' ')
}

export function CareerTimeline({ lang, motion }: { lang: Lang; motion: boolean }) {
  const [today] = useState(() => new Date())
  const [preview, setPreview] = useState<Preview | null>(null)
  const [pinned, setPinned] = useState(false)
  const [closing, setClosing] = useState(false)
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null)
  const panel = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pinnedRef = useRef(false)
  const restoringFocus = useRef(false)
  const focusPanel = useRef(false)
  const t = (en: string, th: string) => lang === 'th' ? th : en

  const cancelTimers = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    if (hoverTimer.current) clearTimeout(hoverTimer.current)
  }, [])

  const open = useCallback((job: Job, anchor: HTMLButtonElement, pin = false) => {
    if (pinnedRef.current && !pin) return
    cancelTimers()
    if (pin) { pinnedRef.current = true; setPinned(true) }
    setClosing(false)
    setPreview(previous => previous?.job.company === job.company ? previous : { job, anchor })
  }, [cancelTimers])

  const close = useCallback((restore = false) => {
    cancelTimers()
    if (restore && preview) {
      restoringFocus.current = true
      preview.anchor.focus({ preventScroll: true })
      restoringFocus.current = false
    }
    pinnedRef.current = false
    setPinned(false)
    setClosing(true)
    closeTimer.current = setTimeout(() => {
      setPreview(null)
      setPosition(null)
      setClosing(false)
    }, motion && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 160 : 0)
  }, [cancelTimers, motion, preview])

  const closeSoon = () => {
    cancelTimers()
    if (!pinnedRef.current) hoverTimer.current = setTimeout(() => close(), 220)
  }

  useEffect(() => () => cancelTimers(), [cancelTimers])
  useEffect(() => {
    if (!preview) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close(pinnedRef.current || !!panel.current?.contains(document.activeElement))
      }
    }
    const onPointer = (event: PointerEvent) => {
      if (!(event.target as Element).closest('[data-career-panel], [data-career-trigger]')) close()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [preview, close])

  useLayoutEffect(() => {
    if (!preview || !panel.current) return
    let frame = 0
    const place = () => {
      if (!panel.current) return
      const rect = preview.anchor.getBoundingClientRect()
      const width = panel.current.offsetWidth
      const height = panel.current.offsetHeight
      const edge = 12
      const gap = 10
      const sheet = window.matchMedia('(max-width: 700px), (pointer: coarse)').matches
      let left = rect.right + gap
      let top = rect.top
      if (sheet) {
        left = (window.innerWidth - width) / 2
        top = window.innerHeight - height - edge
      } else {
        if (left + width > window.innerWidth - edge) left = rect.left - width - gap
        if (left < edge) {
          left = rect.left
          top = rect.bottom + gap
          if (top + height > window.innerHeight - edge) top = rect.top - height - gap
        }
      }
      const next = {
        left: Math.max(edge, Math.min(left, window.innerWidth - width - edge)),
        top: Math.max(edge, Math.min(top, window.innerHeight - height - edge)),
      }
      setPosition(previous => previous?.left === next.left && previous.top === next.top ? previous : next)
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(place)
    }
    place()
    const observer = new ResizeObserver(schedule)
    observer.observe(panel.current)
    window.addEventListener('resize', schedule)
    window.addEventListener('scroll', schedule, true)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scroll', schedule, true)
    }
  }, [preview])

  useLayoutEffect(() => {
    if (pinned && focusPanel.current && position) {
      focusPanel.current = false
      closeButton.current?.focus({ preventScroll: true })
    }
  }, [pinned, position])

  const jobs = [...career].reverse()
  const phases = [
    { title: t('Development', 'พัฒนาระบบ'), years: '2016 – 2020', jobs: jobs.slice(0, 4) },
    { title: t('System Analysis', 'วิเคราะห์ระบบ'), years: '2020 – 2022', jobs: jobs.slice(4, 9) },
    { title: 'Senior System Analyst', years: t('2022 – Present', '2022 – ปัจจุบัน'), jobs: jobs.slice(9) },
  ]

  return <>
    <div className={s.careerOverview}>
      <p className={s.careerIntro}>{t('From hands-on development to system design, product ownership and team leadership.', 'จากการพัฒนาระบบ สู่การออกแบบระบบ ดูแลผลิตภัณฑ์ และนำทีม')}</p>
      <p className={s.careerHint}>{t('Hover to preview · Select to keep open', 'วางเมาส์เพื่อดูตัวอย่าง · กดเพื่อเปิดค้าง')}</p>
    </div>
    <div className={s.phaseGrid}>
      {phases.map((phase, index) => <section key={index} className={s.phase} data-phase={index}>
        <header className={s.phaseHeader}>
          <span className={s.phaseNumber}>0{index + 1}</span>
          <div><p>{phase.years}</p><h3>{phase.title}</h3></div>
        </header>
        <ol className={s.phaseList}>
          {phase.jobs.map(job => {
            const isOpen = preview?.job.company === job.company && !closing
            return <li key={job.company} data-open={isOpen} data-break={job.role === 'Career Break' || undefined}>
              <button type="button" data-career-trigger className={s.jobButton}
                aria-label={`${job.company}, ${job.role}, ${job.period}, ${workDuration(job.period, lang, today)}`}
                aria-expanded={isOpen} aria-controls={isOpen ? 'career-panel' : undefined}
                onPointerEnter={e => {
                  if (e.pointerType !== 'mouse' || pinnedRef.current) return
                  const anchor = e.currentTarget
                  cancelTimers()
                  hoverTimer.current = setTimeout(() => open(job, anchor), 120)
                }}
                onPointerLeave={e => {
                  if (e.pointerType === 'mouse') closeSoon()
                }}
                onClick={e => {
                  if (isOpen && pinnedRef.current) { close(true); return }
                  focusPanel.current = e.detail === 0
                  open(job, e.currentTarget, true)
                }}>
                <span className={s.jobPeriod}>{job.period}</span>
                <span className={s.jobName}>{job.company} <span className={s.jobDuration}>{workDuration(job.period, lang, today)}</span>
                  <svg className={s.jobChevron} viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <span className={s.jobRole}>{job.role}</span>
              </button>
              <p className={s.jobSummary}>{job.summary[lang]}</p>
            </li>
          })}
        </ol>
      </section>)}
    </div>
    {preview && createPortal(
      <div key={preview.job.company} ref={panel} id="career-panel" role="region" aria-label={t('Career details', 'รายละเอียดการทำงาน')}
        data-career-panel data-closing={closing} data-motion={motion ? 'on' : 'off'} className={s.careerPreview}
        style={position ? { left: position.left, top: position.top } : { visibility: 'hidden' }}
        onPointerEnter={e => { if (e.pointerType === 'mouse') cancelTimers() }}
        onPointerLeave={e => { if (e.pointerType === 'mouse') closeSoon() }}>
        <div className={s.previewHeader}>
          <div>
            <p className={s.previewPeriod}>{preview.job.period}</p>
            <h3>{preview.job.company} <span className={s.jobDuration}>{workDuration(preview.job.period, lang, today)}</span></h3>
            <p className={s.previewRole}>{preview.job.role}</p>
          </div>
          <button ref={closeButton} type="button" className={s.previewClose} onClick={() => close(true)}
            aria-label={t('Close details', 'ปิดรายละเอียด')}>×</button>
        </div>
        <div className={s.previewBody}>
          <p>{preview.job.summary[lang]}</p>
          <p className={s.previewDetail}>{preview.job.detail[lang]}</p>
          {preview.job.contributions.length > 0 && <>
            <h4>{t('Responsibilities and contributions', 'หน้าที่และผลงาน')}</h4>
            <ul>{preview.job.contributions.map((item, index) => <li key={index}>{item[lang]}</li>)}</ul>
          </>}
          {preview.job.stack.length > 0 && <>
            <h4>{t('Tools and methods', 'เครื่องมือและวิธีทำงาน')}</h4>
            <p>{preview.job.stack.join(' · ')}</p>
          </>}
        </div>
      </div>, document.fullscreenElement ?? document.body
    )}
  </>
}
