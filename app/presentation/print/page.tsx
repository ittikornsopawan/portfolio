import type { Lang } from '@/lib/i18n'
import { PrintDeck } from '../print-deck'

export default async function PresentationPrintPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const { lang } = await searchParams
  const selectedLang: Lang = lang === 'en' ? 'en' : 'th'

  return <PrintDeck lang={selectedLang} />
}
