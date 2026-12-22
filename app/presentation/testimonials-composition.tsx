'use client'

import { i18n } from '@/lib/i18n'
import { presentationTestimonials } from '@/lib/testimonials'
import s from './presentation.module.css'
import type { Lang } from '@/lib/i18n'

export function TestimonialsComposition({ lang, motion }: { lang: Lang; motion: boolean }) {
  const T = i18n.testimonials

  return <div className={s.testimonialShowcase} data-motion={motion ? 'on' : 'off'}>
    {presentationTestimonials.map(({ testimonial, excerpt }, index) => <article className={s.presentationTestimonial} key={testimonial.name}>
      <header className={s.presentationTestimonialMeta}>
        <span className={s.presentationTestimonialIndex}>0{index + 1}</span>
        <span className={s.presentationTestimonialRelation}>{T.relations[testimonial.relation][lang]}</span>
      </header>
      <blockquote>{excerpt}</blockquote>
      <footer>
        <span className={s.presentationTestimonialInitials}>{testimonial.initials}</span>
        <span className={s.presentationTestimonialAuthor}>
          <strong>{testimonial.name}</strong>
          <small>{testimonial.role}</small>
          <small>{testimonial.company}</small>
        </span>
      </footer>
    </article>)}
    <p className={s.testimonialSourceNote}>{T.originalQuote[lang]}</p>
  </div>
}
