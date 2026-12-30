import Header from '~/Global/Header'

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="min-h-dvh p-[calc(2*var(--spacing-gutter))] pb-[calc(100px+env(safe-area-inset-bottom))]">
      <Header />
      {children}
    </div>
  )
}
