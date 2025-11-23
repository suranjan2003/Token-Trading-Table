import { TokenDiscoveryTable } from '@/components/features/TokenDiscoveryTable'
import { Header } from '@/components/features/Header'

export default function Home() {
  return (
    <main className="min-h-screen p-3 sm:p-4 md:p-8">
      <div className="container mx-auto max-w-[1600px]">
        <Header />
        <TokenDiscoveryTable />
      </div>
    </main>
  )
}
