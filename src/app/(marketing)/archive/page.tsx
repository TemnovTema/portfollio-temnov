export const metadata = {
  title: 'Архив',
  description: 'Выбранные направления работы: графика, системы, исследования и концепты.',
}

import {Suspense} from 'react'
import Archive from '~~/archive/Archive'

export default function ArchivePage() {
  return <main><Suspense><Archive /></Suspense></main>
}
