import ProjectNavigation from '~~/archive/ProjectNavigation'
import CaseFrame from '~~/archive/CaseFrame'

export default function ArchiveLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <div className="text-[#191918] selection:bg-black selection:text-white">
      <CaseFrame>{children}<ProjectNavigation /></CaseFrame>
    </div>
  )
}
