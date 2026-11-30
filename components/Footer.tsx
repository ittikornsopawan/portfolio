'use client'

import Image from 'next/image'
import { useLang } from '@/app/lang-context'
import { i18n } from '@/lib/i18n'
import { useMounted } from '@/lib/use-mounted'

export default function Footer() {
  const { lang } = useLang()
  const T = i18n.footer
  const mounted = useMounted()

  return (
    <footer className="border-t border-[var(--border)] py-7 px-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-2.5">
        <div className="relative h-8 w-7 shrink-0">
          <Image src="/logo.png" alt="" fill sizes="28px" className="object-contain" />
        </div>
          <span className="text-sm font-semibold gradient-text tracking-wide">Ittikorn</span>
        </div>
        {/* the static HTML holds the build year; replaced with this year after hydration */}
        <p key={mounted ? 'client' : 'server'} className="text-xs text-theme3" suppressHydrationWarning>
          &copy; {new Date().getFullYear()} {T.name[lang]}
        </p>
      </div>
    </footer>
  )
}
