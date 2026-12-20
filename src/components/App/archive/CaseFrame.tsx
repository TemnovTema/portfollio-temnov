'use client'

import {usePathname} from 'next/navigation'
import {ITEMS} from '@/app/archive/storage'

export default function CaseFrame({children}: {children: React.ReactNode}) {
  const pathname = usePathname()
  if (!ITEMS.some(item => item.link === pathname)) return children

  return <div className="grid grid-cols-1 gap-[10px] px-[20px] pb-[20px]">{children}</div>
}
