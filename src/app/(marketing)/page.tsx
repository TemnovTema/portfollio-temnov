export const dynamic = 'auto'
export const revalidate = 43200 // 12 hours

import ProjectGrid from '~~/archive/ProjectGrid'

export default function IndexPage() {
  return <main className="grid gap-gutter text-black">
    <section className="grid min-h-[calc(100svh-52px)] place-items-center rounded-card bg-[#dd2024]">
      <h1 className="font-mono text-sm">здравствуйте, эйчар</h1>
    </section>
    <ProjectGrid featured />
  </main>
}
