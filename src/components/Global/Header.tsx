'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {House, Folder, UserRound} from 'lucide-react'
import {HEADER_DATA} from '@/lib/constants'

const icons = {'/': House, '/archive': Folder, '/about': UserRound}

export default function Header() {
  const path = usePathname()
  return (
    <nav aria-label="Основная навигация" className="site-dock">
      {HEADER_DATA.LINKS.map(({to, label}) => {
        const Icon = icons[to]
        const active = path === to || path.startsWith(to + '/')
        return <Link key={to} href={to} aria-label={label} aria-current={active ? 'page' : undefined}>
          <Icon aria-hidden strokeWidth={2.5}/>
        </Link>
      })}
    </nav>
  )
}
