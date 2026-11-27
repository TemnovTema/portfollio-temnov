export const metadata = {
  title: 'Архив',
  description: 'Выбранные направления работы: графика, системы, исследования и концепты.',
}

import ProjectGrid from '~~/archive/ProjectGrid'

export default function ArchivePage() {
  return <main className="min-h-screen bg-[#d8d8d8] px-[20px] pb-[20px]"><ProjectGrid /></main>
}
