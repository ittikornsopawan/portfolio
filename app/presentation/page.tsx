import type { Metadata } from 'next'
import Presentation from './presentation'

export const metadata: Metadata = {
  title: 'Portfolio Presentation | Ittikorn (Aof) Sopawan',
  description: 'A slide presentation of Ittikorn’s experience, projects and expertise.',
}

export default function PresentationPage() {
  return <Presentation />
}
