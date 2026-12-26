import Header from '~/Global/Header'

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="bg-[#d8d8d8] pt-[20px] pb-[calc(88px+env(safe-area-inset-bottom))]">
      <Header />
      {children}
    </div>
  )
}
