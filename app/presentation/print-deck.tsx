'use client'

import { useEffect } from 'react'
import { CoverMotion } from './cover-motion'
import { SlideView, slideNames } from './slides'
import { i18n, type Lang } from '@/lib/i18n'
import s from './presentation.module.css'

export function PrintDeck({ lang }: { lang: Lang }) {
  const t = (en: string, th: string) => lang === 'th' ? th : en

  useEffect(() => {
    let timer: number | undefined
    void document.fonts.ready.then(() => {
      timer = window.setTimeout(() => window.print(), 500)
    })
    return () => {
      if (timer !== undefined) window.clearTimeout(timer)
    }
  }, [])

  return <div className={`${s.presentation} ${s.printPresentation}`} data-motion="off" lang={lang}>
    <header className={s.printToolbar}>
      <span>{t('Save the presentation as a PDF from your browser print dialog.', 'บันทึกงานนำเสนอเป็น PDF ผ่านหน้าต่างพิมพ์ของเบราว์เซอร์')}</span>
      <button type="button" onClick={() => window.print()}>{t('Print / Save PDF', 'พิมพ์ / บันทึก PDF')}</button>
    </header>
    <main className={s.printDeck}>
      {slideNames.map((_, index) => <section className={s.printPage} data-slide={index + 1} key={index}>
        <div className={s.content}>
          {index === 0 ? <div className={s.cover}>
            <div className={s.coverCopy}>
              <p className={s.chapterLabel}>{t('Professional Portfolio', 'แฟ้มผลงานวิชาชีพ')}</p>
              <h1>AOF</h1>
              <h2>{i18n.aboutQuote.by[lang]}</h2>
              <p className={s.roleLine}>{i18n.aboutQuote.role[lang]}</p>
              <blockquote>{i18n.aboutQuote.motto.quote[lang]}</blockquote>
            </div>
            <CoverMotion lang={lang} />
          </div> : <SlideView index={index} lang={lang} motion={false} />}
        </div>
      </section>)}
    </main>
  </div>
}
