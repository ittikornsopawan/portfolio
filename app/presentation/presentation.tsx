'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useLang } from '@/app/lang-context'
import { i18n } from '@/lib/i18n'
import { SlideView, slideNames } from './slides'
import { CoverMotion } from './cover-motion'
import s from './presentation.module.css'

type Symbol = 'left' | 'right' | 'expand' | 'pause' | 'play' | 'down'

function Icon({ name }: { name: Symbol }) {
  const paths: Record<Symbol, string> = {
    left: 'm15 18-6-6 6-6', right: 'm9 18 6-6-6-6',
    expand: 'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5',
    pause: 'M9 5v14m6-14v14',
    play: 'm8 5 11 7-11 7Z',
    down: 'M12 4v15m-6-6 6 6 6-6',
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

export default function Presentation() {
  const { lang, setLang } = useLang()
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState('forward')
  const [fullscreen, setFullscreen] = useState(false)
  const [motion, setMotion] = useState(true)
  const current = useRef(0)
  const root = useRef<HTMLDivElement>(null)
  const viewport = useRef<HTMLElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const t = (en: string, th: string) => lang === 'th' ? th : en
  const go = useCallback((next: number) => {
    const bounded = Math.max(0, Math.min(slideNames.length - 1, next))
    if (bounded === current.current) return
    setDirection(bounded > current.current ? 'forward' : 'backward')
    current.current = bounded
    setIndex(bounded)
    viewport.current?.scrollTo({ top: 0, behavior: 'instant' })
  }, [])
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('[data-career-panel]')) return
      if (e.altKey || e.ctrlKey || e.metaKey || target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return
      let next: number | undefined
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !['BUTTON', 'A', 'SUMMARY'].includes(target.tagName))) next = current.current + 1
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') next = current.current - 1
      if (e.key === 'Home') next = 0
      if (e.key === 'End') next = slideNames.length - 1
      if (next !== undefined) { e.preventDefault(); go(next) }
    }
    const full = () => setFullscreen(document.fullscreenElement === root.current)
    let lastWheel = 0
    let accumulated = 0
    const wheel = (e: WheelEvent) => {
      if ((e.target as Element).closest('[data-career-panel]')) return
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      const el = viewport.current
      if (el && el.scrollHeight > el.clientHeight + 2) return
      e.preventDefault()
      const now = Date.now()
      if (now - lastWheel < 850) return
      accumulated += e.deltaY
      if (Math.abs(accumulated) > 45) {
        go(current.current + (accumulated > 0 ? 1 : -1))
        accumulated = 0
        lastWheel = now
      }
    }
    const el = root.current
    window.addEventListener('keydown', key)
    document.addEventListener('fullscreenchange', full)
    el?.addEventListener('wheel', wheel, { passive: false })
    return () => {
      window.removeEventListener('keydown', key)
      document.removeEventListener('fullscreenchange', full)
      el?.removeEventListener('wheel', wheel)
    }
  }, [go])
  const toggleFull = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await root.current?.requestFullscreen()
    } catch { /* Fullscreen is unavailable in some embedded browsers. */ }
  }
  return <div ref={root} className={s.presentation} data-chapter={index} data-motion={motion ? 'on' : 'off'}
    onTouchStart={e => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
    onTouchEnd={e => {
      if (!touch.current) return
      const dx = e.changedTouches[0].clientX - touch.current.x
      const dy = e.changedTouches[0].clientY - touch.current.y
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current.current + (dx < 0 ? 1 : -1))
      touch.current = null
    }}>
    <header className={s.header}>
      <div className={s.brand}><span aria-hidden="true">AOF</span>{t('Technical Portfolio', 'แฟ้มผลงานเทคนิค')}</div>
      <div className={s.tools}>
        <button onClick={() => setLang(lang === 'th' ? 'en' : 'th')} aria-label={t('Switch to Thai', 'เปลี่ยนเป็นภาษาอังกฤษ')}>{lang === 'th' ? 'TH' : 'EN'}</button>
        <a
          className={s.pdfButton}
          href={lang === 'th' ? '/presentation-th.pdf' : '/presentation-en.pdf'}
          download
          aria-label={t('Download presentation as PDF', 'ดาวน์โหลดงานนำเสนอเป็น PDF')}
          title={t('Download presentation as PDF', 'ดาวน์โหลดงานนำเสนอเป็น PDF')}
        ><Icon name="down" /><span className={s.pdfButtonText}>PDF</span></a>
        <button onClick={() => setMotion(v => !v)} aria-label={motion ? t('Pause animation', 'หยุด Animation') : t('Play animation', 'เปิด Animation')} aria-pressed={!motion}><Icon name={motion ? 'pause' : 'play'} /></button>
        <button onClick={toggleFull} aria-label={fullscreen ? t('Exit fullscreen', 'ออกจากเต็มจอ') : t('Fullscreen', 'เต็มจอ')}><Icon name="expand" /></button>
      </div>
    </header>
    <main ref={viewport} className={s.viewport} aria-label={t('Presentation', 'งานนำเสนอ')}>
      <div key={index} className={s.content} data-direction={direction} aria-live="polite" aria-atomic="true">
        {index === 0 ? <div className={s.cover}>
          <div className={s.coverCopy}>
          <p className={s.chapterLabel}>{t('Professional Portfolio', 'แฟ้มผลงานวิชาชีพ')}</p>
          <h1>AOF</h1>
          <h2>{i18n.aboutQuote.by[lang]}</h2>
          <p className={s.roleLine}>{i18n.aboutQuote.role[lang]}</p>
          <blockquote>{i18n.aboutQuote.motto.quote[lang]}</blockquote>
          </div>
          <CoverMotion lang={lang} />
        </div> : <SlideView index={index} lang={lang} motion={motion} />}
      </div>
    </main>
    <footer className={s.footer}>
      <div className={s.progress} aria-label={t('Choose slide', 'เลือกสไลด์')}>
        {slideNames.map((name, i) => <button key={name[0]} aria-label={`${i + 1}. ${name[lang === 'th' ? 1 : 0]}`} aria-current={i === index ? 'step' : undefined} onClick={() => go(i)}><span /></button>)}
      </div>
      <div className={s.navigation}>
        <span>{String(index + 1).padStart(2, '0')} / {slideNames.length}</span>
        <button disabled={index === 0} onClick={() => go(index - 1)} aria-label={t('Previous slide', 'สไลด์ก่อนหน้า')}><Icon name="left" /></button>
        <button disabled={index === slideNames.length - 1} onClick={() => go(index + 1)} aria-label={t('Next slide', 'สไลด์ถัดไป')}><Icon name="right" /></button>
      </div>
    </footer>
  </div>
}
