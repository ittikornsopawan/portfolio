import RevealWrapper from './RevealWrapper'
import type { PixelIconComponent } from './PixelIcon'

/** Eyebrow pill + title (+ optional subtitle and extra content), matching the other section headers. */
export default function SectionHeading({ Icon, eyebrow, title, subtitle, children }: { Icon: PixelIconComponent; eyebrow: string; title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <RevealWrapper className="text-center mb-10 sm:mb-14">
      <div className="eyebrow-pill mb-4 mx-auto w-fit">
        <Icon size={12} />
        {eyebrow}
      </div>
      <h2 className="font-display font-extrabold tracking-tight text-theme text-[clamp(1.9rem,3vw,2.8rem)] mb-4">{title}</h2>
      {subtitle && <p className="text-theme2 text-base max-w-md mx-auto">{subtitle}</p>}
      {children}
    </RevealWrapper>
  )
}
